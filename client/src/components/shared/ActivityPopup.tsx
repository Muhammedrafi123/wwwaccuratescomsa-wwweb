import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { X, CheckCircle, Phone, Gift } from 'lucide-react';

const phoneRequestSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  email: z.string().email('Please enter a valid email address').optional().or(z.literal('')),
});

type PhoneRequestData = z.infer<typeof phoneRequestSchema>;

interface ActivityPopupProps {
  activityThreshold?: number; // seconds before showing popup (default: 20)
}

export default function ActivityPopup({ activityThreshold = 20000 }: ActivityPopupProps) {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  
  const activityTimer = useRef<NodeJS.Timeout | null>(null);
  const lastActivity = useRef<number>(Date.now());
  const isFirstSession = useRef<boolean>(true);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<PhoneRequestData>({
    resolver: zodResolver(phoneRequestSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
    },
  });

  const submitPhoneRequest = useMutation({
    mutationFn: async (data: PhoneRequestData) => {
      const response = await fetch('/api/contact-submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          service: 'Free Quote Request - Activity Popup',
          message: 'User requested free quote through activity popup',
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to submit request');
      }
      
      return response.json();
    },
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: language === 'ar' ? 'تم إرسال طلبك بنجاح!' : 'Request Submitted Successfully!',
        description: language === 'ar' 
          ? 'سنتواصل معك خلال ساعة واحدة مع عرض سعر مجاني'
          : 'We will contact you within 1 hour with a free quote',
      });
      
      // Mark that user has interacted with popup
      localStorage.setItem('odoo-activity-popup-interacted', 'true');
    },
    onError: (error) => {
      toast({
        title: language === 'ar' ? 'خطأ في الإرسال' : 'Submission Error',
        description: language === 'ar' 
          ? 'حدث خطأ أثناء إرسال طلبك. يرجى المحاولة مرة أخرى'
          : 'An error occurred while submitting your request. Please try again.',
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: PhoneRequestData) => {
    submitPhoneRequest.mutate(data);
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsSubmitted(false);
    reset();
    // Mark that user has seen the popup
    localStorage.setItem('odoo-activity-popup-seen', 'true');
  };

  const resetActivityTimer = () => {
    lastActivity.current = Date.now();
    console.log('Resetting activity timer');
    
    if (activityTimer.current) {
      clearTimeout(activityTimer.current);
    }

    // Don't show popup if user has already interacted with it or it's been shown
    if (hasShown || localStorage.getItem('odoo-activity-popup-interacted') || localStorage.getItem('odoo-activity-popup-seen')) {
      console.log('Popup already shown or interacted with, not setting timer');
      return;
    }

    console.log(`Setting timer for ${activityThreshold}ms`);
    activityTimer.current = setTimeout(() => {
      console.log('Timer fired, checking if user is still active');
      console.log('Time since last activity:', Date.now() - lastActivity.current);
      console.log('Has shown popup:', hasShown);
      
      // Show popup if it hasn't been shown yet (removed strict activity check for testing)
      if (!hasShown) {
        console.log('Showing popup now');
        setIsOpen(true);
        setHasShown(true);
      } else {
        console.log('Popup already shown', { hasShown });
      }
    }, activityThreshold);
  };

  useEffect(() => {
    // Debug logging
    console.log('ActivityPopup initialized');
    console.log('Has interacted:', localStorage.getItem('odoo-activity-popup-interacted'));
    console.log('Has seen:', localStorage.getItem('odoo-activity-popup-seen'));
    
    // Clear localStorage for testing - remove this in production
    localStorage.removeItem('odoo-activity-popup-interacted');
    localStorage.removeItem('odoo-activity-popup-seen');
    console.log('Cleared popup localStorage for testing');
    
    // Skip if user has already interacted with popup
    if (localStorage.getItem('odoo-activity-popup-interacted') || localStorage.getItem('odoo-activity-popup-seen')) {
      console.log('Popup already shown, skipping');
      return;
    }

    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    
    const handleActivity = () => {
      console.log('Activity detected');
      if (isFirstSession.current) {
        isFirstSession.current = false;
        console.log('First session, starting timer');
        resetActivityTimer();
      } else {
        resetActivityTimer();
      }
    };

    events.forEach(event => {
      document.addEventListener(event, handleActivity, true);
    });

    // Start timer on first load
    console.log('Starting initial timer');
    resetActivityTimer();

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, handleActivity, true);
      });
      if (activityTimer.current) {
        clearTimeout(activityTimer.current);
      }
    };
  }, [activityThreshold, hasShown]);

  if (isSubmitted) {
    return (
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md" dir={language === 'ar' ? 'rtl' : 'ltr'}>
          <DialogHeader>
            <DialogTitle className="text-center">
              {language === 'ar' ? 'شكراً لك!' : 'Thank You!'}
            </DialogTitle>
          </DialogHeader>
          
          <div className="text-center py-6">
            <CheckCircle className="mx-auto h-16 w-16 text-green-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {language === 'ar' ? 'تم استلام طلبك' : 'Request Received'}
            </h3>
            <p className="text-gray-600 mb-6">
              {language === 'ar' 
                ? 'فريقنا من خبراء أودو سيتواصل معك خلال ساعة واحدة مع عرض سعر مجاني ومفصل لاحتياجاتك.'
                : 'Our Odoo experts will contact you within 1 hour with a free, detailed quote for your needs.'
              }
            </p>
            <Button onClick={handleClose} className="w-full">
              {language === 'ar' ? 'إغلاق' : 'Close'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-center flex items-center justify-center gap-2">
            <Gift className="h-6 w-6 text-primary" />
            {language === 'ar' ? 'احصل على عرض سعر مجاني!' : 'Get Your Free Quote!'}
          </DialogTitle>
        </DialogHeader>
        
        <div className="text-center mb-4">
          <p className="text-gray-600">
            {language === 'ar' 
              ? 'نلاحظ اهتمامك بخدماتنا! احصل على استشارة مجانية وعرض سعر مخصص لاحتياجاتك.'
              : "We notice you're interested in our services! Get a free consultation and customized quote for your needs."
            }
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name Field */}
          <div className="space-y-2">
            <Label htmlFor="popup-name">
              {language === 'ar' ? 'الاسم الكامل' : 'Full Name'} *
            </Label>
            <Input
              id="popup-name"
              {...register('name')}
              placeholder={language === 'ar' ? 'أدخل اسمك الكامل' : 'Enter your full name'}
              className={errors.name ? 'border-red-500' : ''}
            />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          {/* Phone Field */}
          <div className="space-y-2">
            <Label htmlFor="popup-phone" className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              {language === 'ar' ? 'رقم الهاتف' : 'Phone Number'} *
            </Label>
            <Input
              id="popup-phone"
              type="tel"
              {...register('phone')}
              placeholder={language === 'ar' ? '+966 50 123 4567' : '+966 50 123 4567'}
              className={errors.phone ? 'border-red-500' : ''}
            />
            {errors.phone && (
              <p className="text-sm text-red-500">{errors.phone.message}</p>
            )}
          </div>

          {/* Email Field (Optional) */}
          <div className="space-y-2">
            <Label htmlFor="popup-email">
              {language === 'ar' ? 'البريد الإلكتروني (اختياري)' : 'Email Address (Optional)'}
            </Label>
            <Input
              id="popup-email"
              type="email"
              {...register('email')}
              placeholder={language === 'ar' ? 'example@company.com' : 'example@company.com'}
              className={errors.email ? 'border-red-500' : ''}
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          {/* Benefits List */}
          <div className="bg-primary/5 p-4 rounded-lg">
            <h4 className="font-semibold text-sm text-gray-700 mb-2">
              {language === 'ar' ? 'ستحصل على:' : 'You will get:'}
            </h4>
            <ul className="text-xs text-gray-600 space-y-1">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                {language === 'ar' ? 'استشارة مجانية مع خبير أودو معتمد' : 'Free consultation with certified Odoo expert'}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                {language === 'ar' ? 'عرض سعر مخصص ومفصل' : 'Customized detailed quote'}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                {language === 'ar' ? 'تواصل سريع خلال ساعة واحدة' : 'Quick response within 1 hour'}
              </li>
            </ul>
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-3 pt-2">
            <Button
              type="submit"
              disabled={submitPhoneRequest.isPending}
              className="flex-1"
            >
              {submitPhoneRequest.isPending
                ? (language === 'ar' ? 'جاري الإرسال...' : 'Submitting...')
                : (language === 'ar' ? 'احصل على عرض مجاني' : 'Get Free Quote')
              }
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={submitPhoneRequest.isPending}
              className="px-3"
            >
              {language === 'ar' ? 'لاحقاً' : 'Later'}
            </Button>
          </div>

          {/* Trust Message */}
          <div className="text-center pt-2">
            <p className="text-xs text-gray-500">
              {language === 'ar' 
                ? '🔒 معلوماتك آمنة ومحمية. لا نشارك بياناتك مع أطراف ثالثة'
                : '🔒 Your information is secure. We never share your data with third parties'
              }
            </p>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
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

const whatsappRequestSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Please enter a valid WhatsApp number'),
  email: z.string().email('Please enter a valid email').optional().or(z.literal('')),
});

type WhatsAppRequestData = z.infer<typeof whatsappRequestSchema>;

interface ExitIntentPopupProps {
  // Exit intent popup - no props needed
}

export default function ActivityPopup({}: ExitIntentPopupProps = {}) {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  
  const exitIntentDetected = useRef<boolean>(false);
  const mobileTimer = useRef<NodeJS.Timeout | null>(null);
  const scrollDepth = useRef<number>(0);
  const startTime = useRef<number>(Date.now());

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<WhatsAppRequestData>({
    resolver: zodResolver(whatsappRequestSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
    },
  });

  const submitWhatsAppRequest = useMutation({
    mutationFn: async (data: WhatsAppRequestData) => {
      const response = await fetch('/api/contact-submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          email: data.email || undefined,
          service: 'WhatsApp Quote Request - Activity Popup',
          message: 'User requested free quote through WhatsApp popup',
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to submit request');
      }
      
      return response.json();
    },
    onSuccess: (response, variables) => {
      setIsSubmitted(true);
      
      // Open WhatsApp with pre-filled message
      const message = language === 'ar' 
        ? `مرحباً، أود الحصول على عرض سعر مجاني لخدمات أودو. اسمي ${variables.name} ورقم هاتفي ${variables.phone}${variables.email ? ` وإيميلي ${variables.email}` : ''}. أريد الاستفادة من عرض توفير حتى ٥٠٠٠ ريال سعودي.`
        : `Hello, I would like to get a free quote for Odoo services. My name is ${variables.name} and my phone number is ${variables.phone}${variables.email ? ` and email is ${variables.email}` : ''}. I want to take advantage of the save up to 5000 SAR offer.`;
      
      const whatsappUrl = `https://wa.me/966536326303?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
      
      toast({
        title: language === 'ar' ? 'تم حفظ بياناتك!' : 'Details Saved!',
        description: language === 'ar' 
          ? 'تم فتح واتساب للمتابعة مع فريقنا'
          : 'WhatsApp opened to continue with our team',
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

  const onSubmit = (data: WhatsAppRequestData) => {
    submitWhatsAppRequest.mutate(data);
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsSubmitted(false);
    reset();
    // Mark that user has seen the popup
    localStorage.setItem('odoo-activity-popup-seen', 'true');
  };

  const isMobile = () => {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
           window.innerWidth <= 768;
  };

  const handleExitIntent = (e: MouseEvent) => {
    // Desktop exit intent detection
    if (e.clientY <= 10 && e.movementY < 0 && !exitIntentDetected.current) {
      exitIntentDetected.current = true;
      showPopupIfAllowed();
    }
  };

  const handleMobileScroll = () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / documentHeight) * 100;
    
    // Track maximum scroll depth
    scrollDepth.current = Math.max(scrollDepth.current, scrollPercent);
    
    // Show popup if user scrolled 60% or spent 20 seconds on page
    const timeOnPage = Date.now() - startTime.current;
    if ((scrollDepth.current >= 60 || timeOnPage >= 20000) && !exitIntentDetected.current) {
      exitIntentDetected.current = true;
      showPopupIfAllowed();
    }
  };

  const showPopupIfAllowed = () => {
    // Don't show popup if user has already interacted with it or it's been shown
    if (hasShown || localStorage.getItem('odoo-activity-popup-interacted') || localStorage.getItem('odoo-activity-popup-seen')) {
      return;
    }

    setIsOpen(true);
    setHasShown(true);
  };

  useEffect(() => {
    // Skip if user has already interacted with popup
    if (localStorage.getItem('odoo-activity-popup-interacted') || localStorage.getItem('odoo-activity-popup-seen')) {
      return;
    }

    if (isMobile()) {
      // Mobile: Use scroll depth and time-based triggers
      document.addEventListener('scroll', handleMobileScroll, { passive: true });
      
      // Also set a backup timer for mobile users who don't scroll much
      mobileTimer.current = setTimeout(() => {
        if (!exitIntentDetected.current) {
          exitIntentDetected.current = true;
          showPopupIfAllowed();
        }
      }, 30000); // 30 seconds fallback for mobile
      
    } else {
      // Desktop: Use exit intent detection
      document.addEventListener('mousemove', handleExitIntent);
    }

    return () => {
      if (isMobile()) {
        document.removeEventListener('scroll', handleMobileScroll);
        if (mobileTimer.current) {
          clearTimeout(mobileTimer.current);
        }
      } else {
        document.removeEventListener('mousemove', handleExitIntent);
      }
    };
  }, [hasShown]);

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
                ? 'تم حفظ بياناتك وفتح واتساب للتواصل المباشر مع فريق خبراء أودو لدينا.'
                : 'Your details have been saved and WhatsApp opened for direct communication with our Odoo experts team.'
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
            {language === 'ar' ? 'وفر حتى ٥٠٠٠ ريال!' : 'Save up to 5000 SAR!'}
          </DialogTitle>
        </DialogHeader>
        
        <div className="text-center mb-4">
          <div className="bg-gradient-to-r from-green-50 to-primary/5 p-4 rounded-lg mb-4">
            <p className="text-lg font-semibold text-green-700 mb-2">
              {language === 'ar' 
                ? '🎉 عرض خاص: وفر حتى ٥٠٠٠ ريال سعودي'
                : '🎉 Special Offer: Save up to 5000 SAR'
              }
            </p>
            <p className="text-sm text-gray-600">
              {language === 'ar' 
                ? 'على تطبيق وتخصيص أودو لشركتك'
                : 'on Odoo implementation and customization'
              }
            </p>
          </div>
          <p className="text-gray-600">
            {language === 'ar' 
              ? 'احصل على استشارة مجانية وعرض سعر مخصص الآن!'
              : 'Get a free consultation and customized quote now!'
            }
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name Field */}
          <div className="space-y-2">
            <Label htmlFor="popup-name">
              {language === 'ar' ? 'الاسم' : 'Name'} *
            </Label>
            <Input
              id="popup-name"
              {...register('name')}
              placeholder={language === 'ar' ? 'اسمك' : 'Your name'}
              className={errors.name ? 'border-red-500' : ''}
            />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <Label htmlFor="popup-email">
              {language === 'ar' ? 'البريد الإلكتروني (اختياري)' : 'Email (Optional)'}
            </Label>
            <Input
              id="popup-email"
              type="email"
              {...register('email')}
              placeholder={language === 'ar' ? 'your.email@example.com' : 'your.email@example.com'}
              className={errors.email ? 'border-red-500' : ''}
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          {/* WhatsApp Number Field */}
          <div className="space-y-2">
            <Label htmlFor="popup-phone" className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              {language === 'ar' ? 'رقم الواتساب' : 'WhatsApp Number'} *
            </Label>
            <Input
              id="popup-phone"
              type="tel"
              {...register('phone')}
              placeholder={language === 'ar' ? 'رقم الواتساب: +966 50 123 4567' : 'WhatsApp: +966 50 123 4567'}
              className={errors.phone ? 'border-red-500' : ''}
            />
            {errors.phone && (
              <p className="text-sm text-red-500">{errors.phone.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={submitWhatsAppRequest.isPending}
            className="w-full bg-gradient-to-r from-primary to-green-600 hover:from-primary/90 hover:to-green-600/90"
            size="lg"
          >
            {submitWhatsAppRequest.isPending
              ? (language === 'ar' ? 'جاري الحفظ...' : 'Saving...')
              : (language === 'ar' ? 'فتح واتساب والحصول على الخصم!' : 'Open WhatsApp & Get Discount!')
            }
          </Button>

          <div className="flex justify-between items-center pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={handleClose}
              disabled={submitWhatsAppRequest.isPending}
              className="text-sm text-gray-500"
            >
              {language === 'ar' ? 'لاحقاً' : 'Maybe later'}
            </Button>
            <p className="text-xs text-gray-500">
              {language === 'ar' ? '🔒 آمن ومحمي' : '🔒 Safe & secure'}
            </p>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
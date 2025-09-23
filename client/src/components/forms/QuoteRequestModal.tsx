import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { apiRequest } from '@/lib/queryClient';
import { X, CheckCircle } from 'lucide-react';
import { insertContactSubmissionSchema } from '@shared/schema';

// Use the same schema as contact form, but extend with additional validation for required fields
const quoteRequestSchema = insertContactSubmissionSchema.extend({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  whatsapp: z.string().min(10, 'Please enter a valid WhatsApp number'),
});

type QuoteRequestData = z.infer<typeof quoteRequestSchema>;

interface QuoteRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedModules?: string[];
  estimatedPrice?: number;
}

export default function QuoteRequestModal({ 
  isOpen, 
  onClose, 
  selectedModules = [], 
  estimatedPrice 
}: QuoteRequestModalProps) {
  const { language, t } = useLanguage();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<QuoteRequestData>({
    resolver: zodResolver(quoteRequestSchema),
    defaultValues: {
      message: selectedModules.length > 0 
        ? `I'm interested in a quote for the following Odoo modules: ${selectedModules.join(', ')}${estimatedPrice ? `. Estimated price from calculator: SAR ${estimatedPrice.toLocaleString()}` : ''}`
        : 'I would like to request a detailed quote for Odoo implementation.',
    },
  });

  const submitQuote = useMutation({
    mutationFn: async (data: QuoteRequestData) => {
      const response = await fetch('/api/contact-submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          service: 'Odoo Implementation Quote Request',
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to submit quote request');
      }
      
      return response.json();
    },
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: language === 'ar' ? 'تم إرسال طلبك بنجاح!' : 'Request Submitted Successfully!',
        description: language === 'ar' 
          ? 'سنتواصل معك خلال 24 ساعة مع عرض سعر مفصل'
          : 'We will contact you within 24 hours with a detailed quote',
      });
      queryClient.invalidateQueries({ queryKey: ['/api/contact-submissions'] });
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

  const onSubmit = (data: QuoteRequestData) => {
    submitQuote.mutate(data);
  };

  const handleClose = () => {
    onClose();
    setIsSubmitted(false);
    reset();
  };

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
                ? 'فريقنا من خبراء أودو سيراجع متطلباتك ويتواصل معك خلال 24 ساعة مع عرض سعر مفصل ومخصص لاحتياجاتك.'
                : 'Our Odoo experts will review your requirements and contact you within 24 hours with a detailed, customized quote.'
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
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            {language === 'ar' ? 'طلب عرض سعر مفصل' : 'Request Detailed Quote'}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name Field */}
          <div className="space-y-2">
            <Label htmlFor="name">
              {language === 'ar' ? 'الاسم الكامل' : 'Full Name'} *
            </Label>
            <Input
              id="name"
              {...register('name')}
              placeholder={language === 'ar' ? 'أدخل اسمك الكامل' : 'Enter your full name'}
              className={errors.name ? 'border-red-500' : ''}
            />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <Label htmlFor="email">
              {language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'} *
            </Label>
            <Input
              id="email"
              type="email"
              {...register('email')}
              placeholder={language === 'ar' ? 'example@company.com' : 'example@company.com'}
              className={errors.email ? 'border-red-500' : ''}
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          {/* Phone Field */}
          <div className="space-y-2">
            <Label htmlFor="phone">
              {language === 'ar' ? 'رقم الهاتف (اختياري)' : 'Phone Number (Optional)'}
            </Label>
            <Input
              id="phone"
              type="tel"
              {...register('phone')}
              placeholder={language === 'ar' ? '+966 50 123 4567' : '+966 50 123 4567'}
              className={errors.phone ? 'border-red-500' : ''}
            />
            {errors.phone && (
              <p className="text-sm text-red-500">{errors.phone.message}</p>
            )}
          </div>

          {/* WhatsApp Field */}
          <div className="space-y-2">
            <Label htmlFor="whatsapp">
              {language === 'ar' ? 'رقم الواتساب' : 'WhatsApp Number'} *
            </Label>
            <Input
              id="whatsapp"
              type="tel"
              {...register('whatsapp')}
              placeholder={language === 'ar' ? '+966 50 123 4567' : '+966 50 123 4567'}
              className={errors.whatsapp ? 'border-red-500' : ''}
              data-testid="input-whatsapp"
            />
            {errors.whatsapp && (
              <p className="text-sm text-red-500">{errors.whatsapp.message}</p>
            )}
          </div>

          {/* Company Field (Optional) */}
          <div className="space-y-2">
            <Label htmlFor="company">
              {language === 'ar' ? 'اسم الشركة (اختياري)' : 'Company Name (Optional)'}
            </Label>
            <Input
              id="company"
              {...register('company')}
              placeholder={language === 'ar' ? 'أدخل اسم شركتك' : 'Enter your company name'}
            />
          </div>

          {/* Message Field */}
          <div className="space-y-2">
            <Label htmlFor="message">
              {language === 'ar' ? 'تفاصيل المشروع (اختياري)' : 'Project Details (Optional)'}
            </Label>
            <Textarea
              id="message"
              {...register('message')}
              rows={4}
              placeholder={language === 'ar' 
                ? 'أخبرنا عن متطلباتك، عدد المستخدمين، والوحدات المطلوبة... (اختياري)'
                : 'Tell us about your requirements, number of users, required modules... (optional)'
              }
            />
          </div>

          {/* Selected Modules Display */}
          {selectedModules.length > 0 && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-sm text-gray-700 mb-2">
                {language === 'ar' ? 'الوحدات المحددة:' : 'Selected Modules:'}
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedModules.map((module) => (
                  <span
                    key={module}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary"
                  >
                    {module}
                  </span>
                ))}
              </div>
              {estimatedPrice && (
                <p className="text-sm text-gray-600 mt-2">
                  {language === 'ar' 
                    ? `السعر التقديري: ${estimatedPrice.toLocaleString()} ريال سعودي`
                    : `Estimated Price: SAR ${estimatedPrice.toLocaleString()}`
                  }
                </p>
              )}
            </div>
          )}

          {/* Submit Button */}
          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              disabled={submitQuote.isPending}
              className="flex-1"
            >
              {submitQuote.isPending
                ? (language === 'ar' ? 'جاري الإرسال...' : 'Submitting...')
                : (language === 'ar' ? 'إرسال الطلب' : 'Submit Request')
              }
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={submitQuote.isPending}
            >
              {language === 'ar' ? 'إلغاء' : 'Cancel'}
            </Button>
          </div>

          {/* Trust Message */}
          <div className="text-center pt-2">
            <p className="text-xs text-gray-500">
              {language === 'ar' 
                ? '🔒 معلوماتك آمنة ومحمية. لن نشاركها مع أطراف ثالثة'
                : '🔒 Your information is secure and protected. We never share with third parties'
              }
            </p>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
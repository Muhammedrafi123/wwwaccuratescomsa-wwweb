import { useState, useEffect } from 'react';
import { X, MessageCircle, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';

interface QuotePopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export function QuotePopup({ isOpen, onClose }: QuotePopupProps) {
  const [email, setEmail] = useState('');
  const [isArabic, setIsArabic] = useState(false);

  useEffect(() => {
    // Detect Arabic content on page
    const arabicElements = document.querySelectorAll('[dir="rtl"], .arabic, [lang="ar"]');
    setIsArabic(arabicElements.length > 0);
  }, []);

  const handleWhatsAppClick = () => {
    const message = isArabic 
      ? `مرحباً، أرغب في الحصول على عرض أسعار مجاني لخدمات Odoo.${email ? ` إيميلي: ${email}` : ''}`
      : `Hello, I would like to get a free quote for Odoo services.${email ? ` My email: ${email}` : ''}`;
    
    const whatsappUrl = `https://wa.me/966536326303?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  const handleCallClick = () => {
    window.open('tel:+966536326303', '_self');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md bg-white shadow-xl">
        <CardContent className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              {isArabic ? 'احصل على عرض أسعار مجاني' : 'Get Free Quote'}
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <p className="text-sm text-gray-600 mb-4">
            {isArabic 
              ? 'تواصل معنا عبر واتساب للحصول على عرض أسعار مجاني لخدمات Odoo. يمكنك إضافة إيميلك اختيارياً.'
              : 'Contact us via WhatsApp for a free Odoo services quote. Email is optional.'
            }
          </p>

          <div className="space-y-4">
            <div>
              <Label htmlFor="email" className="text-sm text-gray-700">
                {isArabic ? 'الإيميل (اختياري)' : 'Email (Optional)'}
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isArabic ? 'your@email.com' : 'your@email.com'}
                className="mt-1"
              />
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleWhatsAppClick}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                size="lg"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                {isArabic ? 'واتساب' : 'WhatsApp'}
              </Button>
              
              <Button
                onClick={handleCallClick}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                size="lg"
              >
                <Phone className="mr-2 h-4 w-4" />
                {isArabic ? 'اتصال' : 'Call'}
              </Button>
            </div>

            <p className="text-xs text-gray-500 text-center">
              {isArabic 
                ? 'وفر حتى 5000 ريال سعودي على تنفيذ وتخصيص Odoo'
                : 'Save up to 5000 SAR on Odoo implementation & customizations'
              }
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function useQuotePopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    // Check if popup was already shown
    const popupShown = localStorage.getItem('quote-popup-shown');
    if (popupShown) {
      setHasShown(true);
      return;
    }

    // Mobile: Show after 20 seconds or 60% scroll
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
      // Mobile: Time-based trigger
      const timer = setTimeout(() => {
        if (!hasShown) {
          setIsOpen(true);
          setHasShown(true);
          localStorage.setItem('quote-popup-shown', 'true');
        }
      }, 20000);

      // Mobile: Scroll-based trigger  
      const handleScroll = () => {
        const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        if (scrollPercent > 60 && !hasShown) {
          setIsOpen(true);
          setHasShown(true);
          localStorage.setItem('quote-popup-shown', 'true');
          clearTimeout(timer);
        }
      };

      window.addEventListener('scroll', handleScroll);

      return () => {
        clearTimeout(timer);
        window.removeEventListener('scroll', handleScroll);
      };
    } else {
      // Desktop: Exit intent
      const handleMouseLeave = (e: MouseEvent) => {
        if (e.clientY <= 0 && !hasShown) {
          setIsOpen(true);
          setHasShown(true);
          localStorage.setItem('quote-popup-shown', 'true');
        }
      };

      document.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        document.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, [hasShown]);

  const closePopup = () => setIsOpen(false);

  return { isOpen, closePopup };
}
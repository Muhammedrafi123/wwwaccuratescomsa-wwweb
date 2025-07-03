import { useGeolocation } from '@/hooks/useGeolocation';
import { useLanguage } from '@/contexts/LanguageContext';
import { Loader2, MapPin, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';

interface GeolocationGuardProps {
  children: React.ReactNode;
  allowedCountries?: string[]; // Country codes like ['SA', 'AE']
  fallbackComponent?: React.ReactNode;
}

export default function GeolocationGuard({ 
  children, 
  allowedCountries = ['SA'], 
  fallbackComponent 
}: GeolocationGuardProps) {
  const { country, countryCode, isLoading, error, isSaudiArabia } = useGeolocation();
  const { language } = useLanguage();

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
          <p className="text-gray-600">
            {language === 'ar' 
              ? 'جاري تحديد موقعك...' 
              : 'Detecting your location...'}
          </p>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center space-y-6 p-8">
          <Globe className="h-12 w-12 mx-auto text-gray-400" />
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {language === 'ar' 
                ? 'تعذر تحديد الموقع' 
                : 'Location Detection Failed'}
            </h2>
            <p className="text-gray-600">
              {language === 'ar' 
                ? 'عذراً، لا يمكننا تحديد موقعك الحالي. يرجى المحاولة مرة أخرى.' 
                : 'Sorry, we couldn\'t determine your current location. Please try again.'}
            </p>
          </div>
          <Button onClick={() => window.location.reload()} className="w-full">
            {language === 'ar' ? 'إعادة المحاولة' : 'Try Again'}
          </Button>
        </div>
      </div>
    );
  }

  // Check if user's country is allowed
  const isAllowed = allowedCountries.includes(countryCode);



  if (!isAllowed) {
    // Show custom fallback component if provided
    if (fallbackComponent !== undefined) {
      return <>{fallbackComponent}</>;
    }

    // Default restricted access message
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-lg mx-auto text-center space-y-8 p-8">
          <div className="space-y-4">
            <MapPin className="h-16 w-16 mx-auto text-gray-400" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {language === 'ar' 
                  ? 'غير متاح في منطقتك' 
                  : 'Not Available in Your Region'}
              </h1>
              <p className="text-lg text-gray-600 mb-2">
                {language === 'ar' 
                  ? 'عذراً، هذه الصفحة متاحة فقط للزوار من المملكة العربية السعودية.' 
                  : 'Sorry, this page is only available to visitors from Saudi Arabia.'}
              </p>
              {country && (
                <p className="text-sm text-gray-500">
                  {language === 'ar' 
                    ? `تم اكتشاف موقعك: ${country}` 
                    : `Your detected location: ${country}`}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-gray-600">
              {language === 'ar' 
                ? 'يمكنك تصفح خدماتنا الأخرى أو الاتصال بنا للاستفسارات.' 
                : 'You can browse our other services or contact us for inquiries.'}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href={language === 'ar' ? '/ar/services' : '/services'}>
                <Button variant="default" className="w-full sm:w-auto">
                  {language === 'ar' ? 'تصفح الخدمات' : 'Browse Services'}
                </Button>
              </Link>
              <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                <Button variant="outline" className="w-full sm:w-auto">
                  {language === 'ar' ? 'اتصل بنا' : 'Contact Us'}
                </Button>
              </Link>
            </div>
          </div>

          <div className="border-t pt-6">
            <p className="text-sm text-gray-500">
              {language === 'ar' 
                ? 'إذا كنت في المملكة العربية السعودية وترى هذه الرسالة، يرجى تحديث الصفحة أو الاتصال بدعمنا الفني.' 
                : 'If you\'re in Saudi Arabia and seeing this message, please refresh the page or contact our support.'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // User is in allowed country, render the protected content
  return <>{children}</>;
}
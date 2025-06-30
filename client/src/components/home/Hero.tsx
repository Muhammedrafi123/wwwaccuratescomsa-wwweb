import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import OdooLoadingAnimation from "./OdooLoadingAnimation";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Hero() {
  const { t, language } = useLanguage();
  
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
      <div className={`absolute ${language === 'ar' ? 'left-0' : 'right-0'} top-0 -z-10 opacity-20`}>
        <BlobShape className="w-96 h-96 text-primary" />
      </div>
      
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col md:flex-row items-center">
          <div className={`md:w-1/2 mb-10 md:mb-0 ${language === 'ar' ? 'md:order-2' : ''}`}>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#000000] leading-tight mb-3">
              {t('hero.title')}
            </h1>
            <h2 className="text-xl md:text-2xl text-[#000000] font-black mb-6">
              {t('hero.subtitle')}
            </h2>
            <p className="text-lg mb-8 text-neutral-800">
              {language === 'en' ? 
                "Transform your business with our comprehensive Odoo ERP solutions, featuring industry-leading ZATCA compliance, Arabic language support, and expert implementation services from Saudi Arabia's trusted Odoo experts." :
                "حوّل عملك مع حلول أودو ERP الشاملة، تتميز بالتوافق مع هيئة الزكاة والضريبة والجمارك وبدعم اللغة العربية وخدمات تنفيذ من خبراء أودو الموثوق بهم في المملكة العربية السعودية."
              }
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="rounded-full shadow-lg">
                <Link href="/contact">{t('hero.button.consultation')}</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full border-primary text-primary hover:bg-primary/5">
                <Link href="/about">{t('hero.button.learn')}</Link>
              </Button>
            </div>
          </div>
          <div className={`md:w-1/2 flex justify-center ${language === 'ar' ? 'md:order-1' : ''}`}>
            <div className="relative w-full max-w-xl h-96 rounded-xl shadow-lg bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden group cursor-pointer" style={{ minHeight: '384px' }}>
              {/* YouTube Thumbnail */}
              <img 
                src="https://img.youtube.com/vi/nbso3NVz3p8/maxresdefault.jpg"
                alt="Odoo ERP System Overview - Comprehensive business management platform"
                className="w-full h-full object-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
                loading="eager"
                decoding="async"
              />
              
              {/* Custom Play Button Overlay (Optional) */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-primary/90 text-white p-4 rounded-full shadow-lg">
                  <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </div>
              
              {/* Hidden iframe for functionality */}
              <iframe 
                className="absolute inset-0 w-full h-full opacity-0 pointer-events-none"
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/nbso3NVz3p8?si=rTI0SWcOvmdWFrko&controls=0&showinfo=0&rel=0&modestbranding=1&fs=0&disablekb=1&autoplay=1" 
                title="Odoo ERP System Overview"
                frameBorder="0" 
                referrerPolicy="strict-origin-when-cross-origin" 
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

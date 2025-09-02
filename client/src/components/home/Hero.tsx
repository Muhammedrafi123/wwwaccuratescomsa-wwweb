import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import OdooLoadingAnimation from "./OdooLoadingAnimation";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { X } from "lucide-react";

export default function Hero() {
  const { t, language } = useLanguage();
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  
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
                "Transform your business with our Odoo ERP solutions, featuring industry-leading ZATCA compliance, Arabic language support, and expert implementation services from Saudi Arabia's trusted Odoo experts." :
                "حوّل عملك مع حلول أودو ERP، تتميز بالتوافق مع هيئة الزكاة والضريبة والجمارك وبدعم اللغة العربية وخدمات تنفيذ من خبراء أودو الموثوق بهم في المملكة العربية السعودية."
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
            <div className="relative w-full max-w-xl h-96 rounded-xl shadow-lg bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden" style={{ minHeight: '384px' }}>
              {!isVideoPlaying ? (
                // Video thumbnail with play button
                <div 
                  className="relative w-full h-full group cursor-pointer"
                  onClick={() => setIsVideoPlaying(true)}
                >
                  <img 
                    src="https://img.youtube.com/vi/nbso3NVz3p8/maxresdefault.jpg"
                    alt="Odoo ERP System Overview - Comprehensive business management platform"
                    className="w-full h-full object-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
                    loading="eager"
                    decoding="async"
                  />
                  
                  {/* Custom Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-primary/90 text-white p-4 rounded-full shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-primary">
                      <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                  </div>
                </div>
              ) : (
                // Onscreen Video Player
                <div className="relative w-full h-full">
                  <video
                    width="100%"
                    height="100%"
                    controls
                    autoPlay
                    muted
                    className="w-full h-full object-cover rounded-xl"
                    poster="https://img.youtube.com/vi/nbso3NVz3p8/maxresdefault.jpg"
                  >
                    {/* Replace this src with your actual video file */}
                    <source src="/path-to-your-video.mp4" type="video/mp4" />
                    <source src="/path-to-your-video.webm" type="video/webm" />
                    Your browser does not support the video tag.
                  </video>
                  
                  {/* Close button to return to thumbnail */}
                  <button
                    onClick={() => setIsVideoPlaying(false)}
                    className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors z-10"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

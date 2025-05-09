import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import HeroIllustration from "@/assets/svg/HeroIllustration";
import { HeroSlide1, HeroSlide2, HeroSlide3 } from "@/assets/svg/HeroSlideImages";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export default function Hero() {
  const { t, language } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const prefersReducedMotion = useReducedMotion();
  
  // Auto-advance the carousel every 4 seconds
  useEffect(() => {
    if (prefersReducedMotion || !autoPlay) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 4000);
    
    return () => clearInterval(interval);
  }, [prefersReducedMotion, autoPlay]);
  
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
            
            {/* Slide Indicators */}
            <div className="flex items-center gap-2 mt-6">
              {[0, 1, 2].map((index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentSlide(index);
                    setAutoPlay(false);
                    setTimeout(() => setAutoPlay(true), 8000);
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    currentSlide === index
                      ? "bg-primary w-6"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
          
          <div className={`md:w-1/2 flex justify-center ${language === 'ar' ? 'md:order-1' : ''}`}>
            <Carousel
              opts={{ 
                loop: true,
                align: "start",
                skipSnaps: true,
                startIndex: currentSlide,
                direction: language === 'ar' ? 'rtl' : 'ltr'
              }}
              className="w-full max-w-xl rounded-xl shadow-lg overflow-hidden"
              setApi={(api) => {
                if (api) {
                  api.scrollTo(currentSlide);
                }
              }}
            >
              <CarouselContent>
                <CarouselItem>
                  <HeroSlide1 className={`w-full h-auto ${language === 'ar' ? 'rtl-mirror' : ''}`} />
                </CarouselItem>
                <CarouselItem>
                  <HeroSlide2 className={`w-full h-auto ${language === 'ar' ? 'rtl-mirror' : ''}`} />
                </CarouselItem>
                <CarouselItem>
                  <HeroSlide3 className={`w-full h-auto ${language === 'ar' ? 'rtl-mirror' : ''}`} />
                </CarouselItem>
              </CarouselContent>
              <div className="absolute bottom-4 right-4 flex gap-2">
                <CarouselPrevious className="h-8 w-8 rounded-full border-none bg-white/30 hover:bg-white/50 text-black shadow-md" />
                <CarouselNext className="h-8 w-8 rounded-full border-none bg-white/30 hover:bg-white/50 text-black shadow-md" />
              </div>
            </Carousel>
          </div>
        </div>
      </div>
    </section>
  );
}

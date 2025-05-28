import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import HeroIllustration from "@/assets/svg/HeroIllustration";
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
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#000000] leading-tight mb-6">
              {language === 'en' ? 
                "Searching for the Perfect ERP?" :
                "تبحث عن نظام ERP المثالي؟"
              }
            </h1>
            <h2 className="text-xl md:text-2xl text-[#000000] font-black mb-8">
              {language === 'en' ? 
                "Experience the world's most powerful ERP system — now with Saudi Arabia's most trusted Odoo partner." :
                "اختبر أقوى نظام ERP في العالم — الآن مع شريك أودو الأكثر موثوقية في المملكة العربية السعودية."
              }
            </h2>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="rounded-full shadow-lg bg-primary hover:bg-primary/90">
                <Link href="/contact">
                  {language === 'en' ? 
                    "👉 Let's Transform Your Business with Odoo" :
                    "👈 دعنا نحوّل عملك مع أودو"
                  }
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full border-primary text-primary hover:bg-primary/5">
                <Link href="/about">
                  {language === 'en' ? "Learn More" : "اعرف المزيد"}
                </Link>
              </Button>
            </div>
          </div>
          <div className={`md:w-1/2 flex justify-center ${language === 'ar' ? 'md:order-1' : ''}`}>
            <HeroIllustration className={`w-full max-w-xl h-auto rounded-xl shadow-lg ${language === 'ar' ? 'rtl-mirror' : ''}`} />
          </div>
        </div>
      </div>
    </section>
  );
}

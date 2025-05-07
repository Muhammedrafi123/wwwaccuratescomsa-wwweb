import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

export default function CallToAction() {
  const { language, t } = useLanguage();
  
  return (
    <section className="py-16 gradient-primary text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-black mb-4">
          {language === 'en' 
            ? "Ready to Transform Your Business with Odoo?" 
            : "هل أنت مستعد لتحويل عملك مع أودو؟"}
        </h2>
        <p className="max-w-2xl mx-auto mb-8 opacity-90">
          {language === 'en'
            ? "Contact Saudi Arabia's Certified Odoo Silver Partner today and discover how our tailored ERP solutions can help your business grow with ZATCA-compliant systems."
            : "اتصل بشريك أودو الفضي المعتمد في المملكة العربية السعودية اليوم واكتشف كيف يمكن لحلول ERP المخصصة لدينا مساعدة عملك على النمو مع أنظمة متوافقة مع هيئة الزكاة والضريبة والجمارك."
          }
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/contact" className="inline-block px-8 py-3 bg-white text-primary hover:bg-gray-100 rounded-full font-medium text-lg shadow-lg transition duration-300">
            {language === 'en' ? "Schedule a Free Consultation" : "جدولة استشارة مجانية"}
          </Link>
          <Link href="/solutions" className="inline-block px-8 py-3 border-2 border-white text-white hover:bg-white/10 rounded-full font-medium text-lg transition duration-300">
            {language === 'en' ? "Learn About Odoo Solutions" : "تعرف على حلول أودو"}
          </Link>
        </div>
      </div>
    </section>
  );
}

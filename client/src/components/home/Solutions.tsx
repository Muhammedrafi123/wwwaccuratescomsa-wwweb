import { Link } from "wouter";
import { CheckIcon } from "@/assets/svg/ServiceIcons";
import { ZatcaIllustration } from "@/assets/svg/SolutionIllustrations";
import AramcoAribaIcon from "@/assets/svg/AramcoAribaIcon";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Solutions() {
  const { language, t } = useLanguage();
  
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-[#000000] mb-4">
            {language === 'en' 
              ? "Specialized Odoo Solutions for Saudi Arabia" 
              : "حلول أودو متخصصة للمملكة العربية السعودية"}
          </h2>
          <p className="text-neutral-800 max-w-2xl mx-auto">
            {language === 'en'
              ? "As leaders in ZATCA-compliant e-invoicing and industry-specific solutions, we deliver specialized Odoo implementations tailored for Saudi businesses."
              : "كروّاد في حلول الفوترة الإلكترونية المتوافقة مع هيئة الزكاة والضريبة والجمارك والحلول الخاصة بالصناعة، نقدم تطبيقات أودو متخصصة مصممة للشركات السعودية."
            }
          </p>
        </div>
        
        {/* Solutions content removed as requested */}
      </div>
    </section>
  );
}

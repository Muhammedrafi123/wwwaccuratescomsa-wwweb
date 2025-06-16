import { ReactNode } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

interface ServiceBenefit {
  icon: ReactNode;
  title: string;
  description: string;
}

interface ServiceBenefitsProps {
  title: {
    en: string;
    ar: string;
  };
  subtitle: {
    en: string;
    ar: string;
  };
  benefits: ServiceBenefit[];
  backgroundColor?: string;
  gridCols?: "lg:grid-cols-3" | "lg:grid-cols-4";
}

export default function ServiceBenefits({ 
  title, 
  subtitle, 
  benefits, 
  backgroundColor = "bg-white",
  gridCols = "lg:grid-cols-4"
}: ServiceBenefitsProps) {
  const { language } = useLanguage();

  return (
    <section className={`py-20 ${backgroundColor}`}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {language === 'ar' ? title.ar : title.en}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {language === 'ar' ? subtitle.ar : subtitle.en}
          </p>
        </div>

        <div className={`grid grid-cols-1 md:grid-cols-2 ${gridCols} gap-8`}>
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-primary">{benefit.icon}</div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-gray-600">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
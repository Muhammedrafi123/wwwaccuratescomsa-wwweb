import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

interface ServiceMethod {
  icon: ReactNode;
  title: string;
  description: string;
}

interface ServiceMethodsProps {
  title: {
    en: string;
    ar: string;
  };
  subtitle: {
    en: string;
    ar: string;
  };
  methods: ServiceMethod[];
  backgroundColor?: string;
  iconBackgroundColor?: string;
  gridCols?: "lg:grid-cols-3" | "lg:grid-cols-4";
}

export default function ServiceMethods({ 
  title, 
  subtitle, 
  methods, 
  backgroundColor = "bg-gray-50",
  iconBackgroundColor = "bg-secondary/10",
  gridCols = "lg:grid-cols-4"
}: ServiceMethodsProps) {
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
          {methods.map((method, index) => (
            <Card key={index} className="text-center h-full">
              <CardContent className="pt-6">
                <div className={`${iconBackgroundColor} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <div className="text-secondary">{method.icon}</div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {method.title}
                </h3>
                <p className="text-gray-600">
                  {method.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
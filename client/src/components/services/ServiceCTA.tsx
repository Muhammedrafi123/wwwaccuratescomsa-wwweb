import { ReactNode } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

interface CTAButton {
  text: {
    en: string;
    ar: string;
  };
  icon?: ReactNode;
  variant?: "default" | "secondary" | "outline";
  href?: string;
  onClick?: () => void;
}

interface ServiceCTAProps {
  title: {
    en: string;
    ar: string;
  };
  subtitle: {
    en: string;
    ar: string;
  };
  buttons: CTAButton[];
  backgroundColor?: string;
}

export default function ServiceCTA({ 
  title, 
  subtitle, 
  buttons, 
  backgroundColor = "bg-gradient-to-r from-primary to-secondary" 
}: ServiceCTAProps) {
  const { language } = useLanguage();

  return (
    <section className={`py-20 ${backgroundColor} text-white`}>
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          {language === 'ar' ? title.ar : title.en}
        </h2>
        <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
          {language === 'ar' ? subtitle.ar : subtitle.en}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {buttons.map((button, index) => {
            const buttonText = language === 'ar' ? button.text.ar : button.text.en;
            const buttonVariant = button.variant || (index === 0 ? "secondary" : "outline");
            const buttonClass = `text-lg px-8 py-3 ${
              buttonVariant === "outline" 
                ? "border-white text-white hover:bg-white hover:text-primary" 
                : ""
            }`;

            if (button.href) {
              return (
                <Button 
                  key={index}
                  size="lg" 
                  variant={buttonVariant} 
                  className={buttonClass} 
                  asChild
                >
                  <Link href={button.href}>
                    {button.icon && <span className="mr-2">{button.icon}</span>}
                    {buttonText}
                  </Link>
                </Button>
              );
            }

            return (
              <Button 
                key={index}
                size="lg" 
                variant={buttonVariant} 
                className={buttonClass}
                onClick={button.onClick}
              >
                {button.icon && <span className="mr-2">{button.icon}</span>}
                {buttonText}
              </Button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Stat {
  value: number;
  text: string;
  color: string;
  suffix: string;
}

export default function Stats() {
  const { language } = useLanguage();
  
  const stats: Stat[] = [
    { value: 12, text: language === 'en' ? "Years as Odoo Partner" : "سنوات كشريك أودو", color: "text-primary", suffix: "+" },
    { value: 100, text: language === 'en' ? "Odoo Implementations" : "تطبيقات أودو", color: "text-secondary", suffix: "+" },
    { value: 100, text: language === 'en' ? "Happy Clients" : "عميل سعيد", color: "text-primary", suffix: "+" },
    { value: 15, text: language === 'en' ? "Certified Odoo Experts" : "خبير أودو معتمد", color: "text-accent", suffix: "+" },
  ];
  
  const [counters, setCounters] = useState<number[]>(stats.map(() => 0));
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    const statsSection = document.getElementById("stats-section");
    if (statsSection) {
      observer.observe(statsSection);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000; // Animation duration in ms
    const startTime = performance.now();

    const animateCounters = (timestamp: number) => {
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      setCounters(
        stats.map((stat) => Math.floor(progress * stat.value))
      );

      if (progress < 1) {
        requestAnimationFrame(animateCounters);
      } else {
        setCounters(stats.map((stat) => stat.value));
      }
    };

    requestAnimationFrame(animateCounters);
  }, [isInView, stats]);

  return (
    <section id="stats-section" className="py-16 bg-gradient-to-r from-secondary/10 to-primary/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-4">
            {language === 'en' ? "Certified Odoo Silver Partner" : "شريك أودو الفضي المعتمد"}
          </h2>
          <p className="text-neutral-800 max-w-2xl mx-auto">
            {language === 'en' 
              ? "With over a decade of experience implementing Odoo ERP solutions in Saudi Arabia, our team delivers customized, ZATCA-compliant systems for businesses across the Kingdom."
              : "مع خبرة تزيد عن عقد في تنفيذ حلول أودو ERP في المملكة العربية السعودية، يقدم فريقنا أنظمة مخصصة متوافقة مع هيئة الزكاة والضريبة والجمارك للشركات في جميع أنحاء المملكة."}
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className={`text-4xl font-bold ${stat.color} mb-2`}>
                {counters[index]}{stat.suffix}
              </div>
              <p className="text-neutral-800">{stat.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

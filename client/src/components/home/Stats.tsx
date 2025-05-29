import { useLanguage } from "@/contexts/LanguageContext";

export default function Stats() {
  const { language } = useLanguage();
  
  // Simple static data structure without animations for reliability
  const stats = [
    { 
      value: "12+", 
      text: language === 'en' ? "Years as Odoo Partner" : "سنوات كشريك أودو", 
      color: "text-primary"
    },
    { 
      value: "120+", 
      text: language === 'en' ? "Successful Odoo Projects" : "مشاريع أودو ناجحة", 
      color: "text-secondary"
    },
    { 
      value: "100+", 
      text: language === 'en' ? "Happy Clients" : "عميل سعيد", 
      color: "text-primary"
    },
    { 
      value: "15+", 
      text: language === 'en' ? "Certified Odoo Experts" : "خبير أودو معتمد", 
      color: "text-accent"
    },
  ];

  return (
    <section id="stats-section" className="py-16 bg-gradient-to-r from-secondary/10 to-primary/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-[#000000] mb-4">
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
              <div className={`text-4xl font-black ${stat.color} mb-2`}>
                {stat.value}
              </div>
              <p className="text-neutral-800">{stat.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

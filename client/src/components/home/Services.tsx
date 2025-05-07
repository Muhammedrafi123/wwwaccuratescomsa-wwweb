import { 
  ConsultationIcon, 
  CustomizationIcon, 
  IntegrationsIcon,
  ImplementationIcon,
  MigrationIcon,
  SupportIcon
} from "@/assets/svg/ServiceIcons";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Services() {
  const { t, language } = useLanguage();
  
  const services = [
    {
      icon: ConsultationIcon,
      title: language === 'en' ? "Odoo Consultation" : "استشارات أودو",
      description: language === 'en' 
        ? "Expert Odoo guidance tailored to Saudi business requirements and regulations."
        : "خبرة متخصصة في أودو مصممة لتلبية متطلبات ولوائح الأعمال السعودية.",
      colorClass: "bg-primary/10 text-primary"
    },
    {
      icon: CustomizationIcon,
      title: language === 'en' ? "Odoo Customization" : "تخصيص أودو",
      description: language === 'en'
        ? "Tailored Odoo modules and features to match your unique business processes."
        : "وحدات وميزات أودو مخصصة لتتناسب مع عمليات عملك الفريدة.",
      colorClass: "bg-secondary/10 text-secondary"
    },
    {
      icon: IntegrationsIcon,
      title: language === 'en' ? "ZATCA Integration" : "تكامل هيئة الزكاة والضريبة والجمارك",
      description: language === 'en'
        ? "Compliant e-invoicing solutions with ZATCA-approved Odoo implementation."
        : "حلول فوترة إلكترونية متوافقة مع تنفيذ أودو المعتمد من هيئة الزكاة والضريبة والجمارك.",
      colorClass: "bg-accent/10 text-accent"
    },
    {
      icon: ImplementationIcon,
      title: language === 'en' ? "Odoo Implementation" : "تنفيذ أودو",
      description: language === 'en'
        ? "Full-scale Odoo ERP deployment with Arabic and English interfaces."
        : "نشر نظام أودو ERP بالكامل مع واجهات باللغتين العربية والإنجليزية.",
      colorClass: "bg-primary/10 text-primary"
    },
    {
      icon: MigrationIcon,
      title: language === 'en' ? "Data Migration" : "ترحيل البيانات",
      description: language === 'en'
        ? "Smooth transition from legacy systems to Odoo with data integrity guaranteed."
        : "انتقال سلس من الأنظمة القديمة إلى أودو مع ضمان سلامة البيانات.",
      colorClass: "bg-secondary/10 text-secondary"
    },
    {
      icon: SupportIcon,
      title: language === 'en' ? "Local Support" : "دعم محلي",
      description: language === 'en'
        ? "Multilingual support from our offices in Dammam, Riyadh, and Jeddah."
        : "دعم متعدد اللغات من مكاتبنا في الدمام والرياض وجدة.",
      colorClass: "bg-accent/10 text-accent"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-[#000000] mb-4">
            {language === 'en' ? 'Odoo ERP Services in Saudi Arabia' : 'خدمات أودو ERP في المملكة العربية السعودية'}
          </h2>
          <p className="text-neutral-800 max-w-2xl mx-auto">
            {language === 'en' 
              ? 'As a Certified Odoo Silver Partner, we offer comprehensive ERP solutions tailored specifically for Saudi businesses with local regulations and requirements in mind.'
              : 'بصفتنا شريك أودو الفضي المعتمد، نقدم حلول ERP شاملة مصممة خصيصًا للشركات السعودية مع مراعاة اللوائح والمتطلبات المحلية.'
            }
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-md hover:shadow-xl p-6 card-hover"
            >
              <div className={`w-14 h-14 ${service.colorClass} rounded-full flex items-center justify-center mb-5`}>
                <service.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-black text-[#000000] mb-3">{service.title}</h3>
              <p className="text-neutral-800">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

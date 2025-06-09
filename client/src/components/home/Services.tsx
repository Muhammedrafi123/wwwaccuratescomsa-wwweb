import { 
  ConsultationIcon, 
  CustomizationIcon, 
  IntegrationsIcon,
  ImplementationIcon,
  MigrationIcon,
  SupportIcon
} from "@/assets/svg/ServiceIcons";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Services() {
  const { t, language } = useLanguage();
  
  const services = [
    {
      icon: ConsultationIcon,
      title: language === 'en' ? "Odoo Consultation" : "استشارات أودو",
      description: language === 'en' 
        ? "Expert Odoo guidance tailored to Saudi business requirements and regulations."
        : "خبرة متخصصة في أودو مصممة لتلبية متطلبات ولوائح الأعمال السعودية.",
      colorClass: "bg-primary/10 text-primary",
      url: "/services/odoo-consultation"
    },
    {
      icon: ConsultationIcon,
      title: language === 'en' ? "Gap Analysis" : "تحليل الفجوات",
      description: language === 'en'
        ? "Comprehensive assessment of your needs and how Odoo can address them effectively."
        : "تقييم شامل لاحتياجاتك وكيف يمكن لأودو تلبيتها بفعالية.",
      colorClass: "bg-accent/10 text-accent",
      url: "/services/odoo-gap-analysis"
    },
    {
      icon: CustomizationIcon,
      title: language === 'en' ? "Odoo Customization" : "تخصيص أودو",
      description: language === 'en'
        ? "Tailored Odoo modules and features to match your unique business processes."
        : "وحدات وميزات أودو مخصصة لتتناسب مع عمليات عملك الفريدة.",
      colorClass: "bg-secondary/10 text-secondary",
      url: "/services/odoo-customization"
    },
    {
      icon: IntegrationsIcon,
      title: language === 'en' ? "Odoo Integration" : "تكامل أودو",
      description: language === 'en'
        ? "Seamless integration with existing systems, ZATCA, and third-party applications."
        : "تكامل سلس مع الأنظمة الحالية، هيئة الزكاة والضريبة والجمارك، والتطبيقات الخارجية.",
      colorClass: "bg-accent/10 text-accent",
      url: "/services/odoo-integration"
    },
    {
      icon: ImplementationIcon,
      title: language === 'en' ? "Odoo Implementation" : "تنفيذ أودو",
      description: language === 'en'
        ? "Full-scale Odoo ERP deployment with Arabic and English interfaces."
        : "نشر نظام أودو ERP بالكامل مع واجهات باللغتين العربية والإنجليزية.",
      colorClass: "bg-primary/10 text-primary",
      url: "/services/odoo-implementation"
    },
    {
      icon: MigrationIcon,
      title: language === 'en' ? "Odoo Migration" : "ترحيل البيانات",
      description: language === 'en'
        ? "Smooth transition from legacy systems to Odoo with data integrity guaranteed."
        : "انتقال سلس من الأنظمة القديمة إلى أودو مع ضمان سلامة البيانات.",
      colorClass: "bg-secondary/10 text-secondary",
      url: "/services/odoo-migration"
    },
    {
      icon: SupportIcon,
      title: language === 'en' ? "Odoo Training" : "تدريب أودو",
      description: language === 'en'
        ? "Comprehensive Odoo training programs for users and administrators in Arabic and English."
        : "برامج تدريب شاملة على أودو للمستخدمين والمديرين باللغتين العربية والإنجليزية.",
      colorClass: "bg-accent/10 text-accent",
      url: "/services/odoo-training-support"
    },
    {
      icon: SupportIcon,
      title: language === 'en' ? "Odoo Support" : "دعم أودو",
      description: language === 'en'
        ? "24/7 multilingual technical support and maintenance for your Odoo system."
        : "دعم فني ومتابعة متعددة اللغات على مدار الساعة لنظام أودو الخاص بك.",
      colorClass: "bg-primary/10 text-primary",
      url: "/services/odoo-training-support"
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
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-md hover:shadow-xl p-4 card-hover flex flex-col"
            >
              <div className={`w-12 h-12 ${service.colorClass} rounded-full flex items-center justify-center mb-3`}>
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-black text-[#000000] mb-2">{service.title}</h3>
              <p className="text-neutral-800 mb-3 text-sm">{service.description}</p>
              <div className="mt-auto">
                <Button asChild variant="outline" size="sm" className="rounded-full border-primary text-primary hover:bg-primary/5">
                  <Link href={service.url}>
                    {language === 'en' ? 'Learn More' : 'اقرأ المزيد'}
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

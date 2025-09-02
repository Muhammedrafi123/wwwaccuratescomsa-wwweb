import {
  PartnerIcon,
  BusinessFocusIcon,
  ExperienceIcon,
  CustomerSatisfactionIcon,
  CustomersIcon
} from "@/assets/svg/ServiceIcons";
import { useLanguage } from "@/contexts/LanguageContext";

export default function WhyChooseUs() {
  const { language, t } = useLanguage();
  
  const reasons = [
    {
      icon: PartnerIcon,
      title: language === 'en' ? "Official Odoo Partner" : "شريك أودو الرسمي",
      description: language === 'en' 
        ? "As an official Odoo Partner in Saudi Arabia, we deliver official, endorsed solutions with direct Odoo support access."
        : "بصفتنا شريك أودو الرسمي في المملكة العربية السعودية، نقدم حلولًا رسمية ومعتمدة مع وصول مباشر لدعم أودو."
    },
    {
      icon: ExperienceIcon,
      title: language === 'en' ? "12+ Years Odoo Expertise" : "+12 سنة من الخبرة في أودو",
      description: language === 'en'
        ? "Our team brings over 12 years of specialized Odoo implementation experience to every project in Saudi Arabia."
        : "يجلب فريقنا أكثر من 12 عامًا من خبرة تنفيذ أودو المتخصصة لكل مشروع في المملكة العربية السعودية."
    },
    {
      icon: CustomersIcon,
      title: language === 'en' ? "100+ Successful Odoo Projects" : "+100 مشروع أودو ناجح",
      description: language === 'en'
        ? "We've successfully implemented over 100 Odoo projects nationwide, serving businesses of all sizes across various industries in Saudi Arabia."
        : "لقد نفذنا بنجاح أكثر من 100 مشروع أودو على مستوى البلاد، خدمة الشركات من جميع الأحجام عبر مختلف الصناعات في المملكة العربية السعودية."
    },
    {
      icon: CustomerSatisfactionIcon,
      title: language === 'en' ? "Local Saudi Presence" : "حضور محلي سعودي",
      description: language === 'en'
        ? "With offices and teams based in Saudi Arabia, we provide hands-on support and understand local business culture and requirements."
        : "مع مكاتب وفرق مقرها في المملكة العربية السعودية، نقدم دعمًا عمليًا ونفهم ثقافة الأعمال المحلية والمتطلبات."
    },
    {
      icon: CustomerSatisfactionIcon,
      title: language === 'en' ? "100% Client Retention Rate" : "معدل الاحتفاظ بالعملاء 100%",
      description: language === 'en'
        ? "Our commitment to excellence has resulted in 100% client retention - every single client continues to rely on our Odoo expertise and support."
        : "التزامنا بالتميز أدى إلى الاحتفاظ بنسبة 100% من العملاء - كل عميل واحد يواصل الاعتماد على خبرتنا ودعمنا في أودو."
    },
    {
      icon: BusinessFocusIcon,
      title: language === 'en' ? "Trusted by Industry Leaders" : "موثوق به من قبل قادة الصناعة",
      description: language === 'en'
        ? "Major Saudi businesses and organizations rely on our Odoo expertise for their mission-critical ERP implementation needs."
        : "تعتمد الشركات والمؤسسات السعودية الكبرى على خبرتنا في أودو لتلبية احتياجات تنفيذ نظام تخطيط موارد المؤسسات الحاسمة."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-[#000000] mb-4">
            {language === 'en' 
              ? "Why Choose Saudi Arabia's Trusted Odoo Partner?" 
              : "لماذا تختار شريك أودو الموثوق به في المملكة العربية السعودية؟"}
          </h2>
          <p className="text-neutral-800 max-w-2xl mx-auto">
            {language === 'en'
              ? "As an Official Odoo Partner in Saudi Arabia, we provide expert ERP solutions designed for local business requirements with official Odoo certification."
              : "بصفتنا شريك أودو الرسمي في المملكة العربية السعودية، نقدم حلول ERP متخصصة مصممة لمتطلبات الأعمال المحلية مع شهادة أودو الرسمية."
            }
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const isRetentionCard = reason.title.includes('100%') || reason.title.includes('الاحتفاظ');
            return (
              <div key={index} className={`${isRetentionCard ? 'bg-primary/5 border-2 border-primary/20 shadow-lg' : 'bg-white shadow-md'} rounded-xl p-6`}>
                <div className={`flex items-start mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-10 h-10 ${isRetentionCard ? 'bg-primary/20' : 'bg-green-100'} rounded-full flex items-center justify-center flex-shrink-0 ${language === 'ar' ? 'mr-0 ml-4' : 'mr-4'}`}>
                    <reason.icon className={`h-5 w-5 ${isRetentionCard ? 'text-primary' : 'text-primary'}`} />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className={`${isRetentionCard ? 'text-xl' : 'text-lg'} font-black text-[#000000] mb-2`}>{reason.title}</h3>
                    <p className="text-neutral-800">{reason.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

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
      title: language === 'en' ? "Certified Odoo Silver Partner" : "شريك أودو الفضي المعتمد",
      description: language === 'en' 
        ? "As a certified Odoo Silver Partner in Saudi Arabia, we deliver official, endorsed solutions with direct Odoo support access."
        : "بصفتنا شريك أودو الفضي المعتمد في المملكة العربية السعودية، نقدم حلولًا رسمية ومعتمدة مع وصول مباشر لدعم أودو."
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
      title: language === 'en' ? "ZATCA-Compliant Odoo Solutions" : "حلول أودو المتوافقة مع هيئة الزكاة والضريبة والجمارك",
      description: language === 'en'
        ? "We are leaders in delivering ZATCA-compliant Odoo e-invoicing solutions with full Saudi tax authority approval."
        : "نحن رواد في تقديم حلول الفوترة الإلكترونية لأودو المتوافقة مع هيئة الزكاة والضريبة والجمارك مع موافقة كاملة من السلطة الضريبية السعودية."
    },
    {
      icon: CustomersIcon,
      title: language === 'en' ? "Multilingual Odoo Support" : "دعم أودو متعدد اللغات",
      description: language === 'en'
        ? "Our Arabic and English-speaking Odoo consultants provide seamless technical support and training across Saudi Arabia."
        : "يقدم مستشارو أودو لدينا الناطقون باللغتين العربية والإنجليزية دعمًا فنيًا سلسًا وتدريبًا في جميع أنحاء المملكة العربية السعودية."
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
              ? "As a Certified Odoo Silver Partner in Saudi Arabia, we provide expert ERP solutions tailored to local business requirements with official Odoo certification."
              : "بصفتنا شريك أودو الفضي المعتمد في المملكة العربية السعودية، نقدم حلول ERP متخصصة مصممة لمتطلبات الأعمال المحلية مع شهادة أودو الرسمية."
            }
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md p-6">
              <div className={`flex items-start mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 ${language === 'ar' ? 'mr-0 ml-4' : 'mr-4'}`}>
                  <reason.icon className="h-5 w-5 text-primary" />
                </div>
                <div className={language === 'ar' ? 'text-right' : ''}>
                  <h3 className="text-lg font-black text-[#000000] mb-2">{reason.title}</h3>
                  <p className="text-neutral-800">{reason.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

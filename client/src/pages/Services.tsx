import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  ConsultationIcon, 
  CustomizationIcon, 
  IntegrationsIcon,
  ImplementationIcon,
  MigrationIcon,
  SupportIcon
} from "@/assets/svg/ServiceIcons";
import { FileText, Building2 } from "lucide-react";
import BlobShape from "@/assets/svg/BlobShape";
import AramcoAribaIntegration from "@/assets/svg/AramcoAribaIntegration";
import ZatcaEInvoicing from "@/assets/svg/ZatcaEInvoicing";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { Language } from "@/contexts/LanguageContext";
import { useHreflang } from "@/hooks/useHreflang";

interface ServiceItem {
  id: string;
  icon: any;
  title: string;
  description: string;
}

const getServicesData = (language: Language): ServiceItem[] => [
  {
    id: "consultation",
    icon: ConsultationIcon,
    title: language === 'ar' ? "استشارات أودو" : "Odoo Consultation",
    description: language === 'ar' 
      ? "غير متأكد من كيفية البدء مع أودو؟ نحن هنا للمساعدة! يأخذ خبراؤنا الوقت الكافي لفهم عملك، وضمان انتقال سلس وفعال. من خلال استشارة أودو المجانية، سنرشدك خلال العملية، ونساعدك في تخطيط وتنفيذ أودو بطريقة تناسب متطلباتك المحددة."
      : "Not sure how to start with Odoo? We're here to help! Our experts take the time to understand your business, ensuring a smooth and efficient transition. With our free Odoo Consultation, we'll guide you through the process, helping you plan and implement Odoo in a way that best fits your specific requirements."
  },
  {
    id: "gap-analysis",
    icon: CustomizationIcon,
    title: language === 'ar' ? "تحليل الفجوة أودو" : "Odoo Gap Analysis",
    description: language === 'ar'
      ? "اكتشف فرص التحسين مع خدمات تحليل الفجوة الشاملة لأودو. يقوم فريقنا بتقييم إعدادك الحالي بدقة، وتحديد أوجه القصور، وتقديم رؤى قابلة للتنفيذ لسد الفجوات. نقوم بتحسين نظام أودو الخاص بك لتحقيق أداء ذروة، مما يضمن أنه يعمل بالضبط كما يتطلب عملك."
      : "Uncover opportunities for improvement with our comprehensive Odoo Gap Analysis services. Our team meticulously evaluates your current setup, identifies inefficiencies, and provides actionable insights to bridge the gaps. We optimize your Odoo system for peak performance, ensuring it operates exactly as your business requires."
  },
  {
    id: "customization",
    icon: CustomizationIcon,
    title: language === 'ar' ? "تخصيص أودو" : "Odoo Customization",
    description: language === 'ar'
      ? "أطلق العنان للإمكانات الكاملة لنظام أودو للتخطيط موارد المؤسسات من خلال خدمات التخصيص لدينا. في أكيوريت، نقوم بتخصيص أودو خصيصًا لتلبية احتياجات عملك الفريدة، مما يمكنك من تبسيط العمليات وزيادة الكفاءة وتعزيز الإنتاجية."
      : "Unlock the full potential of Odoo ERP with our customization services. At Accurates, we tailor Odoo specifically to meet your unique business needs, enabling you to streamline operations, maximize efficiency, and boost productivity."
  },
  {
    id: "implementation",
    icon: ImplementationIcon,
    title: language === 'ar' ? "تنفيذ نظام أودو للتخطيط موارد المؤسسات" : "Odoo ERP Implementation",
    description: language === 'ar'
      ? "استمتع بتنفيذ سلس لنظام أودو للتخطيط موارد المؤسسات في المملكة العربية السعودية، بما في ذلك الرياض والدمام. يضمن فريقنا من الخبراء انتقالًا ناجحًا يتوافق تمامًا مع احتياجات عملك، مما يساعدك على تحسين العمليات ودفع النمو بكفاءة."
      : "Experience seamless Odoo ERP implementation in Saudi Arabia, including Riyadh and Dammam. Our expert team ensures a successful transition that aligns perfectly with your business needs, helping you optimize processes and drive growth efficiently."
  },
  {
    id: "migration",
    icon: MigrationIcon,
    title: language === 'ar' ? "ترحيل أودو" : "Odoo Migration",
    description: language === 'ar'
      ? "هل أنت مستعد للترقية؟ اجعل انتقالك إلى أودو خاليًا من المتاعب مع خدمات الترحيل المتخصصة لدينا. نقوم بنقل بياناتك بسلاسة، مما يضمن عدم انقطاع عملياتك، والحفاظ على جميع بياناتك بأقصى قدر من العناية."
      : "Ready to upgrade? Make your transition to Odoo hassle-free with our expert migration services. We seamlessly transfer your data, ensuring that your processes remain uninterrupted, and all your data is preserved with the utmost care."
  },
  {
    id: "training",
    icon: SupportIcon,
    title: language === 'ar' ? "تدريب أودو" : "Odoo Training",
    description: language === 'ar'
      ? "احصل على تدريب شامل على أودو مع خبرائنا المعتمدين. نقدم برامج تدريبية مخصصة باللغتين العربية والإنجليزية، مصممة لضمان أن فريقك يتقن استخدام نظام أودو بكفاءة وثقة تامة."
      : "Get comprehensive Odoo training with our certified experts. We offer customized training programs in both Arabic and English, designed to ensure your team masters Odoo system usage with efficiency and complete confidence."
  },
  {
    id: "support",
    icon: SupportIcon,
    title: language === 'ar' ? "دعم أودو" : "Odoo Support",
    description: language === 'ar'
      ? "اعتمد على فريق دعم أودو المخصص لدينا للحفاظ على سير عملك بسلاسة. نقدم مساعدة موثوقة على مدار الساعة وصيانة استباقية لضمان أن نظام أودو الخاص بك يعمل بأقصى كفاءة دائمًا."
      : "Count on our dedicated Odoo support team to keep your business running smoothly. We provide reliable, round-the-clock assistance and proactive maintenance to ensure your Odoo system always operates at peak efficiency."
  },
  {
    id: "integration",
    icon: IntegrationsIcon,
    title: language === 'ar' ? "تكامل أودو" : "Odoo Integration",
    description: language === 'ar'
      ? "اعتمد على فريقنا المتخصص للتكامل السلس مع أودو، المصمم لربط عملك بالأدوات التي تحتاجها للازدهار. مع الدعم المستمر والتخصيص، نضمن أن تكامل أودو يلبي أهداف عملك، ويحافظ على سلاسة وكفاءة العمليات."
      : "Rely on our expert team for seamless Odoo integration, designed to connect your business with the tools you need to thrive. With ongoing support and customization, we ensure your Odoo integration meets your business goals, keeping operations smooth and efficient."
  },
  {
    id: "aramco-ariba-integration",
    icon: Building2,
    title: language === 'ar' ? "تكامل أرامكو أريبا" : "Aramco Ariba Integration",
    description: language === 'ar'
      ? "تحقيق التكامل السلس بين نظام أودو وبوابة المشتريات أرامكو أريبا. نساعد الموردين في المملكة العربية السعودية على تبسيط عمليات التوريد، وإدارة أوامر الشراء تلقائيًا، والالتزام بمتطلبات أرامكو السعودية."
      : "Achieve seamless integration between Odoo and the Aramco Ariba procurement portal. We help Saudi suppliers streamline procurement processes, automatically manage purchase orders, and comply with Saudi Aramco requirements."
  },
  {
    id: "zatca-e-invoicing",
    icon: FileText,
    title: language === 'ar' ? "الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك" : "ZATCA E-Invoicing",
    description: language === 'ar'
      ? "امتثل لمتطلبات الفوترة الإلكترونية الصادرة عن هيئة الزكاة والضريبة والجمارك من خلال حلنا المعتمد. نساعد الشركات السعودية على تلبية متطلبات المرحلة الأولى والثانية مع فواتير PDF-A3 وXML وإختام QR وتوقيعات رقمية."
      : "Comply with ZATCA e-invoicing requirements with our certified solution. We help Saudi businesses meet Phase 1 and 2 requirements with PDF-A3 and XML invoices, QR codes, and digital signatures."
  }
];

export default function Services() {
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  const servicesData = getServicesData(language);
  
  // Schema markup for Services page - detailed service offerings
  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "provider": {
      "@type": "Organization",
      "name": "Accurate Management System",
      "url": "https://accurates.com.sa"
    },
    "serviceType": "ERP Implementation and Consulting",
    "name": "Odoo ERP Services",
    "description": "Comprehensive Odoo ERP implementation and consulting services for businesses in Saudi Arabia",
    "areaServed": {
      "@type": "Country",
      "name": "Saudi Arabia"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Odoo Services Catalog",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Odoo Consultation",
            "description": "Free consultation to understand business requirements and plan Odoo implementation strategy"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Odoo Gap Analysis",
            "description": "Comprehensive analysis to identify gaps between current processes and Odoo capabilities"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Odoo Implementation",
            "description": "Complete Odoo ERP implementation including configuration, customization, and deployment"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "ZATCA E-Invoicing Integration",
            "description": "Saudi Arabia ZATCA compliant e-invoicing integration with Odoo ERP systems"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Odoo Customization",
            "description": "Custom development and module creation to meet specific business requirements"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Odoo Migration",
            "description": "Data migration from legacy systems to Odoo ERP with minimal downtime"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Odoo Training",
            "description": "Comprehensive user training programs in English and Arabic for Odoo ERP systems"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Odoo Support",
            "description": "Round-the-clock technical support and maintenance for Odoo ERP implementations"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Aramco Ariba Integration",
            "description": "Integration between Odoo ERP and Aramco Ariba procurement platform"
          }
        }
      ]
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://accurates.com.sa"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Services",
        "item": "https://accurates.com.sa/services"
      }
    ]
  };

  const combinedServicesSchema = {
    "@context": "https://schema.org",
    "@graph": [servicesSchema, breadcrumbSchema]
  };
  
  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "خدمات أودو في المملكة العربية السعودية - أكيوريت لأنظمة الإدارة"
          : "Odoo ERP Services in Saudi Arabia - Accurate Management System"
        }
        description={language === 'ar'
          ? "استكشف خدمات أودو الشاملة من شريك أودو الفضي المعتمد: الاستشارات، التنفيذ، تكامل هيئة الزكاة والضريبة والجمارك، التخصيص، الترحيل، والدعم باللغة العربية للشركات في جميع أنحاء المملكة العربية السعودية."
          : "Explore comprehensive Odoo services from a certified Silver Partner: consultation, implementation, ZATCA integration, customization, migration, and Arabic support for businesses across Saudi Arabia."
        }
        keywords={language === 'ar'
          ? [
              "خدمات نظام الإدارة الدقيقة",
              "خدمات أودو المملكة العربية السعودية", 
              "تنفيذ أودو لتخطيط موارد المؤسسات السعودية", 
              "الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك أودو", 
              "خدمات شريك أودو الفضي",
              "استشارات أودو الرياض", 
              "استشارات أودو الدمام", 
              "استشارات أودو جدة", 
              "ترحيل أودو المملكة العربية السعودية", 
              "تدريب أودو بالعربية", 
              "دعم أودو السعودية",
              "تكامل أرامكو أريبا",
              "تخصيص تخطيط موارد المؤسسات السعودية"
            ]
          : [
              "Accurate Management System services",
              "Odoo services Saudi Arabia", 
              "Odoo ERP implementation KSA", 
              "ZATCA e-invoicing Odoo", 
              "Odoo Silver Partner services",
              "Odoo consulting Riyadh", 
              "Odoo consulting Dammam", 
              "Odoo consulting Jeddah", 
              "Odoo migration Saudi Arabia", 
              "Odoo training Arabic", 
              "Odoo support KSA",
              "Aramco Ariba integration",
              "ERP customization Saudi Arabia"
            ]
        }
        ogType="website"
        structuredData={combinedServicesSchema}
        alternateLanguages={hreflangLinks}
      />
      <main>
        <section className="relative py-16 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className="absolute top-0 right-0 -z-10 opacity-20">
            <BlobShape className="w-96 h-96 text-primary" />
          </div>
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl font-black text-[#000000] mb-8">
                {language === 'ar' 
                  ? "خدمات أودو في المملكة العربية السعودية" 
                  : "Odoo ERP Services in Saudi Arabia"
                }
              </h1>
              <p className={`text-lg mb-6 ${language === 'ar' ? 'rtl' : ''}`}>
                {language === 'ar'
                  ? "بصفتنا شريك أودو الفضي المعتمد مع أكثر من 10 سنوات من الخبرة، نقدم مجموعة كاملة من خدمات أودو في جميع أنحاء المملكة العربية السعودية، مما يساعد الشركات على تنفيذ وتخصيص وتحسين حلول أودو لتخطيط موارد المؤسسات في جميع أنحاء المملكة."
                  : "As a Certified Odoo Silver Partner with over 10 years of experience, we offer a complete range of Odoo services across Saudi Arabia, helping businesses implement, customize, and optimize their Odoo ERP solutions throughout the Kingdom."
                }
              </p>
              <div className="flex justify-center mb-6">
                <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-4 py-2 rounded-lg inline-flex items-center">
                  {language === 'ar' 
                    ? (
                      <>
                        <span className="ml-1 font-medium">شريك</span>
                        <span className="font-black text-xl mx-1">أودو</span>
                        <span className="mr-1 font-medium">الفضي المعتمد</span>
                      </>
                    ) : (
                      <>
                        <span className="mr-1 font-medium">Certified</span>
                        <span className="font-black text-xl mx-1">Odoo</span>
                        <span className="ml-1 font-medium">Silver Partner</span>
                      </>
                    )
                  }
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid gap-10">
              {servicesData.map((service, index) => (
                <div 
                  key={service.id} 
                  id={service.id}
                  className={`flex flex-col md:flex-row gap-8 p-8 rounded-xl shadow-md ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } ${language === 'ar' ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className="flex-shrink-0 w-16 h-16 md:w-24 md:h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto md:mx-0">
                    <service.icon className="w-8 h-8 md:w-12 md:h-12 text-primary" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h2 className={`text-2xl font-black text-[#000000] mb-4 text-center md:${language === 'ar' ? 'text-right' : 'text-left'}`}>{service.title}</h2>
                    <p className="mb-4">{service.description}</p>
                    {(service.id === "consultation" || service.id === "gap-analysis" || service.id === "customization" || service.id === "implementation" || service.id === "migration" || service.id === "training" || service.id === "support" || service.id === "integration" || service.id === "aramco-ariba-integration" || service.id === "zatca-e-invoicing") && (
                      <div className={`mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                        <Button asChild variant="outline" size="sm" className="rounded-full border-primary text-primary hover:bg-primary/5">
                          <Link href={`${language === 'ar' ? '/ar' : ''}/services/${
                            service.id === "consultation" ? "odoo-consultation" : 
                            service.id === "gap-analysis" ? "odoo-gap-analysis" : 
                            service.id === "customization" ? "odoo-customization" :
                            service.id === "implementation" ? "odoo-implementation" :
                            service.id === "migration" ? "odoo-migration" :
                            service.id === "training" ? "odoo-training" :
                            service.id === "support" ? "odoo-training-support" :
                            service.id === "integration" ? "odoo-integration" :
                            service.id === "aramco-ariba-integration" ? "aramco-ariba-integration" :
                            service.id === "zatca-e-invoicing" ? "zatca-e-invoicing" :
                            "odoo-integration"
                          }`}>
                            {language === 'ar' ? "تعرف على المزيد" : "Learn More"}
                          </Link>
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="zatca" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] mb-8 text-center">
              {language === 'ar' ? "خدمات أودو المتخصصة للمملكة العربية السعودية" : "Specialized Odoo Services for Saudi Arabia"}
            </h2>
            <div className={`flex flex-col lg:flex-row gap-12 ${language === 'ar' ? 'lg:flex-row-reverse' : ''}`}>
              <div className="lg:w-1/3">
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <ZatcaEInvoicing className="w-full h-auto max-w-sm" />
                </div>
              </div>
              <div className="lg:w-2/3">
                <h3 className={`text-2xl font-black text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "حل الفوترة الإلكترونية المتوافق مع هيئة الزكاة والضريبة والجمارك" : "ZATCA-Compliant E-Invoicing Solution"}
                </h3>
                <p className={`text-lg mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "تأكد من أن عملك يلبي جميع المتطلبات التنظيمية مع حل الفوترة الإلكترونية المستند إلى أودو. تم بناؤه بواسطة شركاء أودو الفضيين المعتمدين، حلنا متوافق تمامًا مع المرحلة الثانية من لوائح هيئة الزكاة والضريبة والجمارك، وهو مصمم لتبسيط عملية الفوترة الخاصة بك وضمان الامتثال الضريبي السلس للشركات في جميع أنحاء المملكة العربية السعودية."
                    : "Ensure your business meets all regulatory requirements with our Odoo-based ZATCA e-Invoicing solution. Built by Certified Odoo Silver Partners, our solution is fully compliant with Phase II of ZATCA regulations, designed to simplify your invoicing process and ensure seamless tax compliance for businesses across Saudi Arabia."
                  }
                </p>
                
                <h4 className={`text-xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "الميزات الرئيسية:" : "Key Features:"}
                </h4>
                <ul className="space-y-4 mb-8">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`${language === 'ar' ? 'ml-3 mr-0' : 'mr-3'} mt-1 bg-green-100 p-1 rounded-full`}>
                      <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h5 className="font-black">
                        {language === 'ar' ? "تكامل سلس" : "Seamless Integration"}
                      </h5>
                      <p>
                        {language === 'ar'
                          ? "تكامل بسلاسة مع أنظمة تخطيط موارد المؤسسات أو نقاط البيع الحالية، مما يقلل من الاضطرابات ويضمن التبني السريع."
                          : "Integrate seamlessly with your existing ERP or POS systems, reducing disruption and ensuring quick adoption."
                        }
                      </p>
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`${language === 'ar' ? 'ml-3 mr-0' : 'mr-3'} mt-1 bg-green-100 p-1 rounded-full`}>
                      <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h5 className="font-black">
                        {language === 'ar' ? "إنشاء رمز الاستجابة السريعة" : "QR Code Generation"}
                      </h5>
                      <p>
                        {language === 'ar'
                          ? "إنشاء رموز QR متوافقة تلقائيًا لجميع فواتيرك كما هو مطلوب من قبل لوائح هيئة الزكاة والضريبة والجمارك."
                          : "Automatically generate compliant QR codes for all your invoices as required by ZATCA regulations."
                        }
                      </p>
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`${language === 'ar' ? 'ml-3 mr-0' : 'mr-3'} mt-1 bg-green-100 p-1 rounded-full`}>
                      <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h5 className="font-black">
                        {language === 'ar' ? "توافق الفواتير بتنسيق XML" : "XML Invoice Compliance"}
                      </h5>
                      <p>
                        {language === 'ar'
                          ? "إنشاء وتخزين فواتير بتنسيق XML تتوافق تمامًا مع المواصفات الفنية لهيئة الزكاة والضريبة والجمارك."
                          : "Generate and store XML format invoices that fully comply with ZATCA technical specifications."
                        }
                      </p>
                    </div>
                  </li>
                </ul>
                <div className={`mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  <Button asChild variant="outline" size="sm" className="rounded-full border-primary text-primary hover:bg-primary/5">
                    <Link href={`${language === 'ar' ? '/ar' : ''}/services/zatca-e-invoicing`}>
                      {language === 'ar' ? "تعرف على المزيد" : "Learn More"}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="aramco-ariba" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className={`flex flex-col lg:flex-row gap-12 ${language === 'ar' ? 'lg:flex-row-reverse' : ''}`}>
              <div className="lg:w-2/3">
                <h3 className={`text-2xl font-black text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "حل تكامل أرامكو أريبا" : "Aramco Ariba Integration Solution"}
                </h3>
                <p className={`text-lg mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "تبسيط علاقتك كمورد مع أرامكو السعودية من خلال حل تكامل أودو-أريبا المتخصص لدينا. يساعد خبراؤنا الشركات على ربط نظام أودو لتخطيط موارد المؤسسات بسلاسة مع منصة أريبا من أرامكو، مما يؤدي إلى أتمتة تبادل البيانات وتحسين عمليات الشراء."
                    : "Streamline your vendor relationship with Saudi Aramco through our specialized Odoo-Ariba integration solution. Our experts help businesses seamlessly connect their Odoo ERP system with Aramco's Ariba platform, automating data exchange and improving procurement processes."
                  }
                </p>
                
                <h4 className={`text-xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "الفوائد الرئيسية:" : "Key Benefits:"}
                </h4>
                <ul className="space-y-4 mb-8">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`${language === 'ar' ? 'ml-3 mr-0' : 'mr-3'} mt-1 bg-green-100 p-1 rounded-full`}>
                      <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h5 className="font-black">
                        {language === 'ar' ? "مزامنة البيانات الآلية" : "Automated Data Synchronization"}
                      </h5>
                      <p>
                        {language === 'ar'
                          ? "القضاء على إدخال البيانات اليدوي من خلال أتمتة المزامنة بين نظام أودو الخاص بك ومنصة أريبا من أرامكو."
                          : "Eliminate manual data entry by automating the synchronization between your Odoo system and Aramco's Ariba platform."
                        }
                      </p>
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`${language === 'ar' ? 'ml-3 mr-0' : 'mr-3'} mt-1 bg-green-100 p-1 rounded-full`}>
                      <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h5 className="font-black">
                        {language === 'ar' ? "تبسيط المشتريات" : "Streamlined Procurement"}
                      </h5>
                      <p>
                        {language === 'ar'
                          ? "تحسين كفاءة المشتريات من خلال أوامر الشراء الآلية والفواتير ومعالجة المدفوعات بين الأنظمة."
                          : "Improve procurement efficiency with automated purchase orders, invoices, and payment processing between systems."
                        }
                      </p>
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`${language === 'ar' ? 'ml-3 mr-0' : 'mr-3'} mt-1 bg-green-100 p-1 rounded-full`}>
                      <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h5 className="font-black">
                        {language === 'ar' ? "دعم سير العمل المخصص" : "Custom Workflow Support"}
                      </h5>
                      <p>
                        {language === 'ar'
                          ? "سير عمل مخصص مصمم ليتماشى مع عمليات أرامكو، بما في ذلك الموافقات وإدارة المستندات."
                          : "Custom workflows tailored to align with Aramco's processes, including approvals and document management."
                        }
                      </p>
                    </div>
                  </li>
                </ul>
                <div className={`mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  <Button asChild variant="outline" size="sm" className="rounded-full border-primary text-primary hover:bg-primary/5">
                    <Link href={`${language === 'ar' ? '/ar' : ''}/services/aramco-ariba-integration`}>
                      {language === 'ar' ? "تعرف على المزيد" : "Learn More"}
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="lg:w-1/3 flex items-center justify-center">
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <AramcoAribaIntegration className="w-full h-auto max-w-sm" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary/10 to-purple-100">
          <div className="container mx-auto px-4">
            <div className={`max-w-3xl mx-auto text-center ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className="text-3xl font-black text-[#000000] mb-6">
                {language === 'ar' 
                  ? "جاهز لتحويل عملك مع أودو؟" 
                  : "Ready to Transform Your Business with Odoo?"
                }
              </h2>
              <p className="text-lg mb-8">
                {language === 'ar'
                  ? "نحن هنا لمساعدتك في كل خطوة على الطريق. تواصل مع خبراء أودو المعتمدين لدينا للحصول على استشارة مجانية."
                  : "We're here to help you every step of the way. Connect with our certified Odoo experts for a free consultation."
                }
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" className="rounded-full">
                  <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                    {language === 'ar' ? "تواصل معنا" : "Contact Us"}
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full">
                  <Link href={`${language === 'ar' ? '/ar' : ''}/services/odoo-consultation`}>
                    {language === 'ar' ? "طلب استشارة مجانية" : "Request Free Consultation"}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

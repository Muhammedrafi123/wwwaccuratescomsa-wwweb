import { CheckIcon } from "@/assets/svg/ServiceIcons";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { useHreflang } from "@/hooks/useHreflang";

export default function About() {
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  // Schema markup for About page - emphasizing expertise and credentials
  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "mainEntity": {
      "@type": "Organization",
      "name": "Accurates Management System",
      "alternateName": "Accurates",
      "description": "Certified Odoo Silver Partner in Saudi Arabia with over 10 years of experience in ERP implementation and business digital transformation",
      "url": "https://accurates.com.sa",
      "logo": "https://accurates.com.sa/assets/accurate-logo-CCMRPRCd.png",
      "foundingDate": "2014",
      "expertise": [
        "Odoo ERP Implementation",
        "Business Process Analysis", 
        "Digital Transformation",
        "ZATCA E-Invoicing Compliance",
        "Manufacturing Systems",
        "Inventory Management",
        "Financial Management",
        "Customer Relationship Management",
        "Arabic Localization"
      ],
      "hasCredential": {
        "@type": "EducationalOccupationalCredential",
        "credentialCategory": "Professional Certification",
        "name": "Odoo Silver Partner",
        "recognizedBy": {
          "@type": "Organization",
          "name": "Odoo S.A.",
          "url": "https://www.odoo.com"
        }
      },
      "location": {
        "@type": "Place",
        "address": {
          "@type": "PostalAddress",
          "addressCountry": "SA",
          "addressRegion": "Eastern Province",
          "addressLocality": "Dammam"
        }
      },
      "serviceArea": {
        "@type": "Country",
        "name": "Saudi Arabia"
      },
      "knowsLanguage": ["English", "Arabic"],
      "memberOf": {
        "@type": "Organization",
        "name": "Odoo Partner Network",
        "url": "https://www.odoo.com/partners"
      }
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
        "name": "About Us",
        "item": "https://accurates.com.sa/about"
      }
    ]
  };

  const combinedAboutSchema = {
    "@context": "https://schema.org",
    "@graph": [aboutPageSchema, breadcrumbSchema]
  };

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "عن أكيوريت لأنظمة الإدارة - شريك أودو الفضي المعتمد" 
          : "About Accurates Management System - Certified Odoo Silver Partner"
        }
        description={language === 'ar'
          ? "تعرف على أكيوريت لأنظمة الإدارة، شريك أودو الفضي المعتمد في المملكة العربية السعودية مع أكثر من 10 سنوات من الخبرة في تنفيذ أنظمة تخطيط موارد المؤسسات."
          : "Learn about Accurates Management System, a certified Odoo Silver Partner in Saudi Arabia with over 10 years of experience in ERP implementation and digital transformation."
        }
        keywords={language === 'ar'
          ? [
              "نظام الإدارة الدقيقة",
              "شريك أودو الفضي المملكة العربية السعودية", 
              "شريك أودو معتمد السعودية", 
              "خبرة تنفيذ تخطيط موارد المؤسسات",
              "مستشارو أودو الدمام", 
              "مستشارو أودو الرياض",
              "مستشارو أودو جدة", 
              "أودو متوافق مع الزكاة والضريبة والجمارك", 
              "دعم أودو بالعربية", 
              "التحول الرقمي المملكة العربية السعودية",
              "تحسين العمليات التجارية"
            ]
          : [
              "Accurates Management System",
              "Odoo Silver Partner Saudi Arabia", 
              "Odoo certified partner KSA", 
              "ERP implementation expertise",
              "Odoo consultants Dammam", 
              "Odoo consultants Riyadh",
              "Odoo consultants Jeddah", 
              "ZATCA compliant Odoo", 
              "Odoo Arabic support", 
              "Digital transformation Saudi Arabia",
              "Business process optimization"
            ]
        }
        ogType="website"
        structuredData={combinedAboutSchema}
        alternateLanguages={hreflangLinks.map(link => ({
          hrefLang: link.lang,
          href: link.url
        }))}
      />
      <main>
        <section className="relative py-16 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className="absolute top-0 right-0 -z-10 opacity-20">
            <BlobShape className="w-96 h-96 text-primary" />
          </div>
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl font-black text-[#000000] text-center mb-8">
                {language === 'ar' 
                  ? "شريك أودو الفضي الموثوق به في المملكة العربية السعودية"
                  : "Your Trusted Odoo Silver Partner in Saudi Arabia"
                }
              </h1>
              <p className={`text-lg mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "مرحبًا بك في أكيوريت لأنظمة الإدارة، شريك أودو الفضي المعتمد مع أكثر من 12 عامًا من الخبرة في خدمة الشركات في جميع أنحاء المملكة العربية السعودية. من خلال خبرتنا المتخصصة في أودو ERP، نجحنا في تنفيذ أكثر من 120 حل أودو للشركات السعودية من جميع الأحجام."
                  : "Welcome to Accurate Management System, a Certified Odoo Silver Partner with over 12 years of experience serving businesses throughout Saudi Arabia. Through our specialized Odoo ERP expertise, we've successfully implemented 120+ Odoo solutions for Saudi businesses of all sizes."
                }
              </p>
              <div className="flex justify-center my-6">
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
            <div className={`grid md:grid-cols-2 gap-10 ${language === 'ar' ? 'rtl' : ''}`}>
              <div className="bg-white p-8 rounded-xl shadow-md">
                <h2 className={`text-2xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "مهمتنا" : "Our Mission"}
                </h2>
                <p className={`mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "في أكيوريت لأنظمة الإدارة، مهمتنا هي تمكين الشركات من خلال تزويدها بالأدوات التي تحتاجها للنمو والتكيف والنجاح. نحن متخصصون في تقديم حلول إدارية مخصصة مصممة لتبسيط العمليات التجارية وتعظيم الإنتاجية."
                    : "At Accurate Management System, our mission is to empower businesses by providing them with the tools they need to grow, adapt, and succeed. We specialize in offering customized management solutions that are designed to streamline business processes and maximize productivity."
                  }
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-md">
                <h2 className={`text-2xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "رؤيتنا" : "Our Vision"}
                </h2>
                <p className={`mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "رؤيتنا هي أن نكون الشريك الرائد في أنظمة الإدارة للشركات في جميع أنحاء المملكة العربية السعودية. نحن نؤمن بإنشاء حلول برمجية لا تعمل فقط على تبسيط العمليات اليومية ولكن أيضًا تعزز الابتكار والنمو."
                    : "Our vision is to be the leading management system partner for businesses across Saudi Arabia. We believe in creating software solutions that not only simplify day-to-day operations but also foster innovation and growth."
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] text-center mb-12">
              {language === 'ar' ? "خدمات أودو لدينا في المملكة العربية السعودية" : "Our Odoo Services in Saudi Arabia"}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className={`text-xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "استشارات أودو ERP" : "Odoo ERP Consulting"}
                </h3>
                <p className={language === 'ar' ? 'text-right' : ''}>
                  {language === 'ar'
                    ? "يعمل مستشارو أودو المعتمدون لدينا معك لتقييم احتياجات عملك، وتوصية وحدات أودو المناسبة، وإرشادك خلال عملية التنفيذ بأكملها مع تخصيصات خاصة بالمملكة العربية السعودية."
                    : "Our certified Odoo consultants work with you to assess your business needs, recommend the right Odoo modules, and guide you through the entire implementation process with Saudi-specific customizations."
                  }
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className={`text-xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "تكامل أودو مع هيئة الزكاة والضريبة والجمارك" : "Odoo ZATCA Integration"}
                </h3>
                <p className={language === 'ar' ? 'text-right' : ''}>
                  {language === 'ar'
                    ? "نقدم خدمات تخصيص أودو المتوافقة تمامًا مع متطلبات هيئة الزكاة والضريبة والجمارك، مما يضمن أن نظام الفوترة الإلكترونية الخاص بك يلبي جميع متطلبات الهيئة السعودية للضرائب مع رموز QR المناسبة والتحقق من صحة XML."
                    : "We provide fully ZATCA-compliant Odoo customization services, ensuring that your e-invoicing system meets all Saudi tax authority requirements with proper QR codes and XML validation."
                  }
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className={`text-xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "دعم أودو باللغة العربية" : "Arabic Odoo Support"}
                </h3>
                <p className={language === 'ar' ? 'text-right' : ''}>
                  {language === 'ar'
                    ? "نقدم تدريبًا ثنائي اللغة (عربي/إنجليزي) على أودو ودعمًا فنيًا مستمرًا من مكتبنا المحلي في الدمام، مما يضمن حصول فريقك على أقصى قيمة من تنفيذ أودو الخاص بك."
                    : "We offer bilingual (Arabic/English) Odoo training and ongoing technical support from our local office in Dammam, ensuring your team gets maximum value from your Odoo implementation."
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] text-center mb-12">
              {language === 'ar' ? "التزامنا كشريك أودو" : "Our Odoo Partnership Commitment"}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                <div className={`${language === 'ar' ? 'ml-4' : 'mr-4'} bg-green-100 p-3 rounded-full`}>
                  <CheckIcon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-[#000000] mb-2">
                    {language === 'ar' ? "خبرة أودو الرسمية" : "Official Odoo Expertise"}
                  </h3>
                  <p>
                    {language === 'ar'
                      ? "بصفتنا شريك أودو الفضي المعتمد، نحافظ على أعلى مستويات الشهادات التقنية والتدريب المستمر مباشرة من أودو لتقديم تطبيقات متفوقة."
                      : "As a Certified Odoo Silver Partner, we maintain the highest levels of technical certification and ongoing training directly from Odoo to deliver superior implementations."
                    }
                  </p>
                </div>
              </div>
              <div className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                <div className={`${language === 'ar' ? 'ml-4' : 'mr-4'} bg-green-100 p-3 rounded-full`}>
                  <CheckIcon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-[#000000] mb-2">
                    {language === 'ar' ? "متخصصون في المملكة العربية السعودية" : "Saudi Arabia Specialists"}
                  </h3>
                  <p>
                    {language === 'ar'
                      ? "مع أكثر من 12 عامًا من خبرة تنفيذ أودو في جميع أنحاء المملكة العربية السعودية، نقدم خبرة محلية لا مثيل لها في لوائح هيئة الزكاة والضريبة والجمارك، والتعريب، ومتطلبات الأعمال السعودية."
                      : "With 12+ years of Odoo implementation experience across Saudi Arabia, we bring unparalleled local expertise in ZATCA regulations, Arabic localization, and Saudi business requirements."
                    }
                  </p>
                </div>
              </div>
              <div className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                <div className={`${language === 'ar' ? 'ml-4' : 'mr-4'} bg-green-100 p-3 rounded-full`}>
                  <CheckIcon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-[#000000] mb-2">
                    {language === 'ar' ? "شبكة دعم إقليمية" : "Regional Support Network"}
                  </h3>
                  <p>
                    {language === 'ar'
                      ? "نقدم دعمًا شاملاً لأودو مع أكثر من 10 سنوات من الخبرة ومع استشاريين وفنيين يتحدثون العربية يخدمون العملاء في جميع أنحاء المملكة."
                      : "We provide comprehensive Odoo support with over 10 years of experience and Arabic-speaking consultants and technicians serving clients throughout the Kingdom."
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50 text-center">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] mb-6">
              {language === 'ar' ? "أبرز إنجازاتنا في تنفيذ أودو" : "Our Odoo Implementation Highlights"}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-10">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl font-black text-primary mb-2">12+</div>
                <div className="text-sm text-gray-600">
                  {language === 'ar' ? "سنوات من الخبرة" : "Years of Experience"}
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl font-black text-primary mb-2">120+</div>
                <div className="text-sm text-gray-600">
                  {language === 'ar' ? "مشاريع أودو ناجحة" : "Successful Odoo Projects"}
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl font-black text-primary mb-2">15+</div>
                <div className="text-sm text-gray-600">
                  {language === 'ar' ? "محترف داخلي" : "In-house Professionals"}
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl font-black text-primary mb-2">100+</div>
                <div className="text-sm text-gray-600">
                  {language === 'ar' ? "عميل راضي" : "Happy Clients"}
                </div>
              </div>
            </div>
            <p className={`text-xl font-medium max-w-3xl mx-auto ${language === 'ar' ? 'rtl' : ''}`}>
              {language === 'ar' 
                ? "بصفتنا شريك أودو الفضي في المملكة العربية السعودية، نحن ملتزمون بتقديم حلول تخطيط موارد المؤسسات التي تدفع النمو الحقيقي للأعمال للشركات من جميع الأحجام في جميع أنحاء المملكة."
                : "As your Odoo Silver Partner in Saudi Arabia, we're committed to delivering ERP solutions that drive real business growth for companies of all sizes across the Kingdom."
              }
            </p>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary/10 to-purple-100">
          <div className="container mx-auto px-4">
            <div className={`max-w-3xl mx-auto text-center ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className="text-3xl font-black text-[#000000] mb-6">
                {language === 'ar' 
                  ? "هل أنت جاهز لتحويل عملك مع أودو؟" 
                  : "Ready to Transform Your Business with Odoo?"
                }
              </h2>
              <p className="text-lg mb-8">
                {language === 'ar'
                  ? "تواصل مع شريك أودو الفضي المعتمد الخاص بك في المملكة العربية السعودية. نحن نقدم استشارات مجانية لمساعدتك في البدء في رحلة التحول الرقمي الخاصة بك."
                  : "Connect with your certified Odoo Silver Partner in Saudi Arabia. We offer free consultations to help you get started on your digital transformation journey."
                }
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a 
                  href={`${language === 'ar' ? '/ar' : ''}/contact`}
                  className="bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 rounded-full transition duration-300"
                >
                  {language === 'ar' ? "تواصل معنا" : "Contact Us"}
                </a>
                <a 
                  href={`${language === 'ar' ? '/ar' : ''}/services/odoo-consultation`}
                  className="bg-white border border-primary text-primary hover:bg-primary/5 font-bold py-3 px-8 rounded-full transition duration-300"
                >
                  {language === 'ar' ? "طلب استشارة مجانية" : "Request Free Consultation"}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

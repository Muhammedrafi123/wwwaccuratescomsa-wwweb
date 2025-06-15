import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Locations() {
  const { language } = useLanguage();

  const locationPages = [
    {
      title: language === 'ar' ? "أودو ERP في الرياض" : "Odoo ERP in Riyadh",
      description: language === 'ar' 
        ? "مقدم رائد لحلول أودو ERP ملتزم بمساعدة الشركات في الرياض لتحسين عملياتها من خلال برامج الأعمال المتكاملة والقوية."
        : "A leading Odoo ERP solutions provider committed to helping businesses in Riyadh optimize their operations through powerful, integrated business software.",
      href: language === 'ar' ? "/ar/odoo-riyadh" : "/odoo-riyadh"
    },
    {
      title: language === 'ar' ? "استشارات أودو في الخبر" : "Odoo Consultation in Al Khobar",
      description: language === 'ar'
        ? "خدمات استشارات أودو ERP المتخصصة المصممة للشركات في الخبر والمنطقة الشرقية، مع التركيز على قطاعات النفط والغاز والتصنيع والتجزئة."
        : "Expert Odoo ERP consultation services customized for businesses in Al Khobar and the Eastern Province, with focus on oil & gas, manufacturing, and retail sectors.",
      href: language === 'ar' ? "/ar/odoo-khobar" : "/odoo-khobar"
    },
    {
      title: language === 'ar' ? "خدمات أودو في الدمام" : "Odoo Services in Dammam",
      description: language === 'ar'
        ? "خدمات استشارات أودو ERP المتخصصة لشركات اللوجستيات والتصنيع والتجارة في الدمام، مع الخبرة في عمليات الموانئ والبحرية."
        : "Specialized Odoo ERP consultation services for Dammam's logistics, manufacturing, and trading businesses, with expertise in port and maritime operations.",
      href: language === 'ar' ? "/ar/odoo-dammam" : "/odoo-dammam"
    },
    {
      title: language === 'ar' ? "أودو للمدينة الصناعية في الجبيل" : "Odoo for Industrial City in Jubail",
      description: language === 'ar'
        ? "حلول أودو مصممة خصيصاً لشركات البتروكيماويات والتصنيع والخدمات الصناعية في المدينة الصناعية بالجبيل مع ميزات السلامة والامتثال المتخصصة."
        : "Tailored Odoo solutions for Jubail Industrial City's petrochemical, manufacturing, and industrial service companies with specialized safety and compliance features.",
      href: language === 'ar' ? "/ar/odoo-consultation-in-jubail" : "/odoo-consultation-in-jubail"
    },
    {
      title: language === 'ar' ? "خدمات أودو في جدة" : "Odoo Services in Jeddah",
      description: language === 'ar'
        ? "خدمات أودو ERP الشاملة لقطاعات التجارة والتجزئة والضيافة والشركات في جدة، محسنة لمدينة البوابة التجارية للمملكة العربية السعودية."
        : "Comprehensive Odoo ERP services for Jeddah's trading, retail, hospitality, and corporate sectors, optimized for Saudi Arabia's commercial gateway city.",
      href: language === 'ar' ? "/ar/odoo-jeddah" : "/odoo-jeddah"
    },
    {
      title: language === 'ar' ? "أودو لصناعة البترول في رأس تنورة" : "Odoo for Petroleum Industry in Ras Tanura",
      description: language === 'ar'
        ? "تطبيقات أودو المتخصصة لمصافي النفط وعمليات المحطات ومرافق البتروكيماويات في رأس تنورة مع ميزات الأمان الخاصة بالصناعة."
        : "Specialized Odoo implementations for Ras Tanura's oil refining, terminal operations, and petrochemical facilities with industry-specific security features.",
      href: language === 'ar' ? "/ar/odoo-ras-tanura" : "/odoo-ras-tanura"
    },
    {
      title: language === 'ar' ? "حلول أودو في الهفوف" : "Odoo Solutions in Hafuf",
      description: language === 'ar'
        ? "تطبيقات أودو ERP المصممة خصيصاً للشركات الزراعية والصناعات التقليدية وعمليات السياحة وشركات التجزئة في الهفوف ومنطقة الأحساء."
        : "Tailored Odoo ERP implementations for Hafuf and Al-Ahsa region's agricultural businesses, traditional industries, tourism operations, and retail companies.",
      href: language === 'ar' ? "/ar/odoo-hafuf" : "/odoo-hafuf"
    },
    {
      title: language === 'ar' ? "استشارات أودو في النعيرية" : "Odoo Consultation in Nairyah",
      description: language === 'ar'
        ? "خدمات استشارات أودو المهنية في النعيرية. يحلل استشارونا الخبراء احتياجات عملك ويقدمون حلول أودو ERP المصممة خصيصاً."
        : "Professional Odoo consultation services in Nairyah. Our expert consultants analyze your business needs and provide tailored Odoo ERP solutions.",
      href: language === 'ar' ? "/ar/odoo-nairyah" : "/odoo-nairyah"
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "خدمات أودو حسب الموقع | المملكة العربية السعودية | شركة أكيوريت للإدارة"
          : "Odoo Services by Location | Saudi Arabia | Accurate Management"
        }
        description={language === 'ar'
          ? "اكتشف خدمات أودو ERP المتخصصة عبر المدن الرئيسية في المملكة العربية السعودية بما في ذلك الرياض والدمام وجدة والنعيرية والمزيد. خبرة محلية بمعايير عالمية."
          : "Discover our specialized Odoo ERP services across major cities in Saudi Arabia including Riyadh, Dammam, Jeddah, Nairyah and more. Local expertise with global standards."
        }
        keywords={[
          "Odoo Saudi Arabia", 
          "Odoo Riyadh", 
          "Odoo Nairyah", 
          "Odoo Dammam", 
          "Odoo ERP Saudi", 
          "Odoo implementation Saudi Arabia", 
          "Odoo partner Saudi cities", 
          "Odoo consultants Saudi Arabia"
        ]}
        ogType="website"
      />
      <main>
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className="container mx-auto px-4">
            <div className={`max-w-3xl mx-auto text-center ${language === 'ar' ? 'rtl' : ''}`}>
              <h1 className={`text-4xl md:text-5xl font-black text-[#000000] mb-6 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar' 
                  ? "خدمات أودو ERP عبر المملكة العربية السعودية"
                  : "Odoo ERP Services Across Saudi Arabia"
                }
              </h1>
              <p className={`text-lg text-gray-700 mb-8 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "تقدم شركة أكيوريت حلول أودو ERP المتخصصة للشركات عبر المدن الرئيسية في المملكة العربية السعودية، مما يوفر الخبرة المحلية بالمعايير العالمية."
                  : "Accurate provides specialized Odoo ERP solutions for businesses across major cities in Saudi Arabia, delivering local expertise with global standards."
                }
              </p>
            </div>
          </div>
        </section>

        {/* Locations Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar' ? "ابحث عن خدمات أودو في مدينتك" : "Find Odoo Services in Your City"}
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "حلول أودو لدينا مصممة خصيصاً لتلبية الاحتياجات المحددة للشركات في المدن المختلفة عبر المملكة العربية السعودية."
                  : "Our Odoo solutions are tailored to meet the specific needs of businesses in different cities across Saudi Arabia."
                }
              </p>
            </div>
            
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto ${language === 'ar' ? 'rtl' : ''}`}>
              {locationPages.map((location, index) => (
                <div key={index} className="bg-gray-50 rounded-lg border border-gray-100 p-8 hover:shadow-md transition-shadow duration-300">
                  <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <MapPin className="text-primary h-6 w-6" />
                    <h3 className={`text-2xl font-bold text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                      {location.title}
                    </h3>
                  </div>
                  <p className={`text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                    {location.description}
                  </p>
                  <Button asChild>
                    <Link href={location.href}>
                      {language === 'ar' ? "استكشف الخدمات" : "Explore Services"}
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Custom Services Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className={`max-w-3xl mx-auto text-center ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar' 
                  ? "تبحث عن خدمات أودو في موقع آخر؟"
                  : "Looking for Odoo Services in Another Location?"
                }
              </h2>
              <p className={`text-lg text-gray-700 mb-8 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "نحن نخدم الشركات عبر المملكة العربية السعودية. إذا لم تر مدينتك مدرجة، اتصل بنا للحصول على حلول أودو مخصصة لموقعك."
                  : "We serve businesses across Saudi Arabia. If you don't see your city listed, contact us for customized Odoo solutions for your location."
                }
              </p>
              <Button asChild size="lg">
                <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                  {language === 'ar' ? "اتصل بفريقنا" : "Contact Our Team"}
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
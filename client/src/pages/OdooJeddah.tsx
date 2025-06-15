import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  ArrowRight, 
  CheckCircle2,
  Building2,
  Ship,
  Store,
  ShieldCheck,
  Trophy,
  Users,
  Calendar,
  Blocks,
  ChevronDown,
  Globe,
  Hotel,
  BarChart,
  Wallet
} from "lucide-react";

export default function OdooJeddah() {
  const { language } = useLanguage();
  const consultationServices = [
    {
      id: 1,
      title: language === 'ar' ? "حلول أعمال الاستيراد والتصدير" : "Import/Export Business Solutions",
      description: language === 'ar'
        ? "استشارات أودو المتخصصة لشركات التجارة في جدة الاستفادة من موقع المدينة كبوابة التجارة الأساسية للمملكة العربية السعودية."
        : "Specialized Odoo consultation for Jeddah's trading companies leveraging the city's position as Saudi Arabia's primary trade gateway.",
      icon: <Globe className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "تحسين عمليات التجارة الدولية",
        "أتمتة الجمارك والامتثال",
        "التعامل مع العملات المتعددة والضرائب الدولية"
      ] : [
        "International trade operations optimization",
        "Customs and compliance automation",
        "Multi-currency and international tax handling"
      ]
    },
    {
      id: 2,
      title: language === 'ar' ? "تخطيط موارد المؤسسات للتجزئة والضيافة" : "Retail & Hospitality ERP",
      description: language === 'ar'
        ? "حلول أودو المخصصة لقطاعات التجزئة والضيافة النابضة بالحياة في جدة، دعماً لموقع المدينة كمركز تجاري."
        : "Tailored Odoo solutions for Jeddah's vibrant retail and hospitality sectors, supporting the city's position as a commercial hub.",
      icon: <Hotel className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "نقاط بيع متكاملة للتجزئة والضيافة",
        "إدارة أعمال الزوار والسياحة",
        "إدارة المخزون متعدد المواقع"
      ] : [
        "Integrated POS for retail and hospitality",
        "Visitor and tourism business management",
        "Multi-location inventory management"
      ]
    },
    {
      id: 3,
      title: language === 'ar' ? "تكامل ذكاء الأعمال" : "Business Intelligence Integration",
      description: language === 'ar'
        ? "حلول التحليلات والتقارير المحسنة لتوفير رؤى قابلة للتنفيذ للشركات في جدة من بياناتها التشغيلية."
        : "Enhanced analytics and reporting solutions to give Jeddah businesses actionable insights from their operational data.",
      icon: <BarChart className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "لوحات معلومات مؤشرات الأداء الرئيسية المخصصة لأسواق جدة",
        "التحليلات التنبؤية للشركات الموسمية",
        "مراقبة أداء الأعمال في الوقت الفعلي"
      ] : [
        "Custom KPI dashboards for Jeddah markets",
        "Predictive analytics for seasonal businesses",
        "Real-time business performance monitoring"
      ]
    },
    {
      id: 4,
      title: language === 'ar' ? "حلول الخدمات المالية" : "Financial Services Solutions",
      description: language === 'ar'
        ? "تطبيقات أودو المتخصصة لمقدمي الخدمات المالية وشركات الاستثمار وأقسام التمويل الشركات في جدة."
        : "Specialized Odoo implementations for Jeddah's financial service providers, investment firms, and corporate finance departments.",
      icon: <Wallet className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "أتمتة الامتثال التنظيمي",
        "توحيد المالية متعدد الكيانات",
        "إدارة علاقات المستثمرين"
      ] : [
        "Regulatory compliance automation",
        "Multi-entity financial consolidation",
        "Investor relationship management"
      ]
    }
  ];
  
  const benefits = [
    {
      title: language === 'ar' ? "خبرة المركز التجاري" : "Commercial Hub Expertise",
      description: language === 'ar'
        ? "يفهم مستشارونا المشهد التجاري الفريد لجدة كعاصمة تجارية لغرب المملكة العربية السعودية."
        : "Our consultants understand the unique business landscape of Jeddah as the commercial capital of western Saudi Arabia.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "التركيز على التجارة الدولية" : "International Trade Focus",
      description: language === 'ar'
        ? "معرفة متخصصة في الأنظمة التي تدعم عمليات التجارة الدولية المركزية لاقتصاد جدة."
        : "Specialized knowledge in systems that support international trade operations central to Jeddah's economy.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "دعم الضيافة والسياحة" : "Hospitality & Tourism Support",
      description: language === 'ar'
        ? "حلول محسنة للشركات التي تخدم دور جدة كمدينة بوابة للحج والعمرة والسياحة."
        : "Solutions optimized for businesses serving Jeddah's role as a gateway city for Hajj, Umrah, and tourism.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "التطبيق متعدد اللغات" : "Multilingual Implementation",
      description: language === 'ar'
        ? "تطبيق ثنائي اللغة بالكامل يدعم مجتمع الأعمال الدولي المتنوع في جدة."
        : "Fully bilingual implementation supporting Jeddah's diverse international business community.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    }
  ];
  
  const industries = [
    {
      name: language === 'ar' ? "تجارة الاستيراد والتصدير" : "Import & Export Trading",
      description: language === 'ar'
        ? "حلول محسنة لشركات التجارة الاستفادة من ميناء جدة الإسلامي ومطار الملك عبدالعزيز الدولي."
        : "Optimized solutions for trading companies leveraging Jeddah Islamic Port and King Abdulaziz International Airport.",
      icon: <Ship className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "التجزئة والتجارة الإلكترونية" : "Retail & E-commerce",
      description: language === 'ar'
        ? "حلول متكاملة لقطاع التجزئة الواسع في جدة، من الأسواق التقليدية إلى مراكز التسوق الحديثة."
        : "Integrated solutions for Jeddah's extensive retail sector, from traditional souks to modern shopping centers.",
      icon: <Store className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "الضيافة والسياحة" : "Hospitality & Tourism",
      description: language === 'ar'
        ? "تطبيقات تخطيط موارد المؤسسات المتخصصة للفنادق ومنظمي الرحلات وشركات الضيافة التي تخدم زوار جدة."
        : "Specialized ERP implementations for hotels, tour operators, and hospitality businesses serving Jeddah's visitors.",
      icon: <Hotel className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "الشركات والخدمات المالية" : "Corporate & Financial Services",
      description: language === 'ar'
        ? "حلول مخصصة للمقرات الرئيسية للشركات والمؤسسات المالية ومقدمي الخدمات التجارية في جدة."
        : "Tailored solutions for Jeddah's corporate headquarters, financial institutions, and business service providers.",
      icon: <Building2 className="h-6 w-6 text-primary" />
    }
  ];
  
  const statistics = [
    {
      value: "100+",
      label: language === 'ar' ? "تطبيقات أودو" : "Odoo Implementations",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      value: "12+",
      label: language === 'ar' ? "سنوات كشريك أودو" : "Years as Odoo Partner",
      icon: <Calendar className="h-6 w-6 text-primary" />
    },
    {
      value: "100+",
      label: language === 'ar' ? "عملاء راضون" : "Happy Clients",
      icon: <Users className="h-6 w-6 text-primary" />
    },
    {
      value: "15+",
      label: language === 'ar' ? "خبراء أودو معتمدون" : "Certified Odoo Experts",
      icon: <ShieldCheck className="h-6 w-6 text-primary" />
    }
  ];
  
  const cities = [
    { name: "Riyadh", href: "/locations/odoo-riyadh" },
    { name: "Al Khobar", href: "/locations/odoo-khobar" },
    { name: "Dammam", href: "/locations/odoo-dammam" },
    { name: "Jubail", href: "/locations/odoo-jubail" },
    { name: "Ras Tanura", href: "/locations/odoo-ras-tanura" },
    { name: "Hafuf", href: "/locations/odoo-hafuf" },
    { name: "Nairyah", href: "/locations/odoo-nairyah" }
  ];
  
  const faqs = [
    {
      question: language === 'ar'
        ? "كيف يتعامل نهج استشارات أودو لديكم مع الاحتياجات الفريدة لشركات الاستيراد والتصدير في جدة؟"
        : "How does your Odoo consultation approach address the unique needs of Jeddah's import/export businesses?",
      answer: language === 'ar'
        ? "نهجنا لشركات الاستيراد والتصدير في جدة يدمج ميزات متخصصة تتعامل مع التحديات الفريدة للعمل من خلال ميناء جدة الإسلامي ومطار الملك عبدالعزيز الدولي. نركز على تطبيق إدارة شاملة لوثائق الجمارك وتتبع الشحن الدولي وقدرات التعامل مع العملات المتعددة ضمن أودو. يتمتع مستشارونا في جدة بخبرة مباشرة مع إجراءات الجمارك المحلية ومتطلبات الوثائق. نقوم بتكوين أودو لتبسيط التفاعل مع سلطات الجمارك ووكلاء الشحن المخصصين لموانئ الدخول في جدة. بالإضافة إلى ذلك، ننفذ فحوصات الامتثال التجاري وميزات إدارة الشركاء التجاريين الدوليين المصممة خصيصاً للنظام البيئي للتجارة الدولية الذي يحدد اقتصاد جدة."
        : "Our approach for Jeddah's import/export businesses incorporates specialized features that address the unique challenges of operating through Jeddah Islamic Port and King Abdulaziz International Airport. We focus on implementing comprehensive customs documentation management, international shipping tracking, and multi-currency handling capabilities within Odoo. Our consultants in Jeddah have direct experience with the local customs procedures and documentation requirements. We configure Odoo to streamline interactions with customs authorities and shipping agents specific to Jeddah's ports of entry. Additionally, we implement trade compliance checks and international business partner management features tailored to the international trade ecosystem that defines Jeddah's economy."
    },
    {
      question: language === 'ar'
        ? "هل يمكنكم دعم الطبيعة الموسمية للعديد من الشركات في جدة المرتبطة بالحج والعمرة؟"
        : "Can you support the seasonal nature of many Jeddah businesses related to Hajj and Umrah?",
      answer: language === 'ar'
        ? "بالتأكيد. لقد طورنا تكوينات أودو متخصصة للشركات في جدة التي تواجه تقلبات موسمية كبيرة بسبب مواسم الحج والعمرة والسياحة. تتضمن عملية الاستشارة لدينا تحليل أنماطك الموسمية التاريخية وتطبيق أدوات التنبؤ التي تساعد في الاستعداد لفترات الذروة. نقوم بتكوين أودو للتعامل مع تخصيص الموارد المرن وإدارة الموظفين المؤقتين وتخطيط المخزون القابل للتوسع. بالنسبة لمقدمي الضيافة والخدمات، ننفذ ميزات إدارة السعة التي تحسن العمليات خلال فترات الطلب المرتفع. تتضمن حلولنا أيضاً تقارير متقدمة تقارن الأداء عبر مواسم وسنوات مختلفة، مما يوفر رؤى قيمة للتحسين المستمر لعملياتك التجارية الموسمية في جدة."
        : "Absolutely. We have developed specialized Odoo configurations for businesses in Jeddah that experience significant seasonal fluctuations due to Hajj, Umrah, and tourism seasons. Our consultation process includes analyzing your historical seasonal patterns and implementing forecasting tools that help prepare for peak periods. We configure Odoo to handle flexible resource allocation, temporary staff management, and scalable inventory planning. For hospitality and service providers, we implement capacity management features that optimize operations during high-demand periods. Our solutions also include advanced reporting that compares performance across different seasons and years, providing valuable insights for continuous improvement of your seasonal business operations in Jeddah."
    },
    {
      question: language === 'ar'
        ? "كيف تتعاملون مع المتطلبات متعددة اللغات ومتعددة الثقافات للشركات في جدة؟"
        : "How do you handle the multilingual and multicultural requirements of businesses in Jeddah?",
      answer: language === 'ar'
        ? "بالنسبة لبيئة الأعمال المتنوعة في جدة، ننفذ حلول أودو متعددة اللغات بالكامل تدعم العربية والإنجليزية ولغات إضافية حسب الحاجة. تسمح تكوينات واجهتنا للمستخدمين بالتبديل بين اللغات بسلاسة مع الحفاظ على البيانات المتسقة عبر جميع اللغات. ننفذ إنشاء الوثائق متعددة اللغات للفواتير وأوامر الشراء واتصالات العملاء. يضم فريقنا في جدة مستشارين يتقنون عدة لغات ويمكنهم تقديم التدريب والدعم باللغات الأكثر راحة لموظفيك. كما نقوم بتكوين أودو للتعامل مع الفروق الثقافية الدقيقة لممارسة الأعمال في جدة، بما في ذلك تنسيقات التاريخ المناسبة وتكامل التقويم (الهجري والميلادي) وعمليات سير العمل الحساسة ثقافياً التي تحترم العادات التجارية المحلية."
        : "For Jeddah's diverse business environment, we implement fully multilingual Odoo solutions that support Arabic, English, and additional languages as needed. Our interface configurations allow users to switch languages seamlessly while maintaining consistent data across all languages. We implement multilingual document generation for invoices, purchase orders, and customer communications. Our team in Jeddah includes consultants fluent in multiple languages who can provide training and support in the languages most comfortable for your staff. We also configure Odoo to handle the cultural nuances of doing business in Jeddah, including appropriate date formats, calendar integrations (Hijri and Gregorian), and culturally sensitive workflow processes that respect local business customs."
    },
    {
      question: language === 'ar'
        ? "هل تقدمون حلول التجزئة والتجارة الإلكترونية المتخصصة لشركات جدة؟"
        : "Do you offer specialized retail and e-commerce solutions for Jeddah businesses?",
      answer: language === 'ar'
        ? "نعم، نقدم حلول التجزئة والتجارة الإلكترونية الشاملة المصممة خصيصاً لسوق جدة. تتضمن تطبيقاتنا أنظمة نقاط البيع المتكاملة التي تعمل بسلاسة عبر المتاجر الفعلية في أحياء التسوق الرئيسية في جدة ومنصات التجارة الإلكترونية. نقوم بتكوين أودو للتعامل مع الجوانب الفريدة لبيئة التجزئة في جدة، بما في ذلك طرق الدفع المحلية الشائعة في المنطقة الغربية والتكامل مع خدمات التوصيل المحلية المفضلة وإدارة المخزون متعدد القنوات. تدعم حلول التجارة الإلكترونية لدينا واجهات عربية من اليمين إلى اليسار وإدارة المحتوى، بينما تكوينات نقاط البيع لدينا محسنة للمعاملات عالية الحجم الشائعة في مراكز التجزئة في جدة. كما ننفذ برامج ولاء العملاء المصممة خصيصاً لأنماط التسوق الملاحظة في سوق المستهلكين في جدة."
        : "Yes, we provide comprehensive retail and e-commerce solutions tailored specifically for the Jeddah market. Our implementations include integrated point-of-sale systems that work seamlessly across physical stores in Jeddah's major shopping districts and e-commerce platforms. We configure Odoo to handle the unique aspects of Jeddah's retail environment, including localized payment methods popular in the Western Province, integration with preferred local delivery services, and multichannel inventory management. Our e-commerce solutions support Arabic right-to-left interfaces and content management, while our POS configurations are optimized for the high-volume transactions common in Jeddah's retail centers. We also implement customer loyalty programs tailored to the shopping patterns observed in Jeddah's consumer market."
    },
    {
      question: language === 'ar'
        ? "كيف تضمنون أمان البيانات والامتثال لشركات الخدمات المالية في جدة؟"
        : "How do you ensure data security and compliance for financial service firms in Jeddah?",
      answer: language === 'ar'
        ? "بالنسبة لشركات الخدمات المالية في جدة، ننفذ أودو مع تدابير أمنية معززة تلبي المتطلبات الصارمة للقطاع. يتضمن تطبيقنا ضوابط أذونات المستخدمين المتقدمة ومسارات التدقيق الشاملة وتشفير البيانات أثناء النقل والتخزين. نضمن الامتثال للوائح مؤسسة النقد العربي السعودي (ساما) ونقوم بتكوين أودو لإنشاء تقارير الامتثال المطلوبة تلقائياً. يبقى فريقنا على اطلاع دائم بالوائح المالية المتطورة في المملكة العربية السعودية ويقدم تحديثات نظام منتظمة للحفاظ على الامتثال. ننفذ وظائف بوابات العملاء الآمنة لمقدمي الخدمات المالية ونضمن أن جميع إجراءات التعامل مع البيانات تلتزم بأفضل الممارسات لحماية البيانات المالية. بالإضافة إلى ذلك، يمكننا تكوين بيئات بيانات منفصلة عند الحاجة لمتطلبات امتثال معينة."
        : "For financial service firms in Jeddah, we implement Odoo with enhanced security measures that meet the strict requirements of the sector. Our implementation includes advanced user permission controls, comprehensive audit trails, and data encryption both in transit and at rest. We ensure compliance with Saudi Arabian Monetary Authority (SAMA) regulations and configure Odoo to generate the required compliance reports automatically. Our team stays current with evolving financial regulations in Saudi Arabia and provides regular system updates to maintain compliance. We implement secure client portal functionalities for financial service providers and ensure that all data handling procedures adhere to best practices for financial data protection. Additionally, we can configure segregated data environments when needed for particular compliance requirements."
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "استشارات أودو في جدة | خبراء تخطيط موارد المؤسسات التجارية | أكيوريت"
          : "Odoo Consultation in Jeddah | Commercial ERP Experts | Accurate"
        }
        description={language === 'ar'
          ? "خدمات استشارات أودو المتخصصة للشركات في جدة. يقدم مستشارونا الخبراء حلول تخطيط موارد المؤسسات المخصصة لقطاعات التجارة والتجزئة والضيافة والشركات في بوابة المملكة العربية السعودية التجارية."
          : "Specialized Odoo consultation services for Jeddah businesses. Our expert consultants provide tailored ERP solutions for trading, retail, hospitality, and corporate sectors in Saudi Arabia's commercial gateway."
        }
        keywords={language === 'ar'
          ? [
              "استشارات أودو جدة",
              "تخطيط موارد المؤسسات للاستيراد والتصدير جدة",
              "تخطيط موارد المؤسسات للتجزئة المنطقة الغربية",
              "أنظمة الأعمال جدة",
              "تخطيط موارد المؤسسات للضيافة جدة",
              "برمجيات شركات التجارة",
              "حلول التجارة الإلكترونية جدة",
              "تخطيط موارد المؤسسات للخدمات المالية",
              "أودو غرب المملكة العربية السعودية"
            ]
          : [
              "Odoo consultation Jeddah", 
              "Import export ERP Jeddah", 
              "Retail ERP Western Province", 
              "Jeddah business systems", 
              "Hospitality ERP Jeddah", 
              "Trading company software", 
              "E-commerce solutions Jeddah", 
              "Financial services ERP",
              "Odoo Western Saudi Arabia"
            ]
        }
        ogType="website"
      />
      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="relative py-16 md:py-20 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className="absolute top-0 right-0 -z-10 opacity-20">
            <BlobShape className="w-96 h-96 text-primary" />
          </div>
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-black text-[#000000] mb-6">
                {language === 'ar' 
                  ? "استشارات أودو في جدة"
                  : "Odoo Consultation in Jeddah"
                }
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                {language === 'ar'
                  ? "خدمات استشارات أودو المتخصصة لتخطيط موارد المؤسسات للشركات في جدة، البوابة التجارية للمملكة العربية السعودية. يقدم مستشارونا الخبراء حلولًا مخصصة لقطاعات التجارة والتجزئة والضيافة والشركات."
                  : "Specialized Odoo ERP consultation services for businesses in Jeddah, Saudi Arabia's commercial gateway. Our expert consultants provide tailored solutions for trading, retail, hospitality, and corporate sectors."
                }
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild className="rounded-full" size="lg">
                  <Link href={language === 'ar' ? "/ar/contact" : "/contact"}>
                    {language === 'ar' ? "جدولة استشارة" : "Schedule a Consultation"}
                  </Link>
                </Button>
                <Button variant="outline" asChild className="rounded-full" size="lg">
                  <Link href={language === 'ar' ? "/ar/services" : "/services"}>
                    {language === 'ar' ? "استكشاف خدماتنا" : "Explore Our Services"}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-white">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-12 ${language === 'ar' ? 'text-center' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "لماذا تختار استشارات أودو لدينا في جدة"
                  : "Why Choose Our Odoo Consultation in Jeddah"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "نقدم خدمات استشارات أودو المتخصصة المصممة خصيصاً لموقع جدة الفريد كبوابة تجارية وسياحية لغرب المملكة العربية السعودية."
                  : "We deliver specialized Odoo consultation services tailored to Jeddah's unique position as the commercial and tourism gateway of western Saudi Arabia."
                }
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-8 border border-gray-100">
                  <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <div className="bg-primary/10 rounded-full p-2">
                      {benefit.icon}
                    </div>
                    <h3 className={`font-bold text-xl text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                      {benefit.title}
                    </h3>
                  </div>
                  <p className={`text-gray-700 text-lg ${language === 'ar' ? 'text-right' : ''}`}>
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Consultation Services Section */}
        <section className="py-16 bg-gray-50">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-12 ${language === 'ar' ? 'text-center' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات استشارات أودو لدينا في جدة"
                  : "Our Odoo Consultation Services in Jeddah"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات استشارية متخصصة مصممة للمشهد التجاري المتنوع في القطاع التجاري لجدة."
                  : "Specialized consultation services designed for the diverse business landscape of Jeddah's commercial sector."
                }
              </p>
            </div>
            
            <div className="space-y-16 max-w-4xl mx-auto">
              {consultationServices.map((service) => (
                <div key={service.id} className={`bg-white rounded-xl p-8 relative overflow-hidden hover:shadow-md transition-shadow duration-300 border border-gray-100 ${language === 'ar' ? 'text-center' : 'text-center'}`}>
                  <div className="flex flex-col items-center gap-6">
                    <div className="flex-shrink-0 transform scale-125 mb-2 bg-primary/10 rounded-full p-3">
                      {service.icon}
                    </div>
                    <div>
                      <h3 className={`text-2xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                        {service.id}. {service.title}
                      </h3>
                      <p className={`text-gray-700 mb-6 text-lg max-w-2xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                        {service.description}
                      </p>
                      
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <ul className={`space-y-2 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                          {service.features.map((feature, idx) => (
                            <li key={idx} className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                              <CheckCircle2 className={`h-5 w-5 text-primary mt-0.5 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                              <span className="text-gray-700">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries Section */}
        <section className="py-16 bg-white">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-12 ${language === 'ar' ? 'text-center' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "الصناعات التي نخدمها في جدة"
                  : "Industries We Serve in Jeddah"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات استشارات أودو لدينا مصممة خصيصاً للصناعات الرئيسية التي تقود اقتصاد جدة."
                  : "Our Odoo consultation services are tailored to the key industries that drive Jeddah's economy."
                }
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {industries.map((industry, index) => (
                <div key={index} className={`bg-gray-50 rounded-lg p-8 hover:shadow-md transition-shadow duration-300 border border-gray-100 ${language === 'ar' ? 'text-center' : 'text-center'}`}>
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                    {industry.icon}
                  </div>
                  <h3 className={`font-bold text-xl text-[#000000] mb-3 ${language === 'ar' ? 'text-center' : ''}`}>
                    {industry.name}
                  </h3>
                  <p className={`text-gray-700 text-base ${language === 'ar' ? 'text-center' : ''}`}>
                    {industry.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-16 bg-gray-50">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-12 ${language === 'ar' ? 'text-center' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "شريك أودو الفضي المعتمد"
                  : "Certified Odoo Silver Partner"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "مع خبرة تزيد عن عقد في تطبيق حلول أودو ERP في المملكة العربية السعودية، يقدم فريقنا أنظمة مخصصة ومتوافقة مع هيئة الزكاة والضريبة والجمارك للشركات في جميع أنحاء المملكة."
                  : "With over a decade of experience implementing Odoo ERP solutions in Saudi Arabia, our team delivers customized, ZATCA-compliant systems for businesses across the Kingdom."
                }
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 max-w-4xl mx-auto">
              {statistics.map((stat, index) => (
                <div key={index} className={`bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 ${language === 'ar' ? 'text-center' : 'text-center'}`}>
                  <div className="flex justify-center mb-4">
                    {stat.icon}
                  </div>
                  <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</h3>
                  <p className={`text-gray-700 text-lg ${language === 'ar' ? 'text-center' : ''}`}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Other Cities Section */}
        <section className="py-16 bg-white">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-12 ${language === 'ar' ? 'text-center' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات أودو لدينا في جميع أنحاء المملكة العربية السعودية"
                  : "Our Odoo Services Throughout Saudi Arabia"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "إلى جانب جدة، نقدم خدمات استشارات أودو المتخصصة في جميع أنحاء المملكة العربية السعودية"
                  : "Beyond Jeddah, we provide expert Odoo consultation services across Saudi Arabia"
                }
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {cities.map((city, index) => (
                <Button key={index} variant="outline" asChild className="border-primary/20 hover:bg-primary/5">
                  <Link href={language === 'ar' ? `/ar${city.href}` : city.href}>
                    {language === 'ar' ? `خدمات أودو في ${city.name}` : `Odoo Services in ${city.name}`}
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-50">
          <div className={`container mx-auto px-4 max-w-5xl ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-16 ${language === 'ar' ? 'text-center' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "الأسئلة الشائعة"
                  : "Frequently Asked Questions"
                }
              </h2>
              <p className={`text-xl text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "أسئلة شائعة حول خدمات استشارات أودو لدينا في جدة"
                  : "Common questions about our Odoo consultation services in Jeddah"
                }
              </p>
            </div>
            
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                  <details className="group">
                    <summary className={`flex items-center gap-4 p-6 bg-white cursor-pointer ${language === 'ar' ? 'justify-between flex-row-reverse' : 'justify-between'}`}>
                      <h3 className={`font-semibold text-xl text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                        {faq.question}
                      </h3>
                      <span className="transition-transform duration-300 group-open:rotate-180">
                        <ChevronDown className="h-6 w-6 text-primary" />
                      </span>
                    </summary>
                    <div className="p-6 pt-2 bg-white">
                      <p className={`text-gray-600 text-lg ${language === 'ar' ? 'text-right' : ''}`}>
                        {faq.answer}
                      </p>
                    </div>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-white">
          <div className={`container mx-auto px-4 text-center ${language === 'ar' ? 'rtl' : ''}`}>
            <h2 className={`text-3xl font-black mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
              {language === 'ar'
                ? "حوّل عملك في جدة مع أودو"
                : "Transform Your Jeddah Business with Odoo"
              }
            </h2>
            <p className={`text-lg mb-8 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
              {language === 'ar'
                ? "اتصل بمستشارينا المتخصصين اليوم لمناقشة كيف يمكننا تحسين عملياتك باستخدام حلول أودو ERP المخصصة للبيئة التجارية في جدة."
                : "Contact our specialized consultants today to discuss how we can optimize your operations with tailored Odoo ERP solutions for Jeddah's commercial environment."
              }
            </p>
            <Button asChild variant="secondary" className="rounded-full" size="lg">
              <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                {language === 'ar' ? 'اتصل بنا' : 'Contact Us'}
              </Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
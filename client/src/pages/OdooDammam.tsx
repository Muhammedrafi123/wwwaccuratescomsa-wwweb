import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  ArrowRight, 
  CheckCircle2,
  Building2,
  Truck,
  Ship,
  Factory,
  ShieldCheck,
  Trophy,
  Users,
  Calendar,
  Blocks,
  ChevronDown,
  ClipboardList,
  CircleDollarSign,
  Cable,
  PieChart
} from "lucide-react";

export default function OdooDammam() {
  const { language } = useLanguage();
  const consultationServices = [
    {
      id: 1,
      title: language === 'ar' ? "تخطيط التحول الرقمي" : "Digital Transformation Planning",
      description: language === 'ar' 
        ? "تخطيط استراتيجي لتوجيه عملك في الدمام عبر تحول رقمي كامل مع أودو كمنصة تخطيط موارد المؤسسات الأساسية."
        : "Strategic planning to guide your Dammam business through a complete digital transformation with Odoo as the core ERP platform.",
      icon: <PieChart className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "تقييم النضج الرقمي",
        "تطوير خارطة طريق التحول",
        "إسقاطات عائد الاستثمار وإنشاء دراسة الجدوى"
      ] : [
        "Digital maturity assessment",
        "Transformation roadmap development",
        "ROI projections and business case creation"
      ]
    },
    {
      id: 2,
      title: language === 'ar' ? "تحسين اللوجستيات وسلسلة التوريد" : "Logistics & Supply Chain Optimization",
      description: language === 'ar'
        ? "استشارات متخصصة لقطاع اللوجستيات في الدمام لتحسين عمليات سلسلة التوريد باستخدام وحدات المخزون والمشتريات في أودو."
        : "Specialized consulting for Dammam's logistics sector to optimize supply chain operations with Odoo's inventory and procurement modules.",
      icon: <Truck className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "تقييم إدارة المستودعات",
        "تحسين عمليات المشتريات",
        "تكامل اللوجستيات عبر الحدود"
      ] : [
        "Warehouse management assessment",
        "Procurement process optimization",
        "Cross-border logistics integration"
      ]
    },
    {
      id: 3,
      title: language === 'ar' ? "تكامل الأنظمة المالية" : "Financial Systems Integration",
      description: language === 'ar'
        ? "توجيه خبير لتحسين العمليات المالية لشركات الدمام مع محاسبة أودو وحلول الخدمات المصرفية المتكاملة."
        : "Expert guidance on optimizing financial operations for Dammam businesses with Odoo Accounting and integrated banking solutions.",
      icon: <CircleDollarSign className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "الامتثال لمعايير المحاسبة السعودية",
        "تكوينات تكامل الخدمات المصرفية",
        "أتمتة التقارير المالية"
      ] : [
        "Saudi accounting standards compliance",
        "Banking integration configurations",
        "Financial reporting automation"
      ]
    },
    {
      id: 4,
      title: language === 'ar' ? "هجرة الأنظمة القديمة" : "Legacy System Migration",
      description: language === 'ar'
        ? "تخطيط شامل للهجرة من الأنظمة القديمة إلى أودو ERP للشركات في الدمام مع الحد الأدنى من التعطيل."
        : "Comprehensive planning for migrating from legacy systems to Odoo ERP for businesses in Dammam with minimal disruption.",
      icon: <Cable className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "تحليل توافق النظام",
        "استراتيجية ترحيل البيانات",
        "تخطيط الانتقال المرحلي"
      ] : [
        "System compatibility analysis",
        "Data migration strategy",
        "Phased transition planning"
      ]
    }
  ];
  
  const benefits = [
    {
      title: language === 'ar' ? "الوصول إلى مركز الأعمال الاستراتيجي" : "Strategic Business Hub Access",
      description: language === 'ar'
        ? "يمنحك مكتبنا في الدمام وصولاً مباشراً إلى مستشارين مطلعين على المشهد التجاري الفريد للمنطقة الشرقية."
        : "Our Dammam office gives you direct access to consultants familiar with the Eastern Province's unique business landscape.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "خبرة الموانئ واللوجستيات" : "Port & Logistics Expertise",
      description: language === 'ar'
        ? "معرفة متخصصة في تحسين العمليات للشركات المرتبطة بالموانئ والبنية التحتية اللوجستية في الدمام."
        : "Specialized knowledge in optimizing operations for businesses connected to Dammam's port and logistics infrastructure.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "التكامل عبر الحدود" : "Cross-Border Integration",
      description: language === 'ar'
        ? "مساعدة خبيرة في الأنظمة التي تتكامل مع دول مجلس التعاون الخليجي المجاورة، مما يجعلها ذات صلة خاصة بقرب الدمام من الحدود."
        : "Expert assistance with systems that integrate with GCC neighbors, particularly relevant for Dammam's border proximity.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "دعم الاستجابة السريعة" : "Rapid Response Support",
      description: language === 'ar'
        ? "يضمن فريقنا المقيم في الدمام دعماً سريعاً في الموقع عند الحاجة لأنظمة الأعمال الحرجة."
        : "Our Dammam-based team ensures quick on-site support when needed for critical business systems.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    }
  ];
  
  const industries = [
    {
      name: language === 'ar' ? "اللوجستيات والنقل" : "Logistics & Transportation",
      description: language === 'ar'
        ? "حلول مخصصة لوكلاء الشحن وشركات الشحن ومقدمي الخدمات اللوجستية في نظام الموانئ المزدهر في الدمام."
        : "Tailored solutions for freight forwarders, shipping companies, and logistics providers in Dammam's thriving port ecosystem.",
      icon: <Truck className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "التصنيع" : "Manufacturing",
      description: language === 'ar'
        ? "حلول تخطيط موارد المؤسسات الشاملة للمصنعين في المدن الصناعية في الدمام مع التركيز على تحسين الإنتاج ومراقبة الجودة."
        : "Comprehensive ERP solutions for manufacturers in Dammam's industrial cities focusing on production optimization and quality control.",
      icon: <Factory className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "الخدمات البحرية" : "Maritime Services",
      description: language === 'ar'
        ? "تطبيقات أودو متخصصة لوكلاء الشحن والخدمات البحرية والشركات المرتبطة بالموانئ الفريدة في الدمام."
        : "Specialized Odoo implementations for shipping agents, marine services, and port-related businesses unique to Dammam.",
      icon: <Ship className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "التجارة والتوزيع" : "Commercial & Trading",
      description: language === 'ar'
        ? "حلول مبسطة للمخزون والمبيعات والمشتريات لشركات التجارة والموزعين في الدمام."
        : "Streamlined inventory, sales, and procurement solutions for Dammam's trading companies and distributors.",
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
    { name: "Jubail", href: "/locations/odoo-jubail" },
    { name: "Jeddah", href: "/locations/odoo-jeddah" },
    { name: "Ras Tanura", href: "/locations/odoo-ras-tanura" },
    { name: "Hafuf", href: "/locations/odoo-hafuf" },
    { name: "Nairyah", href: "/locations/odoo-nairyah" }
  ];
  
  const faqs = [
    {
      question: language === 'ar' 
        ? "كيف يختلف نهج استشارات أودو الخاص بكم لشركات الدمام؟"
        : "How does your Odoo consultation approach differ for Dammam businesses?",
      answer: language === 'ar'
        ? "نهجنا لشركات الدمام مصمم خصيصاً لمعالجة موقع المدينة كمركز لوجستي وشحن رئيسي. نركز بشكل خاص على إدارة سلسلة التوريد والعمليات عبر الحدود والتكامل مع أنظمة الموانئ في استشاراتنا. يضم فريقنا مستشارين لديهم خبرة مباشرة في قطاع اللوجستيات في الدمام ويفهمون التحديات المحددة للشركات العاملة ضمن النظام البيئي للموانئ. بالإضافة إلى ذلك، نأخذ في الاعتبار التركيز الصناعي للمنطقة الشرقية ونقدم رؤى متخصصة لشركات التصنيع والتجارة المقرة في المناطق الصناعية في الدمام."
        : "Our approach for Dammam businesses is uniquely tailored to address the city's position as a major logistics and shipping hub. We place special emphasis on supply chain management, cross-border operations, and integration with port systems in our consultations. Our team includes consultants with direct experience in Dammam's logistics sector and understands the specific challenges of businesses operating within the port ecosystem. Additionally, we consider the Eastern Province's industrial focus and provide specialized insights for manufacturing and trading companies based in Dammam's industrial areas."
    },
    {
      question: language === 'ar'
        ? "هل يمكنكم المساعدة في تطبيق أودو للشركات اللوجستية في الدمام؟"
        : "Can you help with Odoo implementation for logistics companies in Dammam?",
      answer: language === 'ar'
        ? "بالتأكيد. لدينا خبرة متخصصة في تطبيق أودو للشركات اللوجستية في الدمام، مع التركيز بشكل خاص على التكامل مع أنظمة الموانئ وعمليات الجمارك والعمليات عبر الحدود. يفهم مستشارونا سير العمل الفريد لوكلاء الشحن ووكلاء الشحن وشركات النقل العاملة في ميناء الدمام وحوله. لقد طورنا تكوينات أودو مخصصة تلبي الاحتياجات المحددة مثل تتبع الحاويات وإدارة وثائق الجمارك والتكامل مع أنظمة خطوط الشحن. يمكن لفريقنا إظهار دراسات حالة ناجحة لتطبيقات مماثلة لشركات اللوجستيات في المنطقة الشرقية."
        : "Absolutely. We have specialized expertise in implementing Odoo for logistics companies in Dammam, with particular focus on integration with port systems, customs processes, and cross-border operations. Our consultants understand the unique workflows of freight forwarders, shipping agents, and transportation companies operating in and around Dammam Port. We've developed custom Odoo configurations that address specific needs like container tracking, customs documentation management, and integration with shipping line systems. Our team can demonstrate successful case studies of similar implementations for logistics businesses in the Eastern Province."
    },
    {
      question: language === 'ar'
        ? "ما هو نهجكم في ترحيل البيانات لشركات الدمام؟"
        : "What is your approach to data migration for Dammam businesses?",
      answer: language === 'ar'
        ? "للشركات في الدمام، نطبق نهجاً منهجياً لترحيل البيانات يقلل من التعطيل في العمليات اليومية. نبدأ بمراجعة شاملة للبيانات لتقييم جودة وهيكل بياناتكم الحالية. يطور فريقنا بعد ذلك استراتيجية ترحيل مرحلية تعطي الأولوية لبيانات الأعمال الحرجة مع ضمان استمرارية العمليات. لدينا خبرة خاصة في ترحيل البيانات من الأنظمة القديمة الشائعة في القطاعات الصناعية واللوجستية في الدمام. تتضمن عمليتنا خطوات تحقق متعددة وفترات تشغيل متوازية لضمان سلامة البيانات قبل التحويل الكامل. نقدم أيضاً تدريباً متخصصاً لفريقكم المقيم في الدمام على عمليات إدارة البيانات الجديدة."
        : "For Dammam businesses, we implement a methodical approach to data migration that minimizes disruption to daily operations. We begin with a comprehensive data audit to assess the quality and structure of your existing data. Our team then develops a phased migration strategy that prioritizes critical business data while ensuring operational continuity. We're particularly experienced with migrating data from legacy systems common in Dammam's industrial and logistics sectors. Our process includes multiple verification steps and parallel running periods to ensure data integrity before full cutover. We also provide specialized training for your Dammam-based team on new data management processes."
    },
    {
      question: language === 'ar'
        ? "هل تقدمون دعماً ما بعد التطبيق للشركات في الدمام؟"
        : "Do you offer post-implementation support for businesses in Dammam?",
      answer: language === 'ar'
        ? "نعم، نقدم دعماً شاملاً ما بعد التطبيق لعملائنا في الدمام. يضمن فريق الدعم المحلي لدينا المقيم في المنطقة الشرقية أوقات استجابة سريعة لأي مشاكل تنشأ. نقدم حزم دعم متنوعة مصممة لاحتياجات أعمال مختلفة، بما في ذلك ساعات دعم مخصصة وفحوصات صحة النظام المنتظمة وخدمات التحسين المستمرة. لعملائنا في الدمام، يمكننا تقديم خيارات دعم عن بُعد وفي الموقع، مع استجابة طوارئ في الموقع متاحة عند الحاجة. نجري أيضاً جلسات مراجعة منتظمة لتحديد فرص مزيد من تحسين النظام مع تطور عملكم."
        : "Yes, we provide comprehensive post-implementation support for our clients in Dammam. Our local support team based in the Eastern Province ensures quick response times for any issues that arise. We offer various support packages tailored to different business needs, including dedicated support hours, regular system health checks, and ongoing optimization services. For our Dammam clients, we can provide both remote and on-site support options, with emergency on-site response available when needed. We also conduct regular review sessions to identify opportunities for further system optimization as your business evolves."
    },
    {
      question: language === 'ar'
        ? "كيف تضمنون توافق تطبيقات أودو مع الأنظمة السعودية؟"
        : "How do you ensure Odoo implementations are compliant with Saudi regulations?",
      answer: language === 'ar'
        ? "لعملائنا في الدمام، الامتثال التنظيمي أولوية قصوى في جميع تطبيقات أودو لدينا. نحتفظ بفريق مخصص يبقى محدثاً بالأنظمة السعودية، بما في ذلك متطلبات الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك وقوانين العمل واحتياجات الامتثال الخاصة بالصناعة. تتضمن تطبيقاتنا إعدادات ضريبية مُكوَّنة مسبقاً وتنسيقات فوترة متوافقة وهياكل تقارير ضرورية. للشركات في المناطق الحرة في الدمام أو تلك المشاركة في أنشطة الاستيراد/التصدير، نطبق تكوينات خاصة للتعامل مع المتطلبات التنظيمية الفريدة لهذه العمليات. نقدم أيضاً تحديثات منتظمة عند حدوث تغييرات تنظيمية لضمان بقاء نظامكم متوافقاً."
        : "For our Dammam clients, regulatory compliance is a top priority in all our Odoo implementations. We maintain a dedicated team that stays current with Saudi regulations, including ZATCA e-invoicing requirements, labor laws, and industry-specific compliance needs. Our implementations include pre-configured tax settings, compliant invoicing formats, and necessary reporting structures. For businesses in Dammam's free zones or those engaged in import/export activities, we implement special configurations to handle the unique regulatory requirements of these operations. We also provide regular updates when regulatory changes occur to ensure your system remains compliant."
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "استشارات أودو في الدمام | خبراء تخطيط موارد المؤسسات للخدمات اللوجستية | أكيوريت"
          : "Odoo Consultation in Dammam | Logistics ERP Experts | Accurate"
        }
        description={language === 'ar'
          ? "خدمات استشارات أودو المتخصصة في الدمام. يساعد مستشارونا المتخصصون الشركات اللوجستية والتصنيعية والتجارية على تحسين العمليات من خلال حلول تخطيط موارد المؤسسات المخصصة."
          : "Expert Odoo consultation services in Dammam. Our specialized consultants help logistics, manufacturing, and trading businesses optimize operations with tailored ERP solutions."
        }
        keywords={language === 'ar'
          ? [
              "استشارات أودو الدمام",
              "تخطيط موارد المؤسسات اللوجستية الدمام",
              "حلول تخطيط موارد المؤسسات لأعمال الموانئ",
              "شريك أودو الدمام",
              "تحسين سلسلة التوريد",
              "تخطيط موارد المؤسسات للتصنيع الدمام",
              "أنظمة الأعمال البحرية",
              "تخطيط موارد المؤسسات متوافق مع هيئة الزكاة والضريبة والجمارك",
              "أودو المنطقة الشرقية"
            ]
          : [
              "Odoo consultation Dammam", 
              "Logistics ERP Dammam", 
              "Port business ERP solutions", 
              "Dammam Odoo partner", 
              "Supply chain optimization", 
              "Manufacturing ERP Dammam", 
              "Maritime business systems", 
              "ZATCA compliant ERP",
              "Odoo Eastern Province"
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
                  ? "استشارات أودو في الدمام"
                  : "Odoo Consultation in Dammam"
                }
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                {language === 'ar'
                  ? "خدمات استشارات أودو المتخصصة لتخطيط موارد المؤسسات للشركات اللوجستية والتصنيعية والتجارية في الدمام. يقدم مستشارونا المحليون حلولًا مخصصة لتحسين العمليات في المركز التجاري الرئيسي للمملكة العربية السعودية."
                  : "Specialized Odoo ERP consultation services for Dammam's logistics, manufacturing, and trading businesses. Our local consultants deliver tailored solutions to optimize operations in Saudi Arabia's key commercial hub."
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
                  ? "لماذا تختار استشارات أودو لدينا في الدمام"
                  : "Why Choose Our Odoo Consultation in Dammam"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "نقدم خدمات استشارات أودو متخصصة مصممة خصيصاً للمشهد التجاري الفريد للدمام كبوابة اللوجستيات للمملكة العربية السعودية."
                  : "We deliver specialized Odoo consultation services tailored to Dammam's unique business landscape as Saudi Arabia's logistics gateway."
                }
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-8 border border-gray-100">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-primary/10 rounded-full p-2">
                      {benefit.icon}
                    </div>
                    <h3 className="font-bold text-xl text-[#000000]">{benefit.title}</h3>
                  </div>
                  <p className="text-gray-700 text-lg">{benefit.description}</p>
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
                  ? "خدمات استشارات أودو لدينا في الدمام"
                  : "Our Odoo Consultation Services in Dammam"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات استشارية متخصصة مصممة لاحتياجات الشركات في البيئة التجارية الديناميكية للدمام."
                  : "Specialized consultation services designed for the needs of businesses in Dammam's dynamic commercial environment."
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
                  ? "الصناعات التي نخدمها في الدمام"
                  : "Industries We Serve in Dammam"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات استشارات أودو لدينا مصممة خصيصاً للصناعات الرئيسية التي تحرك اقتصاد الدمام."
                  : "Our Odoo consultation services are tailored to the key industries that drive Dammam's economy."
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
                  ? "إلى جانب الدمام، نقدم خدمات استشارات أودو المتخصصة في جميع أنحاء المملكة العربية السعودية"
                  : "Beyond Dammam, we provide expert Odoo consultation services across Saudi Arabia"
                }
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {cities.map((city, index) => (
                <Button key={index} variant="outline" asChild className="border-primary/20 hover:bg-primary/5">
                  <Link href={city.href}>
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
                  ? "أسئلة شائعة حول خدمات استشارات أودو لدينا في الدمام"
                  : "Common questions about our Odoo consultation services in Dammam"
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
                ? "حوّل عملك في الدمام مع أودو"
                : "Transform Your Dammam Business with Odoo"
              }
            </h2>
            <p className={`text-lg mb-8 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
              {language === 'ar'
                ? "اتصل بمستشارينا في الدمام اليوم لمناقشة كيف يمكننا تحسين عملياتك باستخدام حلول أودو ERP المخصصة."
                : "Contact our Dammam consultants today to discuss how we can optimize your operations with tailored Odoo ERP solutions."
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
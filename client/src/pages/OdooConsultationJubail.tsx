import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  ArrowRight, 
  CheckCircle2,
  Building2,
  Beaker,
  Factory,
  ShieldCheck,
  Trophy,
  Users,
  Calendar,
  Blocks,
  ChevronDown,
  Sparkles,
  HardHat,
  Briefcase
} from "lucide-react";

export default function OdooConsultationJubail() {
  const { language } = useLanguage();
  const consultationServices = [
    {
      id: 1,
      title: language === 'ar' ? "تقييم تخطيط موارد المؤسسات الصناعية" : "Industrial ERP Assessment",
      description: language === 'ar' 
        ? "تحليل شامل لأعمالك الصناعية في الجبيل لتحديد فرص التحسين باستخدام أودو ERP."
        : "Comprehensive analysis of your Jubail industrial business to identify optimization opportunities with Odoo ERP.",
      icon: <Factory className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "تقييم العمليات الصناعية",
        "تقييم الامتثال التنظيمي",
        "توصيات تعزيز الكفاءة"
      ] : [
        "Industrial process evaluation",
        "Regulatory compliance assessment",
        "Efficiency enhancement recommendations"
      ]
    },
    {
      id: 2,
      title: language === 'ar' ? "حلول الصناعات الكيميائية" : "Chemical Industry Solutions",
      description: language === 'ar'
        ? "تكوينات أودو المتخصصة لمصنعي المواد الكيميائية والبتروكيماويات في الجبيل."
        : "Specialized Odoo configurations for Jubail's chemical and petrochemical manufacturers.",
      icon: <Beaker className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "إدارة الإنتاج المتقطع",
        "تتبع المخزون الكيميائي",
        "عمليات مراقبة الجودة"
      ] : [
        "Batch production management",
        "Chemical inventory tracking",
        "Quality control processes"
      ]
    },
    {
      id: 3,
      title: language === 'ar' ? "تكامل السلامة والامتثال" : "Safety & Compliance Integration",
      description: language === 'ar'
        ? "مشورة خبراء حول تطبيق حلول أودو التي تحافظ على معايير السلامة والامتثال العالية المطلوبة في مدينة الجبيل الصناعية."
        : "Expert advice on implementing Odoo solutions that maintain the high safety and compliance standards required in Jubail Industrial City.",
      icon: <HardHat className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "توثيق إجراءات السلامة",
        "تتبع الامتثال والتقارير",
        "سير عمل إدارة الحوادث"
      ] : [
        "Safety procedure documentation",
        "Compliance tracking and reporting",
        "Incident management workflows"
      ]
    },
    {
      id: 4,
      title: language === 'ar' ? "إدارة المشاريع الصناعية" : "Industrial Project Management",
      description: language === 'ar'
        ? "استشارة استراتيجية حول تطبيق أودو للمشاريع الصناعية والهندسية المعقدة في الجبيل."
        : "Strategic consultation on Odoo Project implementation for complex industrial and engineering projects in Jubail.",
      icon: <Briefcase className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "جدولة المشاريع الصناعية",
        "تخصيص الموارد للفرق المتخصصة",
        "تتبع التقدم للمشاريع المعقدة"
      ] : [
        "Industrial project scheduling",
        "Resource allocation for specialized teams",
        "Progress tracking for complex projects"
      ]
    }
  ];
  
  const benefits = [
    {
      title: language === 'ar' ? "الخبرة الصناعية" : "Industrial Expertise",
      description: language === 'ar'
        ? "يتمتع مستشارونا بمعرفة متخصصة بالنظام البيئي الصناعي ومتطلبات الجبيل."
        : "Our consultants have specialized knowledge of Jubail's industrial ecosystem and requirements.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "الامتثال التنظيمي" : "Regulatory Compliance",
      description: language === 'ar'
        ? "حلول تلتزم بلوائح الهيئة الملكية للجبيل ومعايير الصحة والسلامة والبيئة."
        : "Solutions that adhere to Royal Commission for Jubail regulations and HSSE standards.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "قدرات التكامل" : "Integration Capabilities",
      description: language === 'ar'
        ? "تكامل سلس مع الأنظمة الصناعية المتخصصة الشائعة في قطاع التصنيع بالجبيل."
        : "Seamless integration with specialized industrial systems common in Jubail's manufacturing sector.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "خبرة المدينة الصناعية" : "Industrial City Experience",
      description: language === 'ar'
        ? "سجل حافل في تطبيق أنظمة تخطيط موارد المؤسسات ضمن البنية التحتية الفريدة لمدينة الجبيل الصناعية."
        : "Proven track record implementing ERP systems within Jubail Industrial City's unique infrastructure.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    }
  ];
  
  const industries = [
    {
      name: language === 'ar' ? "البتروكيماويات" : "Petrochemicals",
      description: language === 'ar'
        ? "استشارة استراتيجية حول تحسين الإنتاج ومراقبة الجودة والامتثال لعمليات البتروكيماويات في مدينة الجبيل الصناعية."
        : "Strategic consultation on optimizing production, quality control, and compliance for petrochemical operations in Jubail Industrial City.",
      icon: <Beaker className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "التصنيع" : "Manufacturing",
      description: language === 'ar'
        ? "مشورة خبراء حول تبسيط العمليات لمصنعي تصنيع المعادن والآلات والمعدات الصناعية في الجبيل."
        : "Expert advice on streamlining operations for metal fabrication, machinery, and industrial equipment manufacturers in Jubail.",
      icon: <Factory className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "الخدمات الصناعية" : "Industrial Services",
      description: language === 'ar'
        ? "خدمات استشارية تركز على تعزيز تقديم الخدمات لمقدمي خدمات الصيانة والهندسة والخدمات التقنية في الجبيل."
        : "Consultation services focused on enhancing service delivery for maintenance, engineering, and technical service providers in Jubail.",
      icon: <Sparkles className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "الهندسة والإنشاءات" : "Engineering & Construction",
      description: language === 'ar'
        ? "تخطيط استراتيجي لتحسين إدارة المشاريع وتخصيص الموارد لشركات الهندسة والإنشاءات في الجبيل."
        : "Strategic planning for optimizing project management and resource allocation for Jubail's engineering and construction companies.",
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
    { name: "Riyadh", href: "/odoo-riyadh" },
    { name: "Al Khobar", href: "/odoo-khobar" },
    { name: "Dammam", href: "/odoo-dammam" },
    { name: "Jeddah", href: "/odoo-jeddah" },
    { name: "Ras Tanura", href: "/odoo-ras-tanura" },
    { name: "Hafuf", href: "/odoo-hafuf" },
    { name: "Nairyah", href: "/odoo-nairyah" }
  ];
  
  const faqs = [
    {
      question: language === 'ar' 
        ? "كيف تتخصص خدمات استشارات أودو لديكم للشركات الصناعية في الجبيل؟"
        : "How are your Odoo consultation services specialized for Jubail industrial businesses?",
      answer: language === 'ar'
        ? "نهج الاستشارة لدينا للشركات الصناعية في الجبيل مصمم خصيصاً لمعالجة التحديات الفريدة للعمل ضمن إحدى أكبر المدن الصناعية في العالم. يتمتع مستشارونا بخبرة واسعة في العمل مع شركات البتروكيماويات والتصنيع والخدمات الصناعية ضمن نظام مدينة الجبيل الصناعية. نحن نفهم المتطلبات التنظيمية الصارمة المفروضة من قبل الهيئة الملكية للجبيل ونضمن أن جميع توصيات أودو تتوافق مع هذه المعايير. تتضمن عملية الاستشارة لدينا تقييمات متخصصة لبروتوكولات السلامة الصناعية وعمليات التعامل مع المواد الخطرة ومتطلبات سلسلة التوريد المعقدة الفريدة للمشهد الصناعي في الجبيل."
        : "Our consultation approach for Jubail industrial businesses is specifically tailored to address the unique challenges of operating within one of the world's largest industrial cities. Our consultants have extensive experience working with petrochemical, manufacturing, and industrial service companies within the Jubail Industrial City ecosystem. We understand the strict regulatory requirements imposed by the Royal Commission for Jubail and ensure that all Odoo recommendations comply with these standards. Our consultation process includes specialized assessments for industrial safety protocols, hazardous material handling processes, and the complex supply chain requirements unique to Jubail's industrial landscape."
    },
    {
      question: language === 'ar'
        ? "هل يمكن لاستشارتكم مساعدة شركات البتروكيماويات في الجبيل على تلبية متطلبات الامتثال؟"
        : "Can your consultation help petrochemical companies in Jubail meet compliance requirements?",
      answer: language === 'ar'
        ? "نعم، تتضمن خدمات استشارات أودو لدينا لقطاع البتروكيماويات في الجبيل إرشادات قوية لإدارة الامتثال. ننصح بتكوين أودو للاحتفاظ بسجلات مفصلة مطلوبة للتقارير التنظيمية، وتطبيق أنظمة إدارة الجودة التي تتماشى مع معايير الصناعة مثل ISO 9001 و ISO 14001، وإنشاء لوحات معلومات لمراقبة حالة الامتثال في الوقت الفعلي. يتمتع فريقنا بخبرة في دمج أودو مع أدوات الامتثال الصناعية المتخصصة المستخدمة في قطاع البتروكيماويات في الجبيل. يمكننا أيضاً تقديم إرشادات استراتيجية لإدارة متطلبات الامتثال لسابك والهيئة الملكية، مما يضمن أن نظام أودو الخاص بك يدعم التزاماتك التنظيمية في صناعة البتروكيماويات."
        : "Yes, our Odoo consultation services for Jubail's petrochemical sector include robust compliance management guidance. We advise on configuring Odoo to maintain detailed records required for regulatory reporting, implementing quality management systems that align with industry standards like ISO 9001 and ISO 14001, and creating dashboards for monitoring compliance status in real-time. Our team has experience integrating Odoo with specialized industrial compliance tools used in the Jubail petrochemical sector. We can also provide strategic guidance for managing SABIC and Royal Commission compliance requirements, ensuring your Odoo system supports your regulatory obligations in the petrochemical industry."
    },
    {
      question: language === 'ar'
        ? "كيف يتعامل مستشاروكم مع مخاوف الأمان المتزايدة في البيئة الصناعية للجبيل؟"
        : "How do your consultants address the heightened security concerns in Jubail's industrial environment?",
      answer: language === 'ar'
        ? "بالنسبة لعملاء الجبيل الصناعيين ذوي متطلبات الأمان الصارمة، ينفذ مستشارونا نهجاً متعدد الطبقات. أولاً، نجري تقييماً أمنياً شاملاً خاصاً ببيئتك الصناعية. ثم نقدم إرشادات حول تكوين أودو مع بروتوكولات أمنية متقدمة تشمل ضوابط الوصول القائمة على الأدوار وتشفير البيانات وتكامل واجهات برمجة التطبيقات الآمنة. بالنسبة للعملاء في مدينة الجبيل الصناعية، نصمم أطر استشارية تعالج العمليات على الشبكات المنفصلة عند الحاجة وتتوافق مع معايير الأمن السيبراني المطلوبة للبنية التحتية الصناعية الحرجة. يضم فريقنا مستشارين ذوي خبرة في الأمن السيبراني الصناعي الذين يضمنون أن تطبيق أودو الخاص بك يحافظ على أعلى معايير الأمان دون المساس بالوظائف."
        : "For Jubail's industrial clients with stringent security requirements, our consultants implement a multi-layered approach. First, we conduct a comprehensive security assessment specific to your industrial environment. We then provide guidance on configuring Odoo with advanced security protocols including role-based access controls, data encryption, and secure API integrations. For clients in Jubail Industrial City, we design consultation frameworks that address operations on segregated networks when required and comply with the cybersecurity standards mandated for critical industrial infrastructure. Our team includes consultants with industrial cybersecurity expertise who ensure that your Odoo implementation maintains the highest security standards without compromising functionality."
    },
    {
      question: language === 'ar'
        ? "هل يمكن لخدمة الاستشارة لديكم تقديم المشورة حول دمج أودو مع الأنظمة الصناعية المتخصصة الشائعة في مصانع الجبيل؟"
        : "Can your consultation service advise on integrating Odoo with specialized industrial systems common in Jubail factories?",
      answer: language === 'ar'
        ? "بالتأكيد. تتضمن خدمات الاستشارة لدينا إرشادات واسعة حول دمج أودو مع الأنظمة الصناعية السائدة في قطاع التصنيع في الجبيل. يشمل ذلك أنظمة SCADA وأنظمة التحكم الموزعة (DCS) وأنظمة إدارة معلومات المختبرات (LIMS) والمعدات المتخصصة ذات الواجهات الملكية. طور فريقنا موصلات API مخصصة للعديد من الأنظمة الصناعية المستخدمة في مدينة الجبيل الصناعية. نقدم مشورة استراتيجية لضمان تدفق البيانات السلس بين معدات الإنتاج وأنظمة مراقبة الجودة وتخطيط موارد المؤسسات أودو، مما يوفر نظاماً بيئياً معلوماتياً موحداً. يركز نهج التكامل لدينا على مزامنة البيانات في الوقت الفعلي، مما يسمح باتخاذ قرارات مدروسة عبر عملياتك الصناعية."
        : "Absolutely. Our consultation services include extensive guidance on integrating Odoo with industrial systems prevalent in Jubail's manufacturing sector. This includes SCADA systems, DCS (Distributed Control Systems), laboratory information management systems (LIMS), and specialized equipment with proprietary interfaces. Our team has developed custom API connectors for many industrial systems used in Jubail Industrial City. We provide strategic advice on ensuring seamless data flow between your production equipment, quality control systems, and your Odoo ERP, providing a unified information ecosystem. Our integration approach focuses on real-time data synchronization, allowing for informed decision-making across your industrial operations."
    },
    {
      question: language === 'ar'
        ? "هل تقدمون توصيات تدريب متخصصة للموظفين الصناعيين في الجبيل؟"
        : "Do you offer specialized training recommendations for industrial staff in Jubail?",
      answer: language === 'ar'
        ? "نعم، تتضمن خدمات الاستشارة لدينا توصيات برامج تدريب مخصصة مصممة خصيصاً لاحتياجات القوى العاملة الصناعية في الجبيل. يدرك نهج الاستشارة لدينا الخصائص الفريدة للعمل الصناعي بنظام الورديات وبروتوكولات السلامة والخلفيات التقنية. نقدم إرشادات حول جلسات متخصصة لفرق الإنتاج وموظفي الصيانة وموظفي مراقبة الجودة والإدارة. يمكن تخصيص جميع توصيات التدريب لتشمل عملياتك الصناعية المحددة والمصطلحات الخاصة بك. ننصح بخيارات التدريب متعددة اللغات، بما في ذلك العربية والإنجليزية، ويمكننا اقتراح إجراء جلسات في الموقع في مدينة الجبيل الصناعية، مما يقلل من تعطيل عملياتك. كما نطور توصيات مواد تدريبية مخصصة تتماشى مع إجراءات التشغيل المعيارية الصناعية."
        : "Yes, our consultation services include tailored training program recommendations specifically designed for industrial workforce needs in Jubail. Our consulting approach recognizes the unique characteristics of industrial shift work, safety protocols, and technical backgrounds. We provide guidance on specialized sessions for production teams, maintenance staff, quality control personnel, and management. All training recommendations can be customized to incorporate your specific industrial processes and terminology. We advise on multi-language training options, including Arabic and English, and can suggest conducting sessions on-site in Jubail Industrial City, minimizing disruption to your operations. We also develop custom training material recommendations that align with industrial standard operating procedures."
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "استشارات أودو في الجبيل | خبراء تخطيط موارد المؤسسات الصناعية | أكيوريت"
          : "Odoo Consultation in Jubail | Industrial ERP Experts | Accurate"
        }
        description={language === 'ar'
          ? "خدمات استشارات أودو المتخصصة لمدينة الجبيل الصناعية. يقدم مستشارونا الخبراء حلول تخطيط موارد المؤسسات المخصصة لشركات البتروكيماويات والتصنيع والخدمات الصناعية."
          : "Specialized Odoo consultation services for Jubail Industrial City. Our expert consultants provide tailored ERP solutions for petrochemical, manufacturing, and industrial service companies."
        }
        keywords={language === 'ar'
          ? [
              "استشارات أودو الجبيل",
              "تخطيط موارد المؤسسات الصناعية الجبيل",
              "حلول تخطيط موارد المؤسسات للبتروكيماويات",
              "أودو مدينة الجبيل الصناعية",
              "تخطيط موارد المؤسسات للتصنيع الجبيل",
              "أنظمة الامتثال الصناعي",
              "تخطيط موارد المؤسسات لصناعة المواد الكيميائية",
              "تخطيط موارد المؤسسات الصناعية متوافق مع هيئة الزكاة والضريبة والجمارك",
              "أودو المنطقة الشرقية"
            ]
          : [
              "Odoo consultation Jubail", 
              "Industrial ERP Jubail", 
              "Petrochemical ERP solutions", 
              "Jubail Industrial City Odoo", 
              "Manufacturing ERP Jubail", 
              "Industrial compliance systems", 
              "Chemical industry ERP", 
              "ZATCA compliant industrial ERP",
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
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : 'text-center'}`}>
              <h1 className={`text-4xl md:text-5xl font-black text-[#000000] mb-6 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar' 
                  ? "استشارات أودو في الجبيل"
                  : "Odoo Consultation in Jubail"
                }
              </h1>
              <p className={`text-lg text-gray-700 mb-8 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات استشارات أودو المتخصصة لتخطيط موارد المؤسسات للشركات في مدينة الجبيل الصناعية. يقدم مستشارونا الخبراء استراتيجيات وحلولًا مخصصة لشركات البتروكيماويات والتصنيع والخدمات الصناعية."
                  : "Specialized Odoo ERP consultation services for businesses in Jubail Industrial City. Our expert consultants deliver tailored strategies and solutions for petrochemical, manufacturing, and industrial service companies."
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
                  ? "لماذا تختار استشارات أودو لدينا في الجبيل"
                  : "Why Choose Our Odoo Consultation in Jubail"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "نقدم خدمات استشارات أودو المتخصصة المصممة خصيصاً للبيئة الصناعية الفريدة للجبيل."
                  : "We deliver specialized Odoo consultation services tailored to the unique industrial environment of Jubail."
                }
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className={`bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-8 border border-gray-100`}>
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
                  ? "خدمات استشارات أودو لدينا في الجبيل"
                  : "Our Odoo Consultation Services in Jubail"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات استشارية خبيرة مصممة خصيصاً للشركات الصناعية العاملة في الجبيل."
                  : "Expert consultation services designed specifically for the industrial companies operating in Jubail."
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

        {/* Industry Focus Section */}
        <section className="py-16 bg-white">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-12 ${language === 'ar' ? 'text-center' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "الصناعات التي نخدمها في الجبيل"
                  : "Industries We Serve in Jubail"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات استشارات أودو لدينا متخصصة لهذه الصناعات الرئيسية في مدينة الجبيل الصناعية."
                  : "Our Odoo consultation services are specialized for these key industries in Jubail Industrial City."
                }
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {industries.map((industry, index) => (
                <div key={index} className={`bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-8 border border-gray-100`}>
                  <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <div className="bg-primary/10 rounded-full p-2">
                      {industry.icon}
                    </div>
                    <h3 className={`font-bold text-xl text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                      {industry.name}
                    </h3>
                  </div>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {industry.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-16 bg-primary/5">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-12 ${language === 'ar' ? 'text-center' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خبرتنا بالأرقام"
                  : "Our Expertise in Numbers"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "كشريك أودو الفضي الرائد في المملكة العربية السعودية، نجلب خبرة واسعة للشركات في الجبيل."
                  : "As a leading Odoo Silver Partner in Saudi Arabia, we bring extensive experience to Jubail businesses."
                }
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {statistics.map((stat, index) => (
                <div key={index} className={`bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-8 border border-gray-100 ${language === 'ar' ? 'text-center' : 'text-center'}`}>
                  <div className="flex justify-center mb-4">
                    <div className="bg-primary/10 rounded-full p-3">
                      {stat.icon}
                    </div>
                  </div>
                  <h3 className="text-3xl font-black text-primary mb-2">{stat.value}</h3>
                  <p className={`text-gray-700 font-medium ${language === 'ar' ? 'text-center' : ''}`}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Other Locations Section */}
        <section className="py-16 bg-white">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-12 ${language === 'ar' ? 'text-center' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "نخدم جميع المدن الرئيسية في المملكة العربية السعودية"
                  : "We Serve All Major Cities in Saudi Arabia"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات استشارات أودو لدينا متاحة في جميع المراكز الصناعية والتجارية الرئيسية عبر المملكة."
                  : "Our Odoo consultation services are available in all major industrial and commercial centers across the Kingdom."
                }
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
              {cities.map((city, index) => (
                <Button 
                  key={index} 
                  variant="outline" 
                  asChild 
                  className="rounded-full"
                >
                  <Link href={language === 'ar' ? `/ar${city.href}` : city.href}>
                    {language === 'ar' ? `خدمات أودو في ${city.name}` : `Odoo Services in ${city.name}`}
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-gray-50">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-12 ${language === 'ar' ? 'text-center' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "الأسئلة الشائعة"
                  : "Frequently Asked Questions"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "أسئلة شائعة حول خدمات استشارات أودو لدينا في مدينة الجبيل الصناعية."
                  : "Common questions about our Odoo consultation services in Jubail Industrial City."
                }
              </p>
            </div>
            
            <div className="max-w-3xl mx-auto space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
                  <details className="group">
                    <summary className={`flex items-center font-medium cursor-pointer list-none ${language === 'ar' ? 'justify-between flex-row-reverse' : 'justify-between'}`}>
                      <span className={`text-lg font-bold text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                        {faq.question}
                      </span>
                      <span className="transition group-open:rotate-180">
                        <ChevronDown className="h-5 w-5 text-primary" />
                      </span>
                    </summary>
                    <p className={`text-gray-700 mt-4 text-lg ${language === 'ar' ? 'text-right' : ''}`}>
                      {faq.answer}
                    </p>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary/10 to-primary/5">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : 'text-center'}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-6 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "هل أنت مستعد لتحويل عملك في الجبيل؟"
                  : "Ready to Transform Your Jubail Business?"
                }
              </h2>
              <p className={`text-lg text-gray-700 mb-8 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "تواصل مع خبراء أودو الصناعيين لدينا اليوم للحصول على استشارة شخصية مصممة لاحتياجات عملك في الجبيل."
                  : "Get in touch with our industrial Odoo experts today for a personalized consultation tailored to your Jubail business needs."
                }
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild className="rounded-full" size="lg">
                  <Link href={language === 'ar' ? "/ar/contact" : "/contact"}>
                    {language === 'ar' ? "جدولة استشارة" : "Schedule a Consultation"}
                  </Link>
                </Button>
                <Button variant="outline" asChild className="rounded-full" size="lg">
                  <Link href={language === 'ar' ? "/ar/odoo-implementation-in-jubail" : "/odoo-implementation-in-jubail"}>
                    {language === 'ar' ? "أعرف المزيد عن تنفيذ أودو" : "Learn About Implementation"}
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
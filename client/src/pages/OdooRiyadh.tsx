import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  ArrowRight, 
  CheckCircle2,
  Building2,
  Store,
  GraduationCap,
  Construction,
  ShieldCheck,
  Trophy,
  Users,
  Calendar,
  Blocks,
  ChevronDown,
  Plus
} from "lucide-react";

export default function OdooRiyadh() {
  const { language } = useLanguage();
  const odooServices = [
    {
      id: 1,
      title: language === 'ar' ? "استشارات أودو" : "Odoo Consultation",
      description: language === 'ar' 
        ? "يقوم استشارونا ذوو الخبرة بتقييم احتياجات عملك وتحديد المتطلبات وتوفير حلول أودو مخصصة. نضمن أن تحصل شركتك في الرياض على أقصى قيمة من تطبيق أودو ERP."
        : "Our experienced consultants assess your business needs, identify requirements, and provide tailored Odoo solutions. We ensure your Riyadh business gets maximum value from Odoo ERP implementation.",
      icon: <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="60" height="60" rx="8" fill="#1EA18C" fillOpacity="0.1"/>
              <path d="M15 20H45V40H15V20Z" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M15 25H45" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M25 40V25" stroke="#1EA18C" strokeWidth="2"/>
              <circle cx="20" cy="22.5" r="1.5" fill="#1EA18C"/>
              <circle cx="25" cy="22.5" r="1.5" fill="#1EA18C"/>
              <circle cx="30" cy="22.5" r="1.5" fill="#1EA18C"/>
              <path d="M30 32L35 36L40 30" stroke="#1EA18C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>,
      buttonText: language === 'ar' ? "استكشف الاستشارات" : "Explore Consultation",
      href: language === 'ar' ? "/ar/services/odoo-consultation" : "/services/odoo-consultation"
    },
    {
      id: 2,
      title: language === 'ar' ? "تحليل الفجوات في أودو" : "Odoo Gap Analysis",
      description: language === 'ar'
        ? "تحليل شامل لتحديد الفجوات بين عملياتك الحالية وقدرات أودو. نقوم بربط متطلبات عملك في الرياض مع ميزات أودو لضمان التطبيق السلس."
        : "Comprehensive analysis to identify gaps between your current processes and Odoo capabilities. We map your Riyadh business requirements against Odoo features to ensure seamless implementation.",
      icon: <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="60" height="60" rx="8" fill="#1EA18C" fillOpacity="0.1"/>
              <path d="M20 15L20 45" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M15 40L45 40" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M25 30L30 25L35 30L40 20" stroke="#1EA18C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="25" cy="30" r="2" fill="#1EA18C"/>
              <circle cx="30" cy="25" r="2" fill="#1EA18C"/>
              <circle cx="35" cy="30" r="2" fill="#1EA18C"/>
              <circle cx="40" cy="20" r="2" fill="#1EA18C"/>
            </svg>,
      buttonText: language === 'ar' ? "تعرف على تحليل الفجوات" : "Learn About Gap Analysis",
      href: language === 'ar' ? "/ar/services/odoo-gap-analysis" : "/services/odoo-gap-analysis"
    },
    {
      id: 3,
      title: language === 'ar' ? "تخصيص أودو" : "Odoo Customization",
      description: language === 'ar'
        ? "حلول مخصصة لتلبية المتطلبات المحددة للشركات في الرياض. يقوم مطورونا بإنشاء وحدات مخصصة وتعديل الوحدات الموجودة لتتماشى تماماً مع عمليات عملك الفريدة."
        : "Tailored solutions to meet specific requirements of businesses in Riyadh. Our developers create custom modules and modify existing ones to perfectly align with your unique business processes.",
      icon: <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="60" height="60" rx="8" fill="#1EA18C" fillOpacity="0.1"/>
              <path d="M27 33L20 40L24 44L31 37" stroke="#1EA18C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M36 24L43 17L39 13L32 20" stroke="#1EA18C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M29 31L33 27" stroke="#1EA18C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M20 40L16 44" stroke="#1EA18C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M43 17L47 13" stroke="#1EA18C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="34" cy="26" r="8" stroke="#1EA18C" strokeWidth="2"/>
            </svg>,
      buttonText: language === 'ar' ? "استكشف التخصيص" : "Explore Customization",
      href: language === 'ar' ? "/ar/services/odoo-customization" : "/services/odoo-customization"
    },
    {
      id: 4,
      title: language === 'ar' ? "تطبيق أودو ERP" : "Odoo ERP Implementation",
      description: language === 'ar'
        ? "خدمات التطبيق الشاملة للشركات في الرياض. نتولى كل شيء من التثبيت والتكوين إلى ترحيل البيانات وتدريب المستخدمين ودعم البدء، مما يضمن انتقالاً سلساً."
        : "End-to-end implementation services for businesses in Riyadh. We handle everything from installation and configuration to data migration, user training, and go-live support, ensuring a smooth transition.",
      icon: <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="60" height="60" rx="8" fill="#1EA18C" fillOpacity="0.1"/>
              <rect x="15" y="15" width="30" height="30" rx="2" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M15 25H45" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M25 45L25 25" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M35 45L35 25" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M15 35L45 35" stroke="#1EA18C" strokeWidth="2"/>
              <circle cx="20" cy="20" r="2" fill="#1EA18C"/>
              <circle cx="30" cy="20" r="2" fill="#1EA18C"/>
              <circle cx="40" cy="20" r="2" fill="#1EA18C"/>
              <circle cx="20" cy="30" r="2" fill="#1EA18C"/>
              <circle cx="30" cy="30" r="2" fill="#1EA18C"/>
              <circle cx="40" cy="30" r="2" fill="#1EA18C"/>
              <circle cx="20" cy="40" r="2" fill="#1EA18C"/>
              <circle cx="30" cy="40" r="2" fill="#1EA18C"/>
              <circle cx="40" cy="40" r="2" fill="#1EA18C"/>
            </svg>,
      buttonText: language === 'ar' ? "استكشف التطبيق" : "Explore Implementation",
      href: language === 'ar' ? "/ar/services/odoo-implementation" : "/services/odoo-implementation"
    },
    {
      id: 5,
      title: language === 'ar' ? "ترحيل أودو" : "Odoo Migration",
      description: language === 'ar'
        ? "خدمات الترحيل السلسة للترقية إلى إصدارات أودو الأحدث أو الانتقال من الأنظمة القديمة. يضمن خبراؤنا عدم فقدان البيانات والحد الأدنى من تعطيل الأعمال للمؤسسات في الرياض."
        : "Smooth migration services for upgrading to newer Odoo versions or transitioning from legacy systems. Our experts ensure zero data loss and minimal business disruption for organizations in Riyadh.",
      icon: <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="60" height="60" rx="8" fill="#1EA18C" fillOpacity="0.1"/>
              <path d="M20 15H40V25L45 25L30 40L15 25H20V15Z" stroke="#1EA18C" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M25 22H35M25 18H35" stroke="#1EA18C" strokeWidth="2" strokeLinecap="round"/>
              <path d="M25 40V45H35V40" stroke="#1EA18C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>,
      buttonText: language === 'ar' ? "استكشف خدمات الترحيل" : "Explore Migration Services",
      href: language === 'ar' ? "/ar/services/odoo-migration" : "/services/odoo-migration"
    },
    {
      id: 6,
      title: language === 'ar' ? "تدريب ودعم أودو" : "Odoo Training & Support",
      description: language === 'ar'
        ? "تدريب شامل ودعم مستمر للشركات في الرياض. نزود فريقك بالمهارات لاستخدام أودو بكفاءة ونقدم المساعدة في الوقت المناسب لحل المشكلات عند ظهورها."
        : "Comprehensive training and ongoing support for businesses in Riyadh. We equip your team with skills to use Odoo efficiently and provide timely assistance to resolve issues as they arise.",
      icon: <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="60" height="60" rx="8" fill="#1EA18C" fillOpacity="0.1"/>
              <path d="M23 20C23 18.3431 24.3431 17 26 17H34C35.6569 17 37 18.3431 37 20V27C37 28.6569 35.6569 30 34 30H26C24.3431 30 23 28.6569 23 27V20Z" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M23 24H37" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M30 30V36" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M24 36H36" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M20 42C22.5 40 25 40 30 40C35 40 37.5 40 40 42" stroke="#1EA18C" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="30" cy="21.5" r="1.5" fill="#1EA18C"/>
            </svg>,
      buttonText: language === 'ar' ? "استكشف التدريب والدعم" : "Explore Training & Support",
      href: language === 'ar' ? "/ar/services/odoo-training-support" : "/services/odoo-training-support"
    },
    {
      id: 7,
      title: language === 'ar' ? "تكامل أودو" : "Odoo Integration",
      description: language === 'ar'
        ? "تكامل سلس لأودو مع تطبيقات الأعمال الأخرى مثل بوابات الدفع وأنظمة إدارة علاقات العملاء ومنصات التجارة الإلكترونية والمزيد. تساعد خدمات التكامل لدينا شركات الرياض على إنشاء نظام تقني موحد."
        : "Seamless integration of Odoo with other business applications such as payment gateways, CRM, e-commerce platforms, and more. Our integration services help Riyadh businesses create a unified technology ecosystem.",
      icon: <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="60" height="60" rx="8" fill="#1EA18C" fillOpacity="0.1"/>
              <circle cx="20" cy="20" r="6" stroke="#1EA18C" strokeWidth="2"/>
              <circle cx="40" cy="20" r="6" stroke="#1EA18C" strokeWidth="2"/>
              <circle cx="20" cy="40" r="6" stroke="#1EA18C" strokeWidth="2"/>
              <circle cx="40" cy="40" r="6" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M26 20H34" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M20 26V34" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M40 26V34" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M26 40H34" stroke="#1EA18C" strokeWidth="2"/>
            </svg>,
      buttonText: language === 'ar' ? "استكشف خدمات التكامل" : "Explore Integration Services",
      href: language === 'ar' ? "/ar/services/odoo-integration" : "/services/odoo-integration"
    }
  ];
  
  const benefits = [
    {
      title: language === 'ar' ? "فعال من حيث التكلفة" : "Cost-Effective",
      description: language === 'ar' 
        ? "قلل من تكاليف التشغيل الخاصة بك مع عمليات الأعمال المبسطة والأتمتة."
        : "Reduce your operational costs with streamlined business processes and automation.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "منصة موحدة" : "Unified Platform",
      description: language === 'ar'
        ? "إدارة جميع عمليات الأعمال من منصة واحدة لكفاءة أفضل."
        : "Manage all business operations from a single platform for better efficiency.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "قابل للتطوير ومرن" : "Scalable & Flexible",
      description: language === 'ar'
        ? "ينمو مع عملك مع التكيف مع احتياجاتك المتغيرة."
        : "Grows with your business while adapting to your changing needs.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "دعم محلي في الرياض" : "Local Support in Riyadh",
      description: language === 'ar'
        ? "احصل على دعم مخصص من فريقنا المتواجد في المملكة العربية السعودية."
        : "Get dedicated support from our team based in Saudi Arabia.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "دعم العربية والإنجليزية" : "Arabic & English Support",
      description: language === 'ar'
        ? "تطبيق ودعم ثنائي اللغة بالكامل في كلا اللغتين."
        : "Fully bilingual implementation and support in both languages.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    }
  ];
  
  const industries = [
    {
      name: language === 'ar' ? "التصنيع" : "Manufacturing",
      description: language === 'ar'
        ? "تبسيط الإنتاج والمخزون وسلسلة التوريد مع أودو التصنيع في الرياض."
        : "Streamline production, inventory, and supply chain with Odoo Manufacturing in Riyadh.",
      icon: <Building2 className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "التجزئة والتجارة الإلكترونية" : "Retail & E-commerce",
      description: language === 'ar'
        ? "إدارة المبيعات في المتجر وعبر الإنترنت بسلاسة مع أودو نقطة البيع والتجارة الإلكترونية."
        : "Manage in-store and online sales seamlessly with Odoo POS and E-commerce.",
      icon: <Store className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "التجارة والتوزيع" : "Trading & Distribution",
      description: language === 'ar'
        ? "تحسين عمليات التوزيع الخاصة بك مع إدارة المخزون الشاملة."
        : "Optimize your distribution operations with comprehensive inventory management.",
      icon: <GraduationCap className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "البناء والمقاولات" : "Construction & Contracting",
      description: language === 'ar'
        ? "تتبع المشاريع وإدارة الموارد والتحكم في التكاليف بفعالية مع أودو."
        : "Track projects, manage resources, and control costs effectively with Odoo.",
      icon: <Construction className="h-6 w-6 text-primary" />
    }
  ];
  
  const trustBadges = [
    {
      title: language === 'ar' ? "شريك أودو الفضي المعتمد" : "Certified Odoo Silver Partner",
      description: language === 'ar'
        ? "شريك أودو الفضي الرسمي مع استشاريين معتمدين"
        : "Official Odoo Silver Partner with certified consultants",
      icon: <ShieldCheck className="h-10 w-10 text-primary" />
    },
    {
      title: language === 'ar' ? "أنظمة متوافقة مع زاتكا" : "ZATCA-Compliant Systems",
      description: language === 'ar'
        ? "تقديم أنظمة تلبي متطلبات هيئة الزكاة والضريبة السعودية"
        : "Delivering systems that meet Saudi tax authority requirements",
      icon: <Blocks className="h-10 w-10 text-primary" />
    },
    {
      title: language === 'ar' ? "شركة سعودية محلية" : "Local Saudi Business",
      description: language === 'ar'
        ? "شركة مسجلة في المملكة العربية السعودية مع فريق محلي"
        : "Registered business in Saudi Arabia with local team",
      icon: <Trophy className="h-10 w-10 text-primary" />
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
  
  const faqs = [
    {
      question: language === 'ar' 
        ? "كم من الوقت يستغرق تطبيق أودو في الرياض؟"
        : "How long does Odoo implementation take in Riyadh?",
      answer: language === 'ar'
        ? "يختلف الجدول الزمني للتطبيق بناءً على حجم عملك ومتطلباتك. عادة، يستغرق التطبيق الأساسي 2-3 أشهر، بينما قد تستغرق تطبيقات المؤسسات الشاملة 4-6 أشهر. يقدم فريقنا في الرياض جدولاً زمنياً مفصلاً بعد التقييم الأولي."
        : "The implementation timeline varies based on your business size and requirements. Typically, a basic implementation takes 2-3 months, while comprehensive enterprise implementations may take 4-6 months. Our Riyadh team provides a detailed timeline after the initial assessment."
    },
    {
      question: language === 'ar'
        ? "هل تقدمون دعم اللغة العربية لأودو؟"
        : "Do you provide Arabic language support for Odoo?",
      answer: language === 'ar'
        ? "نعم، نقدم دعماً كاملاً للغة العربية لتطبيق أودو في الرياض. يضمن فريقنا المحلي تكوين جميع الواجهات والتقارير والوثائق بشكل صحيح باللغة العربية، مع عرض من اليمين إلى اليسار والتوطين المناسب."
        : "Yes, we provide full Arabic language support for Odoo implementation in Riyadh. Our local team ensures all interfaces, reports, and documents are properly configured in Arabic, with right-to-left display and proper localization."
    },
    {
      question: language === 'ar'
        ? "ما هي تكلفة تطبيق أودو في الرياض؟"
        : "What is the cost of Odoo implementation in Riyadh?",
      answer: language === 'ar'
        ? "تختلف التكاليف بناءً على الوحدات المطلوبة وتعقيد الأعمال واحتياجات التخصيص. نحن نقدم نماذج تسعير مرنة تشمل رسوم التطبيق لمرة واحدة أو خيارات الاشتراك الشهري. اتصل بنا للحصول على عرض أسعار مخصص بناءً على متطلباتك المحددة."
        : "Costs vary based on the modules required, business complexity, and customization needs. We offer flexible pricing models including one-time implementation fees or monthly subscription options. Contact us for a personalized quote based on your specific requirements."
    },
    {
      question: language === 'ar'
        ? "هل يمكنكم تكامل أودو مع أنظمة البرمجيات الموجودة لدينا؟"
        : "Can you integrate Odoo with our existing software systems?",
      answer: language === 'ar'
        ? "نعم، نحن متخصصون في تكامل أودو مع أنظمة الأعمال المختلفة بما في ذلك برامج المحاسبة ومنصات التجارة الإلكترونية وأنظمة نقاط البيع والتطبيقات المخصصة. فريقنا في الرياض لديه خبرة في الأنظمة السعودية المحلية والمتطلبات التنظيمية."
        : "Yes, we specialize in integrating Odoo with various business systems including accounting software, e-commerce platforms, POS systems, and custom applications. Our Riyadh team has experience with local Saudi systems and regulatory requirements."
    },
    {
      question: language === 'ar'
        ? "هل تقدمون تدريباً لفريقنا في الرياض؟"
        : "Do you provide training for our team in Riyadh?",
      answer: language === 'ar'
        ? "نعم، نقدم برامج تدريبية شاملة لفريقكم في الرياض. يشمل ذلك التدريب التقني والوظيفي وتدريب المديرين وتدريب المستخدمين النهائيين. نحن نقدم التدريب في الموقع في مكان عملكم في الرياض وخيارات التدريب الافتراضي."
        : "Yes, we provide comprehensive training programs for your team in Riyadh. This includes both technical and functional training, administrator training, and end-user training. We offer both on-site training at your Riyadh location and virtual training options."
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "أودو الرياض | شريك رائد لأودو لتخطيط موارد المؤسسات في الرياض، المملكة العربية السعودية" 
          : "Odoo Riyadh | Leading Odoo ERP Partner in Riyadh, Saudi Arabia"
        }
        description={language === 'ar' 
          ? "أكيوريت هي شريكك الموثوق لأودو لتخطيط موارد المؤسسات في الرياض، وتقدم خدمات التنفيذ والتخصيص والتدريب والدعم. قم بتعزيز كفاءة أعمالك من خلال حلول أودو المخصصة." 
          : "Accurate is your trusted Odoo ERP partner in Riyadh, offering implementation, customization, training & support services. Boost your business efficiency with our tailored Odoo solutions."
        }
        keywords={language === 'ar' 
          ? [
              "أودو الرياض",
              "أودو تخطيط موارد المؤسسات الرياض",
              "تنفيذ أودو الرياض",
              "شريك أودو المملكة العربية السعودية",
              "حلول تخطيط موارد المؤسسات الرياض",
              "استشاريو أودو الرياض",
              "برامج إدارة الأعمال الرياض",
              "تخصيص أودو المملكة العربية السعودية",
              "دعم أودو العربي الرياض"
            ]
          : [
              "Odoo Riyadh", 
              "Odoo ERP Riyadh", 
              "Odoo implementation Riyadh", 
              "Odoo partner Saudi Arabia", 
              "ERP solutions Riyadh", 
              "Odoo consultants Riyadh", 
              "Business management software Riyadh", 
              "Odoo customization Saudi Arabia",
              "Odoo Arabic support Riyadh"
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
            <div className={`max-w-3xl mx-auto text-center ${language === 'ar' ? 'rtl' : ''}`}>
              <h1 className={`text-4xl md:text-5xl font-black text-[#000000] mb-6 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar' 
                  ? "أودو الرياض: الحل النهائي لإدارة الأعمال"
                  : "Odoo Riyadh: The Ultimate Business Management Solution"
                }
              </h1>
              <p className={`text-lg text-gray-700 mb-8 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "مزود رائد لحلول أودو لتخطيط موارد المؤسسات ملتزم بمساعدة الشركات في الرياض على تحسين عملياتها من خلال برامج أعمال قوية ومتكاملة. يقدم فريق الخبراء لدينا خدمات كاملة لتنفيذ أودو والتخصيص والدعم لمساعدة شركات الرياض على تحقيق إنتاجية أكبر."
                  : "A leading Odoo ERP solutions provider committed to helping businesses in Riyadh optimize their operations through powerful, integrated business software. Our expert team delivers complete Odoo implementation, customization, and support services to help Riyadh companies achieve greater productivity."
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

        {/* Services Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar' ? "خدمات أودو ERP من أكيوريت" : "Odoo ERP Services by Accurate"}
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "نحن نقدم خدمات أودو ERP الشاملة المصممة خصيصاً لتلبية الاحتياجات المحددة للشركات في الرياض، المملكة العربية السعودية."
                  : "We offer comprehensive Odoo ERP services tailored to meet the specific needs of businesses in Riyadh, Saudi Arabia."
                }
              </p>
            </div>
            
            <div className={`space-y-16 max-w-4xl mx-auto ${language === 'ar' ? 'rtl' : ''}`}>
              {odooServices.map((service) => (
                <div key={service.id} className="bg-gray-50 rounded-xl p-8 relative overflow-hidden hover:shadow-md transition-shadow duration-300 border border-gray-100 text-center">
                  <div className="flex flex-col items-center gap-6">
                    <div className="flex-shrink-0 transform scale-125 mb-2">
                      {service.icon}
                    </div>
                    <div>
                      <h3 className={`text-2xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                        {service.id}. {service.title}
                      </h3>
                      <p className={`text-gray-700 mb-6 text-lg max-w-2xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                        {service.description}
                      </p>
                      <Button asChild className="rounded-full" size="default">
                        <Link href={service.href}>
                          {service.buttonText} 
                          <ArrowRight className={`h-5 w-5 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Odoo Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar' 
                  ? "لماذا تختار أودو ERP لعملك في الرياض؟"
                  : "Why Choose Odoo ERP for Your Business in Riyadh?"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "يوفر أودو مجموعة شاملة من تطبيقات الأعمال التي تتكامل بسلاسة لتلبية جميع احتياجاتك التشغيلية."
                  : "Odoo provides a comprehensive suite of business applications that integrate seamlessly to address all your operational needs."
                }
              </p>
            </div>
            
            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${language === 'ar' ? 'rtl' : ''}`}>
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

        {/* Industries Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar' 
                  ? "أودو ERP للصناعات المختلفة في الرياض"
                  : "Odoo ERP for Different Industries in Riyadh"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات تطبيق أودو لدينا مصممة خصيصاً لتلبية الاحتياجات المحددة للصناعات المختلفة في الرياض."
                  : "Our Odoo implementation services are tailored to meet the specific needs of various industries in Riyadh."
                }
              </p>
            </div>
            
            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 ${language === 'ar' ? 'rtl' : ''}`}>
              {industries.map((industry, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-8 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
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

        {/* Trust Badges Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar' ? "شريك أودو الفضي المعتمد" : "Certified Odoo Silver Partner"}
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "مع أكثر من عقد من الخبرة في تطبيق حلول أودو ERP في المملكة العربية السعودية، يقدم فريقنا أنظمة مخصصة متوافقة مع زاتكا للشركات في جميع أنحاء المملكة."
                  : "With over a decade of experience implementing Odoo ERP solutions in Saudi Arabia, our team delivers customized, ZATCA-compliant systems for businesses across the Kingdom."
                }
              </p>
            </div>
            
            <div className={`grid grid-cols-1 md:grid-cols-3 gap-10 ${language === 'ar' ? 'rtl' : ''}`}>
              {trustBadges.map((badge, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm p-10 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                  <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-8 mx-auto">
                    {badge.icon}
                  </div>
                  <h3 className={`font-bold text-2xl text-[#000000] mb-3 ${language === 'ar' ? 'text-center' : ''}`}>
                    {badge.title}
                  </h3>
                  <p className={`text-gray-700 text-lg ${language === 'ar' ? 'text-center' : ''}`}>
                    {badge.description}
                  </p>
                </div>
              ))}
            </div>
            
            {/* Statistics */}
            <div className={`mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 ${language === 'ar' ? 'rtl' : ''}`}>
              {statistics.map((stat, index) => (
                <div key={index} className="bg-white rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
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
        
        {/* FAQ Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className={`text-center mb-16 ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar' ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
              </h2>
              <p className={`text-xl text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "أسئلة شائعة حول تطبيق أودو في الرياض"
                  : "Common questions about Odoo implementation in Riyadh"
                }
              </p>
            </div>
            
            <div className={`space-y-6 ${language === 'ar' ? 'rtl' : ''}`}>
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                  <details className="group">
                    <summary className={`flex items-center justify-between gap-4 p-6 bg-white cursor-pointer ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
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
                ? "أودو الرياض: ابدأ مع أكيوريت"
                : "Odoo Riyadh: Get Started with Accurate"
              }
            </h2>
            <p className={`text-lg mb-8 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
              {language === 'ar'
                ? "هل أنت مستعد لتحويل عمليات عملك باستخدام أودو ERP؟ اتصل بفريق خبراء أودو لدينا في الرياض للحصول على استشارة شخصية."
                : "Ready to transform your business operations with Odoo ERP? Contact our team of Odoo experts in Riyadh for a personalized consultation."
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
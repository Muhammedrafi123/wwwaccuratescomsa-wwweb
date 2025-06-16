import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  Factory,
  Beaker,
  ShieldCheck,
  Shield,
  Users,
  Calendar,
  Blocks,
  ChevronDown,
  HardHat,
  Atom,
  Flame,
  LucideIcon,
  Wrench
} from "lucide-react";
import { TranslatedText } from "@/components/shared/TranslationComponents";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { useLanguage } from "@/contexts/LanguageContext";

export default function OdooImplementationJubail() {
  const { language } = useLanguage();
  const implementationPhases = [
    {
      title: language === 'ar' ? "التقييم والتخطيط الصناعي" : "Industrial Assessment & Planning",
      description: language === 'ar'
        ? "يجري متخصصونا تحليلاً شاملاً لعملياتك الصناعية في البيئة المتخصصة للجبيل."
        : "Our specialists conduct a thorough analysis of your industrial operations in Jubail's specialized environment.",
      steps: language === 'ar' ? [
        "تحليل العمليات الصناعية متماشياً مع معايير الهيئة الملكية",
        "رسم خرائط متطلبات الامتثال لقطاعات البتروكيماويات والتصنيع",
        "تقييم العمليات التشغيلية للبيئة عالية الأمان"
      ] : [
        "Industrial process analysis aligned with Royal Commission standards",
        "Compliance requirement mapping for petrochemical and manufacturing sectors",
        "High-safety environment operational assessment"
      ]
    },
    {
      title: language === 'ar' ? "هندسة الحلول الصناعية" : "Industrial Solution Architecture",
      description: language === 'ar'
        ? "نصمم حل أودو مخصص لمتطلبات التشغيل في مدينة الجبيل الصناعية."
        : "We design an Odoo solution specifically for Jubail Industrial City's operational demands.",
      steps: language === 'ar' ? [
        "هندسة أنظمة عالية الموثوقية للعمليات الصناعية الحرجة",
        "تكامل إطار عمل السلامة والامتثال",
        "اختيار وتخطيط تكوين الوحدات الخاصة بالصناعة"
      ] : [
        "High-reliability system architecture for critical industrial processes",
        "Safety and compliance framework integration",
        "Industry-specific module selection and configuration planning"
      ]
    },
    {
      title: language === 'ar' ? "تطبيق يركز على السلامة أولاً" : "Safety-First Implementation",
      description: language === 'ar'
        ? "ينشر خبراؤنا الصناعيون أودو مع جعل متطلبات السلامة والجودة الصارمة في الجبيل كأولويات."
        : "Our industrial experts deploy Odoo with Jubail's stringent safety and quality requirements as priorities.",
      steps: language === 'ar' ? [
        "تطبيق مرحلي يقلل من تعطيل العمليات الصناعية",
        "التحقق من الامتثال في كل معلم تطبيق",
        "التحقق والتوثيق للعمليات الحرجة للسلامة"
      ] : [
        "Phased implementation minimizing industrial process disruption",
        "Compliance validation at each implementation milestone",
        "Safety-critical process verification and documentation"
      ]
    },
    {
      title: language === 'ar' ? "تدريب العمليات الصناعية" : "Industrial Operation Training",
      description: language === 'ar'
        ? "نقدم تدريباً متخصصاً للقوى العاملة الصناعية في الجبيل."
        : "We deliver specialized training for your Jubail industrial workforce.",
      steps: language === 'ar' ? [
        "تدريب محدد الأدوار لموظفي العمليات الصناعية",
        "توثيق إجراءات السلامة والامتثال",
        "جدولة تدريب متوافقة مع الورديات تستوعب العمليات على مدار 24/7"
      ] : [
        "Role-specific training for industrial operations personnel",
        "Safety and compliance procedure documentation",
        "Shift-compatible training schedule accommodating 24/7 operations"
      ]
    }
  ];

  const benefitsData = [
    {
      title: language === 'ar' ? "ضمان الامتثال الصناعي" : "Industrial Compliance Assurance",
      description: language === 'ar'
        ? "تطبيق متماشي مع لوائح الهيئة الملكية للجبيل والمعايير الصناعية الدولية."
        : "Implementation aligned with Royal Commission for Jubail regulations and international industrial standards.",
      icon: Shield
    },
    {
      title: language === 'ar' ? "تحسين العمليات البتروكيماوية" : "Petrochemical Process Optimization",
      description: language === 'ar'
        ? "تكوينات متخصصة لإنتاج البتروكيماويات ومراقبة الجودة وعمليات التوزيع."
        : "Specialized configurations for petrochemical production, quality control, and distribution operations.",
      icon: Flame
    },
    {
      title: language === 'ar' ? "تكامل السلامة الصناعية" : "Industrial Safety Integration",
      description: language === 'ar'
        ? "أنظمة إدارة السلامة متكاملة بالكامل مع العمليات التشغيلية للبيئات عالية المخاطر."
        : "Safety management systems fully integrated with operational processes for high-risk environments.",
      icon: HardHat
    },
    {
      title: language === 'ar' ? "تميز الصيانة الصناعية" : "Industrial Maintenance Excellence",
      description: language === 'ar'
        ? "إدارة صيانة متقدمة للمعدات والمرافق الصناعية المعقدة في الجبيل."
        : "Advanced maintenance management for complex industrial equipment and facilities in Jubail.",
      icon: Wrench
    }
  ];

  const implementationProcessSteps = [
    {
      number: "01",
      title: language === 'ar' ? "الاستشارة الصناعية" : "Industrial Consultation",
      description: language === 'ar'
        ? "نلتقي مع فريقك التشغيلي لفهم عملياتك الصناعية المحددة في الجبيل."
        : "We meet with your operational team to understand your specific industrial processes in Jubail."
    },
    {
      number: "02",
      title: language === 'ar' ? "تقييم الامتثال" : "Compliance Assessment",
      description: language === 'ar'
        ? "يقوم خبراؤنا برسم خريطة العمليات الحالية مقابل متطلبات الهيئة الملكية واللوائح الصناعية."
        : "Our experts map current operations against Royal Commission and industry regulatory requirements."
    },
    {
      number: "03",
      title: language === 'ar' ? "تصميم الحل الصناعي" : "Industrial Solution Design",
      description: language === 'ar'
        ? "نهندس حل أودو مخصص لعملياتك الصناعية واحتياجات الامتثال في الجبيل."
        : "We architect an Odoo solution specifically for your Jubail industrial operations and compliance needs."
    },
    {
      number: "04",
      title: language === 'ar' ? "تكوين حرج للسلامة" : "Safety-Critical Configuration",
      description: language === 'ar'
        ? "يكون فريقنا أودو مع السلامة والامتثال كعناصر أساسية لجميع العمليات."
        : "Our team configures Odoo with safety and compliance as foundational elements for all processes."
    },
    {
      number: "05",
      title: language === 'ar' ? "تكامل الأنظمة الصناعية" : "Industrial Systems Integration",
      description: language === 'ar'
        ? "نكامل أودو مع أنظمة التحكم الصناعية الموجودة لديك وأنظمة معلومات المختبر والمزيد."
        : "We integrate Odoo with your existing industrial control systems, laboratory information systems, and more."
    },
    {
      number: "06",
      title: language === 'ar' ? "تدريب الفريق التشغيلي" : "Operational Team Training",
      description: language === 'ar'
        ? "تتلقى قوتك العاملة الصناعية تدريباً متخصصاً متماشياً مع الأدوار والورديات التشغيلية."
        : "Your industrial workforce receives specialized training aligned with operational roles and shifts."
    },
    {
      number: "07",
      title: language === 'ar' ? "التشغيل المحكوم" : "Controlled Go-Live",
      description: language === 'ar'
        ? "ننفذ انتقالاً مُدار بعناية لضمان العمليات الصناعية المستمرة."
        : "We implement a carefully managed transition to ensure continuous industrial operations."
    },
    {
      number: "08",
      title: language === 'ar' ? "دعم التميز التشغيلي" : "Operational Excellence Support",
      description: language === 'ar'
        ? "يوفر فريقنا تحسيناً مستمراً لتعظيم السلامة والامتثال والكفاءة."
        : "Our team provides ongoing optimization to maximize safety, compliance, and efficiency."
    }
  ];

  const caseStudies = [
    {
      company: language === 'ar' ? "مصنعي البتروكيماويات الجبيل" : "Jubail Petrochemical Manufacturers",
      industry: language === 'ar' ? "البتروكيماويات" : "Petrochemicals",
      challenge: language === 'ar'
        ? "متطلبات توثيق الامتثال المعقدة عبر وحدات إنتاج متعددة مع مخاوف أمان عالية"
        : "Complex compliance documentation requirements across multiple production units with high-safety concerns",
      solution: language === 'ar'
        ? "تم تطبيق تصنيع أودو مع إدارة الامتثال المتكاملة والبروتوكولات الأمان الآلية والتقارير التنظيمية"
        : "Implemented Odoo Manufacturing with integrated compliance management, automated safety protocols, and regulatory reporting",
      results: language === 'ar'
        ? "تقليل وقت توثيق الامتثال بنسبة 68%، القضاء على أخطاء توثيق إجراءات السلامة، تحسين جاهزية المراجعة"
        : "Reduced compliance documentation time by 68%, eliminated safety procedure documentation errors, improved audit readiness"
    },
    {
      company: language === 'ar' ? "الخدمات الصناعية الملكية" : "Royal Industrial Services",
      industry: language === 'ar' ? "الصيانة الصناعية" : "Industrial Maintenance",
      challenge: language === 'ar'
        ? "تنسيق أطقم الصيانة المتخصصة عبر مرافق صناعية متعددة مع متطلبات تصاريح صارمة"
        : "Coordination of specialized maintenance crews across multiple industrial facilities with strict permit requirements",
      solution: language === 'ar'
        ? "تم نشر خدمة الميدان أودو مع تصريح العمل المتكامل وتتبع مؤهلات السلامة وإدارة شهادات المعدات"
        : "Deployed Odoo Field Service with integrated permit-to-work, safety qualification tracking, and equipment certification management",
      results: language === 'ar'
        ? "تقليل وقت جدولة الصيانة بنسبة 47%، تحسين استخدام الفنيين بنسبة 32%، القضاء على مشاكل الامتثال للتصاريح"
        : "Reduced maintenance scheduling time by 47%, improved technician utilization by 32%, eliminated permit compliance issues"
    }
  ];

  const faqs = [
    {
      question: language === 'ar'
        ? "كيف يعالج نهج تطبيق أودو لديكم متطلبات السلامة الصارمة في مدينة الجبيل الصناعية؟"
        : "How does your Odoo implementation approach address the stringent safety requirements in Jubail Industrial City?",
      answer: language === 'ar'
        ? "يعطي نهج التطبيق لدينا لمدينة الجبيل الصناعية أولوية للسلامة كعنصر أساسي وليس كميزة إضافية. نبدأ بتقييم شامل يركز على السلامة أولاً يرسم خريطة جميع عمليات السلامة الحرجة في عمليتك. يتضمن فريق التطبيق لدينا متخصصين في إدارة السلامة بخبرة في قطاعات البتروكيماويات والصناعة المحددة للجبيل. نكون أودو مع ميزات إدارة السلامة المتكاملة بما في ذلك أنظمة تصاريح العمل وتوثيق إجراءات السلامة وسير عمل الإبلاغ عن الحوادث والتحقيق ولوحات معلومات الامتثال للسلامة. للعمليات عالية المخاطر الشائعة في الجبيل، ننفذ خطوات التحقق وسير عمل الموافقة التي تضمن اتباع بروتوكولات السلامة المناسبة. يتضمن نهجنا عناصر ثقافة السلامة التي تشجع الإبلاغ والتحسين المستمر، مع وصول متنقل متخصص لموظفي الميدان للوصول لمعلومات السلامة. طوال التطبيق، نجري سيناريوهات اختبار تركز على السلامة للتحقق من أن جميع عمليات السلامة الحرجة تعمل كما هو مطلوب في ظروف العالم الحقيقي."
        : "Our implementation approach for Jubail Industrial City prioritizes safety as a fundamental element rather than an add-on feature. We begin with a comprehensive safety-first assessment that maps all critical safety processes in your operation. Our implementation team includes safety management specialists with experience in the petrochemical and industrial sectors specific to Jubail. We configure Odoo with integrated safety management features including permit-to-work systems, safety procedure documentation, incident reporting and investigation workflows, and safety compliance dashboards. For high-risk operations common in Jubail, we implement verification steps and approval workflows that ensure proper safety protocols are followed. Our approach includes safety culture elements that encourage reporting and continuous improvement, with specialized mobile access for field personnel to access safety information. Throughout implementation, we conduct safety-focused testing scenarios to verify that all critical safety processes function as required in real-world conditions."
    },
    {
      question: language === 'ar'
        ? "هل يمكن لتطبيق أودو لديكم التعامل مع متطلبات الامتثال المعقدة لشركات البتروكيماويات في الجبيل؟"
        : "Can your Odoo implementation handle the complex compliance requirements for petrochemical companies in Jubail?",
      answer: language === 'ar'
        ? "نعم، تطبيقات أودو لدينا لقطاع البتروكيماويات في الجبيل مصممة خصيصاً لمعالجة متطلبات الامتثال متعددة الطبقات التي تواجهها هذه العمليات. نكون أنظمة إدارة الامتثال الشاملة التي تعالج لوائح الهيئة الملكية للجبيل الصناعي ومتطلبات وزارة الطاقة والمعايير الدولية مثل ISO 9001 و ISO 14001 و ISO 45001 والسياسات الخاصة بالشركة. ينفذ نظامنا تتبع الامتثال الآلي الذي يراقب مئات التزامات الامتثال مع مهام التحقق المجدولة ومتطلبات التوثيق. للاحتياجات الخاصة بالبتروكيماويات، نكون وحدات متخصصة للتعامل مع بيانات سلامة المواد وتتبع الانبعاثات وتوثيق إدارة النفايات ومعاملات جودة الإنتاج. تولد أنظمة التقارير لدينا مذكرات تنظيمية بالتنسيقات المطلوبة، مع مسارات مراجعة لجميع الأنشطة المتعلقة بالامتثال. طوال التطبيق، نعمل بشكل وثيق مع فريق الامتثال لديك لضمان رسم خريطة جميع المتطلبات ومعالجتها بشكل صحيح، مع اختبار التحقق من الامتثال المنتظم كجزء من منهجية التطبيق لدينا."
        : "Yes, our Odoo implementations for Jubail's petrochemical sector are specifically designed to address the multi-layered compliance requirements these operations face. We configure comprehensive compliance management systems that address Royal Commission for Jubail Industrial regulations, Ministry of Energy requirements, international standards like ISO 9001, ISO 14001, and ISO 45001, and company-specific policies. Our system implements automated compliance tracking that monitors hundreds of compliance obligations with scheduled verification tasks and documentation requirements. For petrochemical-specific needs, we configure specialized modules for handling material safety data, emissions tracking, waste management documentation, and production quality parameters. Our reporting systems generate regulatory submissions in required formats, with audit trails for all compliance-related activities. Throughout implementation, we work closely with your compliance team to ensure all requirements are properly mapped and addressed, with regular compliance validation testing as part of our implementation methodology."
    },
    {
      question: language === 'ar'
        ? "كيف تدمجون أودو مع أنظمة التحكم الصناعية والمعدات المتخصصة في مرافق الجبيل؟"
        : "How do you integrate Odoo with industrial control systems and specialized equipment in Jubail facilities?",
      answer: language === 'ar'
        ? "نهج التكامل لدينا لمرافق الجبيل الصناعية مبني على خبرة واسعة في ربط أودو مع الأنظمة الصناعية المتخصصة الشائعة في بيئات البتروكيماويات والتصنيع. ننفذ تكاملات آمنة وموثوقة مع أنظمة التحكم الموزعة (DCS) وأنظمة SCADA وأنظمة إدارة معلومات المختبر (LIMS) والمعدات المتخصصة مع واجهات مملوكة. تستخدم هندسة التكامل لدينا المعايير الصناعية مثل OPC UA حيثما أمكن، مع تدابير أمان مناسبة لاتصالات تكنولوجيا العمليات. للبيانات الإنتاجية الحرجة، ننفذ مزامنة ثنائية الاتجاه في الوقت شبه الحقيقي مع التحقق المناسب للحفاظ على سلامة البيانات بين الأنظمة. يتضمن نهجنا تصميم الحدود التشغيلية المناسبة بين الأنظمة، مما يضمن احتفاظ كل نظام بالسلطة على نطاقه الأساسي مع مشاركة المعلومات الضرورية. طوال عملية التكامل، نعمل بشكل وثيق مع فرق تكنولوجيا المعلومات والتكنولوجيا التشغيلية لديك، مع احترام المتطلبات والبروتوكولات المختلفة لكلا المجالين، وضمان أن التكاملات تلبي متطلبات الموثوقية الصارمة للعمليات الصناعية في الجبيل."
        : "Our integration approach for Jubail's industrial facilities is built on extensive experience connecting Odoo with the specialized industrial systems common in petrochemical and manufacturing environments. We implement secure, reliable integrations with distributed control systems (DCS), SCADA systems, laboratory information management systems (LIMS), and specialized equipment with proprietary interfaces. Our integration architecture employs industrial standards like OPC UA where applicable, with proper security measures for operational technology connections. For critical production data, we implement bidirectional near-real-time synchronization with appropriate validation to maintain data integrity between systems. Our approach includes designing appropriate operational boundaries between systems, ensuring each system maintains authority over its primary domain while sharing necessary information. Throughout the integration process, we work closely with both your IT and OT teams, respecting the different requirements and protocols of both domains, and ensuring that integrations meet the stringent reliability requirements of industrial operations in Jubail."
    },
    {
      question: language === 'ar'
        ? "كيف تتعاملون مع التدريب لعمال الورديات في العمليات الصناعية على مدار 24/7؟"
        : "How do you handle training for shift workers in 24/7 industrial operations?",
      answer: language === 'ar'
        ? "للعمليات الصناعية على مدار 24/7 في الجبيل، طورنا نهج تدريب متخصص يستوعب عمليات الورديات المستمرة دون تعطيل الإنتاج. نهيكل برامج التدريب حول أنماط الورديات لديك، ونقدم تدريباً متطابقاً عبر جميع الورديات لضمان الاتساق. تدريبنا معياري وقائم على الأدوار، مما يسمح بجلسات مركزة مصممة خصيصاً للمسؤوليات التشغيلية المحددة. نطور مواد تدريبية شاملة متاحة عبر الإنترنت وخارجه يمكن لعمال الورديات الوصول إليها في جدولهم الخاص، مكملة بجلسات عملية مجدولة. للعمليات الحرجة، ننفذ بيئات تدريب تحاكي سير العمل الفعلي دون التأثير على أنظمة الإنتاج. نقوم أيضاً بتدريب مشرفي الورديات كأبطال النظام الذين يمكنهم تقديم الدعم المستمر داخل فرقهم. طوال التطبيق، ننسق بشكل وثيق مع إدارة العمليات لتصميم جدول تدريب يضمن التغطية الشاملة مع احترام المتطلبات التشغيلية لبيئات الإنتاج المستمر الشائعة في مدينة الجبيل الصناعية."
        : "For Jubail's 24/7 industrial operations, we've developed a specialized training approach that accommodates continuous shift operations without disrupting production. We structure training programs around your shift patterns, providing identical training across all shifts to ensure consistency. Our training is modular and role-based, allowing focused sessions tailored to specific operational responsibilities. We develop comprehensive training materials available both online and offline that shift workers can access on their own schedule, complemented by scheduled hands-on sessions. For critical operations, we implement training environments that simulate actual workflows without affecting production systems. We also train shift supervisors as system champions who can provide ongoing support within their teams. Throughout implementation, we coordinate closely with operations management to design a training schedule that ensures comprehensive coverage while respecting the operational demands of continuous production environments common in Jubail Industrial City."
    },
    {
      question: language === 'ar'
        ? "ما الميزات المحددة التي تطبقونها لإدارة الصيانة في المرافق الصناعية في الجبيل؟"
        : "What specific features do you implement for maintenance management in Jubail's industrial facilities?",
      answer: language === 'ar'
        ? "للمرافق الصناعية في الجبيل، ننفذ قدرات إدارة صيانة شاملة مصممة خصيصاً للمعدات المعقدة والمتطلبات التشغيلية الحرجة في هذه البيئات. تشمل تطبيقاتنا جدولة الصيانة الوقائية متماشية مع أهمية المعدات والنوافذ التشغيلية، مع التكامل لإدارة مخزون قطع الغيار المحسنة للمعدات الصناعية. نكون سير عمل متخصص لإدارة متطلبات تصاريح العمل الأساسية في البيئات عالية المخاطر، بما في ذلك إجراءات العزل ودخول الأماكن المحصورة وتصاريح العمل الساخن. للفرق التقنية المتخصصة، ننفذ وصولاً متنقلاً يوفر معلومات وتوثيق حرج في الميدان. يدمج نظامنا مبادئ الصيانة المركزة على الموثوقية، مع قدرات تتبع وتحليل أنماط الفشل. كما ننفذ التكامل مع أنظمة مراقبة الحالة حيثما أمكن، مما يمكن نهج الصيانة التنبؤية. طوال التطبيق، نعمل بشكل وثيق مع قيادة الصيانة لضمان أن النظام يدعم تميز الصيانة المخططة والاستجابة الفعالة لاحتياجات الصيانة غير المخططة، مع مؤشرات الأداء الرئيسية والتقارير المناسبة لدفع التحسين المستمر في فعالية الصيانة الأساسية للعمليات الصناعية في الجبيل."
        : "For Jubail's industrial facilities, we implement comprehensive maintenance management capabilities tailored to the complex equipment and critical operational requirements in these environments. Our implementations include preventive maintenance scheduling aligned with equipment criticality and operational windows, with integration to spare parts inventory management optimized for industrial equipment. We configure specialized workflows for managing permit-to-work requirements essential in high-risk environments, including isolation procedures, confined space entries, and hot work permits. For specialized technical teams, we implement mobile access that provides critical information and documentation in the field. Our system incorporates reliability-centered maintenance principles, with failure mode tracking and analysis capabilities. We also implement integration with condition monitoring systems where available, enabling predictive maintenance approaches. Throughout implementation, we work closely with maintenance leadership to ensure the system supports both planned maintenance excellence and efficient response to unplanned maintenance needs, with appropriate KPIs and reporting to drive continuous improvement in maintenance effectiveness essential for industrial operations in Jubail."
    }
  ];

  const locations = [
    { name: "Nairyah", href: "/odoo-implementation-in-nairyah" },
    { name: "Al Ahsa", href: "/odoo-implementation-in-al-ahsa" },
    { name: "Dharan", href: "/odoo-implementation-in-dharan" },
    { name: "Dammam", href: "/odoo-implementation-in-dammam" }
  ];

  const Benefit = ({ title, description, icon: Icon }: { title: string; description: string; icon: LucideIcon }) => (
    <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
      <div className="w-14 h-14 mb-4 bg-primary/10 rounded-full flex items-center justify-center">
        <Icon className="h-7 w-7 text-primary" />
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "تطبيق أودو في الجبيل | حلول تخطيط موارد المؤسسات الصناعية | أكيوريت"
          : "Odoo Implementation in Jubail | Industrial ERP Solutions | Accurate"
        }
        description={language === 'ar'
          ? "خدمات تطبيق تخطيط موارد المؤسسات أودو ذات القوة الصناعية لمدينة الجبيل الصناعية. تلبي حلولنا المتخصصة الاحتياجات الفريدة لعمليات البتروكيماويات والتصنيع والخدمات الصناعية."
          : "Industrial-strength Odoo ERP implementation services for Jubail Industrial City. Our specialized solutions address the unique needs of petrochemical, manufacturing, and industrial service operations."
        }
        keywords={language === 'ar'
          ? [
              "تطبيق أودو الجبيل",
              "تخطيط موارد المؤسسات للمدينة الصناعية",
              "حلول تخطيط موارد المؤسسات للبتروكيماويات",
              "برمجيات التصنيع الجبيل",
              "تخطيط موارد المؤسسات متوافق مع الهيئة الملكية",
              "أنظمة إدارة السلامة الصناعية",
              "برمجيات الصيانة الصناعية",
              "العمليات الصناعية بالجبيل"
            ]
          : [
              "Odoo implementation Jubail",
              "Industrial City ERP",
              "Petrochemical ERP solutions",
              "Manufacturing software Jubail",
              "Royal Commission compliant ERP",
              "Industrial safety management systems",
              "Industrial maintenance software",
              "Jubail industrial operations"
            ]
        }
        ogType="website"
      />

      <main className="overflow-hidden" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        {/* Breadcrumb Navigation */}
        <div className="bg-gray-50 py-4">
          <div className="container mx-auto">
            <Breadcrumbs 
              items={[
                { 
                  name: <TranslatedText en="Solutions" ar="الحلول" />, 
                  href: "/solutions" 
                },
                { 
                  name: <TranslatedText en="Odoo Implementation" ar="تطبيق أودو" />, 
                  href: "/implementations" 
                },
                { 
                  name: <TranslatedText en="Jubail" ar="الجبيل" />, 
                  href: "/odoo-implementation-in-jubail" 
                }
              ]} 
            />
          </div>
        </div>
        
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className={`absolute top-0 -z-10 opacity-20 ${language === 'ar' ? 'left-0' : 'right-0'}`}>
            <BlobShape className="w-96 h-96 text-primary" />
          </div>
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-black text-[#000000] mb-6">
                {language === 'ar' 
                  ? "تطبيق أودو في الجبيل"
                  : "Odoo Implementation in Jubail"
                }
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                {language === 'ar'
                  ? "خدمات تطبيق تخطيط موارد المؤسسات أودو ذات القوة الصناعية مصممة خصيصًا لبيئة مدينة الجبيل الصناعية المتطلبة. تعمل حلولنا على تحسين العمليات لشركات البتروكيماويات والتصنيع والخدمات الصناعية مع وضع السلامة والامتثال في الصميم."
                  : "Industrial-strength Odoo ERP implementation services tailored for Jubail Industrial City's demanding environment. Our solutions optimize operations for petrochemical, manufacturing, and industrial service businesses with safety and compliance at the core."
                }
              </p>
              <div className={`flex flex-wrap justify-center gap-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <Button asChild className="rounded-full" size="lg">
                  <Link href={language === 'ar' ? "/ar/contact" : "/contact"}>
                    {language === 'ar' ? "جدولة استشارة" : "Schedule a Consultation"}
                  </Link>
                </Button>
                <Button variant="outline" asChild className="rounded-full" size="lg">
                  <Link href={language === 'ar' ? "/ar/implementations" : "/implementations"}>
                    {language === 'ar' ? "استكشاف تطبيقاتنا" : "Explore Our Implementations"}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
              <h2 className="text-3xl font-black text-[#000000] mb-4">
                {language === 'ar' 
                  ? "فوائد خدمات التطبيق في الجبيل"
                  : "Benefits of Our Jubail Implementation Services"
                }
              </h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                {language === 'ar'
                  ? "تطبيقاتنا مصممة خصيصاً لمعالجة المتطلبات الصعبة للعمل في مدينة الجبيل الصناعية."
                  : "Our implementations are specifically designed to address the demanding requirements of operating in Jubail Industrial City."
                }
              </p>
            </div>

            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 ${language === 'ar' ? 'text-right' : ''}`}>
              {benefitsData.map((benefit, index) => (
                <Benefit
                  key={index}
                  title={benefit.title}
                  description={benefit.description}
                  icon={benefit.icon}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Implementation Process Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-16 ${language === 'ar' ? 'text-right' : ''}`}>
              <h2 className="text-3xl font-black text-[#000000] mb-4">
                {language === 'ar'
                  ? "عملية التطبيق الصناعي"
                  : "Our Industrial Implementation Process"
                }
              </h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                {language === 'ar'
                  ? "نهج منهجي لتطبيق تخطيط موارد المؤسسات أودو للشركات الصناعية في الجبيل، مصمم للسلامة والامتثال والتميز التشغيلي."
                  : "A methodical approach to implementing Odoo ERP for industrial businesses in Jubail, designed for safety, compliance, and operational excellence."
                }
              </p>
            </div>

            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 ${language === 'ar' ? 'text-right' : ''}`}>
              {implementationProcessSteps.slice(0, 4).map((step) => (
                <div key={step.number} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
                  <div className="text-3xl font-black text-primary mb-4">{step.number}</div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>

            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
              {implementationProcessSteps.slice(4).map((step) => (
                <div key={step.number} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
                  <div className="text-3xl font-black text-primary mb-4">{step.number}</div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Implementation Phases Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-16 ${language === 'ar' ? 'text-right' : ''}`}>
              <h2 className="text-3xl font-black text-[#000000] mb-4">
                {language === 'ar' 
                  ? "مراحل التطبيق"
                  : "Implementation Phases"
                }
              </h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                {language === 'ar'
                  ? "منهجية التطبيق المنظمة لدينا تضمن نشر أودو ناجح لعمليتك الصناعية في الجبيل."
                  : "Our structured implementation methodology ensures a successful Odoo deployment for your Jubail industrial operation."
                }
              </p>
            </div>

            <div className="space-y-10">
              {implementationPhases.map((phase, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-8 relative border border-gray-100">
                  <div className={`flex flex-col md:flex-row gap-6 ${language === 'ar' ? 'md:flex-row-reverse text-right' : ''}`}>
                    <div className="bg-primary text-white w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-lg">
                      {index + 1}
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-2xl font-bold mb-4">{phase.title}</h3>
                      <p className="text-gray-700 mb-6">{phase.description}</p>
                      <ul className="space-y-3">
                        {phase.steps.map((step, stepIndex) => (
                          <li key={stepIndex} className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                            <CheckCircle2 className={`h-6 w-6 text-primary flex-shrink-0 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                            <span className="text-gray-700">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-16 ${language === 'ar' ? 'text-right' : ''}`}>
              <h2 className="text-3xl font-black text-[#000000] mb-4">
                {language === 'ar' 
                  ? "قصص نجاح في الجبيل"
                  : "Success Stories in Jubail"
                }
              </h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                {language === 'ar'
                  ? "نتائج حقيقية من تطبيقات أودو لدينا للشركات الصناعية في الجبيل."
                  : "Real results from our Odoo implementations for industrial businesses in Jubail."
                }
              </p>
            </div>

            <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 ${language === 'ar' ? 'text-right' : ''}`}>
              {caseStudies.map((study, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-8 border border-gray-100">
                  <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <div className="bg-primary/10 rounded-full p-2">
                      <Building2 className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-bold text-xl">{study.company}</h3>
                  </div>
                  <div className="mb-4">
                    <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded">
                      {study.industry}
                    </span>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-md font-semibold mb-2">
                        {language === 'ar' ? "التحدي:" : "Challenge:"}
                      </h4>
                      <p className="text-gray-600">{study.challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold mb-2">
                        {language === 'ar' ? "الحل:" : "Solution:"}
                      </h4>
                      <p className="text-gray-600">{study.solution}</p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold mb-2">
                        {language === 'ar' ? "النتائج:" : "Results:"}
                      </h4>
                      <p className="text-gray-600">{study.results}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
              <h2 className="text-3xl font-black text-[#000000] mb-4">
                {language === 'ar'
                  ? "لماذا تختارنا لتطبيق الجبيل"
                  : "Why Choose Us for Your Jubail Implementation"
                }
              </h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                {language === 'ar'
                  ? "نجلب خبرة صناعية واسعة وخبرة متخصصة لكل مشروع تطبيق في الجبيل."
                  : "We bring extensive industrial experience and specialized expertise to every implementation project in Jubail."
                }
              </p>
            </div>
            
            <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">20+</div>
                <p className="text-gray-700">
                  {language === 'ar' ? "تطبيقات صناعية" : "Industrial Implementations"}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <p className="text-gray-700">
                  {language === 'ar' ? "معدل نجاح الامتثال" : "Compliance Success Rate"}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                <p className="text-gray-700">
                  {language === 'ar' ? "دعم صناعي" : "Industrial Support"}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">10+</div>
                <p className="text-gray-700">
                  {language === 'ar' ? "خبراء معتمدون للسلامة" : "Safety Certified Experts"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Other Implementations Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
              <h2 className="text-3xl font-black text-[#000000] mb-4">
                {language === 'ar'
                  ? "خدمات التطبيق في جميع أنحاء المملكة العربية السعودية"
                  : "Our Implementation Services Throughout Saudi Arabia"
                }
              </h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                {language === 'ar'
                  ? "بالإضافة إلى الجبيل، نقدم خدمات تطبيق أودو المتخصصة في جميع أنحاء المملكة"
                  : "Beyond Jubail, we provide expert Odoo implementation services across the Kingdom"
                }
              </p>
            </div>
            
            <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
              {locations.map((location, index) => (
                <Button key={index} variant="outline" asChild className="border-primary/20 hover:bg-primary/5">
                  <Link href={location.href}>
                    {language === 'ar' 
                      ? `تطبيق أودو في ${location.name === "Nairyah" ? "النعيرية" : 
                         location.name === "Al Ahsa" ? "الأحساء" : 
                         location.name === "Dharan" ? "الظهران" : 
                         location.name === "Dammam" ? "الدمام" : location.name}`
                      : `Odoo Implementation in ${location.name}`
                    }
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className={`text-center mb-16 ${language === 'ar' ? 'text-right' : ''}`}>
              <h2 className="text-3xl font-black text-[#000000] mb-4">
                {language === 'ar' 
                  ? "الأسئلة الشائعة"
                  : "Frequently Asked Questions"
                }
              </h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                {language === 'ar'
                  ? "أسئلة شائعة حول خدمات تطبيق أودو الصناعية في الجبيل"
                  : "Common questions about our industrial Odoo implementation services in Jubail"
                }
              </p>
            </div>
            
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                  <details className="group">
                    <summary className={`flex items-center justify-between gap-4 p-6 bg-gray-50 cursor-pointer ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <h3 className="font-semibold text-xl">{faq.question}</h3>
                      <span className="transition-transform duration-300 group-open:rotate-180">
                        <ChevronDown className="h-6 w-6 text-primary" />
                      </span>
                    </summary>
                    <div className={`p-6 bg-white ${language === 'ar' ? 'text-right' : ''}`}>
                      <p className="text-gray-600">{faq.answer}</p>
                    </div>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-white">
          <div className={`container mx-auto px-4 text-center ${language === 'ar' ? 'text-right' : ''}`}>
            <h2 className="text-3xl font-black mb-4">
              {language === 'ar'
                ? "هل أنت مستعد لتحويل عملياتك الصناعية في الجبيل باستخدام أودو؟"
                : "Ready to Transform Your Jubail Industrial Operations with Odoo?"
              }
            </h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              {language === 'ar'
                ? "اتصل بمتخصصي التطبيق الصناعي لدينا اليوم لمناقشة كيف يمكننا تحسين عملياتك بحل تخطيط موارد المؤسسات أودو الذي يركز على السلامة أولاً والامتثال."
                : "Contact our industrial implementation specialists today to discuss how we can optimize your operations with a safety-first, compliance-focused Odoo ERP solution."
              }
            </p>
            <Button asChild variant="secondary" className="rounded-full" size="lg">
              <Link href={language === 'ar' ? "/ar/contact" : "/contact"}>
                {language === 'ar' ? "اتصل بنا" : "Contact Us"}
              </Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
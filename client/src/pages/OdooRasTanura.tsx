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
  Droplet,
  Beaker,
  ShieldCheck,
  Trophy,
  Users,
  Calendar,
  Blocks,
  ChevronDown,
  Flame,
  Shield,
  UploadCloud,
  Wrench
} from "lucide-react";

export default function OdooRasTanura() {
  const { language } = useLanguage();
  const consultationServices = [
    {
      id: 1,
      title: language === 'ar' ? "تحسين عمليات النفط والغاز" : "Oil & Gas Operations Optimization",
      description: language === 'ar'
        ? "تكوين أودو ERP مخصص لعمليات تكرير النفط والتصدير في رأس تنورة لتعزيز الكفاءة والامتثال."
        : "Tailored Odoo ERP configuration for Ras Tanura's oil refining and export operations to enhance efficiency and compliance.",
      icon: <Flame className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "إدارة عمليات المحطات والمصافي",
        "جدولة ومتابعة الصيانة",
        "إدارة دورة حياة المعدات"
      ] : [
        "Terminal and refinery operations management",
        "Maintenance scheduling and tracking",
        "Equipment lifecycle management"
      ]
    },
    {
      id: 2,
      title: language === 'ar' ? "حلول السلامة والامتثال" : "Safety & Compliance Solutions",
      description: language === 'ar'
        ? "تطبيقات أودو المتخصصة التي تركز على متطلبات السلامة والامتثال الصارمة لصناعة البتروكيماويات في رأس تنورة."
        : "Specialized Odoo implementations focusing on the strict safety and compliance requirements of Ras Tanura's petrochemical industry.",
      icon: <Shield className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "توثيق إجراءات السلامة",
        "الإبلاغ عن الحوادث وإدارتها",
        "تتبع الامتثال والتقارير"
      ] : [
        "Safety procedure documentation",
        "Incident reporting and management",
        "Compliance tracking and reporting"
      ]
    },
    {
      id: 3,
      title: language === 'ar' ? "حلول السحابة والوصول عن بُعد" : "Cloud & Remote Access Solutions",
      description: language === 'ar'
        ? "تطبيقات أودو السحابية الآمنة التي تمكن إدارة العمليات عن بُعد الضرورية للبيئة الصناعية في رأس تنورة."
        : "Secure cloud-based Odoo implementations enabling remote operations management essential for Ras Tanura's industrial environment.",
      icon: <UploadCloud className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "بروتوكولات الوصول الآمن عن بُعد",
        "إدارة العمليات المحمولة",
        "مزامنة البيانات في الوقت الفعلي"
      ] : [
        "Secure remote access protocols",
        "Mobile operations management",
        "Real-time data synchronization"
      ]
    },
    {
      id: 4,
      title: language === 'ar' ? "إدارة الصيانة والأصول" : "Maintenance & Asset Management",
      description: language === 'ar'
        ? "حلول أودو الشاملة لإدارة وصيانة الأصول الصناعية الواسعة في منشآت رأس تنورة."
        : "Comprehensive Odoo solutions for managing and maintaining the extensive industrial assets in Ras Tanura's facilities.",
      icon: <Wrench className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "جدولة الصيانة الوقائية",
        "تحسين مخزون قطع الغيار",
        "تنسيق فرق الصيانة"
      ] : [
        "Preventive maintenance scheduling",
        "Spare parts inventory optimization",
        "Maintenance team coordination"
      ]
    }
  ];
  
  const benefits = [
    {
      title: language === 'ar' ? "خبرة صناعة البترول" : "Petroleum Industry Expertise",
      description: language === 'ar'
        ? "يفهم مستشارونا المتطلبات الفريدة لعمليات تكرير النفط والتصدير في رأس تنورة."
        : "Our consultants understand the unique requirements of Ras Tanura's oil refining and export operations.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "خبرة الأنظمة الحرجة للسلامة" : "Safety-Critical Systems Experience",
      description: language === 'ar'
        ? "خبرة التطبيق للأنظمة التي تحافظ على أعلى معايير السلامة في البيئات الصناعية."
        : "Implementation expertise for systems that maintain the highest safety standards in industrial environments.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "العمليات الآمنة عن بُعد" : "Secure Remote Operations",
      description: language === 'ar'
        ? "حلول مصممة للإدارة الآمنة عن بُعد للعمليات في المنشآت الصناعية الحساسة."
        : "Solutions designed for secure remote management of operations in sensitive industrial facilities.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "دعم التطبيق المحلي" : "Local Implementation Support",
      description: language === 'ar'
        ? "فريق التطبيق والدعم في الموقع المألوف بالعمليات الصناعية في رأس تنورة."
        : "On-site implementation and support team familiar with Ras Tanura's industrial operations.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    }
  ];
  
  const industries = [
    {
      name: language === 'ar' ? "تكرير النفط" : "Oil Refining",
      description: language === 'ar'
        ? "حلول أودو المتخصصة لإدارة عمليات المصافي والصيانة والامتثال في رأس تنورة."
        : "Specialized Odoo solutions for refinery operations management, maintenance, and compliance in Ras Tanura.",
      icon: <Droplet className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "البتروكيماويات" : "Petrochemicals",
      description: language === 'ar'
        ? "تطبيقات تخطيط موارد المؤسسات المخصصة لإنتاج البتروكيماويات ومراقبة الجودة والتوزيع في المنطقة الشرقية."
        : "Tailored ERP implementations for petrochemical production, quality control, and distribution in the Eastern Province.",
      icon: <Beaker className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "عمليات المحطات" : "Terminal Operations",
      description: language === 'ar'
        ? "حلول متخصصة لإدارة محطة تصدير النفط في رأس تنورة وعمليات اللوجستيات المرتبطة بها."
        : "Specialized solutions for managing Ras Tanura's oil export terminal and associated logistics operations.",
      icon: <Ship className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "خدمات الدعم" : "Support Services",
      description: language === 'ar'
        ? "أنظمة تخطيط موارد المؤسسات للشركات التي تقدم خدمات الصيانة والهندسة والدعم للمجمع الصناعي في رأس تنورة."
        : "ERP systems for companies providing maintenance, engineering, and support services to Ras Tanura's industrial complex.",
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
    { name: "Jeddah", href: "/locations/odoo-jeddah" },
    { name: "Hafuf", href: "/locations/odoo-hafuf" },
    { name: "Nairyah", href: "/locations/odoo-nairyah" }
  ];
  
  const faqs = [
    {
      question: language === 'ar'
        ? "كيف تتعامل حلول أودو لديكم مع الاحتياجات المتخصصة لعمليات تكرير النفط في رأس تنورة؟"
        : "How do your Odoo solutions address the specialized needs of oil refining operations in Ras Tanura?",
      answer: language === 'ar'
        ? "تتضمن حلول أودو لدينا لعمليات تكرير النفط في رأس تنورة تكوينات متخصصة لإدارة عمليات المصافي المعقدة. ننفذ وحدات مخصصة لإدارة وحدات المعالجة وتتبع عمليات الخلط وسير عمل مراقبة الجودة الخاص بالمنتجات البترولية. يدمج نظامنا إدارة الصيانة مع جدولة الإنتاج لتقليل توقف المعدات الحرجة للمصفاة. طورنا ميزات إدارة مخزون متخصصة للمنتجات البترولية مع تتبع مواصفات المنتج ومعايير جودة المجموعة. بالإضافة إلى ذلك، تتضمن تطبيقاتنا ميزات الامتثال التنظيمي الخاصة بصناعة البترول في المملكة العربية السعودية، مع التقارير الآلية للسلطات الحكومية ووثائق الامتثال البيئي."
        : "Our Odoo solutions for Ras Tanura's oil refining operations include specialized configurations for managing complex refinery processes. We implement custom modules for processing unit management, blending operations tracking, and quality control workflows specific to petroleum products. Our system integrates maintenance management with production scheduling to minimize downtime of critical refinery equipment. We've developed specialized inventory management features for petroleum products with tracking of product specifications and batch quality parameters. Additionally, our implementations include regulatory compliance features specific to the petroleum industry in Saudi Arabia, with automated reporting for governmental authorities and environmental compliance documentation."
    },
    {
      question: language === 'ar'
        ? "هل يمكن لتطبيق أودو لديكم التعامل مع معايير السلامة العالية المطلوبة في منشآت رأس تنورة؟"
        : "Can your Odoo implementation handle the high safety standards required in Ras Tanura's facilities?",
      answer: language === 'ar'
        ? "بالتأكيد. السلامة لها الأولوية القصوى في تطبيقات أودو لدينا لمنشآت رأس تنورة. نقوم بتكوين وحدات إدارة السلامة القوية التي تشمل الإبلاغ عن الحوادث وتتبع الحوادث الوشيكة وإدارة الإجراءات التصحيحية. ينفذ نظامنا عمليات تصريح العمل الضرورية لبيئات صناعية عالية المخاطر، مع الموافقات الإلكترونية وخطوات التحقق. نقوم بتكوين لوحات معلومات توفر رؤية في الوقت الفعلي لمؤشرات السلامة وحالة الامتثال. بالنسبة لعمليات الصيانة، يتضمن نظامنا توثيق إجراءات السلامة وعمليات القفل والعزل والتكامل مع فحوصات معدات السلامة. تدعم تطبيقاتنا أيضاً إدارة تدقيق السلامة مع الجدولة وتتبع النتائج وسير عمل المعالجة المصمم خصيصاً لمتطلبات السلامة الصارمة لمنشآت النفط والغاز."
        : "Absolutely. Safety is paramount in our Odoo implementations for Ras Tanura's facilities. We configure robust safety management modules that include incident reporting, near-miss tracking, and corrective action management. Our system implements permit-to-work processes essential for high-risk industrial environments, with electronic approvals and verification steps. We configure dashboards that provide real-time visibility of safety metrics and compliance status. For maintenance operations, our system includes safety procedure documentation, lockout-tagout processes, and integration with safety equipment inspections. Our implementations also support safety audit management with scheduling, findings tracking, and remediation workflows designed specifically for the stringent safety requirements of oil and gas facilities."
    },
    {
      question: language === 'ar'
        ? "كيف تضمنون أمان البيانات للتطبيقات في المنشآت الصناعية الحساسة مثل رأس تنورة؟"
        : "How do you ensure data security for implementations in sensitive industrial facilities like Ras Tanura?",
      answer: language === 'ar'
        ? "بالنسبة للمنشآت الصناعية الحساسة في رأس تنورة، ننفذ بروتوكولات أمنية متعددة الطبقات. يبدأ هذا بتقييمات أمان الشبكة وهياكل النشر الآمنة التي يمكن أن تشمل أنظمة معزولة هوائياً عند الحاجة. ننفذ ضوابط وصول صارمة مع أذونات قائمة على الأدوار تحد من الوصول إلى البيانات التشغيلية الحساسة بناءً على متطلبات الوظيفة. جميع عمليات نقل البيانات مؤمنة بتشفير من الدرجة المؤسسية، وننفذ طرق مصادقة آمنة تشمل المصادقة متعددة العوامل للأنظمة الحرجة. تتضمن تطبيقاتنا أيضاً تسجيل تدقيق شامل لجميع إجراءات النظام وتقييمات أمنية منتظمة والامتثال لمعايير أمان أنظمة التحكم الصناعية. نعمل بشكل وثيق مع فريق أمان تكنولوجيا المعلومات لديك لضمان أن تطبيقنا يلبي متطلبات الأمان المحددة لعمليات رأس تنورة."
        : "For sensitive industrial facilities in Ras Tanura, we implement multi-layered security protocols. This begins with network security assessments and secure deployment architectures that can include air-gapped systems when required. We implement rigorous access control with role-based permissions that limit access to sensitive operational data based on job requirements. All data transmissions are secured with enterprise-grade encryption, and we implement secure authentication methods including multi-factor authentication for critical systems. Our implementations also include comprehensive audit logging of all system actions, regular security assessments, and compliance with industrial control system security standards. We work closely with your IT security team to ensure our implementation meets the specific security requirements of your Ras Tanura operations."
    },
    {
      question: language === 'ar'
        ? "هل تقدمون تطبيق ودعم في الموقع في رأس تنورة؟"
        : "Do you provide on-site implementation and support in Ras Tanura?",
      answer: language === 'ar'
        ? "نعم، نقدم خدمات تطبيق ودعم مخصصة في الموقع في رأس تنورة. يضم فريقنا مستشارين يحملون التصاريح الأمنية اللازمة وشهادات السلامة للعمل ضمن المنشآت الصناعية في المنطقة الشرقية. نجري جمع المتطلبات في الموقع وتكوين النظام وتدريب المستخدمين لضمان التطبيق الناجح. بالنسبة للعمليات المستمرة، نقدم نماذج دعم مختلفة تشمل موظفي الدعم في الموقع للعمليات الحرجة وزيارات منتظمة للموقع لفحوصات سلامة النظام ودعم طوارئ على مدار الساعة طوال أيام الأسبوع مع أوقات استجابة مضمونة. يفهم فريق الدعم لدينا الأهمية التشغيلية للأنظمة في البيئة الصناعية لرأس تنورة ويعطي الأولوية للمشاكل وفقاً لذلك لتقليل أي تأثير على عملياتك."
        : "Yes, we provide dedicated on-site implementation and support services in Ras Tanura. Our team includes consultants with the necessary security clearances and safety certifications to work within industrial facilities in the Eastern Province. We conduct on-site requirements gathering, system configuration, and user training to ensure successful implementation. For ongoing operations, we offer various support models including on-site support staff for critical operations, regular site visits for system health checks, and 24/7 emergency support with guaranteed response times. Our support team understands the operational criticality of systems in Ras Tanura's industrial environment and prioritizes issues accordingly to minimize any impact on your operations."
    },
    {
      question: language === 'ar'
        ? "كيف تتعاملون مع التكامل مع الأنظمة الصناعية المتخصصة الشائعة في منشآت رأس تنورة؟"
        : "How do you handle integration with specialized industrial systems common in Ras Tanura's facilities?",
      answer: language === 'ar'
        ? "لدينا خبرة واسعة في دمج أودو مع الأنظمة الصناعية المتخصصة النموذجية في منشآت رأس تنورة. يشمل ذلك التكامل مع أنظمة التحكم في العمليات (DCS/SCADA) وأنظمة إدارة معلومات المختبرات (LIMS) وأدوات إدارة الصيانة المتخصصة. نطور واجهات تكامل آمنة باستخدام معايير الصناعة مثل OPC UA لاتصال المعدات الصناعية حيثما ينطبق. بالنسبة لإدارة المحطات، طورنا تكاملات مخصصة مع أنظمة التحميل ومنصات وثائق الشحن. يركز نهج التكامل لدينا على سلامة البيانات والأمان، مع التحقق المناسب ومعالجة الأخطاء للحفاظ على موثوقية النظام. نعمل بشكل وثيق مع فريقك التقني وموردي الأنظمة الطرف الثالث لضمان حلول تكامل قوية وقابلة للصيانة تعزز القيمة الإجمالية لتطبيق أودو في البيئة الصناعية المعقدة لرأس تنورة."
        : "We have extensive experience integrating Odoo with the specialized industrial systems typical in Ras Tanura's facilities. This includes integration with process control systems (DCS/SCADA), laboratory information management systems (LIMS), and specialized maintenance management tools. We develop secure integration interfaces using industry standards like OPC UA for industrial equipment communication where applicable. For terminal management, we've developed custom integrations with loading systems and shipping documentation platforms. Our integration approach emphasizes data integrity and security, with appropriate validation and error handling to maintain system reliability. We work closely with your technical team and third-party system vendors to ensure robust, maintainable integration solutions that enhance the overall value of your Odoo implementation in Ras Tanura's complex industrial environment."
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "استشارات أودو في رأس تنورة | تخطيط موارد المؤسسات لصناعة البترول | أكيوريت"
          : "Odoo Consultation in Ras Tanura | Petroleum Industry ERP | Accurate"
        }
        description={language === 'ar'
          ? "خدمات استشارات أودو المتخصصة لمنشآت النفط والبتروكيماويات في رأس تنورة. حلول خبيرة لتخطيط موارد المؤسسات لعمليات التكرير وإدارة المحطات والصيانة الصناعية مع ميزات السلامة والامتثال الخاصة بالصناعة."
          : "Specialized Odoo consultation services for Ras Tanura's oil and petrochemical facilities. Expert ERP solutions for refinery operations, terminal management, and industrial maintenance with industry-specific safety and compliance features."
        }
        keywords={language === 'ar'
          ? [
              "استشارات أودو رأس تنورة",
              "تخطيط موارد المؤسسات لمصافي النفط",
              "حلول صناعة البترول",
              "عمليات محطات رأس تنورة",
              "تخطيط موارد المؤسسات للصيانة الصناعية",
              "الامتثال لسلامة المصافي",
              "أنظمة مقاولي أرامكو السعودية",
              "تخطيط موارد المؤسسات الصناعية بالمنطقة الشرقية",
              "أودو للنفط والغاز"
            ]
          : [
              "Odoo consultation Ras Tanura", 
              "Oil refinery ERP", 
              "Petroleum industry solutions", 
              "Ras Tanura terminal operations", 
              "Industrial maintenance ERP", 
              "Refinery safety compliance", 
              "Saudi Aramco contractor systems", 
              "Eastern Province industrial ERP",
              "Odoo oil and gas"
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
            <div className={`max-w-3xl mx-auto text-center ${language === 'ar' ? 'text-center' : ''}`}>
              <h1 className={`text-4xl md:text-5xl font-black text-[#000000] mb-6 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar' 
                  ? "استشارات أودو في رأس تنورة"
                  : "Odoo Consultation in Ras Tanura"
                }
              </h1>
              <p className={`text-lg text-gray-700 mb-8 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات استشارات أودو المتخصصة لتخطيط موارد المؤسسات لعمليات البترول والصناعة في رأس تنورة. يقدم مستشارونا الخبراء حلولًا مخصصة لتكرير النفط وعمليات المحطات وخدمات الدعم مع ميزات السلامة والامتثال الخاصة بالصناعة."
                  : "Specialized Odoo ERP consultation services for Ras Tanura's petroleum and industrial operations. Our expert consultants provide tailored solutions for oil refining, terminal operations, and support services with industry-specific safety and compliance features."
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
                  ? "لماذا تختار استشارات أودو لدينا في رأس تنورة"
                  : "Why Choose Our Odoo Consultation in Ras Tanura"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "نقدم خدمات استشارات أودو المتخصصة المصممة خصيصاً للبيئة الصناعية الفريدة لمنشآت البترول في رأس تنورة."
                  : "We deliver specialized Odoo consultation services tailored to the unique industrial environment of Ras Tanura's petroleum facilities."
                }
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-8 border border-gray-100">
                  <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className="bg-primary/10 rounded-full p-2">
                      {benefit.icon}
                    </div>
                    <h3 className={`font-bold text-xl text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>{benefit.title}</h3>
                  </div>
                  <p className={`text-gray-700 text-lg ${language === 'ar' ? 'text-right' : ''}`}>{benefit.description}</p>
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
                  ? "خدمات استشارات أودو لدينا في رأس تنورة"
                  : "Our Odoo Consultation Services in Ras Tanura"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات استشارات متخصصة مصممة للاحتياجات التشغيلية الحرجة لمنشآت رأس تنورة الصناعية."
                  : "Specialized consultation services designed for the critical operational needs of Ras Tanura's industrial facilities."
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
                      <h3 className={`text-2xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>{service.id}. {service.title}</h3>
                      <p className={`text-gray-700 mb-6 text-lg max-w-2xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>{service.description}</p>
                      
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
                  ? "الصناعات التي نخدمها في رأس تنورة"
                  : "Industries We Serve in Ras Tanura"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات استشارات أودو لدينا مصممة خصيصاً للقطاعات الصناعية المحددة في رأس تنورة."
                  : "Our Odoo consultation services are tailored to the specific industrial sectors of Ras Tanura."
                }
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {industries.map((industry, index) => (
                <div key={index} className={`bg-gray-50 rounded-lg p-8 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100 ${language === 'ar' ? 'text-center' : ''}`}>
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                    {industry.icon}
                  </div>
                  <h3 className={`font-bold text-xl text-[#000000] mb-3 ${language === 'ar' ? 'text-center' : ''}`}>{industry.name}</h3>
                  <p className={`text-gray-700 text-base ${language === 'ar' ? 'text-center' : ''}`}>{industry.description}</p>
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
                  ? "مع أكثر من عقد من الخبرة في تطبيق حلول أودو ERP في المملكة العربية السعودية، يقدم فريقنا أنظمة مخصصة ومتوافقة مع هيئة الزكاة والضريبة والجمارك للشركات عبر المملكة."
                  : "With over a decade of experience implementing Odoo ERP solutions in Saudi Arabia, our team delivers customized, ZATCA-compliant systems for businesses across the Kingdom."
                }
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 max-w-4xl mx-auto">
              {statistics.map((stat, index) => (
                <div key={index} className={`bg-white rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 ${language === 'ar' ? 'text-center' : ''}`}>
                  <div className="flex justify-center mb-4">
                    {stat.icon}
                  </div>
                  <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</h3>
                  <p className={`text-gray-700 text-lg ${language === 'ar' ? 'text-center' : ''}`}>{stat.label}</p>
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
                  ? "إلى جانب رأس تنورة، نقدم خدمات استشارات أودو الخبيرة في جميع أنحاء المملكة العربية السعودية"
                  : "Beyond Ras Tanura, we provide expert Odoo consultation services across Saudi Arabia"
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
                  ? "أسئلة شائعة حول خدمات استشارات أودو لدينا في رأس تنورة"
                  : "Common questions about our Odoo consultation services in Ras Tanura"
                }
              </p>
            </div>
            
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                  <details className="group">
                    <summary className={`flex items-center justify-between gap-4 p-6 bg-white cursor-pointer ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <h3 className={`font-semibold text-xl text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>{faq.question}</h3>
                      <span className="transition-transform duration-300 group-open:rotate-180">
                        <ChevronDown className="h-6 w-6 text-primary" />
                      </span>
                    </summary>
                    <div className="p-6 pt-2 bg-white">
                      <p className={`text-gray-600 text-lg ${language === 'ar' ? 'text-right' : ''}`}>{faq.answer}</p>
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
                ? "عزز عمليات رأس تنورة مع أودو"
                : "Enhance Your Ras Tanura Operations with Odoo"
              }
            </h2>
            <p className={`text-lg mb-8 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
              {language === 'ar'
                ? "اتصل بمستشارينا الصناعيين المتخصصين اليوم لمناقشة كيف يمكننا تحسين عملياتك بحلول أودو ERP المخصصة للبيئة الصناعية الفريدة في رأس تنورة."
                : "Contact our specialized industrial consultants today to discuss how we can optimize your operations with tailored Odoo ERP solutions for Ras Tanura's unique industrial environment."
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
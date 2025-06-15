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
  FileText,
  Settings,
  LayoutList,
  Laptop,
  ClipboardList
} from "lucide-react";

export default function OdooNairyah() {
  const { language } = useLanguage();
  const consultationServices = [
    {
      id: 1,
      title: language === 'ar' ? "تحليل الأعمال" : "Business Analysis",
      description: language === 'ar'
        ? "تحليل معمق لعمليات عملك لتحديد نقاط الضعف وفرص التحسين في نعيرية."
        : "In-depth analysis of your business operations to identify pain points and optimization opportunities in Nairyah.",
      icon: <FileText className="h-6 w-6 text-primary" />,
      features: language === 'ar'
        ? [
            "تقييم عمليات عملك الحالية",
            "تحديد المجالات التي تحتاج إلى تحسين",
            "جمع مفصل للمتطلبات وفقاً لاحتياجاتك"
          ]
        : [
            "Assessment of your current business processes",
            "Identification of areas needing improvement",
            "Detailed requirements gathering of your needs"
          ]
    },
    {
      id: 2,
      title: language === 'ar' ? "تحسين العمليات" : "Process Optimization",
      description: language === 'ar'
        ? "إعادة تصميم سير عمل عملك للقضاء على عدم الكفاءة وتعزيز الإنتاجية لعمليات نعيرية."
        : "Redesign your business workflows to eliminate inefficiencies and enhance productivity for your Nairyah operations.",
      icon: <Settings className="h-6 w-6 text-primary" />,
      features: language === 'ar'
        ? [
            "توصيات سير العمل المبسطة",
            "تحديد فرص الأتمتة",
            "توحيد العمليات وتوثيقها"
          ]
        : [
            "Streamlined workflow recommendations",
            "Automation opportunities identification",
            "Process standardization and documentation"
          ]
    },
    {
      id: 3,
      title: language === 'ar' ? "توصيات الحلول" : "Solution Recommendations",
      description: language === 'ar'
        ? "اقتراحات وحدات أودو المخصصة بناءً على متطلبات عملك المحددة في نعيرية."
        : "Tailored Odoo module suggestions based on your specific business requirements in Nairyah.",
      icon: <LayoutList className="h-6 w-6 text-primary" />,
      features: language === 'ar'
        ? [
            "اختيار وحدات أودو المخصصة",
            "توصيات الميزات بناءً على احتياجات العمل",
            "مقارنة الخيارات مع تحليل التكلفة والفائدة"
          ]
        : [
            "Customized Odoo module selection",
            "Feature recommendations based on business needs",
            "Comparison of options with cost-benefit analysis"
          ]
    },
    {
      id: 4,
      title: language === 'ar' ? "تكامل الأنظمة" : "Systems Integration",
      description: language === 'ar'
        ? "ربط أودو بأنظمة البرمجيات الحالية لديك لنظام أعمال موحد في نعيرية."
        : "Connect Odoo with your existing software systems for a unified business ecosystem in Nairyah.",
      icon: <Laptop className="h-6 w-6 text-primary" />,
      features: language === 'ar'
        ? [
            "تخطيط تكامل واجهة برمجة التطبيقات",
            "استراتيجية نقل البيانات",
            "حلول ربط النظم القديمة"
          ]
        : [
            "API integration planning",
            "Data migration strategy",
            "Legacy system connectivity solutions"
          ]
    },
    {
      id: 5,
      title: language === 'ar' ? "تخطيط نقل البيانات" : "Data Migration Planning",
      description: language === 'ar'
        ? "استراتيجية شاملة لنقل بيانات عملك إلى أودو بدون فقدان وبأقل تعطيل."
        : "Comprehensive strategy for transferring your business data to Odoo with zero loss and minimal disruption.",
      icon: <ClipboardList className="h-6 w-6 text-primary" />,
      features: language === 'ar'
        ? [
            "خطة نقل البيانات الكاملة من الأنظمة الحالية إلى أودو",
            "منهجية تنظيف البيانات والتحقق من صحتها",
            "نهج الهجرة التدريجية لتقليل تعطيل الأعمال"
          ]
        : [
            "Complete data transfer plan from existing systems to Odoo",
            "Data cleaning and validation methodology",
            "Phased migration approach to minimize business disruption"
          ]
    },
    {
      id: 6,
      title: language === 'ar' ? "التدريب وإدارة التغيير" : "Training and Change Management",
      description: language === 'ar'
        ? "إعداد فريقك لاعتماد أودو بنجاح مع التدريب الشامل وإدارة التغيير في نعيرية."
        : "Prepare your team for successful Odoo adoption with comprehensive training and change management in Nairyah.",
      icon: <Users className="h-6 w-6 text-primary" />,
      features: language === 'ar'
        ? [
            "تطوير برنامج تدريب المستخدمين",
            "استراتيجية إدارة التغيير",
            "خطة الدعم المستمر ونقل المعرفة"
          ]
        : [
            "User training program development",
            "Change management strategy",
            "Ongoing support and knowledge transfer plan"
          ]
    }
  ];
  
  const benefits = [
    {
      title: language === 'ar' ? "تحسين اتخاذ القرارات" : "Improved Decision-Making",
      description: language === 'ar'
        ? "الوصول إلى البيانات والرؤى في الوقت الفعلي لقرارات استراتيجية أفضل في عملك في نعيرية."
        : "Access to real-time data and insights for better strategic decisions in your Nairyah business.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "تعزيز الكفاءة التشغيلية" : "Enhanced Operational Efficiency",
      description: language === 'ar'
        ? "سير العمل المبسط والعمليات الآلية لزيادة الإنتاجية وتقليل العمل اليدوي."
        : "Streamlined workflows and automated processes to increase productivity and reduce manual work.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "توفير التكاليف" : "Cost Savings",
      description: language === 'ar'
        ? "تقليل التكاليف التشغيلية من خلال تحسين عمليات الأعمال والقضاء على الأنظمة المتكررة."
        : "Reduce operational costs through optimized business processes and elimination of redundant systems.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "نمو الأعمال" : "Business Growth",
      description: language === 'ar'
        ? "حلول قابلة للتوسع تنمو مع احتياجات عملك في نعيرية وما بعدها."
        : "Scalable solutions that grow with your business needs in Nairyah and beyond.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    }
  ];
  
  const industries = [
    {
      name: language === 'ar' ? "اللوجستيات والنقل" : "Logistics and Transport",
      description: language === 'ar'
        ? "تحسين إدارة الأسطول وتتبع التسليم وعمليات اللوجستيات لعملك في نعيرية."
        : "Optimize fleet management, delivery tracking, and logistics operations for your Nairyah business.",
      icon: <Building2 className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "البناء والمقاولات" : "Construction and Contracting",
      description: language === 'ar'
        ? "إدارة المشاريع والموارد والمقاولين بكفاءة مع حلول أودو المخصصة."
        : "Manage projects, resources, and contractors efficiently with tailored Odoo solutions.",
      icon: <Construction className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "التجارة والتجزئة" : "Trading and Retail",
      description: language === 'ar'
        ? "تبسيط المخزون والمبيعات والمشتريات مع أنظمة إدارة الأعمال المتكاملة."
        : "Streamline inventory, sales, and purchasing with integrated business management systems.",
      icon: <Store className="h-6 w-6 text-primary" />
    },
    {
      name: language === 'ar' ? "التصنيع" : "Manufacturing",
      description: language === 'ar'
        ? "التحكم في الإنتاج والمخزون وعمليات سلسلة التوريد مع حلول أودو الشاملة."
        : "Control production, inventory, and supply chain operations with comprehensive Odoo solutions.",
      icon: <GraduationCap className="h-6 w-6 text-primary" />
    }
  ];
  
  const trustReasons = [
    {
      title: language === 'ar' ? "شريك أودو الرسمي" : "Official Odoo Partner",
      description: language === 'ar'
        ? "نحن شريك أودو الفضي المعتمد مع خبرة مثبتة في التطبيق"
        : "We are a certified Odoo Silver Partner with proven implementation expertise",
      icon: <ShieldCheck className="h-10 w-10 text-primary" />
    },
    {
      title: language === 'ar' ? "معرفة السوق المحلية" : "Local Market Knowledge",
      description: language === 'ar'
        ? "فهم عميق لبيئة الأعمال والتحديات في نعيرية"
        : "Deep understanding of Nairyah's business environment and challenges",
      icon: <Trophy className="h-10 w-10 text-primary" />
    },
    {
      title: language === 'ar' ? "نجاح مثبت" : "Proven Success",
      description: language === 'ar'
        ? "سجل حافل من تطبيقات أودو الناجحة في جميع أنحاء المملكة العربية السعودية"
        : "Track record of successful Odoo implementations across Saudi Arabia",
      icon: <CheckCircle2 className="h-10 w-10 text-primary" />
    },
    {
      title: language === 'ar' ? "نهج يركز على العملاء" : "Customer-Centric Approach",
      description: language === 'ar'
        ? "التركيز على تقديم حلول تلبي احتياجات عملك المحددة"
        : "Focused on delivering solutions that address your specific business needs",
      icon: <Users className="h-10 w-10 text-primary" />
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
    { name: "Al Khobar", href: "/locations/odoo-khobar" },
    { name: "Dammam", href: "/locations/odoo-dammam" },
    { name: "Riyadh", href: "/locations/odoo-riyadh" },
    { name: "Jubail", href: "/locations/odoo-jubail" },
    { name: "Jeddah", href: "/locations/odoo-jeddah" },
    { name: "Ras Tanura", href: "/locations/odoo-ras-tanura" },
    { name: "Hafuf", href: "/locations/odoo-hafuf" }
  ];
  
  const faqs = [
    {
      question: language === 'ar'
        ? "ما هي استشارات أودو ولماذا أحتاجها لعملي في نعيرية؟"
        : "What is Odoo Consultation and why do I need it for my business in Nairyah?",
      answer: language === 'ar'
        ? "استشارات أودو هي خدمة مهنية تساعد الشركات في تحديد أفضل الطرق لتطبيق نظام أودو لتخطيط موارد المؤسسات لتلبية احتياجاتها المحددة. بالنسبة للشركات في نعيرية، فهي ضرورية لضمان الحصول على حل مخصص يعالج التحديات التشغيلية الفريدة، ويحسن سير العمل، ويعظم عائد الاستثمار في أودو."
        : "Odoo Consultation is a professional service that helps businesses identify the best ways to implement Odoo ERP to meet their specific needs. For Nairyah businesses, it's essential as it ensures you get a tailored solution that addresses your unique operational challenges, optimizes your workflows, and maximizes your return on investment in Odoo."
    },
    {
      question: language === 'ar'
        ? "كم من الوقت تستغرق عملية استشارات أودو للأعمال في نعيرية؟"
        : "How long does the Odoo consultation process take for a business in Nairyah?",
      answer: language === 'ar'
        ? "تختلف مدة الاستشارة حسب حجم عملك وتعقيده. بالنسبة لمعظم الشركات الصغيرة والمتوسطة في نعيرية، تستغرق الاستشارة الأولية عادة 1-2 أسبوع. قد تتطلب الشركات الكبيرة 3-4 أسابيع لتقييم شامل. هدفنا هو الشمولية مع احترام قيود وقتك."
        : "The consultation duration varies depending on your business size and complexity. For most small to medium businesses in Nairyah, the initial consultation typically takes 1-2 weeks. Larger enterprises may require 3-4 weeks for a comprehensive assessment. Our goal is to be thorough while respecting your time constraints."
    },
    {
      question: language === 'ar'
        ? "هل تقدمون مستشارين ناطقين بالعربية لمشاريع أودو في نعيرية؟"
        : "Do you provide Arabic-speaking consultants for Odoo projects in Nairyah?",
      answer: language === 'ar'
        ? "نعم، لدينا مستشارو أودو ناطقون بالعربية بطلاقة ويفهمون بيئة الأعمال المحلية في نعيرية. يمكن لفريقنا التواصل بفعالية باللغتين العربية والإنجليزية، مما يضمن التواصل الواضح طوال مشروعك ويجعل عملية الاستشارة أكثر راحة وكفاءة."
        : "Yes, we have fluent Arabic-speaking Odoo consultants who understand the local business environment in Nairyah. Our team can communicate effectively in both Arabic and English, ensuring clear communication throughout your project and making the consultation process more comfortable and efficient."
    },
    {
      question: language === 'ar'
        ? "ما هي الصناعات التي تخدمونها بخدمات استشارات أودو في نعيرية؟"
        : "What industries do you serve with Odoo consultation in Nairyah?",
      answer: language === 'ar'
        ? "نقدم خدمات استشارات أودو لصناعات متنوعة في نعيرية، بما في ذلك اللوجستيات والنقل، والبناء والمقاولات، والتجارة والتجزئة، والتصنيع. لدى مستشارينا معرفة متخصصة في هذه القطاعات، مع فهم التحديات الفريدة التي تواجهها الشركات في البيئة الاقتصادية لنعيرية."
        : "We provide Odoo consultation services to diverse industries in Nairyah, including logistics and transportation, construction and contracting, trading and retail, and manufacturing. Our consultants have specialized knowledge in these sectors, understanding the unique challenges businesses face in Nairyah's economic environment."
    },
    {
      question: language === 'ar'
        ? "ماذا يحدث بعد اكتمال مرحلة استشارات أودو؟"
        : "What happens after the Odoo consultation phase is complete?",
      answer: language === 'ar'
        ? "بعد الاستشارة، نقدم لك خطة تطبيق مفصلة تتضمن الوحدات الموصى بها، والتخصيصات، والجدول الزمني، والميزانية. إذا اخترت المتابعة، ننتقل بسلاسة إلى مرحلة التطبيق. يمكن لفريق نعيرية لدينا التعامل مع دورة حياة المشروع بالكامل بما في ذلك التطبيق ونقل البيانات والتدريب والدعم المستمر."
        : "After consultation, we provide you with a detailed implementation plan including recommended modules, customizations, timeline, and budget. If you choose to proceed, we seamlessly transition to the implementation phase. Our Nairyah team can handle the entire project lifecycle including implementation, data migration, training, and ongoing support."
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "استشارات أودو في نعيرية | خبراء استشاريون أودو | إدارة أكيوريت"
          : "Odoo Consultation in Nairyah | Expert Odoo Consultants | Accurate Management"
        }
        description={language === 'ar'
          ? "خدمات استشارات أودو احترافية في نعيرية. يقوم خبراؤنا الاستشاريون بتحليل احتياجات عملك وتقديم حلول أودو مخصصة لتخطيط موارد المؤسسات لتعزيز الكفاءة والنمو."
          : "Professional Odoo consultation services in Nairyah. Our expert consultants analyze your business needs and provide tailored Odoo ERP solutions for enhanced efficiency and growth."
        }
        keywords={language === 'ar'
          ? [
              "استشارات أودو نعيرية",
              "استشاريو أودو نعيرية",
              "استشارات تخطيط موارد المؤسسات نعيرية",
              "تحليل الأعمال نعيرية",
              "حلول أودو للأعمال نعيرية",
              "استشارات تنفيذ أودو",
              "مستشارو تخطيط موارد المؤسسات نعيرية",
              "تحسين عمليات الأعمال أودو",
              "أودو المملكة العربية السعودية"
            ]
          : [
              "Odoo consultation Nairyah", 
              "Odoo consultants Nairyah", 
              "ERP consultation Nairyah", 
              "Business analysis Nairyah", 
              "Odoo business solutions Nairyah", 
              "Odoo implementation consultancy", 
              "ERP advisors Nairyah", 
              "Odoo business process optimization",
              "Odoo Saudi Arabia"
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
                  ? "استشارات أودو في نعيرية"
                  : "Odoo Consultation in Nairyah"
                }
              </h1>
              <p className={`text-lg text-gray-700 mb-8 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "قم بتبسيط أعمالك مع استشارات أودو المهنية في نعيرية. توفر أكيوريت، شريك أودو الفضي الرسمي، توجيهات خبيرة لتحسين عمليات عملك من خلال حلول أودو المخصصة لتخطيط موارد المؤسسات والمصممة خصيصًا لتلبية احتياجات عملك الفريدة في نعيرية."
                  : "Streamline Your Business with Professional Odoo Consultation in Nairyah. Accurate, an official Odoo Silver Partner, delivers expert guidance for optimizing your business processes with customized Odoo ERP solutions tailored to the unique needs of your Nairyah business."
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

        {/* Why Choose Section */}
        <section className="py-16 bg-white">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-12 ${language === 'ar' ? 'text-center' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "لماذا تختار استشارات أودو لعملك في نعيرية؟"
                  : "Why Choose Odoo Consultation for Your Business in Nairyah?"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "تقدم خدمات استشارات أودو المهنية لدينا حلولاً مخصصة لمعالجة احتياجات عملك المحددة في نعيرية."
                  : "Our professional Odoo consultation services deliver tailored solutions to address your specific business needs in Nairyah."
                }
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                  ? "خدمات استشارات أودو لدينا في نعيرية"
                  : "Our Odoo Consultation Services in Nairyah"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات استشارات شاملة لتوجيه رحلة تطبيق أودو من البداية إلى النهاية."
                  : "Comprehensive consultation services to guide your Odoo implementation journey from start to finish."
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
                  ? "الصناعات التي نخدمها في نعيرية"
                  : "Industries We Serve in Nairyah"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "خدمات استشارات أودو لدينا مصممة لتلبية الاحتياجات المحددة لمختلف الصناعات في نعيرية."
                  : "Our Odoo consultation services are tailored to meet the specific needs of various industries in Nairyah."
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

        {/* Trust Reasons Section */}
        <section className="py-16 bg-gray-50">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-12 ${language === 'ar' ? 'text-center' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "لماذا تختار الشركات في نعيرية أكيوريت"
                  : "Why Businesses in Nairyah Choose Accurate"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "موثوق بها من قبل الشركات في جميع أنحاء نعيرية لخبرتنا ونهجنا الذي يركز على العملاء."
                  : "Trusted by businesses across Nairyah for our expertise and customer-centric approach."
                }
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              {trustReasons.map((reason, index) => (
                <div key={index} className={`bg-white rounded-lg shadow-sm p-8 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100 ${language === 'ar' ? 'text-center' : ''}`}>
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                    {reason.icon}
                  </div>
                  <h3 className={`font-bold text-xl text-[#000000] mb-3 ${language === 'ar' ? 'text-center' : ''}`}>{reason.title}</h3>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-center' : ''}`}>{reason.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Statistics Section */}
        <section className="py-16 bg-white">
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
                  ? "مع أكثر من عقد من الخبرة في تطبيق حلول أودو لتخطيط موارد المؤسسات في المملكة العربية السعودية، يقدم فريقنا أنظمة مخصصة ومتوافقة مع زاتكا للشركات في جميع أنحاء المملكة."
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
        <section className="py-16 bg-gray-50">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`text-center mb-12 ${language === 'ar' ? 'text-center' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "أكيوريت: شريك أودو الرائد يخدم المدن الكبرى في المملكة العربية السعودية"
                  : "Accurate: Leading Odoo Partner Serving Major Cities in Saudi Arabia"
                }
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? "نقدم خدمات استشارات أودو المتخصصة في جميع أنحاء المملكة العربية السعودية"
                  : "We provide expert Odoo consultation services across Saudi Arabia"
                }
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {cities.map((city, index) => (
                <Button key={index} variant="outline" asChild className="border-primary/20 hover:bg-primary/5">
                  <Link href={city.href}>
                    {language === 'ar'
                      ? `استشارات أودو في ${city.name}`
                      : `Odoo Consultation in ${city.name}`
                    }
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-white">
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
                  ? "الأسئلة الشائعة حول استشارات أودو في نعيرية"
                  : "Common questions about Odoo consultation in Nairyah"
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
                ? "تواصل معنا للحصول على استشارات أودو في نعيرية"
                : "Contact Us for Odoo Consultation in Nairyah"
              }
            </h2>
            <p className={`text-lg mb-8 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
              {language === 'ar'
                ? "هل أنت مستعد لتحويل عمليات عملك مع نظام أودو لتخطيط موارد المؤسسات؟ تواصل مع فريقنا من خبراء استشارات أودو في نعيرية للحصول على تقييم شخصي."
                : "Ready to transform your business operations with Odoo ERP? Contact our team of Odoo consultation experts in Nairyah for a personalized assessment."
              }
            </p>
            <Button asChild variant="secondary" className="rounded-full" size="lg">
              <Link href={language === 'ar' ? "/ar/contact" : "/contact"}>
                {language === 'ar' ? "تواصل معنا" : "Contact Us"}
              </Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
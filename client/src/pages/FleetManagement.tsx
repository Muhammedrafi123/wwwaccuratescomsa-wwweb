import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  Car,
  TrendingUp,
  BarChart2,
  Settings,
  Clock,
  FileText,
  Shield,
  Truck,
  HardDrive,
  Layers,
  Wrench,
  CreditCard,
  PieChart,
  Check,
  DollarSign
} from "lucide-react";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";

export default function FleetManagement() {
  const { language } = useLanguage();
  // Define key features
  const features = [
    {
      title: language === 'ar' ? "نظرة عامة على المركبات" : "Vehicle Overview",
      description: language === 'ar' 
        ? "إدارة وتتبع شاملين لمعلومات المركبات"
        : "Comprehensive vehicle information management and tracking",
      icon: <Car className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "سجلات الخدمة" : "Service Records",
      description: language === 'ar'
        ? "تتبع تاريخ الصيانة والإصلاحات واحتياجات الخدمة القادمة"
        : "Track maintenance history, repairs, and upcoming service needs",
      icon: <Wrench className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "مراقبة الوقود" : "Fuel Monitoring",
      description: language === 'ar'
        ? "مراقبة وتحليل استهلاك الوقود وكفاءته"
        : "Monitor and analyze fuel consumption and efficiency",
      icon: <TrendingUp className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "قراءات عداد المسافات" : "Odometer Readings",
      description: language === 'ar'
        ? "تتبع آلي لمسافة المركبة وأنماط الاستخدام"
        : "Automated tracking of vehicle mileage and usage patterns",
      icon: <BarChart2 className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "مصنعو المركبات" : "Vehicle Manufacturers",
      description: language === 'ar'
        ? "إدارة ماركات المركبات والموديلات والمواصفات"
        : "Manage vehicle makes, models and specifications",
      icon: <Truck className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "تقارير تحليل التكلفة" : "Cost Analysis Reports",
      description: language === 'ar'
        ? "تقارير مفصلة عن تكاليف تشغيل الأسطول والكفاءة"
        : "Detailed reports on fleet operating costs and efficiency",
      icon: <PieChart className="h-5 w-5" />
    }
  ];

  // Define module highlights
  const moduleHighlights = [
    {
      title: language === 'ar' ? "إدارة التأمين" : "Insurance Management",
      description: language === 'ar'
        ? "تتبع بوالص التأمين والتجديدات والمطالبات لكل مركبة"
        : "Track insurance policies, renewals, and claims for each vehicle",
      icon: <Shield className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "إدارة معلومات السائقين" : "Driver Information Management",
      description: language === 'ar'
        ? "الاحتفاظ بملفات السائقين والتراخيص وسجلات الأداء"
        : "Maintain driver profiles, licenses, and performance records",
      icon: <FileText className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "مراقبة الوقود" : "Fuel Monitoring",
      description: language === 'ar'
        ? "تتبع استهلاك الوقود والتكاليف والكفاءة عبر أسطولك"
        : "Track fuel consumption, costs, and efficiency across your fleet",
      icon: <TrendingUp className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "البيانات الرئيسية القابلة للتكوين" : "Configurable Master Data",
      description: language === 'ar'
        ? "تخصيص هيكل بيانات الأسطول لتلبية احتياجات العمل المحددة"
        : "Customize your fleet data structure to meet specific business needs",
      icon: <Settings className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "المحاسبة المتكاملة" : "Integrated Accounting",
      description: language === 'ar'
        ? "ربط عمليات الأسطول بسلاسة مع المحاسبة المالية"
        : "Seamlessly connect fleet operations with your financial accounting",
      icon: <DollarSign className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "تكامل المبيعات والمشتريات" : "Sales & Purchase Integration",
      description: language === 'ar'
        ? "ربط اقتناء المركبات والتخلص منها مع عمليات المشتريات"
        : "Link vehicle acquisitions and disposals with procurement processes",
      icon: <CreditCard className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "تتبع المستودعات وقطع الغيار" : "Warehouse & Spare Parts Tracking",
      description: language === 'ar'
        ? "إدارة مخزون قطع غيار المركبات ومستلزمات الصيانة"
        : "Manage inventory of vehicle parts and maintenance supplies",
      icon: <Layers className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "إنشاء أوامر العمل" : "Work Order Creation",
      description: language === 'ar'
        ? "إنشاء وتتبع أوامر عمل الصيانة والإصلاح"
        : "Generate and track maintenance and repair work orders",
      icon: <Clock className="h-5 w-5" />
    }
  ];

  // Define benefits
  const benefits = [
    {
      title: language === 'ar' ? "تقليل التكاليف التشغيلية" : "Reduce Operational Costs",
      description: language === 'ar'
        ? "تحديد فرص توفير التكلفة وتحسين كفاءة الأسطول"
        : "Identify cost-saving opportunities and optimize fleet efficiency"
    },
    {
      title: language === 'ar' ? "تحسين استخدام الأسطول" : "Improve Fleet Utilization",
      description: language === 'ar'
        ? "زيادة استخدام المركبات إلى أقصى حد وتقليل وقت الخمول غير الضروري"
        : "Maximize vehicle usage and reduce unnecessary idle time"
    },
    {
      title: language === 'ar' ? "تعزيز تخطيط الصيانة" : "Enhance Maintenance Planning",
      description: language === 'ar'
        ? "منع الأعطال من خلال جدولة الصيانة الاستباقية"
        : "Prevent breakdowns with proactive maintenance scheduling"
    },
    {
      title: language === 'ar' ? "تبسيط المهام الإدارية" : "Streamline Administrative Tasks",
      description: language === 'ar'
        ? "أتمتة الأعمال الورقية وتقليل إدخال البيانات اليدوي"
        : "Automate paperwork and reduce manual data entry"
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "إدارة الأسطول أودو | نظام إدارة المركبات | أكيوريت"
          : "Odoo Fleet Management | Vehicle Management System | Accurate"
        }
        description={language === 'ar'
          ? "اكتسب ميزة تنافسية في عمليات الأسطول والنقل مع حل إدارة الأسطول الشامل من أودو. مثالي للشركات في المملكة العربية السعودية التي تدير أساطيل المركبات."
          : "Gain the competitive edge in fleet and transport operations with our comprehensive Odoo Fleet Management solution. Perfect for businesses in Saudi Arabia managing vehicle fleets."
        }
        keywords={language === 'ar'
          ? [
              "إدارة الأسطول أودو",
              "نظام إدارة المركبات",
              "إدارة الأسطول في المملكة العربية السعودية",
              "برنامج إدارة النقل",
              "تتبع صيانة المركبات",
              "مراقبة استهلاك الوقود",
              "تحليل تكلفة الأسطول",
              "نظام تتبع المركبات"
            ]
          : [
              "Odoo Fleet Management",
              "Vehicle Management System",
              "Fleet Management Saudi Arabia",
              "Transport management software",
              "Vehicle maintenance tracking",
              "Fuel consumption monitoring",
              "Fleet cost analysis",
              "Vehicle tracking system"
            ]
        }
        ogType="website"
      />
      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className={`flex flex-col md:flex-row md:items-center ${language === 'ar' ? 'md:flex-row-reverse' : ''}`}>
              <div className={`md:w-1/2 mb-10 md:mb-0 ${language === 'ar' ? 'text-right' : ''}`}>
                <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                  {language === 'ar' ? 'شريك أودو الفضي المعتمد' : 'CERTIFIED ODOO SILVER PARTNER'}
                </span>
                <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                  {language === 'ar' ? 'إدارة الأسطول أودو' : 'Odoo Fleet Management'}
                </h1>
                <p className="text-xl mb-6 font-medium text-teal-50">
                  {language === 'ar' 
                    ? 'اكتسب ميزة تنافسية في عمليات الأسطول والنقل'
                    : 'Gain the Competitive Edge in Fleet and Transport Operations'
                  }
                </p>
                <p className="text-lg mb-6 max-w-xl">
                  {language === 'ar'
                    ? 'قم بتبسيط إدارة مركباتك، وتقليل التكاليف التشغيلية، وتحسين الكفاءة مع حل إدارة الأسطول الشامل المصمم للشركات في المملكة العربية السعودية.'
                    : 'Streamline your vehicle management, reduce operational costs, and improve efficiency with our comprehensive Fleet Management solution designed for businesses in Saudi Arabia.'
                  }
                </p>
              </div>
              <div className={`md:w-1/2 flex justify-center ${language === 'ar' ? 'order-first md:order-none' : ''}`}>
                <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20 max-w-md">
                  <h3 className={`text-xl font-bold mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' 
                      ? 'مصمم لحل تحدياتك الفريدة'
                      : 'Tailored to Solve Your Unique Challenges'
                    }
                  </h3>
                  <p className={`mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'مبني للشركات من جميع الأحجام، يعالج حل إدارة الأسطول من أودو احتياجات عمليات الأسطول المحددة بما في ذلك تتبع المركبات، وجدولة الصيانة، ومراقبة التكلفة.'
                      : 'Built for businesses of all sizes, our Odoo Fleet Management solution addresses specific fleet operations needs including vehicle tracking, maintenance scheduling, and cost control.'
                    }
                  </p>
                  <Button asChild size="lg" className="w-full rounded-full bg-white text-primary hover:bg-gray-100">
                    <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                      {language === 'ar' ? 'طلب عرض توضيحي' : 'Request Demo'}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Intro Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-[#000000] mb-12">
              {language === 'ar' ? 'مميزات إدارة الأسطول أودو' : 'Odoo Fleet Management Features'}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-1 bg-primary/10">
                  <div className="flex space-x-1.5 p-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                </div>
                <div className="p-4">
                  <img
                    src="/attached_assets/Odoo Fleet Management - Vehicles Overview.png"
                    alt="Fleet Management Dashboard"
                    className="w-full rounded-md object-cover"
                  />
                </div>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className={`text-xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'نظرة عامة على المركبات' : 'Vehicle Overview'}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'rtl' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'تخزين ووصول شامل لمعلومات المركبات'
                        : 'Comprehensive vehicle information storage and access'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'تتبع حالة المركبات في الوقت الفعلي'
                        : 'Real-time vehicle status tracking'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'إدارة الوثائق (التسجيل، التأمين)'
                        : 'Documentation management (registration, insurance)'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'تعيين المركبات وتتبع التوفر'
                        : 'Vehicle assignment and availability tracking'
                      }
                    </span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className={`text-xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'سجلات الخدمة' : 'Service Records'}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'rtl' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'تتبع تاريخ الصيانة الكامل'
                        : 'Complete maintenance history tracking'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'جدولة الخدمات والتذكيرات'
                        : 'Service scheduling and reminders'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'تتبع وتحليل تكاليف الإصلاح'
                        : 'Repair cost tracking and analysis'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'إدارة الموردين ومقدمي الخدمات'
                        : 'Vendor and service provider management'
                      }
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Features Details Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="flex flex-col">
                <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
                  <div className="p-1 bg-primary/10">
                    <div className="flex space-x-1.5 p-2">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                  </div>
                  <div className="p-4">
                    <img
                      src="/attached_assets/Odoo Fleet Management - Odometer Readings.png"
                      alt="Vehicle Overview Dashboard"
                      className="w-full rounded-md object-cover"
                    />
                  </div>
                </div>
                <h3 className={`text-xl font-black text-[#000000] mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'مراقبة الوقود' : 'Fuel Monitoring'}
                </h3>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تتبع وإدارة استهلاك الوقود والتكاليف والكفاءة عبر أسطولك بالكامل مع نظام مراقبة الوقود الشامل.'
                    : 'Track and manage fuel consumption, costs, and efficiency across your entire fleet with our comprehensive fuel monitoring system.'
                  }
                </p>
                <ul className={`space-y-2 ${language === 'ar' ? 'rtl' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'تسجيل وتتبع مشتريات الوقود والاستهلاك'
                        : 'Record and track fuel purchases and consumption'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'مراقبة كفاءة الوقود وتحديد الشذوذات'
                        : 'Monitor fuel efficiency and identify anomalies'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'إنشاء تقارير مفصلة لاستهلاك الوقود'
                        : 'Generate detailed fuel consumption reports'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'تحليل تكاليف الوقود حسب المركبة أو السائق أو القسم'
                        : 'Analyze fuel costs by vehicle, driver, or department'
                      }
                    </span>
                  </li>
                </ul>
              </div>
              
              <div className="flex flex-col">
                <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
                  <div className="p-1 bg-primary/10">
                    <div className="flex space-x-1.5 p-2">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                  </div>
                  <div className="p-4">
                    <img
                      src="/attached_assets/Odoo Fleet Management - Vehicle Services & Maintenance.png"
                      alt="Odometer Readings Dashboard"
                      className="w-full rounded-md object-cover"
                    />
                  </div>
                </div>
                <h3 className={`text-xl font-black text-[#000000] mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'قراءات عداد المسافات' : 'Odometer Readings'}
                </h3>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تتبع دقيق لمسافة المركبة واستخدامها لتحسين جداول الصيانة ومراقبة استخدام المركبات.'
                    : 'Accurately track vehicle mileage and usage to optimize maintenance schedules and monitor vehicle utilization.'
                  }
                </p>
                <ul className={`space-y-2 ${language === 'ar' ? 'rtl' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'تسجيل وتتبع قراءات العداد تلقائياً أو يدوياً'
                        : 'Log and track odometer readings automatically or manually'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'إعداد تنبيهات الصيانة على أساس عتبات المسافة المقطوعة'
                        : 'Set up maintenance alerts based on mileage thresholds'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'مراقبة أنماط واتجاهات استخدام المركبات'
                        : 'Monitor vehicle usage patterns and trends'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'حساب التكلفة لكل كيلومتر لتتبع دقيق للمصروفات'
                        : 'Calculate cost per kilometer for accurate expense tracking'
                      }
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Authentic Odoo Fleet Management System Showcase */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black text-[#000000] mb-6">
                {language === 'ar' ? 'استكشف نظام إدارة الأسطول أودو' : 'Explore Odoo Fleet Management System'}
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? 'تصفح لقطات الشاشة الحقيقية من نظام إدارة الأسطول أودو واكتشف كيف يمكن لمنصتنا المتقدمة تحويل عمليات أسطولك'
                  : 'Browse authentic screenshots from Odoo Fleet Management system and discover how our advanced platform can transform your fleet operations'
                }
              </p>
            </div>

            {/* Vehicle Management Section */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-center text-[#000000] mb-8">
                {language === 'ar' ? "إدارة المركبات والأساطيل" : "Vehicle & Fleet Management"}
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo Fleet Management - Vehicles Overview.png"
                      alt="Vehicles Overview Dashboard"
                      className="w-full h-auto rounded-md min-h-[300px] object-cover"
                    />
                    <h4 className="font-bold text-[#000000] mt-3 mb-2">
                      {language === 'ar' ? "نظرة عامة على المركبات" : "Vehicles Overview"}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {language === 'ar'
                        ? "لوحة معلومات شاملة لإدارة جميع المركبات مع تتبع الحالة والمعلومات التفصيلية"
                        : "Comprehensive dashboard for managing all vehicles with status tracking and detailed information"
                      }
                    </p>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo Fleet Management - Vehicle Manufacturers Overview.png"
                      alt="Vehicle Manufacturers Management"
                      className="w-full h-auto rounded-md min-h-[300px] object-cover"
                    />
                    <h4 className="font-bold text-[#000000] mt-3 mb-2">
                      {language === 'ar' ? "إدارة مصنعي المركبات" : "Vehicle Manufacturers"}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {language === 'ar'
                        ? "إدارة معلومات مصنعي المركبات والموديلات مع المواصفات التفصيلية"
                        : "Manage vehicle manufacturer information and models with detailed specifications"
                      }
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo Fleet Management - Odometer Readings.png"
                      alt="Odometer Readings Tracking"
                      className="w-full h-auto rounded-md min-h-[300px] object-cover"
                    />
                    <h4 className="font-bold text-[#000000] mt-3 mb-2">
                      {language === 'ar' ? "قراءات عداد المسافات" : "Odometer Readings"}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {language === 'ar'
                        ? "تتبع دقيق لقراءات عداد المسافات وأنماط استخدام المركبات"
                        : "Accurate tracking of odometer readings and vehicle usage patterns"
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contract Management Section */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-center text-[#000000] mb-8">
                {language === 'ar' ? "إدارة العقود والخدمات" : "Contract & Service Management"}
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo Fleet Management - Vehicle Contracts Overview.png"
                      alt="Vehicle Contracts Overview"
                      className="w-full h-auto rounded-md min-h-[350px] object-cover"
                    />
                    <h4 className="font-bold text-[#000000] mt-3 mb-2">
                      {language === 'ar' ? "نظرة عامة على العقود" : "Contracts Overview"}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {language === 'ar'
                        ? "إدارة شاملة لعقود المركبات مع تتبع التواريخ والتكاليف"
                        : "Comprehensive vehicle contract management with date and cost tracking"
                      }
                    </p>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo Fleet Management - Vehicle Contract Details.png"
                      alt="Contract Details Management"
                      className="w-full h-auto rounded-md min-h-[350px] object-cover"
                    />
                    <h4 className="font-bold text-[#000000] mt-3 mb-2">
                      {language === 'ar' ? "تفاصيل العقود" : "Contract Details"}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {language === 'ar'
                        ? "معلومات تفصيلية للعقود مع إدارة المسؤوليات والتكاليف"
                        : "Detailed contract information with responsibility and cost management"
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Maintenance & Analytics Section */}
            <div>
              <h3 className="text-2xl font-bold text-center text-[#000000] mb-8">
                {language === 'ar' ? "الصيانة والتحليلات" : "Maintenance & Analytics"}
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo Fleet Management - Vehicle Services & Maintenance.png"
                      alt="Vehicle Services & Maintenance"
                      className="w-full h-auto rounded-md min-h-[350px] object-cover"
                    />
                    <h4 className="font-bold text-[#000000] mt-3 mb-2">
                      {language === 'ar' ? "الخدمات والصيانة" : "Services & Maintenance"}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {language === 'ar'
                        ? "تتبع شامل لخدمات المركبات وأعمال الصيانة مع إدارة التكاليف"
                        : "Comprehensive tracking of vehicle services and maintenance work with cost management"
                      }
                    </p>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo Fleet Management - Cost Analysis Report.png"
                      alt="Cost Analysis Reports"
                      className="w-full h-auto rounded-md min-h-[350px] object-cover"
                    />
                    <h4 className="font-bold text-[#000000] mt-3 mb-2">
                      {language === 'ar' ? "تقارير تحليل التكلفة" : "Cost Analysis Reports"}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {language === 'ar'
                        ? "تقارير مرئية متقدمة لتحليل تكاليف الأسطول واتخاذ قرارات مدروسة"
                        : "Advanced visual reports for fleet cost analysis and informed decision making"
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vehicle Components Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="flex flex-col">
                <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
                  <div className="p-1 bg-primary/10">
                    <div className="flex space-x-1.5 p-2">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                  </div>
                  <div className="p-4">
                    <img
                      src="/attached_assets/Odoo Fleet Management - Vehicle Manufacturers Overview.png"
                      alt="Vehicle Manufacturers Dashboard"
                      className="w-full rounded-md object-cover"
                    />
                  </div>
                </div>
                <h3 className={`text-xl font-black text-[#000000] mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'مصنعو المركبات' : 'Vehicle Manufacturers'}
                </h3>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'الحفاظ على قاعدة بيانات شاملة لماركات المركبات والموديلات والمواصفات لتحسين توحيد الأسطول وإدارته.'
                    : 'Maintain a comprehensive database of vehicle makes, models, and specifications for better fleet standardization and management.'
                  }
                </p>
                <ul className={`space-y-2 ${language === 'ar' ? 'rtl' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'تتبع ماركات المركبات والموديلات في أسطولك'
                        : 'Track vehicle makes and models in your fleet'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'تخزين مواصفات المركبات التفصيلية'
                        : 'Store detailed vehicle specifications'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'إدارة معلومات الضمان حسب الشركة المصنعة'
                        : 'Manage warranty information by manufacturer'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'مقارنة مقاييس الأداء عبر الماركات المختلفة'
                        : 'Compare performance metrics across different makes'
                      }
                    </span>
                  </li>
                </ul>
              </div>
              
              <div className="flex flex-col">
                <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
                  <div className="p-1 bg-primary/10">
                    <div className="flex space-x-1.5 p-2">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                  </div>
                  <div className="p-4">
                    <img
                      src="/attached_assets/Odoo Fleet Management - Cost Analysis Report.png"
                      alt="Cost Analysis Reports Dashboard"
                      className="w-full rounded-md object-cover"
                    />
                  </div>
                </div>
                <h3 className={`text-xl font-black text-[#000000] mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'تقارير تحليل التكلفة' : 'Cost Analysis Reports'}
                </h3>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'احصل على رؤى عميقة حول عمليات أسطولك مع تقارير تحليل التكلفة الشاملة ولوحات المعلومات المرئية.'
                    : 'Gain deep insights into your fleet operations with comprehensive cost analysis reports and visual dashboards.'
                  }
                </p>
                <ul className={`space-y-2 ${language === 'ar' ? 'rtl' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'تتبع إجمالي تكلفة الملكية لكل مركبة'
                        : 'Track total cost of ownership for each vehicle'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'تحليل المصروفات حسب الفئة (الوقود، الصيانة، التأمين)'
                        : 'Analyze expenses by category (fuel, maintenance, insurance)'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'مقارنة أداء المركبات وتحديد القيم الشاذة في التكلفة'
                        : 'Compare vehicle performance and identify cost outliers'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'إنشاء تقارير مخصصة لاتخاذ القرارات الإدارية'
                        : 'Generate custom reports for management decision-making'
                      }
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Highlights Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className={`text-3xl font-black text-center text-[#000000] mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              {language === 'ar' ? 'المميزات الإضافية' : 'Additional Highlights'}
            </h2>
            
            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ${language === 'ar' ? 'rtl' : ''}`}>
              {moduleHighlights.map((highlight, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <div className="text-primary">
                      {highlight.icon}
                    </div>
                  </div>
                  <h3 className={`text-lg font-black text-[#000000] mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {highlight.title}
                  </h3>
                  <p className={`text-gray-600 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                    {highlight.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className={`text-3xl font-black text-center text-[#000000] mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              {language === 'ar' ? 'لماذا تختار وحدة إدارة الأسطول أودو؟' : 'Why Choose Odoo Fleet Management Module?'}
            </h2>
            
            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 ${language === 'ar' ? 'rtl' : ''}`}>
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-xl">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl font-bold text-primary">{index + 1}</span>
                  </div>
                  <h3 className={`text-lg font-black text-[#000000] mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {benefit.title}
                  </h3>
                  <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-black mb-6">
              Transform Your Fleet Management Today
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Discover how Odoo Fleet Management can streamline your operations, reduce costs, and give you complete control over your vehicle fleet.
            </p>
            <Button asChild size="lg" variant="secondary" className="rounded-full px-8 shadow-lg">
              <Link href="/contact">Schedule a Demonstration</Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
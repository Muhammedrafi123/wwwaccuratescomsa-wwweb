import { useLanguage } from "@/contexts/LanguageContext";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  CheckCircle2,
  BarChart2,
  Box,
  Settings,
  Truck,
  CheckCheck,
  Package,
  Cog,
  LineChart,
  ClipboardCheck,
  LayoutDashboard,
  Clipboard,
  Check
} from "lucide-react";

// Import Odoo Manufacturing images
import operationsManagementImg from "@assets/Odoo Manufacturing - Operations Management.png";
import workCentersConfigImg from "@assets/Odoo Manufacturing - Work Centers Configuration.png";
import manufacturingOrdersImg from "@assets/Odoo Manufacturing - Manufacturing Orders Overview.png";
import productionAnalysisImg from "@assets/Odoo Manufacturing - Production Analysis Chart.png";
import scrapOrdersImg from "@assets/Odoo Manufacturing - Scrap Orders Overview.png";
import workOrdersImg from "@assets/Odoo Manufacturing - Work Orders Overview.png";
import oeeAnalysisImg from "@assets/Odoo Manufacturing - Overall Equipment Effectiveness (OEE) Analysis.png";

export default function Manufacturing() {
  const { t, language } = useLanguage();
  
  // Define core capabilities
  const coreCapabilities = [
    {
      title: language === 'ar' ? "التصميم والتخطيط" : "Design & Plan",
      icon: <Package className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "إدارة قائمة المواد",
        "توجيه المنتج",
        "تعريفات مركز العمل",
        "تخطيط الإنتاج"
      ] : [
        "Bill of Materials management",
        "Product routing",
        "Work center definitions",
        "Production planning"
      ]
    },
    {
      title: language === 'ar' ? "التصنيع" : "Manufacture",
      icon: <Settings className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "إدارة أوامر العمل",
        "تنفيذ الإنتاج",
        "مراقبة الجودة",
        "تكامل الآلات"
      ] : [
        "Work order management",
        "Production execution",
        "Quality control",
        "Machine integration"
      ]
    },
    {
      title: language === 'ar' ? "التوزيع" : "Distribute",
      icon: <Truck className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "إدارة المخزون",
        "لوجستيات الشحن",
        "مسح الباركود",
        "إدارة التسليم"
      ] : [
        "Inventory management",
        "Shipping logistics",
        "Barcode scanning",
        "Delivery management"
      ]
    },
    {
      title: language === 'ar' ? "تحسين الموارد" : "Optimize Resources",
      icon: <Cog className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "تخطيط متطلبات المواد",
        "تخصيص الموارد",
        "جدولة الصيانة",
        "تحسين التكلفة"
      ] : [
        "Material requirement planning",
        "Resource allocation",
        "Maintenance scheduling",
        "Cost optimization"
      ]
    },
    {
      title: language === 'ar' ? "الجودة والتسليم" : "Quality & Delivery",
      icon: <CheckCheck className="h-6 w-6 text-primary" />,
      features: language === 'ar' ? [
        "نقاط فحص الجودة",
        "فحوصات الامتثال",
        "جدولة التسليم",
        "تتبع رضا العملاء"
      ] : [
        "Quality inspection points",
        "Compliance checks",
        "Delivery scheduling",
        "Customer satisfaction tracking"
      ]
    }
  ];

  // Define features
  const features = [
    {
      title: language === 'ar' ? "لوحة إدارة العمليات" : "Operations Management Dashboard", 
      icon: <LayoutDashboard className="h-6 w-6 text-primary" />,
      image: operationsManagementImg,
      description: language === 'ar' ? "نظرة شاملة لجميع عمليات التصنيع مع تفاصيل قوائم المواد" : "Comprehensive overview of all manufacturing operations with Bill of Materials details",
      benefits: language === 'ar' ? [
        "رؤية في الوقت الحقيقي لحالة الإنتاج",
        "إدارة تفصيلية لقوائم المواد",
        "تتبع مراكز العمل والمدة الزمنية",
        "إدارة شاملة للعمليات والتعليمات"
      ] : [
        "Real-time visibility into production status",
        "Detailed Bill of Materials management",
        "Track work centers and duration computation",
        "Comprehensive operations and instructions management"
      ]
    },
    {
      title: language === 'ar' ? "مراكز العمل" : "Work Centers",
      icon: <Settings className="h-6 w-6 text-primary" />,
      image: workCentersConfigImg,
      description: language === 'ar' ? "تعريف وإدارة موارد الإنتاج مع تكوين التكاليف والسعة" : "Define and manage production resources with cost and capacity configuration",
      benefits: language === 'ar' ? [
        "تكوين السعة وساعات العمل",
        "تتبع التكلفة لكل ساعة",
        "إدارة كفاءة الوقت وهداف OEE",
        "مراكز عمل بديلة للمرونة"
      ] : [
        "Configure capacity and working hours",
        "Track cost per hour",
        "Manage time efficiency and OEE targets",
        "Alternative workcenters for flexibility"
      ]
    },
    {
      title: language === 'ar' ? "أوامر التصنيع" : "Manufacturing Orders",
      icon: <ClipboardCheck className="h-6 w-6 text-primary" />,
      image: manufacturingOrdersImg,
      description: language === 'ar' ? "إدارة مبسطة لأوامر الإنتاج مع تتبع المكونات والحالة" : "Streamlined production order management with component and status tracking",
      benefits: language === 'ar' ? [
        "إنشاء وجدولة أوامر التصنيع",
        "تتبع تقدم الإنتاج والمكونات",
        "حالات مختلفة (مؤكد، مسودة، متاح)",
        "تتبع المصدر والكميات المطلوبة"
      ] : [
        "Create and schedule manufacturing orders",
        "Track production progress and components",
        "Multiple states (Confirmed, Draft, Available)",
        "Track source and required quantities"
      ]
    },
    {
      title: language === 'ar' ? "إدارة قائمة المواد" : "Bill of Material Management",
      icon: <Box className="h-6 w-6 text-primary" />,
      image: "attached_assets/image_1747667783322.png",
      description: language === 'ar' ? "نظام مرن وقوي لقائمة المواد" : "Flexible and powerful BOM system",
      benefits: language === 'ar' ? [
        "دعم لقوائم المواد متعددة المستويات",
        "قوائم مواد قابلة للتكوين والتنويع",
        "التحكم بالإصدار وسجل المراجعة",
        "حساب التكلفة وتحليلها"
      ] : [
        "Support for multi-level BOMs",
        "Configurable and variant BOMs",
        "Version control and revision history",
        "Cost calculation and analysis"
      ]
    },
    {
      title: language === 'ar' ? "مخطط تحليل الإنتاج" : "Production Analysis Chart",
      icon: <LineChart className="h-6 w-6 text-primary" />,
      image: productionAnalysisImg,
      description: language === 'ar' ? "تحليلات متقدمة لأداء التصنيع مع مخططات بيانية تفاعلية" : "Advanced analytics for manufacturing performance with interactive charts",
      benefits: language === 'ar' ? [
        "مخططات بيانية ملونة لتتبع الإنتاج",
        "تحليل اتجاهات الإنتاج الزمنية",
        "مقارنة أداء المنتجات المختلفة",
        "تصدير البيانات للتحليل المتقدم"
      ] : [
        "Colorful charts for production tracking",
        "Time-based production trend analysis",
        "Compare performance across different products",
        "Export data for advanced analysis"
      ]
    },
    {
      title: language === 'ar' ? "نظرة عامة على أوامر التالف" : "Scrap Orders Overview",
      icon: <Settings className="h-6 w-6 text-primary" />,
      image: scrapOrdersImg,
      description: language === 'ar' ? "نظام شامل لإدارة التالف مع واجهة واضحة للتتبع" : "Comprehensive scrap management system with clear tracking interface",
      benefits: language === 'ar' ? [
        "واجهة بديهية لإدارة أوامر التالف",
        "تتبع تفصيلي للمنتجات والكميات",
        "إزالة تلقائية من المخزون",
        "تقارير مخصصة لأغراض التحليل"
      ] : [
        "Intuitive interface for scrap order management",
        "Detailed tracking of products and quantities",
        "Automatic inventory removal",
        "Custom reporting for analysis purposes"
      ]
    },
    {
      title: language === 'ar' ? "نظرة عامة على أوامر العمل" : "Work Orders Overview",
      icon: <Clipboard className="h-6 w-6 text-primary" />,
      image: workOrdersImg,
      description: language === 'ar' ? "إدارة مفصلة لأوامر العمل مع تتبع الحالة والمدة" : "Detailed work order management with status and duration tracking",
      benefits: language === 'ar' ? [
        "تتبع العمليات والمراحل المختلفة",
        "إدارة الكميات المطلوبة والمدة المتوقعة",
        "حالات متعددة (في التقدم، جاهز، انتظار)",
        "تكامل مع مراكز العمل والمنتجات"
      ] : [
        "Track operations and different stages",
        "Manage required quantities and expected duration",
        "Multiple states (In Progress, Ready, Waiting)",
        "Integration with work centers and products"
      ]
    },
    {
      title: language === 'ar' ? "فعالية المعدات الإجمالية" : "Overall Equipment Effectiveness",
      icon: <BarChart2 className="h-6 w-6 text-primary" />,
      image: oeeAnalysisImg,
      description: language === 'ar' ? "تحليل فعالية المعدات الإجمالية مع مؤشرات الأداء" : "Overall Equipment Effectiveness analysis with performance indicators",
      benefits: language === 'ar' ? [
        "تحليل كفاءة المعدات والآلات",
        "مؤشرات ملونة لسهولة التفسير",
        "قياس الوقت الإنتاجي والمتاحية",
        "تحسين الأداء من خلال البيانات"
      ] : [
        "Analyze equipment and machine efficiency",
        "Color-coded indicators for easy interpretation",
        "Measure productive time and availability",
        "Improve performance through data insights"
      ]
    }
  ];

  // Define additional advantages
  const additionalAdvantages = language === 'ar' ? [
    "تكامل سلس مع وحدات أودو الأخرى (المبيعات، المخزون، المحاسبة، المشتريات)",
    "تكوين ليتناسب مع عمليات ومتطلبات التصنيع الخاصة بك",
    "الوصول عبر الهاتف المحمول لجمع بيانات أرضية المصنع وإدارتها",
    "تقارير وتحليلات في الوقت الحقيقي لاتخاذ قرارات مستنيرة",
    "واجهة سهلة الاستخدام تتطلب الحد الأدنى من التدريب للاعتماد"
  ] : [
    "Seamlessly integrate with other Odoo modules (Sales, Inventory, Accounting, Purchase)",
    "Configure to match your specific manufacturing processes and requirements",
    "Mobile access for shop floor data collection and management",
    "Real-time reporting and analytics for informed decision-making",
    "User-friendly interface requiring minimal training for adoption"
  ];
  
  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "حلول إدارة التصنيع أودو | أكيوريت ERP" 
          : "Odoo Manufacturing Management Solutions | Accurate ERP"
        }
        description={language === 'ar'
          ? "تبسيط وتخطيط وتسليم مع حلول إدارة الإنتاج من البداية إلى النهاية باستخدام أودو للتصنيع. تحسين عمليات التصنيع الخاصة بك مع خبراء أودو المعتمدين من أكيوريت."
          : "Streamline, Plan, and Deliver with End-to-End Production Management solutions using Odoo Manufacturing. Optimize your manufacturing processes with Accurate's certified Odoo experts."
        }
        keywords={[
          "Odoo Manufacturing", 
          "ERP Manufacturing", 
          "Production Management", 
          "Manufacturing Software Saudi", 
          "Odoo MRP", 
          "Manufacturing Resource Planning", 
          "Factory Management System",
          "Saudi Manufacturing ERP",
          "Odoo Production",
          "Accurate Manufacturing Solutions"
        ]}
        ogType="website"
      />
      
      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className={`flex flex-col lg:flex-row items-center ${language === 'ar' ? 'rtl' : ''}`}>
              <div className={`lg:w-2/3 mb-10 lg:mb-0 ${language === 'ar' ? 'lg:order-2 text-right' : ''}`}>
                <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                  {language === 'ar' ? "شريك أودو الفضي المعتمد" : "CERTIFIED ODOO SILVER PARTNER"}
                </span>
                <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                  {language === 'ar' ? "إدارة التصنيع أودو" : "Odoo Manufacturing Management"}
                </h1>
                <p className="text-xl mb-6 font-medium text-teal-50">
                  {language === 'ar' ? "تبسيط وتخطيط وتسليم مع إنتاج متكامل من البداية إلى النهاية" : "Streamline, Plan, and Deliver with End-to-End Production"}
                </p>
                <p className="text-lg mb-6 max-w-xl">
                  {language === 'ar' 
                    ? "يساعدك حل التصنيع الشامل لدينا على تحسين سير عمل الإنتاج، وتقليل التكاليف، وتحسين الكفاءة. من التخطيط والشراء إلى الإنتاج والتسليم، احصل على تحكم كامل في عمليات التصنيع الخاصة بك."
                    : "Our comprehensive manufacturing solution helps you optimize production workflows, reduce costs, and improve efficiency. From planning and procurement to production and delivery, gain complete control over your manufacturing operations."}
                </p>
                <Button asChild size="lg" className="rounded-full bg-white text-primary hover:bg-gray-100">
                  <Link href="/contact">{language === 'ar' ? "طلب عرض توضيحي" : "Request Demo"}</Link>
                </Button>
              </div>
              <div className={`lg:w-1/3 flex justify-center ${language === 'ar' ? 'lg:order-1' : ''}`}>
                <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20 max-w-md">
                  <h3 className="text-xl font-bold mb-3">
                    {language === 'ar' ? "التحكم" : "Control"}
                  </h3>
                  <p className="mb-4">
                    {language === 'ar'
                      ? "تحكم في عملية التصنيع بالكامل مع حلنا المتكامل الذي يربط التخطيط والإنتاج ومراقبة الجودة والتوزيع في نظام واحد سلس."
                      : "Take control of your entire manufacturing process with our integrated solution that connects planning, production, quality control, and distribution in one seamless system."}
                  </p>
                  <ul className={`space-y-2 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse justify-end' : ''}`}>
                      <CheckCircle2 className={`h-5 w-5 ${language === 'ar' ? 'ml-2' : 'mr-2'} text-teal-200`} />
                      <span>{language === 'ar' ? "مراقبة الإنتاج في الوقت الحقيقي" : "Real-time production monitoring"}</span>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse justify-end' : ''}`}>
                      <CheckCircle2 className={`h-5 w-5 ${language === 'ar' ? 'ml-2' : 'mr-2'} text-teal-200`} />
                      <span>{language === 'ar' ? "إدارة الجودة المتكاملة" : "Integrated quality management"}</span>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse justify-end' : ''}`}>
                      <CheckCircle2 className={`h-5 w-5 ${language === 'ar' ? 'ml-2' : 'mr-2'} text-teal-200`} />
                      <span>{language === 'ar' ? "الاستخدام الأمثل للموارد" : "Optimized resource utilization"}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Core Capabilities Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-[#000000] mb-12">
              {language === 'ar' ? "القدرات الأساسية لأودو للتصنيع" : "Core Capabilities of Odoo Manufacturing"}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {coreCapabilities.map((capability, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-xl hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    {capability.icon}
                  </div>
                  <h3 className="text-xl font-black text-center text-[#000000] mb-3">{capability.title}</h3>
                  <ul className="space-y-2">
                    {capability.features.map((feature, idx) => (
                      <li key={idx} className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                        <CheckCircle2 className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2 mr-0' : 'mr-2'} mt-1 flex-shrink-0`} />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Features Showcase Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            {features.map((feature, index) => (
              <div key={index} className="mb-16 last:mb-0">
                <div className={`flex flex-col md:flex-row items-start gap-8 ${language === 'ar' ? 'md:flex-row-reverse' : ''}`}>
                  <div className="md:w-1/2">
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
                          src={feature.image}
                          alt={feature.title}
                          className="w-full rounded-md object-cover"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="md:w-1/2">
                    <div className={`flex items-center mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <div className={language === 'ar' ? 'ml-3' : 'mr-3'}>
                        {feature.icon}
                      </div>
                      <h3 className={`text-2xl font-black text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                        {feature.title}
                      </h3>
                    </div>
                    <p className={`text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      {feature.description}
                    </p>
                    <ul className="space-y-3">
                      {feature.benefits.map((benefit, idx) => (
                        <li key={idx} className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                          <Check className={`w-5 h-5 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'} mt-0.5 flex-shrink-0`} />
                          <span className={language === 'ar' ? 'text-right' : ''}>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        
        {/* Additional Advantages Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-[#000000] mb-12">
              {language === 'ar' ? "مزايا إضافية" : "Additional Advantages"}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {additionalAdvantages.map((advantage, index) => (
                <div key={index} className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                  <div className={language === 'ar' ? 'ml-3 mt-1' : 'mr-3 mt-1'}>
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-gray-700">{advantage}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-black mb-6">
              {language === 'ar' ? "حوّل عملية التصنيع الخاصة بك" : "Transform Your Manufacturing Process"}
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              {language === 'ar' 
                ? "دعنا نريك كيف يمكن لأودو التصنيع تبسيط عملياتك، وتقليل التكاليف، وتحسين الكفاءة. فريقنا من خبراء أودو المعتمدين جاهز للمساعدة."
                : "Let us show you how Odoo Manufacturing can streamline your operations, reduce costs, and improve efficiency. Our team of certified Odoo experts is ready to help."}
            </p>
            <Button asChild size="lg" variant="secondary" className="rounded-full px-8 shadow-lg">
              <Link href="/contact">
                {language === 'ar' ? "جدولة استشارة" : "Schedule a Consultation"}
              </Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  Box,
  BarChart2,
  FileText,
  Settings,
  PenTool,
  Database,
  Layers,
  ChevronRight,
  LayoutGrid,
  Workflow,
  Monitor,
  CheckCircle,
  Tag,
  Edit3,
  Code,
  Search,
  Check,
  RefreshCw
} from "lucide-react";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";

export default function PlmManagement() {
  const { language } = useLanguage();
  
  // Define key features of Odoo PLM
  const endToEndCoverage = [
    {
      title: language === 'ar' ? "تطوير المفهوم" : "Concept Development",
      description: language === 'ar' 
        ? "التقاط الأفكار والتصميم والمتطلبات في مستودع مركزي"
        : "Capture ideas, design and requirements in a central repository",
      icon: <PenTool className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "التصنيع" : "Manufacturing",
      description: language === 'ar'
        ? "ترجمة التصاميم إلى خطط تصنيع مفصلة"
        : "Translate designs into detailed manufacturing plans",
      icon: <Settings className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "التسويق والإطلاق" : "Marketing & Launch",
      description: language === 'ar'
        ? "إنشاء مواد ترويجية واستراتيجيات دخول السوق"
        : "Create promotional materials and go-to-market strategies",
      icon: <Tag className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "الصيانة بعد الإطلاق" : "Post-Launch Maintenance",
      description: language === 'ar'
        ? "إدارة التحديثات والمشاكل وتحسينات المنتج"
        : "Manage updates, issues and product improvements",
      icon: <RefreshCw className="h-5 w-5" />
    }
  ];

  // Define key features
  const keyFeatures = [
    {
      title: language === 'ar' ? "لوحة معلومات إدارة دورة حياة المنتج ونظرة عامة" : "PLM Dashboard & Overview",
      description: language === 'ar' 
        ? "عرض مركزي لجميع بيانات وأنشطة دورة حياة المنتج"
        : "Centralized view of all product lifecycle data and activities",
      details: language === 'ar' ? [
        "لوحة معلومات بديهية لإدارة التغييرات الهندسية",
        "تتبع مرئي للحالة لمراحل تطوير المنتج",
        "عروض قابلة للتخصيص لأصحاب المصلحة المختلفين",
        "مقاييس المنتج في الوقت الفعلي وإحصائيات التطوير"
      ] : [
        "Intuitive dashboard for engineering change management",
        "Visual status tracking for product development phases",
        "Customizable views for different stakeholders",
        "Real-time product metrics and development statistics"
      ]
    },
    {
      title: language === 'ar' ? "إدارة قائمة المواد (BOM)" : "Bill of Materials (BOM) Management",
      description: language === 'ar'
        ? "إدارة شاملة لهياكل المنتجات والمكونات"
        : "Comprehensive management of product structures and components",
      details: language === 'ar' ? [
        "إنشاء وتصور هيكل قائمة المواد متعدد المستويات",
        "التحكم في الإصدار لقوائم المواد والمكونات",
        "موافقة سهلة على دورة حياة قائمة المواد حسب الدور",
        "قدرات التحديثات الجماعية والاستيراد",
        "تحليل المخزون والتكاليف المتكامل"
      ] : [
        "Multi-level BOM structure creation and visualization",
        "Version control of BOMs and components",
        "Easy approval BOM lifecycle by role",
        "Mass updates and importing capabilities",
        "Integrated inventory and costing analysis"
      ]
    },
    {
      title: language === 'ar' ? "أوامر التغيير الهندسي (ECOs)" : "Engineering Change Orders (ECOs)",
      description: language === 'ar'
        ? "عمليات وموافقات إدارة التغيير المبسطة"
        : "Streamlined change management processes and approvals",
      details: language === 'ar' ? [
        "سير عمل موافقة مخصصة لأوامر التغيير الهندسي",
        "التحكم في المراجعة وإدارة الإصدارات",
        "مرفقات الوثائق لتغييرات التصميم",
        "تحليل التأثير للتعديلات المقترحة",
        "الإشعارات التلقائية وتعيين المهام"
      ] : [
        "Custom approval ECO workflows",
        "Revision control and version management",
        "Document attachments for design changes",
        "Impact analysis for proposed modifications",
        "Automatic notifications and task assignment"
      ]
    },
    {
      title: language === 'ar' ? "تكامل كتالوج المنتجات" : "Product Catalog Integration",
      description: language === 'ar'
        ? "إدارة موحدة لمعلومات المنتج عبر جميع الأنظمة"
        : "Unified product information management across all systems",
      details: language === 'ar' ? [
        "سهولة تنظيم خصائص المنتج المتاحة",
        "إنشاء ووصول سريع للأجزاء والتجميعات",
        "عروض قابلة للتكوين لمعلومات المنتج",
        "التكامل مع المخزون والمبيعات"
      ] : [
        "Easy to organize available product attributes",
        "Quick creation and access for parts and assemblies",
        "Configurable views of product information",
        "Integration with inventory and sales"
      ]
    },
    {
      title: language === 'ar' ? "تكوين مراكز العمل" : "Work Centers Configuration",
      description: language === 'ar'
        ? "تحديد وإدارة موارد الإنتاج والقدرات"
        : "Define and manage production resources and capabilities",
      details: language === 'ar' ? [
        "تحديد العمليات التصنيعية المتخصصة",
        "إنشاء مسار الإنتاج التلقائي",
        "تخطيط تحميل الموارد وتتبع السعة",
        "مقاييس مراقبة الأداء"
      ] : [
        "Define specialized manufacturing operations",
        "Automated production routing creation",
        "Resource load planning and capacity tracking",
        "Performance monitoring metrics"
      ]
    }
  ];

  // Define business benefits
  const businessBenefits = [
    {
      title: language === 'ar' ? "رقمنة سير عمل منتجاتك" : "Digitize your product workflows",
      description: language === 'ar'
        ? "تحويل العمليات اليدوية إلى سير عمل رقمي فعال"
        : "Transform manual processes into efficient digital workflows",
      icon: <Monitor className="h-8 w-8 text-white" />
    },
    {
      title: language === 'ar' ? "تحسين التعاون بين الهندسة والإنتاج" : "Improve engineering-to-production collaboration",
      description: language === 'ar'
        ? "كسر الحواجز بين فرق التصميم والتصنيع"
        : "Break down silos between design and manufacturing teams",
      icon: <Workflow className="h-8 w-8 text-white" />
    },
    {
      title: language === 'ar' ? "البقاء جاهزاً للمراجعة وتقليل المخاطر" : "Stay audit-ready and reduce risks",
      description: language === 'ar'
        ? "الحفاظ على الامتثال مع تواريخ التغيير الموثقة"
        : "Maintain compliance with documented change histories",
      icon: <CheckCircle className="h-8 w-8 text-white" />
    }
  ];

  return (
    <>
      <SEO
        title="Odoo Product Lifecycle Management (PLM) | Engineering Solutions | Accurate"
        description="Accelerate innovation with Odoo PLM. Streamline product development, engineering changes, and manufacturing processes for businesses in Saudi Arabia."
        keywords={[
          "Odoo PLM",
          "Product Lifecycle Management",
          "Engineering solutions Saudi Arabia",
          "BOM Management System",
          "Engineering Change Orders",
          "Manufacturing integration",
          "Product development software",
          "Design to manufacturing solutions"
        ]}
        ogType="website"
      />
      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className={`flex flex-col md:flex-row md:items-center ${language === 'ar' ? 'md:flex-row-reverse' : ''}`}>
              <div className={`md:w-1/2 mb-10 md:mb-0 ${language === 'ar' ? 'text-right' : ''}`}>
                <span className={`bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'شريك أودو الفضي المعتمد' : 'CERTIFIED ODOO SILVER PARTNER'}
                </span>
                <h1 className={`text-4xl md:text-5xl font-black mb-4 tracking-tight ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'إدارة دورة حياة المنتج أودو' : 'Odoo Product Lifecycle Management'}
                </h1>
                <p className={`text-xl mb-6 font-medium text-teal-50 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' 
                    ? 'تسريع الابتكار بإدارة منتجات تعاونية ومرنة'
                    : 'Accelerate Innovation with Collaborative, Agile Product Management'
                  }
                </p>
                <p className={`text-lg mb-6 max-w-xl ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تبسيط رحلة تطوير منتجاتك من المفهوم إلى الإطلاق مع حل إدارة دورة حياة المنتج المتكامل. تعزيز التعاون بين فرق التصميم والهندسة والتصنيع مع ضمان جودة المنتج والامتثال.'
                    : 'Streamline your product development journey from concept to launch with our integrated PLM solution. Enhance collaboration between design, engineering, and manufacturing teams while ensuring product quality and compliance.'
                  }
                </p>
              </div>
              <div className="md:w-1/2 flex justify-center">
                <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20 max-w-md">
                  <h3 className={`text-xl font-bold mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'حول تطوير منتجاتك' : 'Transform Your Product Development'}
                  </h3>
                  <p className={`mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'يساعدك أودو إدارة دورة حياة المنتج على مركزة بيانات المنتج وتبسيط سير العمل وتحسين التعاون عبر الأقسام. قلل الوقت اللازم للوصول إلى السوق مع الحفاظ على الجودة وتقليل الأخطاء.'
                      : 'Odoo PLM helps you centralize product data, streamline workflows, and improve collaboration across departments. Reduce time-to-market while maintaining quality and reducing errors.'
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

        {/* End-to-End Coverage Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className={`text-3xl font-black text-center text-[#000000] mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              {language === 'ar' ? 'تغطية شاملة لدورة حياة المنتج' : 'End-to-End Product Lifecycle Coverage'}
            </h2>
            
            <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 ${language === 'ar' ? 'rtl' : ''}`}>
              {endToEndCoverage.map((item, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-xl">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="text-primary">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className={`font-black text-[#000000] text-lg text-center mb-2 ${language === 'ar' ? 'text-right' : 'text-center'}`}>
                    {item.title}
                  </h3>
                  <p className={`text-gray-600 text-sm ${language === 'ar' ? 'text-right' : 'text-center'}`}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Features Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className={`text-3xl font-black text-center text-[#000000] mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              {language === 'ar' ? 'الميزات الرئيسية لإدارة دورة حياة المنتج أودو' : 'Key Features of Odoo PLM'}
            </h2>
            
            {keyFeatures.map((feature, index) => (
              <div key={index} className="mb-16 last:mb-0">
                <div className={`flex flex-col md:flex-row gap-8 items-start ${language === 'ar' && index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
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
                          src="/attached_assets/Odoo PLM (Product Lifecycle Management) - Bill of Materials (BoM).png"
                          alt={`${feature.title} Screenshot`}
                          className="w-full rounded-md object-cover"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className={`md:w-1/2 ${language === 'ar' ? 'text-right' : ''}`}>
                    <h3 className={`text-2xl font-black text-[#000000] mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                      {feature.title}
                    </h3>
                    <p className={`text-lg text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                      {feature.description}
                    </p>
                    <ul className={`space-y-2 ${language === 'ar' ? 'rtl' : ''}`}>
                      {feature.details.map((detail, idx) => (
                        <li key={idx} className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                          <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                            <Check className="h-5 w-5 text-primary" />
                          </div>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Authentic Odoo PLM System Showcase */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-16 ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-4xl font-black text-[#000000] mb-6 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar' ? 'استكشف نظام إدارة دورة حياة المنتج أودو في العمل' : 'Explore Odoo PLM System in Action'}
              </h2>
              <p className={`text-xl text-gray-600 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar'
                  ? 'تصفح لقطات الشاشة الحقيقية من نظام إدارة دورة حياة المنتج أودو واكتشف كيف تحول منصتنا المتقدمة إدارة دورة حياة المنتج'
                  : 'Browse authentic screenshots from Odoo PLM system and discover how our advanced platform transforms product lifecycle management'
                }
              </p>
            </div>

            {/* PLM Overview & Product Management */}
            <div className="mb-16">
              <h3 className={`text-2xl font-bold text-center text-[#000000] mb-8 ${language === 'ar' ? 'rtl' : ''}`}>
                {language === 'ar' ? 'نظرة عامة على إدارة دورة حياة المنتج وإدارة المنتجات' : 'PLM Overview & Product Management'}
              </h3>
              <div className={`grid md:grid-cols-2 gap-8 ${language === 'ar' ? 'rtl' : ''}`}>
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo PLM (Product Lifecycle Management) - PLM Overview.png"
                      alt="PLM Overview Dashboard"
                      className="w-full h-auto rounded-md min-h-[350px] object-cover"
                    />
                    <h4 className={`font-bold text-[#000000] mt-3 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'لوحة معلومات نظرة عامة على إدارة دورة حياة المنتج' : 'PLM Overview Dashboard'}
                    </h4>
                    <p className={`text-sm text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'لوحة معلومات مركزية لإدارة إدخال المنتجات وتحديثات قائمة المواد مع تتبع التغييرات الهندسية'
                        : 'Central dashboard for managing product introductions and BOM updates with engineering change tracking'
                      }
                    </p>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo PLM (Product Lifecycle Management) - Product Catalog.png"
                      alt="Product Catalog Management"
                      className="w-full h-auto rounded-md min-h-[350px] object-cover"
                    />
                    <h4 className={`font-bold text-[#000000] mt-3 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'كتالوج المنتجات' : 'Product Catalog'}
                    </h4>
                    <p className={`text-sm text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'كتالوج منتجات شامل مع تمثيل مرئي وإدارة التسعير والمخزون'
                        : 'Comprehensive product catalog with visual representation, pricing, and inventory management'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bill of Materials & Work Centers */}
            <div className="mb-16">
              <h3 className={`text-2xl font-bold text-center text-[#000000] mb-8 ${language === 'ar' ? 'rtl' : ''}`}>
                {language === 'ar' ? 'قائمة المواد والتصنيع' : 'Bill of Materials & Manufacturing'}
              </h3>
              <div className={`grid md:grid-cols-2 gap-8 ${language === 'ar' ? 'rtl' : ''}`}>
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo PLM (Product Lifecycle Management) - Bill of Materials (BoM).png"
                      alt="Bill of Materials Management"
                      className="w-full h-auto rounded-md min-h-[350px] object-cover"
                    />
                    <h4 className={`font-bold text-[#000000] mt-3 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'قائمة المواد (BOM)' : 'Bill of Materials (BoM)'}
                    </h4>
                    <p className={`text-sm text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'إدارة مفصلة لقائمة المواد مع تتبع المكونات ومراجع التجميع ومسار التصنيع'
                        : 'Detailed BOM management with component tracking, assembly references, and manufacturing routing'
                      }
                    </p>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo PLM (Product Lifecycle Management) - Work Centers Configuration.png"
                      alt="Work Centers Configuration"
                      className="w-full h-auto rounded-md min-h-[350px] object-cover"
                    />
                    <h4 className={`font-bold text-[#000000] mt-3 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'تكوين مراكز العمل' : 'Work Centers Configuration'}
                    </h4>
                    <p className={`text-sm text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'إعداد مراكز العمل التصنيعية مع تخطيط السعة وتحليل التكلفة وتتبع الكفاءة'
                        : 'Manufacturing work center setup with capacity planning, cost analysis, and efficiency tracking'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Engineering Change Orders */}
            <div>
              <h3 className={`text-2xl font-bold text-center text-[#000000] mb-8 ${language === 'ar' ? 'rtl' : ''}`}>
                {language === 'ar' ? 'إدارة التغيير الهندسي' : 'Engineering Change Management'}
              </h3>
              <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 ${language === 'ar' ? 'rtl' : ''}`}>
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo PLM (Product Lifecycle Management) - ECO (Engineering Change Order) Types.png"
                      alt="ECO Types Configuration"
                      className="w-full h-auto rounded-md min-h-[300px] object-cover"
                    />
                    <h4 className={`font-bold text-[#000000] mt-3 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'أنواع أوامر التغيير الهندسي' : 'ECO Types'}
                    </h4>
                    <p className={`text-sm text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'تكوين أنواع أوامر التغيير الهندسي لفئات التغيير المختلفة'
                        : 'Engineering Change Order types configuration for different change categories'
                      }
                    </p>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo PLM (Product Lifecycle Management) - ECO (Engineering Change Order) Stages.png"
                      alt="ECO Stages Management"
                      className="w-full h-auto rounded-md min-h-[300px] object-cover"
                    />
                    <h4 className={`font-bold text-[#000000] mt-3 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'مراحل أوامر التغيير الهندسي' : 'ECO Stages'}
                    </h4>
                    <p className={`text-sm text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'مراحل سير عمل التغيير الهندسي مع أدوار الموافقة وإدارة العمليات'
                        : 'Engineering change workflow stages with approval roles and process management'
                      }
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-lg overflow-hidden lg:col-span-1 md:col-span-2 lg:col-start-2">
                  <div className="p-6">
                    <div className={`bg-gradient-to-br from-[#1ea18c]/10 to-[#0d8d78]/10 rounded-lg p-8 text-center ${language === 'ar' ? 'text-right' : ''}`}>
                      <h4 className={`font-bold text-[#000000] mb-3 ${language === 'ar' ? 'text-right' : 'text-center'}`}>
                        {language === 'ar' ? 'التحكم الكامل في التغيير الهندسي' : 'Complete Engineering Change Control'}
                      </h4>
                      <p className={`text-gray-600 mb-4 ${language === 'ar' ? 'text-right' : 'text-center'}`}>
                        {language === 'ar'
                          ? 'إدارة التغييرات الهندسية مع سير عمل موافقة منظم والتحكم في الإصدار وتحليل التأثير'
                          : 'Manage engineering changes with structured approval workflows, version control, and impact analysis'
                        }
                      </p>
                      <ul className={`text-sm text-gray-600 space-y-2 ${language === 'ar' ? 'text-right list-none' : ''}`}>
                        <li>{language === 'ar' ? '• عملية موافقة منظمة للتغيير' : '• Structured change approval process'}</li>
                        <li>{language === 'ar' ? '• التحكم في الوصول القائم على الأدوار' : '• Role-based access control'}</li>
                        <li>{language === 'ar' ? '• تحليل التأثير والتوثيق' : '• Impact analysis and documentation'}</li>
                        <li>{language === 'ar' ? '• انتقالات سير العمل التلقائية' : '• Automated workflow transitions'}</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Value Proposition Section */}
        <section className="py-16 bg-white">
          <div className={`container mx-auto px-4 text-center ${language === 'ar' ? 'rtl' : ''}`}>
            <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
              {language === 'ar' ? 'تعاون. كرر. سلم.' : 'Collaborate. Iterate. Deliver.'}
            </h2>
            <p className={`text-lg text-gray-700 max-w-3xl mx-auto mb-10 ${language === 'ar' ? 'text-center' : ''}`}>
              {language === 'ar'
                ? 'يحول أودو إدارة دورة حياة المنتج عملية تطوير منتجاتك ببيئة تعاونية حيث تعمل فرق الهندسة والتصنيع والأعمال معاً. تسريع الوقت للوصول إلى السوق وإنشاء منتجات متفوقة من خلال الرؤية والتحكم المعزز.'
                : 'Odoo PLM transforms your product development process with a collaborative environment where engineering, manufacturing, and business teams work together. Accelerate time-to-market and create superior products through enhanced visibility and control.'
              }
            </p>
            
            <div className="bg-gray-50 p-8 rounded-xl max-w-3xl mx-auto">
              <h3 className={`text-xl font-black text-[#000000] mb-6 ${language === 'ar' ? 'text-center' : ''}`}>
                {language === 'ar' ? 'مستعد لإعادة اختراع تطوير المنتجات؟' : 'Ready to Reinvent Product Development?'}
              </h3>
              
              <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 ${language === 'ar' ? 'rtl' : ''}`}>
                {businessBenefits.map((benefit, index) => (
                  <div key={index} className="bg-primary p-5 rounded-lg text-white">
                    <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      {benefit.icon}
                    </div>
                    <h4 className={`font-bold mb-2 ${language === 'ar' ? 'text-center' : ''}`}>
                      {benefit.title}
                    </h4>
                    <p className={`text-sm text-white/90 ${language === 'ar' ? 'text-center' : ''}`}>
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4">
            <div className={`flex flex-col md:flex-row items-center justify-between ${language === 'ar' ? 'md:flex-row-reverse' : ''}`}>
              <div className={language === 'ar' ? 'text-right' : ''}>
                <h2 className={`text-2xl md:text-3xl font-black mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'اطلب عرضاً توضيحياً لإدارة دورة حياة المنتج اليوم' : 'Request a PLM Demo Today'}
                </h2>
                <p className={`text-white/80 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'شاهد كيف يمكن لأودو إدارة دورة حياة المنتج تحويل عملية تطوير منتجاتك'
                    : 'See how Odoo PLM can transform your product development process'
                  }
                </p>
              </div>
              <Button asChild size="lg" variant="secondary" className="mt-4 md:mt-0 rounded-full px-8 shadow-lg">
                <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                  {language === 'ar' ? 'اتصل بنا' : 'Contact Us'}
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
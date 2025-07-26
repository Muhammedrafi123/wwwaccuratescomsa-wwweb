import { useLanguage } from "@/contexts/LanguageContext";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Factory, CreditCard, Package, Users, PlayCircle } from "lucide-react";
import { Link } from "wouter";

// Import authentic client logos
import zamilEasternLogo from "@assets/Zamil Eastern Morris Cranes.png";
import zamilPromechLogo from "@assets/ZAMIL PROMECH.png";
import dammamWireMeshLogo from "@assets/Dammam Wire Mesh Coating and Wires Company.png";
import relianceSteelLogo from "@assets/Reliance Steel Industries Company.png";

export default function OdooManufacturing() {
  const { language } = useLanguage();

  const pageTitle = language === 'ar' 
    ? 'حلول أودو للتصنيع • أكوريتس السعودية'
    : 'Odoo Manufacturing ERP • Accurates Saudi Arabia';
    
  const pageDescription = language === 'ar'
    ? 'حلول ERP متكاملة لقطاع التصنيع في السعودية مع تخطيط الإنتاج وإدارة الجودة والصيانة'
    : 'Integrated ERP solutions for Saudi manufacturing sector with production planning, quality management, and maintenance';

  const keyBenefits = language === 'ar' ? [
    {
      title: 'تخطيط الإنتاج المتقدم',
      description: 'تخطيط وجدولة الإنتاج الذكي مع تحسين استخدام الموارد والمعدات'
    },
    {
      title: 'إدارة الجودة الشاملة',
      description: 'نظام فحص الجودة المتكامل مع معايير ISO وتقارير الجودة المفصلة'
    },
    {
      title: 'تتبع المخزون الذكي',
      description: 'إدارة المواد الخام والمنتجات النهائية مع تتبع دقيق للتكاليف'
    },
    {
      title: 'صيانة وقائية للمعدات',
      description: 'جدولة الصيانة الذكية لتقليل وقت التوقف وزيادة كفاءة الإنتاج'
    },
    {
      title: 'محاسبة التكاليف المتقدمة',
      description: 'حساب تكلفة المنتجات والمشاريع مع تحليل الربحية التفصيلي'
    },
    {
      title: 'تقارير الأداء الصناعي',
      description: 'مؤشرات الأداء الرئيسية KPI وتقارير الإنتاجية والكفاءة'
    }
  ] : [
    {
      title: 'Advanced Production Planning',
      description: 'Smart production planning and scheduling with optimized resource and equipment utilization'
    },
    {
      title: 'Comprehensive Quality Management',
      description: 'Integrated quality inspection system with ISO standards and detailed quality reports'
    },
    {
      title: 'Smart Inventory Tracking',
      description: 'Manage raw materials and finished products with precise cost tracking'
    },
    {
      title: 'Preventive Equipment Maintenance',
      description: 'Smart maintenance scheduling to reduce downtime and increase production efficiency'
    },
    {
      title: 'Advanced Cost Accounting',
      description: 'Product and project costing with detailed profitability analysis'
    },
    {
      title: 'Industrial Performance Reports',
      description: 'Key Performance Indicators (KPI) and productivity and efficiency reports'
    }
  ];

  return (
    <>
      <SEO
        title={pageTitle}
        description={pageDescription}
        keywords={[
          language === 'ar' ? 'أودو التصنيع' : 'Odoo Manufacturing',
          language === 'ar' ? 'ERP التصنيع' : 'Manufacturing ERP',
          language === 'ar' ? 'تخطيط الإنتاج' : 'Production Planning',
          language === 'ar' ? 'التصنيع السعودية' : 'Saudi Manufacturing'
        ]}
        ogType="website"
      />

      <div className={`min-h-screen bg-gray-50 ${language === 'ar' ? 'rtl' : ''}`}>
        {/* Hero Section */}
        <div className="relative bg-gradient-to-br from-green-900 via-green-800 to-green-700 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="container mx-auto px-4 py-20 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="bg-white/20 rounded-full p-4 w-20 h-20 mx-auto mb-8 flex items-center justify-center backdrop-blur-sm">
                <Factory className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-5xl font-bold mb-6 leading-tight">
                {language === 'ar' 
                  ? 'حلول أودو الشاملة لقطاع التصنيع' 
                  : 'Complete Odoo Solutions for Manufacturing Industry'
                }
              </h1>
              <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto leading-relaxed">
                {language === 'ar'
                  ? 'نظام ERP متكامل لإدارة العمليات الصناعية مع تخطيط الإنتاج وإدارة الجودة والصيانة الذكية'
                  : 'Integrated ERP system for industrial operations management with production planning, quality management, and smart maintenance'
                }
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <Link href="/contact">
                  <Button size="lg" className="bg-white text-primary hover:bg-gray-100 font-semibold shadow-xl">
                    <PlayCircle className={`h-5 w-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    {language === 'ar' ? 'احصل على عرض مجاني' : 'Get Free Demo'}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16">
          {/* Key Benefits */}
          <div className="bg-white rounded-2xl p-12 shadow-xl border border-gray-100 mb-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                {language === 'ar' ? 'الفوائد الرئيسية' : 'Key Benefits'}
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? 'كيف تحسن حلول أودو من كفاءة العمليات الصناعية والتصنيعية'
                  : 'How Odoo solutions improve industrial and manufacturing operations efficiency'
                }
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {keyBenefits.map((benefit, index) => (
                <div key={index} className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
                  <div className="bg-green-500/10 rounded-full p-3 w-12 h-12 flex items-center justify-center mb-6">
                    <CheckCircle2 className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Related Solutions */}
          <div className="bg-white rounded-2xl p-12 shadow-xl border border-gray-100 mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                {language === 'ar' ? 'الحلول ذات الصلة' : 'Related Solutions'}
              </h3>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? 'اكتشف المزيد من حلول أودو التي تكمل احتياجات قطاع التصنيع'
                  : 'Discover more Odoo solutions that complement manufacturing industry needs'
                }
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Link href="/solutions/manufacturing">
                <div className="group bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="bg-green-500/10 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center group-hover:bg-green-500/20 transition-colors duration-300">
                    <Factory className="h-8 w-8 text-green-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors duration-300">
                    🏭 {language === 'ar' ? 'مجموعة التصنيع' : 'Manufacturing Suite'}
                  </h4>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    {language === 'ar'
                      ? 'حلول تصنيع متكاملة مع تخطيط الإنتاج وإدارة الجودة والصيانة'
                      : 'Integrated manufacturing solutions with production planning, quality management, and maintenance'
                    }
                  </p>
                  <div className="mt-4 text-green-600 font-semibold group-hover:text-green-700 transition-colors duration-300">
                    {language === 'ar' ? 'اعرف المزيد ←' : 'Learn More →'}
                  </div>
                </div>
              </Link>

              <Link href="/solutions/manufacturing">
                <div className="group bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="bg-orange-500/10 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center group-hover:bg-orange-500/20 transition-colors duration-300">
                    <Package className="h-8 w-8 text-orange-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors duration-300">
                    📄 {language === 'ar' ? 'إدارة دورة حياة المنتج' : 'PLM'}
                  </h4>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    {language === 'ar'
                      ? 'إدارة شاملة لدورة حياة المنتج من التصميم حتى الإنتاج والصيانة'
                      : 'Complete product lifecycle management from design to production and maintenance'
                    }
                  </p>
                  <div className="mt-4 text-orange-600 font-semibold group-hover:text-orange-700 transition-colors duration-300">
                    {language === 'ar' ? 'اعرف المزيد ←' : 'Learn More →'}
                  </div>
                </div>
              </Link>

              <Link href="/solutions/finance-management">
                <div className="group bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="bg-blue-500/10 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors duration-300">
                    <CreditCard className="h-8 w-8 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    💰 {language === 'ar' ? 'إدارة الأموال' : 'Finance Management'}
                  </h4>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    {language === 'ar'
                      ? 'نظام محاسبي متكامل مع الفوترة الإلكترونية المتوافقة مع الزكاة والضريبة والجمارك'
                      : 'Integrated accounting system with ZATCA-compliant e-invoicing for manufacturing businesses'
                    }
                  </p>
                  <div className="mt-4 text-blue-600 font-semibold group-hover:text-blue-700 transition-colors duration-300">
                    {language === 'ar' ? 'اعرف المزيد ←' : 'Learn More →'}
                  </div>
                </div>
              </Link>

              <Link href="/solutions/hrms">
                <div className="group bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="bg-purple-500/10 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors duration-300">
                    <Users className="h-8 w-8 text-purple-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors duration-300">
                    👥 {language === 'ar' ? 'إدارة الموارد البشرية' : 'HRMS'}
                  </h4>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    {language === 'ar'
                      ? 'نظام شامل لإدارة الموظفين والرواتب والحضور والغياب'
                      : 'Complete HR management system for employee records, payroll, and attendance tracking'
                    }
                  </p>
                  <div className="mt-4 text-purple-600 font-semibold group-hover:text-purple-700 transition-colors duration-300">
                    {language === 'ar' ? 'اعرف المزيد ←' : 'Learn More →'}
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* Our Manufacturing Clients */}
          <div className="bg-white rounded-2xl p-12 shadow-xl border border-gray-100 mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                {language === 'ar' ? 'عملاؤنا في قطاع التصنيع' : 'Our Manufacturing Clients'}
              </h3>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? 'نفخر بخدمة الشركات الرائدة في قطاع التصنيع في المملكة العربية السعودية'
                  : 'Proudly serving leading manufacturing companies across Saudi Arabia'
                }
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Zamil Eastern */}
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={zamilEasternLogo} 
                    alt="Zamil Eastern Morris Cranes logo" 
                    className="h-20 object-contain"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">
                  {language === 'ar' ? 'زامل الشرقية موريس كرينز' : 'Zamil Eastern Morris Cranes'}
                </h4>
                <p className="text-gray-600 text-sm">
                  {language === 'ar' ? 'الدمام' : 'Dammam'}
                </p>
              </div>

              {/* Zamil Promech */}
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={zamilPromechLogo} 
                    alt="Zamil Promech logo" 
                    className="h-20 object-contain"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">
                  {language === 'ar' ? 'زامل بروميك' : 'Zamil Promech'}
                </h4>
                <p className="text-gray-600 text-sm">
                  {language === 'ar' ? 'الدمام' : 'Dammam'}
                </p>
              </div>

              {/* Dammam Wire Mesh */}
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={dammamWireMeshLogo} 
                    alt="Dammam Wire Mesh Coating and Wires Company logo" 
                    className="h-20 object-contain"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">
                  {language === 'ar' ? 'شركة الدمام لطلاء وأسلاك الشبك المعدني' : 'Dammam Wire Mesh Coating'}
                </h4>
                <p className="text-gray-600 text-sm">
                  {language === 'ar' ? 'الدمام' : 'Dammam'}
                </p>
              </div>

              {/* Reliance Steel */}
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={relianceSteelLogo} 
                    alt="Reliance Steel Industries Company logo" 
                    className="h-20 object-contain"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">
                  {language === 'ar' ? 'شركة ريلاينس للصناعات الحديدية' : 'Reliance Steel Industries'}
                </h4>
                <p className="text-gray-600 text-sm">
                  {language === 'ar' ? 'الدمام' : 'Dammam'}
                </p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-br from-primary to-primary/80 text-white rounded-2xl p-12 text-center hover:shadow-2xl transition-shadow duration-300">
            <div className="bg-white/20 rounded-full p-4 w-20 h-20 mx-auto mb-8 flex items-center justify-center">
              <Factory className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-4xl font-bold mb-6">
              {language === 'ar' ? 'مستعد لتطوير عمليات التصنيع؟' : 'Ready to Modernize Your Manufacturing Operations?'}
            </h3>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              {language === 'ar'
                ? 'احجز عرضاً توضيحياً مجانياً واكتشف كيف يمكن لحلول أودو للتصنيع تحسين إنتاجيتك وزيادة أرباحك'
                : 'Book a free demo and discover how Odoo manufacturing solutions can transform your productivity and boost your profits'
              }
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 shadow-xl text-lg px-8 py-4">
                <PlayCircle className={`h-6 w-6 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                {language === 'ar' ? 'احصل على عرض مجاني' : 'Get Free Demo'}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
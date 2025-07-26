import { useLanguage } from "@/contexts/LanguageContext";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Building, CreditCard, Package, Users, PlayCircle, Truck } from "lucide-react";
import { Link } from "wouter";

// Import authentic client logos
import saudiCyprianLogo from "@assets/Saudi Cyprian Construction Co.jpg";
import alAtkaalLogo from "@assets/Al Atkaal.png";
import nawafAlMelihiLogo from "@assets/Nawaf Al- Melihi Contracting Est..png";

export default function OdooConstruction() {
  const { language } = useLanguage();

  const pageTitle = language === 'ar' 
    ? 'حلول أودو للإنشاءات • أكوريتس السعودية'
    : 'Odoo Construction ERP • Accurates Saudi Arabia';
    
  const pageDescription = language === 'ar'
    ? 'حلول ERP متكاملة لقطاع البناء والإنشاءات في السعودية مع إدارة المشاريع والمخزون والمحاسبة'
    : 'Integrated ERP solutions for Saudi construction sector with project management, inventory, and accounting';

  const keyBenefits = language === 'ar' ? [
    {
      title: 'إدارة المشاريع المتقدمة',
      description: 'تخطيط وتتبع المشاريع الإنشائية من البداية حتى التسليم مع مخططات جانت وكانبان'
    },
    {
      title: 'تحكم في التكاليف والميزانيات',
      description: 'مراقبة دقيقة للميزانيات والتكاليف الفعلية مع تنبيهات التجاوز المبكرة'
    },
    {
      title: 'إدارة المواد والمخزون',
      description: 'تتبع مواد البناء والأدوات مع نظام إعادة الطلب التلقائي'
    },
    {
      title: 'جدولة القوى العاملة',
      description: 'تخصيص الفرق والعمال حسب المشاريع مع تتبع الحضور والغياب'
    },
    {
      title: 'المحاسبة المتوافقة مع الزكاة',
      description: 'نظام محاسبي متكامل مع الفوترة الإلكترونية المتوافقة مع ZATCA'
    },
    {
      title: 'تقارير الأداء',
      description: 'تقارير مفصلة عن تقدم المشاريع والربحية وأداء الفرق'
    }
  ] : [
    {
      title: 'Advanced Project Management',
      description: 'Plan and track construction projects from start to finish with Gantt charts and Kanban boards'
    },
    {
      title: 'Cost & Budget Control',
      description: 'Precise monitoring of budgets vs actual costs with early overspend alerts'
    },
    {
      title: 'Materials & Inventory Management',
      description: 'Track construction materials and tools with automated reordering system'
    },
    {
      title: 'Workforce Scheduling',
      description: 'Assign teams and workers to projects with attendance and time tracking'
    },
    {
      title: 'ZATCA-Compliant Accounting',
      description: 'Integrated accounting system with ZATCA-compliant electronic invoicing'
    },
    {
      title: 'Performance Reporting',
      description: 'Detailed reports on project progress, profitability, and team performance'
    }
  ];

  return (
    <>
      <SEO
        title={pageTitle}
        description={pageDescription}
        keywords={[
          language === 'ar' ? 'أودو البناء' : 'Odoo Construction',
          language === 'ar' ? 'ERP الإنشاءات' : 'Construction ERP',
          language === 'ar' ? 'إدارة المشاريع' : 'Project Management',
          language === 'ar' ? 'البناء السعودية' : 'Saudi Construction'
        ]}
        ogType="website"
      />

      <div className={`min-h-screen bg-gray-50 ${language === 'ar' ? 'rtl' : ''}`}>
        {/* Hero Section */}
        <div className="relative bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="container mx-auto px-4 py-20 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="bg-white/20 rounded-full p-4 w-20 h-20 mx-auto mb-8 flex items-center justify-center backdrop-blur-sm">
                <Building className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-5xl font-bold mb-6 leading-tight">
                {language === 'ar' 
                  ? 'حلول أودو الشاملة لقطاع البناء والإنشاءات' 
                  : 'Complete Odoo Solutions for Construction Industry'
                }
              </h1>
              <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
                {language === 'ar'
                  ? 'نظام ERP متكامل لإدارة مشاريع البناء والإنشاءات مع التحكم في التكاليف وإدارة المواد والقوى العاملة'
                  : 'Integrated ERP system for construction project management with cost control, materials and workforce management'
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
                  ? 'كيف تحسن حلول أودو من كفاءة عمليات البناء والإنشاءات'
                  : 'How Odoo solutions improve construction operations efficiency'
                }
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {keyBenefits.map((benefit, index) => (
                <div key={index} className="bg-gradient-to-br from-primary/10 to-primary/20 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
                  <div className="bg-primary/10 rounded-full p-3 w-12 h-12 flex items-center justify-center mb-6">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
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
                  ? 'اكتشف المزيد من حلول أودو التي تكمل احتياجات قطاع البناء'
                  : 'Discover more Odoo solutions that complement construction industry needs'
                }
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Link href="/solutions/manufacturing">
                <div className="group bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="bg-green-500/10 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center group-hover:bg-green-500/20 transition-colors duration-300">
                    <Package className="h-8 w-8 text-green-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors duration-300">
                    📦 {language === 'ar' ? 'إدارة دورة حياة المنتج والمشاريع' : 'PLM & Project'}
                  </h4>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    {language === 'ar'
                      ? 'إدارة شاملة لدورة حياة المنتجات والمشاريع الإنشائية من التصميم حتى التنفيذ'
                      : 'Comprehensive product lifecycle and construction project management from design to execution'
                    }
                  </p>
                  <div className="mt-4 text-green-600 font-semibold group-hover:text-green-700 transition-colors duration-300">
                    {language === 'ar' ? 'اعرف المزيد ←' : 'Learn More →'}
                  </div>
                </div>
              </Link>

              <Link href="/solutions/fleet-management">
                <div className="group bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="bg-indigo-500/10 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors duration-300">
                    <Truck className="h-8 w-8 text-indigo-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors duration-300">
                    🚚 {language === 'ar' ? 'إدارة الأسطول' : 'Fleet Management'}
                  </h4>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    {language === 'ar'
                      ? 'إدارة شاملة للمركبات والمعدات الثقيلة مع صيانة وقائية وتتبع GPS'
                      : 'Complete vehicle and heavy equipment management with preventive maintenance and GPS tracking'
                    }
                  </p>
                  <div className="mt-4 text-indigo-600 font-semibold group-hover:text-indigo-700 transition-colors duration-300">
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
                      : 'Integrated accounting system with ZATCA-compliant e-invoicing for construction businesses'
                    }
                  </p>
                  <div className="mt-4 text-blue-600 font-semibold group-hover:text-blue-700 transition-colors duration-300">
                    {language === 'ar' ? 'اعرف المزيد ←' : 'Learn More →'}
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* Our Construction Clients */}
          <div className="bg-white rounded-2xl p-12 shadow-xl border border-gray-100 mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                {language === 'ar' ? 'عملاؤنا في قطاع البناء والإنشاءات' : 'Our Construction Clients'}
              </h3>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? 'نفخر بخدمة الشركات الرائدة في قطاع البناء والإنشاءات في المملكة العربية السعودية'
                  : 'Proudly serving leading construction companies across Saudi Arabia'
                }
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Saudi Cyprian Construction */}
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={saudiCyprianLogo} 
                    alt="Saudi Cyprian Construction Co. Ltd. logo" 
                    className="h-20 object-contain"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">
                  {language === 'ar' ? 'الشركة السعودية القبرصية للمقاولات' : 'Saudi Cyprian Construction Co. Ltd.'}
                </h4>
                <p className="text-gray-600 text-sm">
                  {language === 'ar' ? 'الجبيل' : 'Al Jubail'}
                </p>
              </div>

              {/* Al Atkaal */}
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={alAtkaalLogo} 
                    alt="Al Atkaal Company Limited logo" 
                    className="h-20 object-contain"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">
                  {language === 'ar' ? 'شركة الأثقال المحدودة' : 'Al Atkaal Company Limited'}
                </h4>
                <p className="text-gray-600 text-sm">
                  {language === 'ar' ? 'الدمام' : 'Dammam'}
                </p>
              </div>

              {/* Nawaf Al-Melihi Contracting */}
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={nawafAlMelihiLogo} 
                    alt="Nawaf Al-Melihi Contracting Est. logo" 
                    className="h-20 object-contain"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">
                  {language === 'ar' ? 'مؤسسة نواف المليحي للمقاولات' : 'Nawaf Al-Melihi Contracting Est.'}
                </h4>
                <p className="text-gray-600 text-sm">
                  {language === 'ar' ? 'الرياض' : 'Riyadh'}
                </p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-br from-primary to-primary/80 text-white rounded-2xl p-12 text-center hover:shadow-2xl transition-shadow duration-300">
            <div className="bg-white/20 rounded-full p-4 w-20 h-20 mx-auto mb-8 flex items-center justify-center">
              <Building className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-4xl font-bold mb-6">
              {language === 'ar' ? 'مستعد لتطوير مشاريع البناء؟' : 'Ready to Modernize Your Construction Projects?'}
            </h3>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              {language === 'ar'
                ? 'احجز عرضاً توضيحياً مجانياً واكتشف كيف يمكن لحلول أودو للبناء تحسين إدارة مشاريعك وزيادة أرباحك'
                : 'Book a free demo and discover how Odoo construction solutions can transform your project management and boost your profits'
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
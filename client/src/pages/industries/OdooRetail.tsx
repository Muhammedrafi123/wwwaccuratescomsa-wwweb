import { useLanguage } from "@/contexts/LanguageContext";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ShoppingCart, Smartphone, BarChart3, Users, CreditCard, Package, Clock, Shield, Zap, TrendingUp, Star, ArrowRight, Settings, FileText, AlertTriangle, PlayCircle, Factory } from "lucide-react";

// Import retail client logos
import alFarajArtsLogo from "@assets/Al Faraj Arts.png";
import technicalTradeLogo from "@assets/TECHNICAL TRADE COMPANY FOR TRADING.png";
import dammamNurseriesLogo from "@assets/Dammam Nurseries.png";
import dareenInternationalLogo from "@assets/Dareen International Security and Safety Co..png";
import { Link } from "wouter";

export default function OdooRetail() {
  const { language } = useLanguage();

  const pageTitle = language === 'ar' 
    ? 'حلول أودو للتجارة الإلكترونية • أكوريتس السعودية'
    : 'Odoo Retail ERP • Accurates Saudi Arabia';
    
  const pageDescription = language === 'ar'
    ? 'تبسيط عمليات التجارة الإلكترونية باستخدام أنظمة نقاط البيع والتجارة الإلكترونية والمخزون وإدارة علاقات العملاء من أودو - جميعها متوافقة مع متطلبات الزكاة والضريبة والجمارك ومحلية للسوق السعودي.'
    : 'Streamline your retail operations with Odoo\'s POS, eCommerce, inventory, and CRM—all ZATCA-compliant and Saudi-localized.';



  const keyBenefits = language === 'ar' ? [
    {
      title: 'نقطة البيع المتطورة',
      description: 'عمليات دفع متوافقة مع الأجهزة اللوحية وتعمل بدون اتصال'
    },
    {
      title: 'التجارة الإلكترونية المتكاملة',
      description: 'مزامنة المخزون في الوقت الفعلي عبر جميع قنوات البيع'
    },
    {
      title: 'إدارة علاقات العملاء',
      description: 'كوبونات مدمجة، تسويق بالبريد الإلكتروني، ونقاط الولاء'
    },
    {
      title: 'المحاسبة المتوافقة مع الزكاة',
      description: 'فواتير متوافقة مع الزكاة والضريبة والجمارك بالريال السعودي'
    },
    {
      title: 'رؤية شاملة للعملاء',
      description: 'تتبع تاريخ المشتريات والتفضيلات وسلوك العملاء'
    },
    {
      title: 'إعادة الطلب التلقائي',
      description: 'الحفاظ على المخزون باستخدام قواعد إعادة الطلب الذكية'
    }
  ] : [
    {
      title: 'Advanced Point of Sale',
      description: 'Tablet-friendly, offline-capable checkout systems'
    },
    {
      title: 'Integrated eCommerce',
      description: 'Real-time inventory sync across all sales channels'
    },
    {
      title: 'Customer Relationship Management',
      description: 'Built-in coupons, email marketing, and loyalty points system'
    },
    {
      title: 'ZATCA-Compliant Accounting',
      description: 'ZATCA-compliant invoicing and accounting in Saudi Riyal'
    },
    {
      title: '360° Customer View',
      description: 'Track purchase history, preferences, and customer behavior'
    },
    {
      title: 'Automated Reordering',
      description: 'Stay stocked with smart reordering rules and automation'
    }
  ];

  return (
    <>
      <SEO
        title={pageTitle}
        description={pageDescription}
        keywords={[
          language === 'ar' ? 'أودو التجزئة' : 'Odoo Retail',
          language === 'ar' ? 'ERP التجزئة' : 'Retail ERP',
          language === 'ar' ? 'نقطة البيع' : 'Point of Sale',
          language === 'ar' ? 'التجارة الإلكترونية السعودية' : 'Saudi eCommerce'
        ]}
        ogType="website"
      />

      <div className={`min-h-screen bg-gray-50 ${language === 'ar' ? 'rtl' : 'ltr'}`}>
        {/* Hero Section */}
        <div className="relative bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="container mx-auto px-4 py-20 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="bg-white/20 rounded-full p-4 w-20 h-20 mx-auto mb-8 flex items-center justify-center backdrop-blur-sm">
                <ShoppingCart className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-5xl font-bold mb-6 leading-tight">
                {language === 'ar' 
                  ? 'حلول أودو الشاملة لقطاع التجزئة والتجارة الإلكترونية' 
                  : 'Complete Odoo Solutions for Retail & eCommerce'
                }
              </h1>
              <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
                {language === 'ar'
                  ? 'نظام ERP متكامل لإدارة المبيعات والمخزون ونقاط البيع والتجارة الإلكترونية مع الامتثال الكامل لمتطلبات الزكاة والضريبة والجمارك'
                  : 'Integrated ERP system for sales, inventory, POS and eCommerce management with full ZATCA compliance for Saudi businesses'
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
          {/* Problems We Solve */}
          <section id="problems" className="py-16 bg-white mb-20">
            <div className="max-w-7xl mx-auto">
              <h2 id="problems-headline" className="text-3xl font-extrabold text-center mb-10">
                {language === 'ar' 
                  ? 'مشاكل التجزئة التي ربما تواجهها الآن...' 
                  : 'Retail headaches you\'re probably fighting right now…'
                }
              </h2>
              
              <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">
                {/* Stock-outs & overstock */}
                <div className="rounded-xl p-6 shadow-sm bg-red-50 hover:bg-red-100 transition">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary/20 mb-4">
                    <AlertTriangle className="h-6 w-6 text-primary" aria-label={language === 'ar' ? 'نفاد المخزون والمخزون الزائد' : 'Stock-outs & overstock'} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">
                    {language === 'ar' ? 'نفاد المخزون والمخزون الزائد' : 'Stock-outs & overstock'}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {language === 'ar' 
                      ? 'خسارة تصل إلى 9% من الإيرادات السنوية في المخزون الراكد' 
                      : 'Lose up to 9% of annual revenue in dead stock'
                    }
                  </p>
                </div>

                {/* Manual ZATCA invoicing */}
                <div className="rounded-xl p-6 shadow-sm bg-red-50 hover:bg-red-100 transition">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary/20 mb-4">
                    <FileText className="h-6 w-6 text-primary" aria-label={language === 'ar' ? 'الفوترة اليدوية للزكاة والضريبة والجمارك' : 'Manual ZATCA invoicing'} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">
                    {language === 'ar' ? 'الفوترة اليدوية للزكاة والضريبة والجمارك' : 'Manual ZATCA invoicing'}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {language === 'ar' 
                      ? 'الغرامات تبدأ من 5000 ريال سعودي لكل خطأ' 
                      : 'Fines start at 5,000 SAR per error'
                    }
                  </p>
                </div>

                {/* Disjointed POS & e-comm */}
                <div className="rounded-xl p-6 shadow-sm bg-red-50 hover:bg-red-100 transition">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary/20 mb-4">
                    <CreditCard className="h-6 w-6 text-primary" aria-label={language === 'ar' ? 'نقاط البيع والتجارة الإلكترونية المنفصلة' : 'Disjointed POS & e-comm'} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">
                    {language === 'ar' ? 'نقاط البيع والتجارة الإلكترونية المنفصلة' : 'Disjointed POS & e-comm'}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {language === 'ar' 
                      ? 'إعادة إدخال البيانات تضيع ~18 ساعة/شهر' 
                      : 'Re-entering data wastes ~18 hrs/month'
                    }
                  </p>
                </div>

                {/* No single customer view */}
                <div className="rounded-xl p-6 shadow-sm bg-red-50 hover:bg-red-100 transition">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary/20 mb-4">
                    <Users className="h-6 w-6 text-primary" aria-label={language === 'ar' ? 'لا توجد رؤية موحدة للعملاء' : 'No single customer view'} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">
                    {language === 'ar' ? 'لا توجد رؤية موحدة للعملاء' : 'No single customer view'}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {language === 'ar' 
                      ? 'حملات الولاء تفوت 60% من المشترين المتكررين' 
                      : 'Loyalty campaigns miss 60% of repeat buyers'
                    }
                  </p>
                </div>
              </div>

              <div className="text-center">
                <a href="#benefits" className="mt-10 inline-flex items-center justify-center text-primary font-medium hover:underline">
                  {language === 'ar' ? 'أرني الحل ↓' : 'Show me the fix ↓'}
                </a>
              </div>
            </div>
          </section>

          {/* Key Benefits */}
          <section id="benefits" className="bg-white rounded-2xl p-12 shadow-xl border border-gray-100 mb-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                {language === 'ar' ? 'الفوائد الرئيسية' : 'Key Benefits'}
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? 'كيف تحسن حلول أودو من كفاءة عمليات التجزئة والتجارة الإلكترونية'
                  : 'How Odoo solutions improve retail and eCommerce operations efficiency'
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
          </section>





          {/* Related Solutions */}
          <div className="bg-white rounded-2xl p-12 shadow-xl border border-gray-100 mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                {language === 'ar' ? 'حلول أودو المتكاملة للتجزئة' : 'Integrated Odoo Solutions for Retail'}
              </h3>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? 'اكتشف كيف تتكامل حلول أودو المختلفة لتوفير نظام شامل لإدارة أعمال التجزئة'
                  : 'Discover how different Odoo solutions integrate to provide a comprehensive retail business management system'
                }
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Link href="/solutions/finance-management">
                <div className="group bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="bg-blue-500/10 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors duration-300">
                    <CreditCard className="h-8 w-8 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    💳 {language === 'ar' ? 'إدارة الأموال' : 'Finance Management'}
                  </h4>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    {language === 'ar'
                      ? 'نظام محاسبي متكامل مع الفوترة الإلكترونية المتوافقة مع الزكاة والضريبة والجمارك'
                      : 'Integrated accounting system with ZATCA-compliant e-invoicing for retail businesses'
                    }
                  </p>
                  <div className="mt-4 text-blue-600 font-semibold group-hover:text-blue-700 transition-colors duration-300">
                    {language === 'ar' ? 'اعرف المزيد ←' : 'Learn More →'}
                  </div>
                </div>
              </Link>

              <Link href="/solutions/equipment-rental">
                <div className="group bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="bg-green-500/10 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center group-hover:bg-green-500/20 transition-colors duration-300">
                    <Package className="h-8 w-8 text-green-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors duration-300">
                    🏪 {language === 'ar' ? 'تأجير المعدات' : 'Equipment Rental'}
                  </h4>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    {language === 'ar'
                      ? 'نظام شامل لإدارة تأجير المعدات والأدوات مع تتبع المخزون والحجوزات'
                      : 'Comprehensive equipment rental management system with inventory tracking and reservations'
                    }
                  </p>
                  <div className="mt-4 text-green-600 font-semibold group-hover:text-green-700 transition-colors duration-300">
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

          {/* Our Retail Clients */}
          <div className="bg-white rounded-2xl p-12 shadow-xl border border-gray-100 mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                {language === 'ar' ? 'عملاؤنا في قطاع التجزئة' : 'Our Retail Clients'}
              </h3>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? 'نفخر بخدمة الشركات الرائدة في قطاع التجارة والتجزئة في المملكة العربية السعودية'
                  : 'Proudly serving leading retail and trading companies across Saudi Arabia'
                }
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Al Faraj Arts & Glass */}
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={alFarajArtsLogo} 
                    alt="Al Faraj Arts & Glass logo" 
                    className="h-20 object-contain"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">
                  {language === 'ar' ? 'الفرج للفنون والزجاج' : 'Al Faraj Arts & Glass'}
                </h4>
                <p className="text-gray-600 text-sm">
                  {language === 'ar' ? 'الدمام' : 'Dammam'}
                </p>
              </div>

              {/* Technical Trade Company */}
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={technicalTradeLogo} 
                    alt="Technical Trade Company logo" 
                    className="h-20 object-contain"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">
                  {language === 'ar' ? 'شركة التجارة التقنية' : 'Technical Trade Company'}
                </h4>
                <p className="text-gray-600 text-sm">
                  {language === 'ar' ? 'الرياض' : 'Riyadh'}
                </p>
              </div>

              {/* Dammam Nurseries */}
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={dammamNurseriesLogo} 
                    alt="Dammam Nurseries logo" 
                    className="h-20 object-contain"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">
                  {language === 'ar' ? 'مشاتل الدمام' : 'Dammam Nurseries'}
                </h4>
                <p className="text-gray-600 text-sm">
                  {language === 'ar' ? 'الدمام' : 'Dammam'}
                </p>
              </div>

              {/* Dareen International */}
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={dareenInternationalLogo} 
                    alt="Dareen International Security and Safety Co. logo" 
                    className="h-20 object-contain"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">
                  {language === 'ar' ? 'دارين الدولية للأمن والسلامة' : 'Dareen International Security'}
                </h4>
                <p className="text-gray-600 text-sm">
                  {language === 'ar' ? 'جدة' : 'Jeddah'}
                </p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-br from-primary to-primary/80 text-white rounded-2xl p-12 text-center hover:shadow-2xl transition-shadow duration-300">
            <div className="bg-white/20 rounded-full p-4 w-20 h-20 mx-auto mb-8 flex items-center justify-center">
              <ShoppingCart className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-4xl font-bold mb-6">
              {language === 'ar' ? 'مستعد لتحديث متجرك؟' : 'Ready to Modernize Your Retail Business?'}
            </h3>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              {language === 'ar'
                ? 'احجز عرضاً توضيحياً مجانياً واكتشف كيف يمكن لحلول أودو للتجزئة تحسين عمليات متجرك وزيادة أرباحك'
                : 'Book a free demo and discover how Odoo retail solutions can transform your store operations and boost your profits'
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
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
        <div className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-primary/80">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-white/5 bg-[length:60px_60px] bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.3)_1px,transparent_0)]"></div>
          </div>
          
          <div className="relative container mx-auto px-4 py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className={`${language === 'ar' ? 'text-right' : 'text-left'}`}>
                <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                  <ShoppingCart className="h-5 w-5 text-white mr-2" />
                  <span className="text-white font-medium">
                    {language === 'ar' ? 'حلول التجارة الإلكترونية المتقدمة' : 'Advanced Retail Solutions'}
                  </span>
                </div>
                
                <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                  {language === 'ar' 
                    ? 'توحيد المبيعات والمخزون مع أودو للتجارة الإلكترونية'
                    : 'Unify Sales & Inventory with Odoo Retail'
                  }
                </h1>
                
                <p className="text-xl text-white/90 mb-8 leading-relaxed">
                  {language === 'ar'
                    ? 'منصة واحدة متكاملة لنقاط البيع والمتجر الإلكتروني والولاء والمحاسبة - مصممة خصيصاً للتجار السعوديين.'
                    : 'One integrated platform for POS, online store, loyalty, and accounting—designed specifically for Saudi merchants.'
                  }
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <Link href="/contact">
                    <Button size="lg" className="bg-white text-primary hover:bg-gray-100 font-semibold shadow-xl">
                      <PlayCircle className={`h-5 w-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {language === 'ar' ? 'احصل على عرض مجاني' : 'Get Free Demo'}
                    </Button>
                  </Link>
                </div>
              </div>
              
              {/* Right Content - Visual */}
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                  <div className="grid grid-cols-2 gap-4">
                    {/* Mock POS Interface */}
                    <div className="bg-white rounded-lg p-4 shadow-xl">
                      <div className="flex items-center justify-between mb-3">
                        <CreditCard className="h-5 w-5 text-primary" />
                        <span className="text-sm font-medium text-gray-700">
                          {language === 'ar' ? 'نقطة البيع' : 'POS'}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <div className="h-2 bg-green-200 rounded"></div>
                        <div className="h-2 bg-blue-200 rounded w-3/4"></div>
                        <div className="h-2 bg-yellow-200 rounded w-1/2"></div>
                      </div>
                    </div>
                    
                    {/* Mock Inventory */}
                    <div className="bg-white rounded-lg p-4 shadow-xl">
                      <div className="flex items-center justify-between mb-3">
                        <Package className="h-5 w-5 text-primary" />
                        <span className="text-sm font-medium text-gray-700">
                          {language === 'ar' ? 'المخزون' : 'Inventory'}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <div className="h-2 bg-primary rounded"></div>
                        <div className="h-2 bg-primary/60 rounded w-4/5"></div>
                        <div className="h-2 bg-primary/30 rounded w-2/3"></div>
                      </div>
                    </div>
                    
                    {/* Mock eCommerce */}
                    <div className="bg-white rounded-lg p-4 shadow-xl">
                      <div className="flex items-center justify-between mb-3">
                        <Smartphone className="h-5 w-5 text-primary" />
                        <span className="text-sm font-medium text-gray-700">
                          {language === 'ar' ? 'التجارة الإلكترونية' : 'eCommerce'}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <div className="h-1 bg-gray-200 rounded"></div>
                        <div className="h-1 bg-gray-200 rounded w-5/6"></div>
                        <div className="h-1 bg-gray-200 rounded w-3/4"></div>
                      </div>
                    </div>
                    
                    {/* Mock Analytics */}
                    <div className="bg-white rounded-lg p-4 shadow-xl">
                      <div className="flex items-center justify-between mb-3">
                        <BarChart3 className="h-5 w-5 text-primary" />
                        <span className="text-sm font-medium text-gray-700">
                          {language === 'ar' ? 'التقارير' : 'Analytics'}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <div className="h-1 bg-orange-200 rounded"></div>
                        <div className="h-1 bg-green-200 rounded w-4/5"></div>
                        <div className="h-1 bg-blue-200 rounded w-3/5"></div>
                      </div>
                    </div>
                  </div>
                </div>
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
          </div>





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
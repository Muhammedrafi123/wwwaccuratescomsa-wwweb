import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet";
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

  const challenges = language === 'ar' ? [
    'قنوات المبيعات المنفصلة في المتجر وعبر الإنترنت',
    'عمليات جرد المخزون اليدوية التي تؤدي إلى البيع الزائد',
    'إعداد تقارير ضريبة القيمة المضافة والتسوية التي تستغرق وقتاً طويلاً'
  ] : [
    'Disconnected in-store and online sales channels',
    'Manual stock counts leading to overselling',
    'Time-consuming VAT reporting and reconciliation'
  ];

  const solutions = language === 'ar' ? [
    {
      title: 'نقطة البيع',
      description: 'عمليات دفع متوافقة مع الأجهزة اللوحية وتعمل بدون اتصال'
    },
    {
      title: 'التجارة الإلكترونية',
      description: 'مزامنة المخزون في الوقت الفعلي عبر جميع القنوات'
    },
    {
      title: 'إدارة علاقات العملاء والولاء',
      description: 'كوبونات مدمجة، تسويق بالبريد الإلكتروني، ونقاط الولاء'
    },
    {
      title: 'المحاسبة',
      description: 'فواتير متوافقة مع الزكاة والضريبة والجمارك بالريال السعودي'
    }
  ] : [
    {
      title: 'Point of Sale',
      description: 'Tablet-friendly, offline-capable checkouts'
    },
    {
      title: 'eCommerce',
      description: 'Real-time inventory sync across channels'
    },
    {
      title: 'CRM & Loyalty',
      description: 'Built-in coupons, email marketing, loyalty points'
    },
    {
      title: 'Accounting',
      description: 'ZATCA-compliant invoicing in SAR'
    }
  ];

  const features = language === 'ar' ? [
    {
      icon: <Users className="h-6 w-6 text-primary" />,
      title: 'رؤية شاملة للعملاء',
      description: 'تتبع تاريخ المشتريات والتفضيلات'
    },
    {
      icon: <Package className="h-6 w-6 text-primary" />,
      title: 'إعادة الطلب التلقائي',
      description: 'الحفاظ على المخزون باستخدام قواعد إعادة الطلب'
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-primary" />,
      title: 'التقارير الموحدة',
      description: 'لوحة تحكم واحدة للمبيعات والمخزون والمالية'
    }
  ] : [
    {
      icon: <Users className="h-6 w-6 text-primary" />,
      title: '360° Customer View',
      description: 'Track purchase history and preferences'
    },
    {
      icon: <Package className="h-6 w-6 text-primary" />,
      title: 'Automated Reordering',
      description: 'Stay stocked with reorder rules'
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-primary" />,
      title: 'Unified Reporting',
      description: 'One dashboard for sales, stock, and finance'
    }
  ];

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <link rel="canonical" href={`https://accurates.com.sa${language === 'ar' ? '/ar' : ''}/industries/retail`} />
      </Helmet>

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
                      {language === 'ar' ? 'شاهد العرض التوضيحي' : 'Watch Demo'}
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                      {language === 'ar' ? 'احجز استشارة مجانية' : 'Free Consultation'}
                      <ArrowRight className={`h-5 w-5 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
                    </Button>
                  </Link>
                </div>
                
                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">30%</div>
                    <div className="text-white/80 text-sm">
                      {language === 'ar' ? 'تحسين في السرعة' : 'Faster Checkout'}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">60%</div>
                    <div className="text-white/80 text-sm">
                      {language === 'ar' ? 'تقليل نفاد المخزون' : 'Fewer Stockouts'}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">100%</div>
                    <div className="text-white/80 text-sm">
                      {language === 'ar' ? 'متوافق مع الزكاة والضريبة والجمارك' : 'ZATCA Compliant'}
                    </div>
                  </div>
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

        <div className="container mx-auto px-4 py-20">
          {/* Challenges vs Solutions */}
          <div className="grid lg:grid-cols-2 gap-16 mb-20">
            {/* Challenges */}
            <div className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-xl border border-red-100">
                <div className="flex items-center mb-6">
                  <div className="bg-red-100 p-3 rounded-full mr-4">
                    <AlertTriangle className="h-6 w-6 text-red-600" />
                  </div>
                  <h2 className={`text-3xl font-bold text-gray-900 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    {language === 'ar' ? 'تحديات التجارة الإلكترونية' : 'Retail Challenges'}
                  </h2>
                </div>
                
                <div className="space-y-4">
                  {challenges.map((challenge, index) => (
                    <div key={index} className={`bg-red-50 rounded-lg p-4 border-l-4 border-red-400 ${language === 'ar' ? 'border-r-4 border-l-0 text-right' : ''}`}>
                      <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-2 h-2 bg-red-500 rounded-full flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}></div>
                        <span className="text-gray-700 font-medium">{challenge}</span>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <p className={`text-sm text-gray-600 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    {language === 'ar'
                      ? 'هذه التحديات تؤدي إلى فقدان المبيعات وعدم رضا العملاء'
                      : 'These challenges lead to lost sales and customer dissatisfaction'
                    }
                  </p>
                </div>
              </div>
            </div>

            {/* Solutions */}
            <div className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-xl border border-primary/20">
                <div className="flex items-center mb-6">
                  <div className="bg-primary/10 p-3 rounded-full mr-4">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className={`text-3xl font-bold text-gray-900 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    {language === 'ar' ? 'حلول أودو للتجارة الإلكترونية' : 'Odoo Retail Solutions'}
                  </h2>
                </div>
                
                <div className="space-y-4">
                  {solutions.map((solution, index) => (
                    <div key={index} className={`bg-primary/5 rounded-lg p-4 border border-primary/20 hover:bg-primary/10 transition-colors duration-300`}>
                      <div className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <div className={`bg-primary/20 p-2 rounded-full flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}>
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                        </div>
                        <div className={language === 'ar' ? 'text-right' : 'text-left'}>
                          <h3 className="font-semibold text-gray-900 mb-2">{solution.title}</h3>
                          <p className="text-gray-600 text-sm leading-relaxed">{solution.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <p className={`text-sm text-primary font-medium ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    {language === 'ar'
                      ? 'حلول متكاملة لزيادة المبيعات والكفاءة'
                      : 'Integrated solutions for increased sales and efficiency'
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Key Features Section */}
          <div className="mb-20">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                {language === 'ar' ? 'الميزات الرئيسية والفوائد' : 'Key Features & Benefits'}
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? 'اكتشف كيف يمكن لحلول أودو للتجارة الإلكترونية أن تحول عمليات متجرك'
                  : 'Discover how Odoo Retail solutions can transform your store operations'
                }
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="group relative">
                  <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:scale-105 transition-all duration-300 h-full">
                    <div className="relative mb-6">
                      <div className="absolute inset-0 bg-primary/10 rounded-full blur-lg group-hover:blur-xl transition-all duration-300"></div>
                      <div className="relative bg-primary/5 p-4 rounded-full w-16 h-16 flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
                        {feature.icon}
                      </div>
                    </div>
                    
                    <div className={language === 'ar' ? 'text-right' : 'text-left'}>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                    
                    <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/20 rounded-2xl transition-colors duration-300"></div>
                  </div>
                  
                  <div className="absolute -top-3 -right-3 bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {index + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Benefits */}
          <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl p-12 mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                {language === 'ar' ? 'الفوائد الرئيسية لحلول أودو للتجزئة' : 'Key Benefits of Odoo Retail Solutions'}
              </h3>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? 'اكتشف كيف تحسن حلول أودو من عمليات التجزئة وتزيد من الكفاءة التشغيلية'
                  : 'Discover how Odoo solutions enhance retail operations and improve operational efficiency'
                }
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="bg-primary/10 rounded-full p-3 w-12 h-12 flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">
                  {language === 'ar' ? 'تسريع عمليات البيع' : 'Faster Checkout Process'}
                </h4>
                <p className="text-gray-600">
                  {language === 'ar'
                    ? 'نظام نقطة البيع المتطور يقلل من أوقات الانتظار ويحسن تجربة العملاء'
                    : 'Advanced POS system reduces waiting times and improves customer experience'
                  }
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="bg-green-500/10 rounded-full p-3 w-12 h-12 flex items-center justify-center mb-4">
                  <Package className="h-6 w-6 text-green-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">
                  {language === 'ar' ? 'إدارة أفضل للمخزون' : 'Better Inventory Management'}
                </h4>
                <p className="text-gray-600">
                  {language === 'ar'
                    ? 'تتبع المخزون في الوقت الفعلي وتقليل نفاد المخزون والفائض'
                    : 'Real-time inventory tracking reduces stockouts and overstock situations'
                  }
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="bg-blue-500/10 rounded-full p-3 w-12 h-12 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-blue-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">
                  {language === 'ar' ? 'الامتثال للزكاة والضريبة والجمارك' : 'ZATCA Compliance'}
                </h4>
                <p className="text-gray-600">
                  {language === 'ar'
                    ? 'نظام الفوترة الإلكترونية متوافق بالكامل مع متطلبات الزكاة والضريبة والجمارك'
                    : 'E-invoicing system fully compliant with ZATCA requirements'
                  }
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="bg-purple-500/10 rounded-full p-3 w-12 h-12 flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-purple-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">
                  {language === 'ar' ? 'تقارير وإحصائيات شاملة' : 'Comprehensive Analytics'}
                </h4>
                <p className="text-gray-600">
                  {language === 'ar'
                    ? 'تقارير مفصلة عن المبيعات والأرباح وسلوك العملاء لاتخاذ قرارات مبنية على البيانات'
                    : 'Detailed reports on sales, profits, and customer behavior for data-driven decisions'
                  }
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="bg-yellow-500/10 rounded-full p-3 w-12 h-12 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-yellow-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">
                  {language === 'ar' ? 'إدارة علاقات العملاء' : 'Customer Relationship Management'}
                </h4>
                <p className="text-gray-600">
                  {language === 'ar'
                    ? 'نظام إدارة علاقات العملاء المدمج لتتبع المبيعات وبناء علاقات طويلة الأمد'
                    : 'Integrated CRM system to track sales and build long-term customer relationships'
                  }
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="bg-red-500/10 rounded-full p-3 w-12 h-12 flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-red-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">
                  {language === 'ar' ? 'زيادة الكفاءة التشغيلية' : 'Improved Operational Efficiency'}
                </h4>
                <p className="text-gray-600">
                  {language === 'ar'
                    ? 'أتمتة العمليات التجارية وتقليل الأخطاء البشرية وتوفير الوقت والجهد'
                    : 'Automate business processes, reduce human errors, and save time and effort'
                  }
                </p>
              </div>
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

              <Link href="/solutions/inventory-manufacturing">
                <div className="group bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="bg-green-500/10 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center group-hover:bg-green-500/20 transition-colors duration-300">
                    <Package className="h-8 w-8 text-green-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors duration-300">
                    🛠 {language === 'ar' ? 'المخزون والتصنيع' : 'Inventory & Manufacturing'}
                  </h4>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    {language === 'ar'
                      ? 'إدارة شاملة للمخزون مع تتبع في الوقت الفعلي وإدارة سلسلة التوريد'
                      : 'Comprehensive inventory management with real-time tracking and supply chain management'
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
                {language === 'ar' ? 'احجز عرضاً توضيحياً مجانياً' : 'Get Your Free Demo'}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
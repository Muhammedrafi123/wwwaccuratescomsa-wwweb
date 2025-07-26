import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ShoppingCart, Smartphone, BarChart3, Users, CreditCard, Package, Clock, Shield, Zap, TrendingUp, Star, ArrowRight, Settings, FileText, AlertTriangle, PlayCircle, Factory } from "lucide-react";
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
          
          {/* ROI Statistics */}
          <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl p-12 mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                {language === 'ar' ? 'النتائج المثبتة' : 'Proven Results'}
              </h3>
              <p className="text-lg text-gray-600">
                {language === 'ar'
                  ? 'شاهد التأثير الحقيقي لحلول أودو للتجارة الإلكترونية'
                  : 'See the real impact of Odoo Retail solutions'
                }
              </p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  icon: <Clock className="h-8 w-8 text-primary" />,
                  value: "30%",
                  label: language === 'ar' ? 'تحسين سرعة الدفع' : 'Faster Checkout'
                },
                {
                  icon: <Package className="h-8 w-8 text-primary" />,
                  value: "60%",
                  label: language === 'ar' ? 'تقليل نفاد المخزون' : 'Fewer Stockouts'
                },
                {
                  icon: <TrendingUp className="h-8 w-8 text-primary" />,
                  value: "45%",
                  label: language === 'ar' ? 'زيادة المبيعات' : 'Sales Growth'
                },
                {
                  icon: <Users className="h-8 w-8 text-primary" />,
                  value: "98%",
                  label: language === 'ar' ? 'رضا العملاء' : 'Customer Satisfaction'
                }
              ].map((stat, index) => (
                <div key={index} className="text-center bg-white rounded-xl p-6 shadow-lg">
                  <div className="flex justify-center mb-4">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Customer Success Story */}
          <div className="bg-white rounded-2xl p-12 shadow-xl border border-gray-100 mb-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className={language === 'ar' ? 'text-right' : 'text-left'}>
                <div className="flex items-center mb-6">
                  <div className="flex text-yellow-400 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  <span className={`text-gray-600 ${language === 'ar' ? 'mr-3' : 'ml-3'}`}>
                    {language === 'ar' ? 'تقييم العميل' : 'Client Success'}
                  </span>
                </div>
                
                <blockquote className="text-2xl italic text-gray-700 mb-6 leading-relaxed">
                  "{language === 'ar' 
                    ? 'نظام أودو نقطة البيع حسن من تجربة العملاء وساعدنا في إدارة المخزون بشكل أكثر فعالية. النظام سهل الاستخدام ومتوافق مع متطلبات الزكاة والضريبة والجمارك.'
                    : 'Odoo POS improved our customer experience and helped us manage inventory more effectively. The system is user-friendly and ZATCA compliant.'
                  }"
                </blockquote>
                
                <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className={`bg-primary/10 rounded-full p-3 ${language === 'ar' ? 'ml-4' : 'mr-4'}`}>
                    <ShoppingCart className="h-6 w-6 text-primary" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : 'text-left'}>
                    <cite className="text-primary font-bold text-lg block">
                      {language === 'ar' ? 'مشاتل الدمام' : 'Dammam Nurseries'}
                    </cite>
                    <span className="text-gray-600">
                      {language === 'ar' ? 'تجارة التجزئة - الدمام' : 'Retail Business - Dammam'}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-primary/5 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">35%</div>
                  <div className="text-gray-600 font-medium">
                    {language === 'ar' ? 'تحسين سرعة الخدمة' : 'Faster Service'}
                  </div>
                </div>
                <div className="bg-green-50 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">60%</div>
                  <div className="text-gray-600 font-medium">
                    {language === 'ar' ? 'تقليل أخطاء المخزون' : 'Reduced Stock Errors'}
                  </div>
                </div>
                <div className="bg-blue-50 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
                  <div className="text-gray-600 font-medium">
                    {language === 'ar' ? 'متوافق مع الزكاة والضريبة والجمارك' : 'ZATCA Compliant'}
                  </div>
                </div>
                <div className="bg-purple-50 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
                  <div className="text-gray-600 font-medium">
                    {language === 'ar' ? 'مزامنة المخزون' : 'Inventory Sync'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-2xl p-8 text-center hover:shadow-2xl transition-shadow duration-300">
              <div className="bg-white/10 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">
                {language === 'ar' ? 'دراسة حالة مفصلة' : 'Detailed Case Study'}
              </h3>
              <p className="text-white/80 mb-6">
                {language === 'ar'
                  ? 'اكتشف كيف ساعدنا تاجر متعدد المنافذ على تقليل نفاد المخزون بنسبة 60%'
                  : 'Learn how we helped a multi-outlet retailer reduce stockouts by 60%'
                }
              </p>
              <Link href="/clients">
                <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
                  {language === 'ar' ? 'اقرأ دراسة الحالة' : 'Read Case Study'}
                  <ArrowRight className={`h-5 w-5 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
                </Button>
              </Link>
            </div>

            <div className="bg-gradient-to-br from-primary to-primary/80 text-white rounded-2xl p-8 text-center hover:shadow-2xl transition-shadow duration-300">
              <div className="bg-white/20 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <ShoppingCart className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">
                {language === 'ar' ? 'مستعد لتحديث متجرك؟' : 'Ready to Modernize Your Store?'}
              </h3>
              <p className="text-white/90 mb-6">
                {language === 'ar'
                  ? 'احجز عرضاً توضيحياً مجانياً واكتشف كيف يمكن لأودو تحسين عمليات متجرك'
                  : 'Book a free demo and discover how Odoo can optimize your retail operations'
                }
              </p>
              <Link href="/contact">
                <Button size="lg" className="bg-white text-primary hover:bg-gray-100 shadow-xl">
                  <PlayCircle className={`h-5 w-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  {language === 'ar' ? 'احجز عرضاً توضيحياً' : 'Book a Demo'}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
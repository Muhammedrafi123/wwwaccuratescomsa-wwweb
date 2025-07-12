import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Calendar, DollarSign, BarChart3, Wrench, PlayCircle, Truck, Clock, Shield, Zap, TrendingUp, Users, Star, ArrowRight, Settings, FileText, AlertTriangle } from "lucide-react";
import { Link } from "wouter";

export default function OdooRental() {
  const { language } = useLanguage();

  const pageTitle = language === 'ar' 
    ? 'حلول أودو للتأجير والإيجار • أكوريتس السعودية'
    : 'Odoo Rental ERP • Accurates Saudi Arabia';
    
  const pageDescription = language === 'ar'
    ? 'منع الحجوزات المزدوجة وأتمت الودائع وتتبع استخدام الأصول باستخدام وحدات التأجير والصيانة من أودو.'
    : 'Prevent double-bookings, automate deposits, and track asset utilization with Odoo\'s Rental and Maintenance modules.';

  const challenges = language === 'ar' ? [
    'الحجوزات المتداخلة والإيرادات المفقودة',
    'حسابات الودائع والغرامات اليدوية',
    'جداول الصيانة المتناثرة'
  ] : [
    'Overlapping bookings and lost revenue',
    'Manual deposit and penalty calculations',
    'Scattered maintenance schedules'
  ];

  const solutions = language === 'ar' ? [
    {
      title: 'تطبيق التأجير',
      description: 'تحديد الأسعار (ساعي/يومي/شهري) والودائع'
    },
    {
      title: 'عرض التقويم',
      description: 'التوفر في الوقت الفعلي ومنع التعارضات'
    },
    {
      title: 'الصيانة',
      description: 'جدولة الخدمات بين التأجيرات'
    },
    {
      title: 'المحاسبة',
      description: 'إنشاء تلقائي للفواتير والغرامات'
    }
  ] : [
    {
      title: 'Rental App',
      description: 'Define rates (hourly/daily/monthly) and deposits'
    },
    {
      title: 'Calendar View',
      description: 'Real-time availability and conflict prevention'
    },
    {
      title: 'Maintenance',
      description: 'Schedule services between rentals'
    },
    {
      title: 'Accounting',
      description: 'Auto-generate invoices and penalties'
    }
  ];

  const features = language === 'ar' ? [
    {
      icon: <Calendar className="h-6 w-6 text-primary" />,
      title: 'جدولة خالية من التعارضات',
      description: 'إلغاء الحجوزات المزدوجة'
    },
    {
      icon: <DollarSign className="h-6 w-6 text-primary" />,
      title: 'تحسين التدفق النقدي',
      description: 'فوترة فورية عند تسجيل الدخول/الخروج'
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-primary" />,
      title: 'التحليلات',
      description: 'الإيرادات لكل عنصر وتقارير الاستخدام'
    }
  ] : [
    {
      icon: <Calendar className="h-6 w-6 text-primary" />,
      title: 'Conflict-Free Scheduling',
      description: 'Eliminate double-bookings'
    },
    {
      icon: <DollarSign className="h-6 w-6 text-primary" />,
      title: 'Improved Cash Flow',
      description: 'Instant invoicing on check-in/out'
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-primary" />,
      title: 'Analytics',
      description: 'Revenue per item and utilization reports'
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
        <link rel="canonical" href={`https://accurates.com.sa${language === 'ar' ? '/ar' : ''}/industries/rental`} />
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
                  <Truck className="h-5 w-5 text-white mr-2" />
                  <span className="text-white font-medium">
                    {language === 'ar' ? 'حلول التأجير المتقدمة' : 'Advanced Rental Solutions'}
                  </span>
                </div>
                
                <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                  {language === 'ar' 
                    ? 'عظّم الاستخدام مع أودو للتأجير'
                    : 'Maximize Utilization with Odoo Rental'
                  }
                </h1>
                
                <p className="text-xl text-white/90 mb-8 leading-relaxed">
                  {language === 'ar'
                    ? 'تقويم توفر ديناميكي، فوترة تلقائية، وجدولة صيانة—كل ذلك في منصة واحدة متكاملة.'
                    : 'Dynamic availability calendar, automatic invoicing, and maintenance scheduling—all in one integrated platform.'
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
                    <div className="text-2xl font-bold text-white">25%</div>
                    <div className="text-white/80 text-sm">
                      {language === 'ar' ? 'زيادة الاستخدام' : 'Utilization Increase'}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">0</div>
                    <div className="text-white/80 text-sm">
                      {language === 'ar' ? 'حجوزات مزدوجة' : 'Double Bookings'}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">40%</div>
                    <div className="text-white/80 text-sm">
                      {language === 'ar' ? 'توفير في الوقت' : 'Time Savings'}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Right Content - Visual */}
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                  <div className="grid grid-cols-2 gap-4">
                    {/* Mock Calendar Interface */}
                    <div className="bg-white rounded-lg p-4 shadow-xl">
                      <div className="flex items-center justify-between mb-3">
                        <Calendar className="h-5 w-5 text-primary" />
                        <span className="text-sm font-medium text-gray-700">
                          {language === 'ar' ? 'التقويم' : 'Calendar'}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <div className="h-2 bg-green-200 rounded"></div>
                        <div className="h-2 bg-yellow-200 rounded w-3/4"></div>
                        <div className="h-2 bg-red-200 rounded w-1/2"></div>
                      </div>
                    </div>
                    
                    {/* Mock Analytics */}
                    <div className="bg-white rounded-lg p-4 shadow-xl">
                      <div className="flex items-center justify-between mb-3">
                        <BarChart3 className="h-5 w-5 text-primary" />
                        <span className="text-sm font-medium text-gray-700">
                          {language === 'ar' ? 'التحليلات' : 'Analytics'}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <div className="h-2 bg-primary rounded"></div>
                        <div className="h-2 bg-primary/60 rounded w-4/5"></div>
                        <div className="h-2 bg-primary/30 rounded w-2/3"></div>
                      </div>
                    </div>
                    
                    {/* Mock Invoice */}
                    <div className="bg-white rounded-lg p-4 shadow-xl">
                      <div className="flex items-center justify-between mb-3">
                        <FileText className="h-5 w-5 text-primary" />
                        <span className="text-sm font-medium text-gray-700">
                          {language === 'ar' ? 'الفواتير' : 'Invoicing'}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <div className="h-1 bg-gray-200 rounded"></div>
                        <div className="h-1 bg-gray-200 rounded w-5/6"></div>
                        <div className="h-1 bg-gray-200 rounded w-3/4"></div>
                      </div>
                    </div>
                    
                    {/* Mock Maintenance */}
                    <div className="bg-white rounded-lg p-4 shadow-xl">
                      <div className="flex items-center justify-between mb-3">
                        <Settings className="h-5 w-5 text-primary" />
                        <span className="text-sm font-medium text-gray-700">
                          {language === 'ar' ? 'الصيانة' : 'Maintenance'}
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
                    {language === 'ar' ? 'تحديات التأجير' : 'Rental Challenges'}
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
                      ? 'هذه التحديات تؤدي إلى فقدان الإيرادات وعدم رضا العملاء'
                      : 'These challenges lead to lost revenue and customer dissatisfaction'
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
                    {language === 'ar' ? 'حلول أودو للتأجير' : 'Odoo Rental Solutions'}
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
                      ? 'حلول متكاملة لزيادة الكفاءة والإيرادات'
                      : 'Integrated solutions for increased efficiency and revenue'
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
                  ? 'اكتشف كيف يمكن لحلول أودو للتأجير أن تحول عمليات التأجير لديك'
                  : 'Discover how Odoo Rental solutions can transform your rental operations'
                }
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="group relative">
                  {/* Main Card */}
                  <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:scale-105 transition-all duration-300 h-full">
                    {/* Icon with Background */}
                    <div className="relative mb-6">
                      <div className="absolute inset-0 bg-primary/10 rounded-full blur-lg group-hover:blur-xl transition-all duration-300"></div>
                      <div className="relative bg-primary/5 p-4 rounded-full w-16 h-16 flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
                        {feature.icon}
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className={language === 'ar' ? 'text-right' : 'text-left'}>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                    
                    {/* Hover Effect Border */}
                    <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/20 rounded-2xl transition-colors duration-300"></div>
                  </div>
                  
                  {/* Floating Badge */}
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
                  ? 'شاهد التأثير الحقيقي لحلول أودو للتأجير'
                  : 'See the real impact of Odoo Rental solutions'
                }
              </p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  icon: <TrendingUp className="h-8 w-8 text-primary" />,
                  value: "25%",
                  label: language === 'ar' ? 'زيادة الاستخدام' : 'Utilization Increase'
                },
                {
                  icon: <Clock className="h-8 w-8 text-primary" />,
                  value: "40%",
                  label: language === 'ar' ? 'توفير الوقت' : 'Time Savings'
                },
                {
                  icon: <DollarSign className="h-8 w-8 text-primary" />,
                  value: "30%",
                  label: language === 'ar' ? 'زيادة الإيرادات' : 'Revenue Growth'
                },
                {
                  icon: <Users className="h-8 w-8 text-primary" />,
                  value: "95%",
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
              {/* Testimonial Content */}
              <div className={language === 'ar' ? 'text-right' : 'text-left'}>
                <div className="flex items-center mb-6">
                  <div className="flex text-yellow-400 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  <span className={`text-gray-600 ${language === 'ar' ? 'mr-3' : 'ml-3'}`}>
                    {language === 'ar' ? 'تقييم العميل' : 'Customer Rating'}
                  </span>
                </div>
                
                <blockquote className="text-2xl italic text-gray-700 mb-6 leading-relaxed">
                  "{language === 'ar' 
                    ? 'زدنا من استخدام الأسطول بنسبة 25% وقللنا تأخير الفوترة إلى الصفر. أودو غيّر عمليات التأجير لدينا بالكامل.'
                    : 'We increased fleet utilization by 25% and cut billing delays to zero. Odoo completely transformed our rental operations.'
                  }"
                </blockquote>
                
                <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className={`bg-primary/10 rounded-full p-3 ${language === 'ar' ? 'ml-4' : 'mr-4'}`}>
                    <Truck className="h-6 w-6 text-primary" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : 'text-left'}>
                    <cite className="text-primary font-bold text-lg block">
                      {language === 'ar' ? 'أحمد المالك' : 'Ahmed Al-Malik'}
                    </cite>
                    <span className="text-gray-600">
                      {language === 'ar' ? 'مدير العمليات، شركة تأجير المعدات' : 'Operations Manager, Equipment Rental Co.'}
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Results Metrics */}
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-primary/5 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">25%</div>
                  <div className="text-gray-600 font-medium">
                    {language === 'ar' ? 'زيادة الاستخدام' : 'Utilization Increase'}
                  </div>
                </div>
                <div className="bg-green-50 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">0</div>
                  <div className="text-gray-600 font-medium">
                    {language === 'ar' ? 'تأخير في الفوترة' : 'Billing Delays'}
                  </div>
                </div>
                <div className="bg-blue-50 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">40%</div>
                  <div className="text-gray-600 font-medium">
                    {language === 'ar' ? 'توفير الوقت' : 'Time Savings'}
                  </div>
                </div>
                <div className="bg-purple-50 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">98%</div>
                  <div className="text-gray-600 font-medium">
                    {language === 'ar' ? 'دقة الجدولة' : 'Scheduling Accuracy'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Case Study CTA */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-2xl p-8 text-center hover:shadow-2xl transition-shadow duration-300">
              <div className="bg-white/10 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">
                {language === 'ar' ? 'دراسة حالة مفصلة' : 'Detailed Case Study'}
              </h3>
              <p className="text-white/80 mb-6">
                {language === 'ar'
                  ? 'اكتشف قصة نجاح التأجير الكاملة مع التفاصيل والنتائج'
                  : 'Discover the complete rental success story with details and results'
                }
              </p>
              <Link href="/clients">
                <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
                  {language === 'ar' ? 'اقرأ دراسة الحالة' : 'Read Case Study'}
                  <ArrowRight className={`h-5 w-5 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
                </Button>
              </Link>
            </div>

            {/* Demo CTA */}
            <div className="bg-gradient-to-br from-primary to-primary/80 text-white rounded-2xl p-8 text-center hover:shadow-2xl transition-shadow duration-300">
              <div className="bg-white/20 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <PlayCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">
                {language === 'ar' ? 'مستعد للتأجير بذكاء؟' : 'Ready to Rent Smarter?'}
              </h3>
              <p className="text-white/90 mb-6">
                {language === 'ar'
                  ? 'احجز عرضاً توضيحياً مجانياً واكتشف كيف يمكن لأودو تحسين عمليات التأجير لديك'
                  : 'Book a free demo and discover how Odoo can optimize your rental operations'
                }
              </p>
              <Link href="/contact">
                <Button size="lg" className="bg-white text-primary hover:bg-gray-100 shadow-xl">
                  <Truck className={`h-5 w-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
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
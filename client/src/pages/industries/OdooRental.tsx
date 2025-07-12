import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Calendar, DollarSign, BarChart3, Wrench, PlayCircle, Truck } from "lucide-react";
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

      <div className={`min-h-screen bg-white ${language === 'ar' ? 'rtl' : 'ltr'}`}>
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-purple-50 to-purple-100 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className={`text-4xl lg:text-6xl font-bold text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                {language === 'ar' 
                  ? 'عظم الاستخدام مع أودو للتأجير'
                  : 'Maximize Utilization with Odoo Rental'
                }
              </h1>
              <p className={`text-xl text-gray-600 mb-8 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                {language === 'ar'
                  ? 'تقويم توفر ديناميكي، فوترة تلقائية، وجدولة صيانة—كل ذلك في واحد.'
                  : 'Dynamic availability calendar, automatic invoicing, and maintenance scheduling—all in one.'
                }
              </p>
              <Link href="/contact">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                  <PlayCircle className="mr-2 h-5 w-5" />
                  {language === 'ar' ? 'شاهده في العمل' : 'See It in Action'}
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16">
          {/* Challenges vs Solutions */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Challenges */}
            <div>
              <h2 className={`text-3xl font-bold text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                {language === 'ar' ? 'تحديات التأجير' : 'Rental Challenges'}
              </h2>
              <ul className="space-y-4">
                {challenges.map((challenge, index) => (
                  <li key={index} className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}></div>
                    <span className={`text-gray-700 ${language === 'ar' ? 'text-right' : 'text-left'}`}>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Solutions */}
            <div>
              <h2 className={`text-3xl font-bold text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                {language === 'ar' ? 'حلول أودو للتأجير' : 'Odoo Rental Solutions'}
              </h2>
              <div className="space-y-6">
                {solutions.map((solution, index) => (
                  <div key={index} className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-6 w-6 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                    <div className={language === 'ar' ? 'text-right' : 'text-left'}>
                      <h3 className="font-semibold text-gray-900 mb-1">{solution.title}</h3>
                      <p className="text-gray-600">{solution.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Features & Benefits */}
          <div className="mb-16">
            <h2 className={`text-3xl font-bold text-gray-900 mb-8 text-center`}>
              {language === 'ar' ? 'الميزات والفوائد' : 'Features & Benefits'}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className={`text-center ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonial */}
          <div className="bg-gray-50 rounded-lg p-8 mb-16">
            <blockquote className={`text-lg italic text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
              "{language === 'ar' 
                ? 'زدنا من استخدام الأسطول بنسبة 25% وقللنا تأخير الفوترة إلى الصفر'
                : 'We increased fleet utilization by 25% and cut billing delays to zero'
              }"
            </blockquote>
            <cite className={`text-primary font-semibold ${language === 'ar' ? 'text-right' : 'text-left'} block`}>
              {language === 'ar' ? '— شركة تأجير المعدات' : '— Equipment Rental Co.'}
            </cite>
          </div>

          {/* Case Study Teaser */}
          <div className="text-center mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {language === 'ar' ? 'دراسة حالة' : 'Case Study'}
            </h3>
            <p className="text-gray-600 mb-6">
              {language === 'ar'
                ? 'اكتشف قصة نجاح التأجير لدينا'
                : 'Discover our rental success story'
              }
            </p>
            <Link href="/clients">
              <Button variant="outline">
                {language === 'ar' ? 'اقرأ دراسة الحالة' : 'Read Case Study'}
              </Button>
            </Link>
          </div>

          {/* CTA */}
          <div className="bg-primary text-white rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">
              {language === 'ar' ? 'مستعد للتأجير بذكاء؟' : 'Ready to rent smarter?'}
            </h3>
            <Link href="/contact">
              <Button size="lg" variant="secondary">
                <Truck className="mr-2 h-5 w-5" />
                {language === 'ar' ? 'احجز عرضاً توضيحياً' : 'Book a Demo'}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
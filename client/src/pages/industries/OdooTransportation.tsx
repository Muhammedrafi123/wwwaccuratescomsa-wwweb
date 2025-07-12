import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Truck, Route, Wrench, BarChart3, MapPin, Phone } from "lucide-react";
import { Link } from "wouter";

export default function OdooTransportation() {
  const { language } = useLanguage();

  const pageTitle = language === 'ar' 
    ? 'حلول أودو للنقل واللوجستيات • أكوريتس السعودية'
    : 'Odoo Transportation ERP • Accurates Saudi Arabia';
    
  const pageDescription = language === 'ar'
    ? 'حسن المسارات وأدر مخزون متعدد المستودعات وتتبع صيانة الأسطول باستخدام تطبيقات نظام إدارة النقل والمخزون والأسطول من أودو.'
    : 'Optimize routes, manage multi-warehouse stock, and track fleet maintenance with Odoo\'s TMS, Inventory, and Fleet apps.';

  const challenges = language === 'ar' ? [
    'تخطيط المسارات اليدوي وأخطاء الإرسال',
    'عدم الرؤية في الوقت الفعلي للمستودعات',
    'صيانة المركبات التفاعلية التي تسبب وقت التوقف'
  ] : [
    'Manual route planning and dispatch errors',
    'Lack of real-time warehouse visibility',
    'Reactive vehicle maintenance causing downtime'
  ];

  const solutions = language === 'ar' ? [
    {
      title: 'نظام إدارة النقل',
      description: 'تحسين المسارات باستخدام الخرائط وبيانات المرور'
    },
    {
      title: 'مخزون متعدد المستودعات',
      description: 'مسح الباركود ومستويات المخزون المباشرة'
    },
    {
      title: 'إدارة الأسطول',
      description: 'سجلات المركبات وجداول الصيانة وبيانات السائق'
    },
    {
      title: 'تكامل إدارة علاقات العملاء',
      description: 'عروض أسعار الشحن وبوابات العملاء'
    }
  ] : [
    {
      title: 'TMS',
      description: 'Route optimization with maps and traffic data'
    },
    {
      title: 'Multi-Warehouse Inventory',
      description: 'Barcode scanning and live stock levels'
    },
    {
      title: 'Fleet Management',
      description: 'Vehicle records, maintenance schedules, driver tracking'
    },
    {
      title: 'CRM Integration',
      description: 'Freight quotes and customer portals'
    }
  ];

  const features = language === 'ar' ? [
    {
      icon: <Route className="h-6 w-6 text-primary" />,
      title: 'تسليمات أسرع',
      description: 'تخطيط المسارات التلقائي'
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-primary" />,
      title: 'تقليل الأخطاء',
      description: 'تدفقات العمل للانتقاء والتعبئة القائمة على المسح'
    },
    {
      icon: <Wrench className="h-6 w-6 text-primary" />,
      title: 'تكاليف أقل',
      description: 'تنبيهات الصيانة الاستباقية'
    }
  ] : [
    {
      icon: <Route className="h-6 w-6 text-primary" />,
      title: 'Faster Deliveries',
      description: 'Automated route planning'
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-primary" />,
      title: 'Reduced Errors',
      description: 'Scan-based pick-and-pack workflows'
    },
    {
      icon: <Wrench className="h-6 w-6 text-primary" />,
      title: 'Lower Costs',
      description: 'Proactive maintenance alerts'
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
        <link rel="canonical" href={`https://accurates.com.sa${language === 'ar' ? '/ar' : ''}/industries/transportation`} />
      </Helmet>

      <div className={`min-h-screen bg-white ${language === 'ar' ? 'rtl' : 'ltr'}`}>
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-cyan-50 to-cyan-100 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className={`text-4xl lg:text-6xl font-bold text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                {language === 'ar' 
                  ? 'قد الكفاءة مع أودو للنقل'
                  : 'Drive Efficiency with Odoo Transportation'
                }
              </h1>
              <p className={`text-xl text-gray-600 mb-8 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                {language === 'ar'
                  ? 'من المستودع إلى التسليم، احصل على الرؤية والتحكم الشاملين.'
                  : 'From warehouse to delivery, gain end-to-end visibility and control.'
                }
              </p>
              <Link href="/contact">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                  <Truck className="mr-2 h-5 w-5" />
                  {language === 'ar' ? 'تحدث عن اللوجستيات' : 'Talk Logistics'}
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
                {language === 'ar' ? 'تحديات النقل' : 'Transportation Challenges'}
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
                {language === 'ar' ? 'حلول أودو للنقل' : 'Odoo Logistics Solutions'}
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
                ? 'أوقات التسليم انخفضت إلى النصف وتكاليف اللوجستيات انخفضت بنسبة 10%'
                : 'Delivery times halved and logistics costs down 10%'
              }"
            </blockquote>
            <cite className={`text-primary font-semibold ${language === 'ar' ? 'text-right' : 'text-left'} block`}>
              {language === 'ar' ? '— شركة لوجستيات إقليمية' : '— Regional Logistics Firm'}
            </cite>
          </div>

          {/* Case Study Teaser */}
          <div className="text-center mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {language === 'ar' ? 'دراسة حالة' : 'Case Study'}
            </h3>
            <p className="text-gray-600 mb-6">
              {language === 'ar'
                ? 'كيف حصل ناقل واحد على الشفافية التشغيلية الكاملة'
                : 'How one carrier gained full operational transparency'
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
              {language === 'ar' ? 'دعنا نبسط سلسلة التوريد الخاصة بك' : 'Let\'s streamline your supply chain'}
            </h3>
            <Link href="/contact">
              <Button size="lg" variant="secondary">
                <Phone className="mr-2 h-5 w-5" />
                {language === 'ar' ? 'احصل على استشارة' : 'Get a Consultation'}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
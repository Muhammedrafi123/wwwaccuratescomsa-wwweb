import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { CheckCircle2, FileText, Clock, Calculator, Users, Phone, Receipt, Shield, Zap, TrendingUp, Star, ArrowRight, Settings, AlertTriangle, PlayCircle } from "lucide-react";
import { Link } from "wouter";

export default function OdooContracting() {
  const { language } = useLanguage();

  const pageTitle = language === 'ar' 
    ? 'حلول أودو للمقاولات • أكوريتس السعودية'
    : 'Odoo Contracting ERP • Accurates Saudi Arabia';
    
  const pageDescription = language === 'ar'
    ? 'أتمت حساب تكلفة الوظائف وإدارة المقاولين من الباطن وفواتير الخدمات المتكررة باستخدام تطبيقات المشاريع والاشتراكات من أودو.'
    : 'Automate job costing, subcontractor management, and recurring service billing with Odoo\'s Projects and Subscription apps.';

  const challenges = language === 'ar' ? [
    'جداول زمنية يدوية وأخطاء في الفوترة',
    'عدم وجود رؤية مركزية لعقود الخدمة',
    'صعوبة في تتبع تكاليف المقاولين من الباطن'
  ] : [
    'Manual timesheets and billing errors',
    'No centralized view of service contracts',
    'Difficulty tracking subcontractor costs'
  ];

  const solutions = language === 'ar' ? [
    {
      title: 'المشاريع والجداول الزمنية',
      description: 'تسجيل الساعات والمواد لكل وظيفة'
    },
    {
      title: 'الاشتراكات',
      description: 'أتمت فواتير الخدمات المتكررة'
    },
    {
      title: 'تكامل المشتريات',
      description: 'إدارة أوامر الشراء للمقاولين من الباطن حسب المهمة'
    },
    {
      title: 'إدارة علاقات العملاء',
      description: 'تتبع العملاء المحتملين وتجديد العقود'
    }
  ] : [
    {
      title: 'Projects & Timesheets',
      description: 'Log hours and materials per job'
    },
    {
      title: 'Subscriptions',
      description: 'Automate recurring service invoices'
    },
    {
      title: 'Purchase Integration',
      description: 'Manage subcontractor POs by task'
    },
    {
      title: 'CRM',
      description: 'Track leads and contract renewals'
    }
  ];

  const features = language === 'ar' ? [
    {
      icon: <Calculator className="h-6 w-6 text-primary" />,
      title: 'ربحية الوظائف الدقيقة',
      description: 'المحاسبة التحليلية لكل عقد'
    },
    {
      icon: <Clock className="h-6 w-6 text-primary" />,
      title: 'فوترة أسرع',
      description: 'إنشاء الفواتير مباشرة من الجداول الزمنية'
    },
    {
      icon: <Receipt className="h-6 w-6 text-primary" />,
      title: 'الاحتفاظ والامتثال',
      description: 'فواتير إلكترونية جاهزة للزكاة والضريبة والجمارك'
    }
  ] : [
    {
      icon: <Calculator className="h-6 w-6 text-primary" />,
      title: 'Accurate Job Profitability',
      description: 'Analytic accounting per contract'
    },
    {
      icon: <Clock className="h-6 w-6 text-primary" />,
      title: 'Faster Invoicing',
      description: 'Generate invoices directly from timesheets'
    },
    {
      icon: <Receipt className="h-6 w-6 text-primary" />,
      title: 'Retention & Compliance',
      description: 'ZATCA-ready e-invoices'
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
        <link rel="canonical" href={`https://accurates.com.sa${language === 'ar' ? '/ar' : ''}/industries/contracting`} />
      </Helmet>

      <div className={`min-h-screen bg-white ${language === 'ar' ? 'rtl' : 'ltr'}`}>
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-green-50 to-green-100 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className={`text-4xl lg:text-6xl font-bold text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                {language === 'ar' 
                  ? 'بسط العقود مع أودو للمقاولات'
                  : 'Streamline Contracts with Odoo Contracting'
                }
              </h1>
              <p className={`text-xl text-gray-600 mb-8 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                {language === 'ar'
                  ? 'من العطاءات إلى الفوترة، أدر كل اشتراك خدمة في منصة واحدة.'
                  : 'From bids to billing, manage every service engagement in one platform.'
                }
              </p>
              <Link href="/contact">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                  <FileText className="mr-2 h-5 w-5" />
                  {language === 'ar' ? 'طلب عرض أسعار' : 'Request a Quote'}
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
                {language === 'ar' ? 'تحديات المقاولات' : 'Contracting Challenges'}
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
                {language === 'ar' ? 'حلول أودو للمقاولات' : 'Odoo Contracting Solutions'}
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
                ? 'قللنا من دورة الفوترة بنسبة 15% وألغينا نزاعات الفوترة'
                : 'We shaved 15% off our invoice cycle and eliminated billing disputes'
              }"
            </blockquote>
            <cite className={`text-primary font-semibold ${language === 'ar' ? 'text-right' : 'text-left'} block`}>
              {language === 'ar' ? '— شركة خدمات المرافق' : '— Facility Services Firm'}
            </cite>
          </div>

          {/* Case Study Teaser */}
          <div className="text-center mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {language === 'ar' ? 'دراسة حالة' : 'Case Study'}
            </h3>
            <p className="text-gray-600 mb-6">
              {language === 'ar'
                ? 'كيف حسن مقاول واحد التدفق النقدي بنسبة 25%'
                : 'How one contractor improved cash flow by 25%'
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
              {language === 'ar' ? 'حول تسليم خدمتك' : 'Transform your service delivery'}
            </h3>
            <Link href="/contact">
              <Button size="lg" variant="secondary">
                <Users className="mr-2 h-5 w-5" />
                {language === 'ar' ? 'ابدأ' : 'Get Started'}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
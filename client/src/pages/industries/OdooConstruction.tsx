import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Building, Clock, Package, Calculator, FileText, Users, Shield, Zap, TrendingUp, Star, ArrowRight, Settings, AlertTriangle, PlayCircle } from "lucide-react";
import { Link } from "wouter";

export default function OdooConstruction() {
  const { language } = useLanguage();

  const pageTitle = language === 'ar' 
    ? 'حلول أودو للإنشاءات • أكوريتس السعودية'
    : 'Odoo Construction ERP • Accurates Saudi Arabia';
    
  const pageDescription = language === 'ar'
    ? 'خطط المشاريع وأدر المواد وتحكم في الميزانيات باستخدام أدوات المشاريع والمخزون والمحاسبة المتكاملة من أودو.'
    : 'Plan projects, manage materials, and control budgets with Odoo\'s integrated Project, Inventory, and Accounting tools.';

  const challenges = language === 'ar' ? [
    'تأخير المشاريع بسبب الجدولة اليدوية',
    'نقص المواد وتجاوز الميزانيات',
    'أدوات منفصلة للتصاريح وأوامر التغيير'
  ] : [
    'Project delays from manual scheduling',
    'Material shortages and budget overruns',
    'Disparate tools for permits and change orders'
  ];

  const solutions = language === 'ar' ? [
    {
      title: 'إدارة المشاريع',
      description: 'معالم، مخططات كانبان وجانت'
    },
    {
      title: 'الخدمة الميدانية',
      description: 'جداول زمنية متنقلة وتخصيص الفرق'
    },
    {
      title: 'المخزون والمشتريات',
      description: 'إعادة الطلب التلقائي للإمدادات'
    },
    {
      title: 'المحاسبة',
      description: 'فواتير الوقت والمواد، والدفعات المقدمة'
    }
  ] : [
    {
      title: 'Project Management',
      description: 'Milestones, Kanban & Gantt charts'
    },
    {
      title: 'Field Service',
      description: 'Mobile timesheets and crew allocation'
    },
    {
      title: 'Inventory & Purchase',
      description: 'Automated reordering of supplies'
    },
    {
      title: 'Accounting',
      description: 'Time & materials billing, down payments'
    }
  ];

  const features = language === 'ar' ? [
    {
      icon: <Calculator className="h-6 w-6 text-primary" />,
      title: 'تتبع الميزانية في الوقت الفعلي',
      description: 'رؤية التكاليف مقابل الميزانيات في لمحة'
    },
    {
      icon: <FileText className="h-6 w-6 text-primary" />,
      title: 'التوثيق المركزي',
      description: 'تخزين المخططات والتصاريح في مكان واحد'
    },
    {
      icon: <Clock className="h-6 w-6 text-primary" />,
      title: 'دورات فوترة أسرع',
      description: 'إنشاء الفواتير تلقائياً عند الانتهاء'
    }
  ] : [
    {
      icon: <Calculator className="h-6 w-6 text-primary" />,
      title: 'Real-Time Budget Tracking',
      description: 'See costs vs. budgets at a glance'
    },
    {
      icon: <FileText className="h-6 w-6 text-primary" />,
      title: 'Centralized Documentation',
      description: 'Store blueprints and permits in one place'
    },
    {
      icon: <Clock className="h-6 w-6 text-primary" />,
      title: 'Faster Billing Cycles',
      description: 'Auto-generate invoices on completion'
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
        <link rel="canonical" href={`https://accurates.com.sa${language === 'ar' ? '/ar' : ''}/industries/construction`} />
      </Helmet>

      <div className={`min-h-screen bg-white ${language === 'ar' ? 'rtl' : 'ltr'}`}>
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-orange-50 to-orange-100 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className={`text-4xl lg:text-6xl font-bold text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                {language === 'ar' 
                  ? 'ابن بذكاء مع أودو للإنشاءات'
                  : 'Build Smarter with Odoo Construction'
                }
              </h1>
              <p className={`text-xl text-gray-600 mb-8 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                {language === 'ar'
                  ? 'من جدولة جانت إلى شراء المواد، نظام واحد للتحكم الشامل في المشاريع.'
                  : 'From Gantt scheduling to material procurement, one system for end-to-end project control.'
                }
              </p>
              <Link href="/contact">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                  <Building className="mr-2 h-5 w-5" />
                  {language === 'ar' ? 'تحدث إلى خبير' : 'Talk to an Expert'}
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
                {language === 'ar' ? 'تحديات الإنشاءات' : 'Construction Challenges'}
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
                {language === 'ar' ? 'حلول أودو للإنشاءات' : 'Odoo Construction Solutions'}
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
                ? 'قلل أودو من تكاليف المشتريات بنسبة 15% وعزز الإنجاز في الوقت المحدد من 60% إلى 90%'
                : 'Odoo cut our procurement costs by 15% and boosted on-time completions from 60% to 90%'
              }"
            </blockquote>
            <cite className={`text-primary font-semibold ${language === 'ar' ? 'text-right' : 'text-left'} block`}>
              {language === 'ar' ? '— مقاول متوسط الحجم' : '— Mid-Size Contractor'}
            </cite>
          </div>

          {/* Case Study Teaser */}
          <div className="text-center mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {language === 'ar' ? 'دراسة حالة' : 'Case Study'}
            </h3>
            <p className="text-gray-600 mb-6">
              {language === 'ar'
                ? 'اكتشف كيف استعاد مطور سعودي السيطرة على المشروع'
                : 'Discover how a Saudi builder regained project control'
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
              {language === 'ar' ? 'دعنا نخطط مشروعك التالي معاً' : 'Let\'s plan your next project together'}
            </h3>
            <Link href="/contact">
              <Button size="lg" variant="secondary">
                <Users className="mr-2 h-5 w-5" />
                {language === 'ar' ? 'جدول مكالمة' : 'Schedule a Call'}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
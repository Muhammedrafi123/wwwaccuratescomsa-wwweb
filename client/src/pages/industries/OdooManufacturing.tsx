import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Factory, Cog, BarChart3, Shield, Wrench, Package, Clock, TrendingUp, Star, ArrowRight, Settings, FileText, AlertTriangle, PlayCircle } from "lucide-react";
import { Link } from "wouter";

export default function OdooManufacturing() {
  const { language } = useLanguage();

  const pageTitle = language === 'ar' 
    ? 'حلول أودو للتصنيع • أكوريتس السعودية'
    : 'Odoo Manufacturing ERP • Accurates Saudi Arabia';
    
  const pageDescription = language === 'ar'
    ? 'قيادة الإنتاج الرشيق وبدون أوراق باستخدام وحدات تخطيط موارد التصنيع ونظم تنفيذ التصنيع وإدارة دورة حياة المنتج والجودة والصيانة من أودو.'
    : 'Drive lean, paperless production with Odoo\'s MRP, MES, PLM, Quality, and Maintenance modules.';

  const challenges = language === 'ar' ? [
    'تخطيط الإنتاج والتنبؤات غير الدقيقة',
    'فحوصات الجودة اليدوية التي تسبب الخردة',
    'توقف غير مخطط له بسبب الصيانة التفاعلية'
  ] : [
    'Inaccurate production planning and forecasts',
    'Manual quality inspections causing scrap',
    'Unplanned downtime from reactive maintenance'
  ];

  const solutions = language === 'ar' ? [
    {
      title: 'تخطيط موارد التصنيع ونظم التنفيذ',
      description: 'جدولة في الوقت الفعلي وتتبع أوامر العمل'
    },
    {
      title: 'إدارة دورة حياة المنتج',
      description: 'قوائم المواد المُجدولة والتحكم في تغيير الهندسة'
    },
    {
      title: 'الجودة',
      description: 'فحوصات متكاملة وتقارير ستة سيجما'
    },
    {
      title: 'الصيانة',
      description: 'خدمة استباقية للمعدات'
    }
  ] : [
    {
      title: 'MRP & MES',
      description: 'Real-time scheduling and work-order tracking'
    },
    {
      title: 'PLM',
      description: 'Versioned BOMs and engineering change control'
    },
    {
      title: 'Quality',
      description: 'Integrated inspections and Six-Sigma reports'
    },
    {
      title: 'Maintenance',
      description: 'Proactive equipment servicing'
    }
  ];

  const modulesBenefits = language === 'ar' ? [
    {
      module: 'تخطيط موارد التصنيع + نظم التنفيذ',
      benefit: 'تخطيط وتتبع الإنتاج في الوقت الفعلي (تلبية الطلب في الوقت المحدد)'
    },
    {
      module: 'المخزون',
      benefit: 'مزامنة المخزون عبر المستودعات؛ تجديد تلقائي لتجنب النقص'
    },
    {
      module: 'الجودة',
      benefit: 'اختبارات الجودة المتكاملة وتقارير ستة سيجما ترفع معايير المنتج'
    },
    {
      module: 'الصيانة',
      benefit: 'جدولة خدمة الآلات استباقياً لتقليل وقت التوقف'
    },
    {
      module: 'إدارة دورة حياة المنتج',
      benefit: 'إدارة إصدارات قوائم المواد لابتكار المنتجات بدون أخطاء'
    }
  ] : [
    {
      module: 'MRP + MES',
      benefit: 'Real-time production planning and tracking (meet demand on time)'
    },
    {
      module: 'Inventory',
      benefit: 'Sync stock across warehouses; automate replenishment to avoid shortages'
    },
    {
      module: 'Quality',
      benefit: 'Integrated quality tests and Six-Sigma reports raise product standards'
    },
    {
      module: 'Maintenance',
      benefit: 'Schedule machine servicing proactively to minimize downtime'
    },
    {
      module: 'PLM',
      benefit: 'Manage BOM versions to innovate products without errors'
    }
  ];

  const features = language === 'ar' ? [
    {
      icon: <Cog className="h-6 w-6 text-primary" />,
      title: 'الجدولة في الوقت المناسب',
      description: 'تقليل الأعمال قيد الإنجاز ومستويات المخزون'
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-primary" />,
      title: 'التتبع',
      description: 'تتبع كامل للأرقام التسلسلية وأرقام اللوط'
    },
    {
      icon: <Shield className="h-6 w-6 text-primary" />,
      title: 'تحسين وقت التشغيل',
      description: 'تنبيهات الصيانة المجدولة'
    }
  ] : [
    {
      icon: <Cog className="h-6 w-6 text-primary" />,
      title: 'Just-in-Time Scheduling',
      description: 'Reduce WIP and stock levels'
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-primary" />,
      title: 'Traceability',
      description: 'Full lot & serial-number tracking'
    },
    {
      icon: <Shield className="h-6 w-6 text-primary" />,
      title: 'Uptime Optimization',
      description: 'Scheduled maintenance alerts'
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
        <link rel="canonical" href={`https://accurates.com.sa${language === 'ar' ? '/ar' : ''}/industries/manufacturing`} />
      </Helmet>

      <div className={`min-h-screen bg-white ${language === 'ar' ? 'rtl' : 'ltr'}`}>
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-blue-50 to-blue-100 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className={`text-4xl lg:text-6xl font-bold text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                {language === 'ar' 
                  ? 'إتقان الإنتاج مع أودو للتصنيع'
                  : 'Master Production with Odoo Manufacturing'
                }
              </h1>
              <p className={`text-xl text-gray-600 mb-8 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                {language === 'ar'
                  ? 'التحكم الشامل في المصنع: من قوائم المواد إلى أرض المصنع وفحوصات الجودة.'
                  : 'End-to-end factory control: from BOM to shop-floor and quality checks.'
                }
              </p>
              <Link href="/contact">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                  <Factory className="mr-2 h-5 w-5" />
                  {language === 'ar' ? 'ابدأ تجربتك' : 'Start Your Trial'}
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
                {language === 'ar' ? 'تحديات التصنيع' : 'Manufacturing Challenges'}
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
                {language === 'ar' ? 'حلول أودو للتصنيع' : 'Odoo Manufacturing Solutions'}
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

          {/* Manufacturing Modules Table */}
          <div className="mb-16">
            <h2 className={`text-3xl font-bold text-gray-900 mb-8 text-center`}>
              {language === 'ar' ? 'وحدات التصنيع والفوائد' : 'Manufacturing Modules & Benefits'}
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-50">
                    <th className={`border border-gray-300 px-4 py-3 font-semibold ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                      {language === 'ar' ? 'وحدة أودو' : 'Odoo Module'}
                    </th>
                    <th className={`border border-gray-300 px-4 py-3 font-semibold ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                      {language === 'ar' ? 'فائدة التصنيع' : 'Manufacturing Benefit'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {modulesBenefits.map((item, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className={`border border-gray-300 px-4 py-3 font-medium ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                        {item.module}
                      </td>
                      <td className={`border border-gray-300 px-4 py-3 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                        {item.benefit}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Features & Benefits */}
          <div className="mb-16">
            <h2 className={`text-3xl font-bold text-gray-900 mb-8 text-center`}>
              {language === 'ar' ? 'الميزات الرئيسية' : 'Key Features'}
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
                ? 'قللنا من قيمة المخزون بنسبة 20% وعززنا الإنتاجية بنسبة 30%'
                : 'We cut inventory value by 20% and boosted throughput by 30%'
              }"
            </blockquote>
            <cite className={`text-primary font-semibold ${language === 'ar' ? 'text-right' : 'text-left'} block`}>
              {language === 'ar' ? '— مصنع الأغذية والمشروبات' : '— F&B Manufacturer'}
            </cite>
          </div>

          {/* Case Study Teaser */}
          <div className="text-center mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {language === 'ar' ? 'دراسة حالة' : 'Case Study'}
            </h3>
            <p className="text-gray-600 mb-6">
              {language === 'ar'
                ? 'شاهد كيف حسن التتبع من امتثال عميلنا'
                : 'See how traceability improved our client\'s compliance'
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
              {language === 'ar' ? 'حسن إنتاجك' : 'Optimize your production'}
            </h3>
            <Link href="/contact">
              <Button size="lg" variant="secondary">
                <Wrench className="mr-2 h-5 w-5" />
                {language === 'ar' ? 'احصل على تقييم مجاني' : 'Get a Free Assessment'}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
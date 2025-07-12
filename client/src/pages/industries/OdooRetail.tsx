import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ShoppingCart, Smartphone, BarChart3, Users, CreditCard, Package } from "lucide-react";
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

      <div className={`min-h-screen bg-white ${language === 'ar' ? 'rtl' : 'ltr'}`}>
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-primary/10 to-primary/5 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className={`text-4xl lg:text-6xl font-bold text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                {language === 'ar' 
                  ? 'توحيد المبيعات والمخزون مع أودو للتجارة الإلكترونية'
                  : 'Unify Sales & Inventory with Odoo Retail'
                }
              </h1>
              <p className={`text-xl text-gray-600 mb-8 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                {language === 'ar'
                  ? 'منصة واحدة لنقاط البيع والمتجر الإلكتروني والولاء والمحاسبة - مصممة للتجار السعوديين.'
                  : 'One platform for POS, online store, loyalty, and accounting—designed for Saudi merchants.'
                }
              </p>
              <Link href="/contact">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  {language === 'ar' ? 'طلب عرض توضيحي' : 'Request a Demo'}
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
                {language === 'ar' ? 'تحديات التجارة الإلكترونية' : 'Retail Challenges'}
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
                {language === 'ar' ? 'حلول أودو للتجارة الإلكترونية' : 'Odoo Retail Solutions'}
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
                ? 'قلل أودو نقطة البيع من أوقات الدفع بنسبة 30% وأعطانا رؤى فورية للمخزون'
                : 'Odoo POS cut our checkout times by 30% and gave us real-time stock insights'
              }"
            </blockquote>
            <cite className={`text-primary font-semibold ${language === 'ar' ? 'text-right' : 'text-left'} block`}>
              {language === 'ar' ? '— تاجر إقليمي' : '— Regional Retailer'}
            </cite>
          </div>

          {/* Case Study Teaser */}
          <div className="text-center mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {language === 'ar' ? 'دراسة حالة' : 'Case Study'}
            </h3>
            <p className="text-gray-600 mb-6">
              {language === 'ar'
                ? 'تعرف على كيف ساعدنا تاجر متعدد المنافذ على تقليل نفاد المخزون بنسبة 60%'
                : 'Learn how we helped a multi-outlet retailer reduce stockouts by 60%'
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
              {language === 'ar' ? 'مستعد لتحويل عملك التجاري؟' : 'Ready to transform your retail business?'}
            </h3>
            <Link href="/contact">
              <Button size="lg" variant="secondary">
                <CreditCard className="mr-2 h-5 w-5" />
                {language === 'ar' ? 'احصل على العرض التوضيحي' : 'Get Your Demo'}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
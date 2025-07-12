import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Building, Factory, FileText, Calendar, Truck, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Industries() {
  const { language } = useLanguage();

  const pageTitle = language === 'ar' 
    ? 'حلول أودو حسب الصناعة • أكوريتس السعودية'
    : 'Odoo Solutions by Industry • Accurates Saudi Arabia';
    
  const pageDescription = language === 'ar'
    ? 'اكتشف حلول أودو ERP المخصصة للصناعات المختلفة في السعودية: التجارة الإلكترونية، الإنشاءات، التصنيع، المقاولات، التأجير، والنقل.'
    : 'Discover tailored Odoo ERP solutions for different industries in Saudi Arabia: Retail, Construction, Manufacturing, Contracting, Rental, and Transportation.';

  const industries = language === 'ar' ? [
    {
      icon: <ShoppingCart className="h-12 w-12 text-primary" />,
      title: 'التجارة الإلكترونية',
      description: 'وحد المبيعات والمخزون مع حلول نقاط البيع والتجارة الإلكترونية والولاء المتكاملة.',
      challenges: ['قنوات مبيعات منفصلة', 'جرد مخزون يدوي', 'تقارير ضريبية معقدة'],
      solutions: ['نقطة بيع متقدمة', 'تجارة إلكترونية متزامنة', 'فوترة متوافقة مع الزكاة والضريبة والجمارك'],
      link: '/ar/industries/retail',
      cta: 'اكتشف حلول التجارة الإلكترونية'
    },
    {
      icon: <Building className="h-12 w-12 text-primary" />,
      title: 'الإنشاءات',
      description: 'ابن بذكاء مع إدارة المشاريع المتكاملة وتتبع المواد والتحكم في الميزانيات.',
      challenges: ['تأخير المشاريع', 'نقص المواد', 'تجاوز الميزانيات'],
      solutions: ['جدولة جانت', 'إدارة المواد', 'تتبع الميزانية الفوري'],
      link: '/ar/industries/construction',
      cta: 'استكشف حلول الإنشاءات'
    },
    {
      icon: <Factory className="h-12 w-12 text-primary" />,
      title: 'التصنيع',
      description: 'أتقن الإنتاج بنظام شامل لتخطيط الموارد وإدارة الجودة والصيانة.',
      challenges: ['تخطيط إنتاج غير دقيق', 'فحوصات جودة يدوية', 'توقف غير مخطط'],
      solutions: ['تخطيط موارد التصنيع', 'إدارة الجودة', 'صيانة استباقية'],
      link: '/ar/industries/manufacturing',
      cta: 'اكتشف حلول التصنيع'
    },
    {
      icon: <FileText className="h-12 w-12 text-primary" />,
      title: 'المقاولات',
      description: 'بسط العقود من العطاءات إلى الفوترة مع إدارة شاملة للخدمات.',
      challenges: ['جداول زمنية يدوية', 'لا رؤية مركزية للعقود', 'تتبع تكاليف صعب'],
      solutions: ['إدارة المشاريع', 'فوترة تلقائية', 'تتبع المقاولين'],
      link: '/ar/industries/contracting',
      cta: 'استكشف حلول المقاولات'
    },
    {
      icon: <Calendar className="h-12 w-12 text-primary" />,
      title: 'التأجير والإيجار',
      description: 'عظم الاستخدام مع تقويم ديناميكي وفوترة تلقائية وجدولة صيانة.',
      challenges: ['حجوزات متداخلة', 'حسابات ودائع يدوية', 'جداول صيانة متناثرة'],
      solutions: ['تقويم توفر', 'فوترة فورية', 'صيانة مجدولة'],
      link: '/ar/industries/rental',
      cta: 'اكتشف حلول التأجير'
    },
    {
      icon: <Truck className="h-12 w-12 text-primary" />,
      title: 'النقل واللوجستيات',
      description: 'قد الكفاءة مع تحسين المسارات وإدارة الأسطول والرؤية الشاملة.',
      challenges: ['تخطيط مسارات يدوي', 'لا رؤية للمستودعات', 'صيانة تفاعلية'],
      solutions: ['تحسين المسارات', 'إدارة الأسطول', 'تتبع فوري'],
      link: '/ar/industries/transportation',
      cta: 'استكشف حلول النقل'
    }
  ] : [
    {
      icon: <ShoppingCart className="h-12 w-12 text-primary" />,
      title: 'Retail',
      description: 'Unify sales and inventory with integrated POS, eCommerce, and loyalty solutions.',
      challenges: ['Disconnected sales channels', 'Manual inventory counts', 'Complex VAT reporting'],
      solutions: ['Advanced POS system', 'Synchronized eCommerce', 'ZATCA-compliant invoicing'],
      link: '/industries/retail',
      cta: 'Explore Retail Solutions'
    },
    {
      icon: <Building className="h-12 w-12 text-primary" />,
      title: 'Construction',
      description: 'Build smarter with integrated project management, material tracking, and budget control.',
      challenges: ['Project delays', 'Material shortages', 'Budget overruns'],
      solutions: ['Gantt scheduling', 'Material management', 'Real-time budget tracking'],
      link: '/industries/construction',
      cta: 'Explore Construction Solutions'
    },
    {
      icon: <Factory className="h-12 w-12 text-primary" />,
      title: 'Manufacturing',
      description: 'Master production with comprehensive MRP, quality management, and maintenance systems.',
      challenges: ['Inaccurate production planning', 'Manual quality inspections', 'Unplanned downtime'],
      solutions: ['Manufacturing Resource Planning', 'Quality Management', 'Proactive maintenance'],
      link: '/industries/manufacturing',
      cta: 'Explore Manufacturing Solutions'
    },
    {
      icon: <FileText className="h-12 w-12 text-primary" />,
      title: 'Contracting',
      description: 'Streamline contracts from bids to billing with comprehensive service management.',
      challenges: ['Manual timesheets', 'No centralized contract view', 'Difficult cost tracking'],
      solutions: ['Project management', 'Automated billing', 'Subcontractor tracking'],
      link: '/industries/contracting',
      cta: 'Explore Contracting Solutions'
    },
    {
      icon: <Calendar className="h-12 w-12 text-primary" />,
      title: 'Rental & Leasing',
      description: 'Maximize utilization with dynamic calendar, automated invoicing, and maintenance scheduling.',
      challenges: ['Overlapping bookings', 'Manual deposit calculations', 'Scattered maintenance schedules'],
      solutions: ['Availability calendar', 'Instant invoicing', 'Scheduled maintenance'],
      link: '/industries/rental',
      cta: 'Explore Rental Solutions'
    },
    {
      icon: <Truck className="h-12 w-12 text-primary" />,
      title: 'Transportation & Logistics',
      description: 'Drive efficiency with route optimization, fleet management, and end-to-end visibility.',
      challenges: ['Manual route planning', 'No warehouse visibility', 'Reactive maintenance'],
      solutions: ['Route optimization', 'Fleet management', 'Real-time tracking'],
      link: '/industries/transportation',
      cta: 'Explore Transportation Solutions'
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
        <link rel="canonical" href={`https://accurates.com.sa${language === 'ar' ? '/ar' : ''}/industries`} />
      </Helmet>

      <div className={`min-h-screen bg-white ${language === 'ar' ? 'rtl' : 'ltr'}`}>
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-primary/10 to-primary/5 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className={`text-4xl lg:text-6xl font-bold text-gray-900 mb-6`}>
                {language === 'ar' 
                  ? 'حلول أودو حسب الصناعة'
                  : 'Odoo Solutions by Industry'
                }
              </h1>
              <p className={`text-xl text-gray-600 mb-8`}>
                {language === 'ar'
                  ? 'حلول تخطيط موارد المؤسسات المخصصة لكل صناعة مع ميزات متخصصة للسوق السعودي'
                  : 'Tailored ERP solutions for every industry with specialized features for the Saudi market'
                }
              </p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16">
          {/* Industries Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {industries.map((industry, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
                <div className={`flex items-start mb-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className={`${language === 'ar' ? 'ml-4' : 'mr-4'}`}>
                    {industry.icon}
                  </div>
                  <div className={language === 'ar' ? 'text-right' : 'text-left'}>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{industry.title}</h2>
                    <p className="text-gray-600 mb-4">{industry.description}</p>
                  </div>
                </div>

                {/* Challenges */}
                <div className="mb-6">
                  <h3 className={`font-semibold text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    {language === 'ar' ? 'التحديات:' : 'Challenges:'}
                  </h3>
                  <ul className="space-y-2">
                    {industry.challenges.map((challenge, idx) => (
                      <li key={idx} className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}></div>
                        <span className={`text-sm text-gray-600 ${language === 'ar' ? 'text-right' : 'text-left'}`}>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Solutions */}
                <div className="mb-6">
                  <h3 className={`font-semibold text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    {language === 'ar' ? 'الحلول:' : 'Solutions:'}
                  </h3>
                  <ul className="space-y-2">
                    {industry.solutions.map((solution, idx) => (
                      <li key={idx} className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}></div>
                        <span className={`text-sm text-gray-600 ${language === 'ar' ? 'text-right' : 'text-left'}`}>{solution}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <Link href={industry.link}>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white">
                    {industry.cta}
                    <ArrowRight className={`h-4 w-4 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
                  </Button>
                </Link>
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="bg-primary text-white rounded-lg p-8 text-center mt-16">
            <h3 className="text-2xl font-bold mb-4">
              {language === 'ar' ? 'لا ترى صناعتك؟' : 'Don\'t see your industry?'}
            </h3>
            <p className="mb-6">
              {language === 'ar'
                ? 'نحن نخصص حلول أودو لأي صناعة. تواصل معنا لمناقشة احتياجاتك المحددة.'
                : 'We customize Odoo solutions for any industry. Contact us to discuss your specific needs.'
              }
            </p>
            <Link href="/contact">
              <Button size="lg" variant="secondary">
                {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
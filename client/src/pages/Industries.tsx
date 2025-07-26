import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Building, Factory, FileText, Calendar, Truck, ArrowRight, CheckCircle, TrendingUp, Users, Globe } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function Industries() {
  const { language } = useLanguage();
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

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
      title: 'Transportation',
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

      <div className={`min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary/5 ${language === 'ar' ? 'rtl' : 'ltr'}`}>
        {/* Hero Section */}
        <div className="relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent"></div>
          <div className="absolute inset-0" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231EA18C' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")", opacity: "0.4"}}></div>
          
          <div className="relative container mx-auto px-4 py-16">
            <div className="max-w-6xl mx-auto text-center">
              <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary font-medium mb-8">
                <Globe className="h-4 w-4 mr-2" />
                {language === 'ar' ? 'حلول مخصصة للسوق السعودي' : 'Saudi Market Specialized Solutions'}
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                {language === 'ar' 
                  ? 'حلول أودو حسب الصناعة'
                  : 'Odoo Solutions by Industry'
                }
              </h1>
              
              <p className="text-xl lg:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
                {language === 'ar'
                  ? 'حلول تخطيط موارد المؤسسات المخصصة لكل صناعة مع ميزات متخصصة للسوق السعودي والامتثال للمعايير المحلية'
                  : 'Tailored ERP solutions for every industry with specialized features for the Saudi market and local compliance standards'
                }
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mb-16">
                <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300">
                  <div className="text-4xl font-bold text-primary mb-3">12+</div>
                  <div className={`text-gray-600 leading-relaxed text-center`}>
                    {language === 'ar' ? 'سنوات من الخبرة' : 'Years of Experience'}
                  </div>
                </div>
                <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300">
                  <div className="text-4xl font-bold text-primary mb-3">120+</div>
                  <div className={`text-gray-600 leading-relaxed text-center`}>
                    {language === 'ar' ? 'مشاريع أودو ناجحة' : 'Successful Odoo Projects'}
                  </div>
                </div>
                <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300">
                  <div className="text-4xl font-bold text-primary mb-3">100+</div>
                  <div className={`text-gray-600 leading-relaxed text-center`}>
                    {language === 'ar' ? 'عملاء سعداء' : 'Happy Clients'}
                  </div>
                </div>
                <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300">
                  <div className="text-4xl font-bold text-primary mb-3">15+</div>
                  <div className={`text-gray-600 leading-relaxed text-center`}>
                    {language === 'ar' ? 'محترفون داخليون' : 'In-house Professionals'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-20">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {language === 'ar' ? 'اختر صناعتك' : 'Choose Your Industry'}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {language === 'ar'
                ? 'حلول أودو مصممة خصيصاً لتلبية احتياجات كل صناعة مع ميزات متقدمة ومتوافقة مع المعايير السعودية'
                : 'Odoo solutions specifically designed to meet the needs of each industry with advanced features compliant with Saudi standards'
              }
            </p>
          </div>

          {/* Industries Grid */}
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <Link 
                key={index} 
                href={industry.link}
                className={`group relative bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-2xl hover:scale-105 transition-all duration-300 overflow-hidden cursor-pointer block ${hoveredCard === index ? 'shadow-2xl scale-105' : ''}`}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Background Gradient on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Icon Header */}
                <div className={`relative flex items-center mb-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className={`relative ${language === 'ar' ? 'ml-4' : 'mr-4'}`}>
                    <div className="absolute inset-0 bg-primary/20 rounded-full blur-lg group-hover:blur-xl transition-all duration-300"></div>
                    <div className="relative bg-primary/10 p-4 rounded-full group-hover:bg-primary/20 transition-colors duration-300">
                      {industry.icon}
                    </div>
                  </div>
                  <div className={`flex-1 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors duration-300">
                      {industry.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {industry.description}
                    </p>
                  </div>
                </div>

                {/* Key Features */}
                <div className="space-y-6 mb-8">
                  {/* Challenges */}
                  <div>
                    <div className={`flex items-center mb-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <div className={`p-1 bg-red-100 rounded-full ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      </div>
                      <h4 className="font-semibold text-gray-900">
                        {language === 'ar' ? 'التحديات' : 'Challenges'}
                      </h4>
                    </div>
                    <ul className={`space-y-2 ${language === 'ar' ? 'mr-4' : 'ml-4'}`}>
                      {industry.challenges.slice(0, 2).map((challenge, idx) => (
                        <li key={idx} className={`flex items-start text-sm text-gray-600 ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                          <div className={`w-1 h-1 bg-red-400 rounded-full mt-2 flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}></div>
                          <span className="leading-relaxed">{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Solutions */}
                  <div>
                    <div className={`flex items-center mb-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <div className={`p-1 bg-primary/20 rounded-full ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                        <CheckCircle className="w-3 h-3 text-primary" />
                      </div>
                      <h4 className="font-semibold text-gray-900">
                        {language === 'ar' ? 'الحلول' : 'Solutions'}
                      </h4>
                    </div>
                    <ul className={`space-y-2 ${language === 'ar' ? 'mr-4' : 'ml-4'}`}>
                      {industry.solutions.slice(0, 2).map((solution, idx) => (
                        <li key={idx} className={`flex items-start text-sm text-gray-600 ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                          <div className={`w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}></div>
                          <span className="leading-relaxed">{solution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="mt-auto">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white group-hover:shadow-lg transition-all duration-300">
                    <span>{industry.cta}</span>
                    <ArrowRight className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 ${language === 'ar' ? 'mr-2 rotate-180 group-hover:-translate-x-1' : 'ml-2'}`} />
                  </Button>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/20 rounded-2xl transition-colors duration-300"></div>
              </Link>
            ))}
          </div>

          {/* Why Choose Our Industry Solutions */}
          <div className="mt-24 mb-16">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                {language === 'ar' ? 'لماذا تختار حلولنا الصناعية؟' : 'Why Choose Our Industry Solutions?'}
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? 'نحن نفهم التحديات الفريدة لكل صناعة ونقدم حلول أودو مخصصة تضمن النجاح'
                  : 'We understand the unique challenges of each industry and provide customized Odoo solutions that ensure success'
                }
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: <Users className="h-8 w-8 text-primary" />,
                  title: language === 'ar' ? 'خبراء متخصصون' : 'Industry Experts',
                  description: language === 'ar' ? 'فريق من خبراء أودو المعتمدين مع خبرة عميقة في كل صناعة' : 'Team of certified Odoo experts with deep experience in each industry'
                },
                {
                  icon: <CheckCircle className="h-8 w-8 text-primary" />,
                  title: language === 'ar' ? 'امتثال محلي' : 'Local Compliance',
                  description: language === 'ar' ? 'حلول متوافقة مع المعايير السعودية والزكاة والضريبة والجمارك' : 'Solutions compliant with Saudi standards and ZATCA requirements'
                },
                {
                  icon: <TrendingUp className="h-8 w-8 text-primary" />,
                  title: language === 'ar' ? 'نمو مثبت' : 'Proven Growth',
                  description: language === 'ar' ? 'سجل حافل في تحسين كفاءة العمليات وزيادة الإيرادات بنسبة 40%' : 'Track record of improving operational efficiency and increasing revenue by 40%'
                },
                {
                  icon: <Globe className="h-8 w-8 text-primary" />,
                  title: language === 'ar' ? 'دعم شامل' : 'Comprehensive Support',
                  description: language === 'ar' ? 'دعم فني 24/7 وتدريب مستمر لضمان استمرار النجاح' : '24/7 technical support and ongoing training to ensure continued success'
                }
              ].map((benefit, index) => (
                <div key={index} className="text-center group">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Sections */}
          <div className="grid md:grid-cols-2 gap-8 mt-16">
            {/* Custom Industry CTA */}
            <div className="bg-gradient-to-br from-primary to-primary/80 text-white rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">
                {language === 'ar' ? 'لا ترى صناعتك؟' : 'Don\'t see your industry?'}
              </h3>
              <p className="mb-6 opacity-90">
                {language === 'ar'
                  ? 'نحن نخصص حلول أودو لأي صناعة. تواصل معنا لمناقشة احتياجاتك المحددة.'
                  : 'We customize Odoo solutions for any industry. Contact us to discuss your specific needs.'
                }
              </p>
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-gray-100">
                  {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                  <ArrowRight className={`h-4 w-4 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
                </Button>
              </Link>
            </div>

            {/* Free Consultation CTA */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">
                {language === 'ar' ? 'استشارة مجانية' : 'Free Consultation'}
              </h3>
              <p className="mb-6 opacity-90">
                {language === 'ar'
                  ? 'احصل على استشارة مجانية مع خبرائنا لتحديد أفضل حلول أودو لصناعتك.'
                  : 'Get a free consultation with our experts to identify the best Odoo solutions for your industry.'
                }
              </p>
              <Link href="/contact">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  {language === 'ar' ? 'احجز استشارتك' : 'Book Your Consultation'}
                  <ArrowRight className={`h-4 w-4 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
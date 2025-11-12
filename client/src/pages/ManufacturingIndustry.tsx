import { SEO } from "@/components/shared/SEO";
import { useHreflang } from "@/hooks/useHreflang";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useState, useEffect } from "react";
import { ExternalLink, Factory, Cog, Gauge, BarChart3, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { clientsByCategory } from "@/data/clients";
import operationsManagementImg from "@assets/Odoo Manufacturing - Operations Management_1756666424413.png";
import workCentersConfigImg from "@assets/Odoo Manufacturing - Work Centers Configuration_1756666424414.png";
import manufacturingOrdersImg from "@assets/Odoo Manufacturing - Manufacturing Orders Overview_1756666424415.png";
import oeeAnalysisImg from "@assets/Odoo Manufacturing - Overall Equipment Effectiveness (OEE) Analysis_1756666424415.png";
import productionAnalysisImg from "@assets/Odoo Manufacturing - Production Analysis Chart_1756666424416.png";
import scrapOrdersImg from "@assets/Odoo Manufacturing - Scrap Orders Overview_1756666424416.png";
import unbuildOrdersImg from "@assets/Odoo Manufacturing - Unbuild Orders Overview_1756666424417.png";
import workCentersOverviewImg from "@assets/Odoo Manufacturing - Work Centers Overview_1756666424417.png";
import workOrdersImg from "@assets/Odoo Manufacturing - Work Orders Overview_1756666424417.png";

export default function ManufacturingIndustry() {
  const hreflangLinks = useHreflang();
  const { language } = useLanguage();
  const [showLightbox, setShowLightbox] = useState(false);
  const [lightboxImage, setLightboxImage] = useState('');


  // Screenshot sections data
  const sections = [
    {
      id: 'operations-management',
      title: 'Operations Management',
      image: operationsManagementImg,
      description: 'Top-down control of operations, bills of materials, and work center assignments.'
    },
    {
      id: 'work-centers-config',
      title: 'Work Centers Configuration',
      image: workCentersConfigImg,
      description: 'Configure capacity, costing, and efficiency targets for each workstation.'
    },
    {
      id: 'manufacturing-orders',
      title: 'Manufacturing Orders',
      image: manufacturingOrdersImg,
      description: 'Track production orders with real-time status and component availability.'
    },
    {
      id: 'oee-analysis',
      title: 'OEE Analysis',
      image: oeeAnalysisImg,
      description: 'Monitor overall equipment effectiveness with detailed performance charts.'
    },
    {
      id: 'production-analysis',
      title: 'Production Analysis',
      image: productionAnalysisImg,
      description: 'Visualize production trends and performance metrics over time.'
    },
    {
      id: 'scrap-orders',
      title: 'Scrap Orders',
      image: scrapOrdersImg,
      description: 'Manage defective products and inventory adjustments efficiently.'
    },
    {
      id: 'unbuild-orders',
      title: 'Unbuild Orders',
      image: unbuildOrdersImg,
      description: 'Break down finished products back into component materials.'
    },
    {
      id: 'work-centers-overview',
      title: 'Work Centers Overview',
      image: workCentersOverviewImg,
      description: 'Real-time dashboard view of all work centers and their current status.'
    },
    {
      id: 'work-orders',
      title: 'Work Orders',
      image: workOrdersImg,
      description: 'Detailed work order management with progress tracking and timing.'
    }
  ];

  const faqData = [
    {
      question: 'Is onboarding fast?',
      answer: 'Yes—import your BOMs and routes, review flows, and start a pilot within days.'
    },
    {
      question: 'Does this scale?',
      answer: 'From a single line to multiple plants, add work centers and rules as you grow.'
    },
    {
      question: 'Can we localize later?',
      answer: 'Yes—Arabic UI and Saudi invoicing can be added when you\'re ready.'
    }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100; // Account for sticky nav
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  const openLightbox = (imageSrc: string) => {
    setLightboxImage(imageSrc);
    setShowLightbox(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setShowLightbox(false);
    setLightboxImage('');
    document.body.style.overflow = 'unset';
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Hello! I\'d like to see Odoo Manufacturing live for our Saudi operations.');
    window.open(`https://wa.me/966920003229?text=${message}`, '_blank');
  };

  // Use manufacturing clients from shared data
  const manufacturingClients = clientsByCategory.manufacturing;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": language === 'ar' 
      ? "تطبيق نظام Odoo التصنيعي (MRP)"
      : "Odoo Manufacturing ERP Implementation",
    "provider": {
      "@type": "Organization",
      "name": language === 'ar' ? "أنظمة الإدارة الدقيقة" : "Accurate Management Systems",
      "url": "https://accurates.com.sa"
    },
    "areaServed": {
      "@type": "Place",
      "name": language === 'ar' ? "المملكة العربية السعودية" : "Saudi Arabia"
    },
    "client": manufacturingClients.map(client => ({
      "@type": "Organization",
      "name": client.name
    }))
  };

  return (
    <>
      <SEO
        title={language === 'ar'
          ? "نظام Odoo التصنيعي (MRP) للمملكة العربية السعودية | Accurates"
          : "Odoo Manufacturing Saudi Arabia | Accurate Management Systems KSA"
        }
        description={language === 'ar'
          ? "نظام Odoo التصنيعي (MRP) للصناعات السعودية. موثوق به من قبل Zamil، Reliance Steel، والمصانع الرائدة في الدمام، جدة، والخبر. حلول جاهزة لرؤية 2030."
          : "Odoo Manufacturing ERP for Saudi industries. Trusted by Zamil, Reliance Steel, and leading factories in Dammam, Jeddah, and Al Khobar. Vision 2030-ready solutions."
        }
        keywords={[
          "Odoo Manufacturing Saudi Arabia",
          "Odoo Manufacturing KSA",
          "ERP Manufacturing Saudi Arabia",
          "Odoo ERP for Saudi factories",
          "Manufacturing Software Dammam",
          "Production Management Jeddah",
          "Work Centers Saudi Arabia"
        ]}
        structuredData={structuredData}
        ogType="website"
        alternateLanguages={hreflangLinks.map(link => ({ hrefLang: link.lang, href: link.url }))}
      />

      <main className="overflow-hidden" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              <h1 className={`text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'حلول نظام Odoo التصنيعي (MRP) للمملكة العربية السعودية'
                  : 'Odoo Manufacturing ERP Solutions for Saudi Arabia'
                }
              </h1>
              
              <p className={`text-xl md:text-2xl mb-8 font-medium text-teal-50 max-w-4xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'تقدم أنظمة الإدارة الدقيقة حلول نظام Odoo التصنيعي (MRP) المصممة خصيصاً للقطاع الصناعي السعودي. من الدمام والخبر إلى جدة والرياض، نساعد المصنّعين على إدارة تخطيط الإنتاج ومراكز العمل ومراقبة الجودة مع الرؤية الكاملة والامتثال وفقاً لرؤية السعودية 2030.'
                  : 'Accurate Management Systems delivers Odoo Manufacturing ERP solutions tailored to the Saudi industrial sector. From Dammam and Al Khobar to Jeddah and Riyadh, we help manufacturers manage production planning, work centers, and quality control with full visibility and compliance under Saudi Vision 2030.'
                }
              </p>
              
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Work Centers
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Work Orders
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  OEE
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Production Analysis
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Scrap/Unbuild
                </Badge>
              </div>
              
              <Link href="/contact">
                <Button 
                  size="lg" 
                  variant="secondary" 
                  className="rounded-full px-8 shadow-lg"
                >
                  <ExternalLink className="h-5 w-5 mr-2" />
                  Request a demo
                </Button>
              </Link>
            </div>
            
          </div>
        </section>

        {/* Module Features */}
        <section id="features" className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-black text-center mb-8 text-gray-900">
                Odoo Manufacturing Module
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Factory className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Production Planning</h3>
                  <p className="text-sm text-gray-600">Schedule and manage manufacturing orders efficiently</p>
                </Card>
                
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Cog className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Work Centers</h3>
                  <p className="text-sm text-gray-600">Configure capacity, costing, and efficiency targets</p>
                </Card>
                
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Gauge className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">OEE Tracking</h3>
                  <p className="text-sm text-gray-600">Monitor overall equipment effectiveness</p>
                </Card>
                
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Analytics</h3>
                  <p className="text-sm text-gray-600">Real-time production insights and reporting</p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Manufacturing Clients in Focus */}
        <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className={`text-3xl font-black text-center mb-4 text-gray-900 ${language === 'ar' ? 'rtl' : ''}`}>
                {language === 'ar' ? 'العملاء المميزون في التصنيع' : 'Clients in Focus'}
              </h2>
              <p className={`text-center text-gray-600 mb-12 max-w-3xl mx-auto ${language === 'ar' ? 'rtl' : ''}`}>
                {language === 'ar'
                  ? 'تمثل هذه الشركات الشركات المصنعة السعودية الرائدة التي تعتمد على وحدات Odoo للتحكم الفعال في الإنتاج وإدارة التكاليف والتتبع الكامل.'
                  : 'These companies represent long-standing Saudi manufacturers relying on Odoo modules for efficient production control, cost management, and traceability.'
                }
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {manufacturingClients.map((client, index) => (
                  <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex flex-col items-center">
                      <div className="h-24 w-full flex items-center justify-center mb-4">
                        <img 
                          src={client.logo} 
                          alt={`${client.name} logo`}
                          className="h-20 object-contain"
                        />
                      </div>
                      <h3 className="font-bold text-gray-900 mb-1 text-center">
                        {client.name}
                      </h3>
                      <p className="text-sm text-gray-600 text-center">
                        {client.location}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>

              <div className={`text-center mt-8 ${language === 'ar' ? 'rtl' : ''}`}>
                <Link href={language === 'ar' ? '/ar/clients' : '/clients'}>
                  <Button variant="outline" className="rounded-full">
                    {language === 'ar' ? 'عرض جميع العملاء' : 'View All Clients'}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Manufacturing in Saudi Arabia Context */}
        <section className="py-16 bg-white border-t border-gray-200">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className={`text-3xl font-black text-center mb-8 text-gray-900 ${language === 'ar' ? 'rtl' : ''}`}>
                {language === 'ar' ? 'التصنيع في المملكة العربية السعودية' : 'Manufacturing in Saudi Arabia'}
              </h2>
              
              <div className="prose prose-lg max-w-none">
                <p className={`text-gray-700 mb-6 text-lg ${language === 'ar' ? 'text-right rtl' : ''}`}>
                  {language === 'ar'
                    ? 'تتبنى المصانع السعودية التحول الرقمي كجزء من رؤية 2030. يتيح نظام Odoo التصنيعي تخطيط الإنتاج المركزي ودعم الواجهة العربية وتتبع التكاليف المتوافق مع ضريبة القيمة المضافة - مما يساعد الصناعات المحلية على توحيد العمليات مع الحفاظ على المرونة.'
                    : 'Saudi factories are embracing digital transformation as part of Vision 2030. Odoo Manufacturing enables centralized production planning, Arabic interface support, and VAT-compliant cost tracking — helping local industries standardize processes while maintaining flexibility.'
                  }
                </p>
                
                <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-lg mb-6">
                  <p className={`text-gray-800 font-semibold mb-3 ${language === 'ar' ? 'text-right rtl' : ''}`}>
                    {language === 'ar'
                      ? 'الميزات الرئيسية للمصنعين السعوديين:'
                      : 'Key Features for Saudi Manufacturers:'
                    }
                  </p>
                  <ul className={`space-y-2 ${language === 'ar' ? 'text-right rtl list-inside' : 'list-disc ml-6'}`}>
                    <li className="text-gray-700">
                      {language === 'ar'
                        ? '✅ واجهة عربية كاملة مع دعم من اليمين إلى اليسار'
                        : 'Arabic interface with full RTL support'
                      }
                    </li>
                    <li className="text-gray-700">
                      {language === 'ar'
                        ? '✅ امتثال ضريبة القيمة المضافة وتكامل ZATCA'
                        : 'VAT compliance and ZATCA integration'
                      }
                    </li>
                    <li className="text-gray-700">
                      {language === 'ar'
                        ? '✅ دعم محلي بالعربية والإنجليزية'
                        : 'Local support in Arabic and English'
                      }
                    </li>
                    <li className="text-gray-700">
                      {language === 'ar'
                        ? '✅ مواءمة رؤية 2030 والتحول الرقمي'
                        : 'Vision 2030 alignment and digital transformation'
                      }
                    </li>
                  </ul>
                </div>

                <p className={`text-gray-700 text-lg ${language === 'ar' ? 'text-right rtl' : ''}`}>
                  {language === 'ar'
                    ? 'لمعرفة المزيد حول استخدام الوحدات التفصيلية، اقرأ'
                    : 'Learn detailed module usage in our'
                  }{' '}
                  <Link href={language === 'ar' ? '/ar/blog/odoo-manufacturing-complete-guide' : '/blog/odoo-manufacturing-complete-guide'}>
                    <span className="text-primary hover:text-primary/80 underline font-semibold">
                      {language === 'ar' ? 'دليل Odoo التصنيعي الكامل' : 'Odoo Manufacturing Complete Guide'}
                    </span>
                  </Link>
                  {language === 'ar' ? '.' : '.'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className={`text-3xl font-black text-center mb-4 text-gray-900 ${language === 'ar' ? 'rtl' : ''}`}>
                {language === 'ar' 
                  ? 'فوائد تحويلية لشركات التصنيع السعودية'
                  : 'Transformative Benefits for Saudi Manufacturing Companies'
                }
              </h2>
              <p className={`text-center text-gray-600 mb-12 max-w-3xl mx-auto ${language === 'ar' ? 'rtl' : ''}`}>
                {language === 'ar'
                  ? 'نظام Odoo التصنيعي (MRP) يعيد تشكيل عمليات الإنتاج للمصنّعين في الدمام وجدة والرياض من خلال الأتمتة الذكية والتحكم في الوقت الفعلي'
                  : 'Odoo Manufacturing ERP reshapes production operations for manufacturers in Dammam, Jeddah, and Riyadh through intelligent automation and real-time control'
                }
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <Card className="p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow h-full">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Factory className="h-5 w-5 text-primary" />
                      </div>
                      <h4 className="font-bold text-gray-900 text-lg">
                        {language === 'ar' ? 'تقليل وقت الإنتاج بنسبة 30-40%' : 'Reduce Production Lead Time by 30-40%'}
                      </h4>
                    </div>
                    <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar'
                        ? 'القضاء على الاختناقات في الإنتاج من خلال الجدولة الذكية للعمل، وتخطيط القدرات التلقائي، وتخصيص الموارد المحسّن. تتبع التقدم في الوقت الفعلي عبر مراكز العمل المتعددة ومراحل الإنتاج، مما يمكّن المصانع السعودية من تحقيق أوقات تسليم أسرع وزيادة الإنتاجية.'
                        : 'Eliminate production bottlenecks through intelligent work order scheduling, automatic capacity planning, and optimized resource allocation. Real-time progress tracking across multiple work centers and production stages enables Saudi factories to achieve faster delivery times and increased throughput.'
                      }
                    </p>
                  </Card>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <Card className="p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow h-full">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Gauge className="h-5 w-5 text-primary" />
                      </div>
                      <h4 className="font-bold text-gray-900 text-lg">
                        {language === 'ar' ? 'رؤية شاملة للإنتاج في الوقت الفعلي' : 'Complete Real-Time Production Visibility'}
                      </h4>
                    </div>
                    <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar'
                        ? 'مراقبة كل أمر تصنيع وعملية عمل وحركة مخزون من لوحات معلومات مركزية. تتبع الحالة الحالية والتكاليف المتراكمة واستهلاك المواد وأداء مركز العمل عبر جميع خطوط الإنتاج. تمكّن الرؤية الكاملة المديرين من اتخاذ قرارات مستنيرة بسرعة.'
                        : 'Monitor every manufacturing order, work operation, and inventory movement from centralized dashboards. Track current status, accumulated costs, material consumption, and work center performance across all production lines. Complete visibility empowers managers to make informed decisions rapidly.'
                      }
                    </p>
                  </Card>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <Card className="p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow h-full">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                      </div>
                      <h4 className="font-bold text-gray-900 text-lg">
                        {language === 'ar' ? 'مراقبة الجودة والتتبع الشامل' : 'Quality Control & Complete Traceability'}
                      </h4>
                    </div>
                    <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar'
                        ? 'نقاط فحص جودة مدمجة في كل مرحلة إنتاج مع تتبع الدُفعات والأرقام التسلسلية الكاملة من المواد الخام إلى المنتج النهائي. سجلات تدقيق تفصيلية تدعم الامتثال لمعايير ISO، وGMP، ولوائح الصناعة السعودية. تقليل العيوب وتحسين جودة المنتج باستمرار.'
                        : 'Built-in quality checkpoints at every production stage with full batch and serial number traceability from raw materials to finished goods. Detailed audit trails support ISO, GMP, and Saudi industry regulation compliance. Reduce defects and continuously improve product quality.'
                      }
                    </p>
                  </Card>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <Card className="p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow h-full">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <BarChart3 className="h-5 w-5 text-primary" />
                      </div>
                      <h4 className="font-bold text-gray-900 text-lg">
                        {language === 'ar' ? 'تحسين التكلفة وتتبع الربحية' : 'Cost Optimization & Profitability Tracking'}
                      </h4>
                    </div>
                    <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar'
                        ? 'احسب التكاليف الحقيقية تلقائيًا لكل منتج بما في ذلك المواد والعمالة ونفقات مركز العمل والتكاليف العامة. تحليل هوامش الربح حسب خط الإنتاج أو أمر العمل أو العميل. تحديد مجالات توفير التكاليف وتحسين استراتيجيات التسعير مع متطلبات امتثال ضريبة القيمة المضافة السعودية.'
                        : 'Automatically calculate true costs per product including materials, labor, work center expenses, and overhead. Analyze profit margins by production line, work order, or customer. Identify cost-saving opportunities and optimize pricing strategies with Saudi VAT compliance requirements built-in.'
                      }
                    </p>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <Card className="p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow h-full">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Cog className="h-5 w-5 text-primary" />
                      </div>
                      <h4 className="font-bold text-gray-900 text-lg">
                        {language === 'ar' ? 'تحليل فعالية المعدات الشاملة (OEE)' : 'Overall Equipment Effectiveness (OEE) Analysis'}
                      </h4>
                    </div>
                    <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar'
                        ? 'قياس ومراقبة التوفر والأداء والجودة لكل مركز عمل. تحديد وقت التوقف والخسائر والهدر. استخدام رؤى OEE لتحسين استخدام الآلات وجداول الصيانة وتخطيط القدرات الإنتاجية، بما يتماشى مع أهداف التحول الرقمي في رؤية 2030.'
                        : 'Measure and monitor availability, performance, and quality for each work center. Identify downtime, losses, and waste. Use OEE insights to optimize machine utilization, maintenance schedules, and production capacity planning, aligning with Vision 2030 digital transformation goals.'
                      }
                    </p>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <Card className="p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow h-full">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Factory className="h-5 w-5 text-primary" />
                      </div>
                      <h4 className="font-bold text-gray-900 text-lg">
                        {language === 'ar' ? 'التكامل السلس مع المخزون والمشتريات' : 'Seamless Inventory & Procurement Integration'}
                      </h4>
                    </div>
                    <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar'
                        ? 'قواعد إعادة الطلب التلقائية تضمن توفر المواد دائمًا لأوامر الإنتاج. التنبؤ بالطلب المدفوع بالذكاء الاصطناعي يحسّن مستويات المخزون. التتبع في الوقت الفعلي لاستهلاك المواد والمنتجات النهائية وعمليات العمل قيد التنفيذ عبر مواقع متعددة في المملكة.'
                        : 'Automatic reordering rules ensure material availability for production orders. AI-driven demand forecasting optimizes inventory levels. Real-time tracking of raw material consumption, finished goods, and work-in-progress across multiple Saudi locations.'
                      }
                    </p>
                  </Card>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className={`text-3xl font-black text-center mb-4 text-gray-900 ${language === 'ar' ? 'rtl' : ''}`}>
                {language === 'ar' 
                  ? 'الميزات الرئيسية لنظام Odoo التصنيعي (MRP)'
                  : 'Core Odoo Manufacturing ERP Features'
                }
              </h2>
              <p className={`text-center text-gray-600 mb-12 max-w-3xl mx-auto ${language === 'ar' ? 'rtl' : ''}`}>
                {language === 'ar'
                  ? 'إمكانيات إنتاج قوية مصممة للمصانع السعودية الحديثة'
                  : 'Powerful production capabilities designed for modern Saudi factories'
                }
              </p>
              
              <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.1
                    }
                  }
                }}
              >
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <Card className="p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow h-full">
                    <h4 className={`font-bold text-gray-900 mb-3 text-lg ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar' ? 'قائمة مواد متعددة المستويات (BOM)' : 'Multi-Level Bill of Materials (BOM)'}
                    </h4>
                    <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar'
                        ? 'إنشاء هياكل منتجات معقدة مع قوائم مواد متداخلة وطرق تصنيع بديلة وحساب تكلفة تلقائي. دعم تكوينات المنتجات والمتغيرات والمجموعات. التكامل الكامل مع إدارة المخزون والمشتريات.'
                        : 'Create complex product structures with nested BOMs, alternative manufacturing routes, and automatic cost calculation. Support product configurations, variants, and kitting. Full integration with inventory management and procurement for seamless material planning.'
                      }
                    </p>
                  </Card>
                </motion.div>
                
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <Card className="p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow h-full">
                    <h4 className={`font-bold text-gray-900 mb-3 text-lg ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar' ? 'توجيه أوامر العمل وعمليات الإنتاج' : 'Work Order Routing & Operations'}
                    </h4>
                    <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar'
                        ? 'تحديد عمليات إنتاج خطوة بخطوة مع مراكز عمل محددة ومتطلبات وقت وتعليمات عمل. إدارة عمليات متوازية ومتسلسلة. تتبع تقدم العمل وأوقات الدورات الفعلية ومعدلات الإكمال في الوقت الفعلي.'
                        : 'Define step-by-step production operations with assigned work centers, time requirements, and work instructions. Manage parallel and sequential operations. Track work progress, actual cycle times, and completion rates in real-time across your Saudi manufacturing facility.'
                      }
                    </p>
                  </Card>
                </motion.div>
                
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <Card className="p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow h-full">
                    <h4 className={`font-bold text-gray-900 mb-3 text-lg ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar' ? 'تخطيط السعة وجدولة الموارد' : 'Capacity Planning & Resource Scheduling'}
                    </h4>
                    <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar'
                        ? 'جدولة أوامر العمل بناءً على القدرة الفعلية لمركز العمل وتوفر الموارد وتواريخ التسليم. تصور استخدام مركز العمل والاختناقات وتحميل الطاقة. تحسين تخصيص الموارد لزيادة الإنتاجية وتقليل أوقات التوقف.'
                        : 'Schedule work orders based on actual work center capacity, resource availability, and delivery dates. Visualize work center utilization, bottlenecks, and capacity loading. Optimize resource allocation to maximize throughput and minimize idle time across production lines.'
                      }
                    </p>
                  </Card>
                </motion.div>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <Card className="p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow h-full">
                    <h4 className={`font-bold text-gray-900 mb-3 text-lg ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar' ? 'أوامر عمل متنقلة وواجهة ورشة العمل' : 'Mobile Work Orders & Shop Floor Interface'}
                    </h4>
                    <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar'
                        ? 'واجهة صديقة للأجهزة اللوحية لعمال ورشة العمل لبدء وإيقاف وإكمال أوامر العمل. تسجيل الوقت والكميات المنتجة والعيوب مباشرة من أرض الإنتاج. دعم مسح الباركود والأرقام التسلسلية لتتبع دقيق.'
                        : 'Tablet-friendly interface for shop floor workers to start, pause, and complete work orders. Record time, quantities produced, and defects directly from the production floor. Barcode scanning and serial number support for accurate tracking and traceability.'
                      }
                    </p>
                  </Card>
                </motion.div>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <Card className="p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow h-full">
                    <h4 className={`font-bold text-gray-900 mb-3 text-lg ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar' ? 'إدارة الدُفعات والأرقام التسلسلية' : 'Batch & Serial Number Management'}
                    </h4>
                    <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar'
                        ? 'التتبع الكامل من المواد الخام إلى المنتجات النهائية باستخدام أرقام الدُفعات أو الأرقام التسلسلية. إدارة تواريخ انتهاء الصلاحية ومعايير FEFO/FIFO. تتبع السلالة للأمام والخلف للامتثال للوائح وسحب المنتجات وتحليل الجذور.'
                        : 'Complete traceability from raw materials to finished products using batch or serial numbers. Manage expiration dates and FEFO/FIFO policies. Forward and backward genealogy tracking for regulatory compliance, product recalls, and root cause analysis.'
                      }
                    </p>
                  </Card>
                </motion.div>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <Card className="p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow h-full">
                    <h4 className={`font-bold text-gray-900 mb-3 text-lg ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar' ? 'إدارة الفضلات والإنتاج الفرعي' : 'Scrap & By-Product Management'}
                    </h4>
                    <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar'
                        ? 'تسجيل وتتبع المواد المهدرة في كل مرحلة إنتاج مع تحليل الأسباب وتحديد التكلفة. إدارة المنتجات الفرعية والمنتجات المشتركة. أوامر الفك والمنتجات العكسية لإعادة التدوير أو إعادة العمل. تقليل الهدر وتحسين الاستفادة من المواد.'
                        : 'Record and track scrap materials at each production stage with reason analysis and cost allocation. Manage by-products and co-products. Unbuild orders and reverse manufacturing for recycling or rework. Reduce waste and improve material utilization rates.'
                      }
                    </p>
                  </Card>
                </motion.div>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <Card className="p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow h-full">
                    <h4 className={`font-bold text-gray-900 mb-3 text-lg ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar' ? 'صيانة الأصول وإدارة مراكز العمل' : 'Asset Maintenance & Work Center Management'}
                    </h4>
                    <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar'
                        ? 'تكوين مراكز عمل متعددة مع تكاليف التشغيل والقدرة وكفاءة OEE. جدولة الصيانة الوقائية والتنبيهات. تتبع أداء الآلات ووقت التوقف والإنتاجية. التكامل مع وحدة صيانة Odoo لإدارة كاملة لدورة حياة الأصول.'
                        : 'Configure multiple work centers with operating costs, capacity, and OEE efficiency. Schedule preventive maintenance and alerts. Track machine performance, downtime, and productivity. Integration with Odoo Maintenance module for complete asset lifecycle management.'
                      }
                    </p>
                  </Card>
                </motion.div>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <Card className="p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow h-full">
                    <h4 className={`font-bold text-gray-900 mb-3 text-lg ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar' ? 'مراقبة الجودة وإدارة عدم المطابقة' : 'Quality Control & Non-Conformance Management'}
                    </h4>
                    <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar'
                        ? 'نقاط فحص جودة مدمجة في عمليات الإنتاج مع معايير مخصصة ونماذج فحص. إدارة تقارير عدم المطابقة والإجراءات التصحيحية وطلبات الإعادة للعمل. دعم معايير ISO 9001 وGMP وممارسات التحسين المستمر.'
                        : 'Built-in quality checkpoints in production operations with custom criteria and inspection forms. Manage non-conformance reports, corrective actions, and rework requests. Support for ISO 9001, GMP standards, and continuous improvement practices.'
                      }
                    </p>
                  </Card>
                </motion.div>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <Card className="p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow h-full">
                    <h4 className={`font-bold text-gray-900 mb-3 text-lg ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar' ? 'التقارير والتحليلات المتقدمة' : 'Advanced Reporting & Analytics'}
                    </h4>
                    <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right rtl' : ''}`}>
                      {language === 'ar'
                        ? 'لوحات معلومات شاملة لأداء الإنتاج والتكاليف والجودة و OEE. تقارير قابلة للتخصيص حسب الفترة الزمنية ومركز العمل وخط الإنتاج والمنتج. تصدير البيانات لتحليل BI والتكامل مع أدوات مثل Power BI أو Tableau.'
                        : 'Comprehensive dashboards for production performance, costs, quality, and OEE metrics. Customizable reports by time period, work center, production line, and product. Export data for BI analysis and integration with tools like Power BI or Tableau.'
                      }
                    </p>
                  </Card>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Screenshots */}
        <section id="screenshots" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-black mb-4 text-gray-900">See Odoo Manufacturing in Action</h2>
                <p className="text-lg text-gray-700">Click any screen to view full size and explore the interface your team will use.</p>
              </div>
            </div>
          </div>
        <div className="py-8">
          {sections.map((section, index) => (
            <section 
              key={section.id} 
              id={section.id} 
              className={`py-16 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
            >
              <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">
                  {/* Screenshot First */}
                  <div className="mb-8">
                    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                      <div className="p-1 bg-gray-100">
                        <div className="flex space-x-1.5 p-2">
                          <div className="w-3 h-3 rounded-full bg-red-400"></div>
                          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                          <div className="w-3 h-3 rounded-full bg-green-400"></div>
                        </div>
                      </div>
                      <div className="p-4">
                        <img
                          src={section.image}
                          alt={section.title}
                          className="w-full rounded-md cursor-pointer hover:opacity-95 transition-opacity"
                          loading="lazy"
                          onClick={() => openLightbox(section.image)}
                        />
                      </div>
                    </div>
                  </div>
                  
                  {/* Title and One Line Description */}
                  <div className="text-center">
                    <h2 className="text-3xl font-black mb-4 text-gray-900">
                      {section.title}
                    </h2>
                    <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                      {section.description}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
        </section>


        {/* Use Cases */}
        <section id="use-cases" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-black text-center mb-12 text-gray-900">
                Real Use Cases
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Electronics Assembly</h3>
                  <p className="text-gray-600 mb-4">Track PCB production with automated quality checks and component traceability from supplier to finished device.</p>
                  <Badge variant="secondary">Serial Number Tracking</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Food & Beverage</h3>
                  <p className="text-gray-600 mb-4">Manage batch production with expiration dates, recipe variations, and regulatory compliance documentation.</p>
                  <Badge variant="secondary">Batch Management</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Automotive Parts</h3>
                  <p className="text-gray-600 mb-4">Schedule multi-stage production lines with work center capacity planning and real-time progress tracking.</p>
                  <Badge variant="secondary">Multi-stage Production</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Textile Manufacturing</h3>
                  <p className="text-gray-600 mb-4">Plan fabric production runs with color management, quality control, and efficient material consumption tracking.</p>
                  <Badge variant="secondary">Material Planning</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Medical Devices</h3>
                  <p className="text-gray-600 mb-4">Ensure complete compliance with detailed work instructions, calibration records, and full production traceability.</p>
                  <Badge variant="secondary">Compliance Ready</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Custom Fabrication</h3>
                  <p className="text-gray-600 mb-4">Handle make-to-order production with flexible routing, custom BOMs, and project-based manufacturing.</p>
                  <Badge variant="secondary">Make-to-Order</Badge>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-black text-center mb-12 text-gray-900">FAQ</h2>
              
              <Accordion type="single" collapsible>
                {faqData.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent>
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section id="book-demo" className="py-12 bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4">
            <div className={`max-w-4xl mx-auto text-center ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'هل أنت مستعد لاستكشاف Odoo Manufacturing في منشأتك السعودية؟'
                  : 'Ready to Explore Odoo Manufacturing in Your Saudi Facility?'
                }
              </h2>
              <p className={`text-lg mb-8 text-teal-50 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'اتصل بـ Accurate Management Systems للحصول على استشارة مجانية أو عرض توضيحي في الموقع.'
                  : 'Contact Accurate Management Systems for a free consultation or on-site demo.'
                }
              </p>
              
              <div className={`flex gap-4 ${language === 'ar' ? 'justify-end flex-row-reverse' : 'justify-center'}`}>
                <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                  <Button size="lg" variant="secondary" className="rounded-full px-8 shadow-lg">
                    {language === 'ar' ? 'طلب عرض توضيحي' : 'Request a Demo'}
                  </Button>
                </Link>
                <Link href={language === 'ar' ? '/ar/services/odoo-implementation' : '/services/odoo-implementation'}>
                  <Button size="lg" variant="outline" className="rounded-full px-8 shadow-lg bg-white/10 hover:bg-white/20 border-white text-white">
                    {language === 'ar' ? 'خدمات التنفيذ' : 'Implementation Services'}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Lightbox */}
      {showLightbox && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-7xl max-h-full">
            <button
              onClick={closeLightbox}
              className="absolute -top-12 right-0 text-white text-xl hover:text-gray-300 z-10"
            >
              ✕ Close
            </button>
            <img
              src={lightboxImage}
              alt="Screenshot"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}

      {/* Click outside to close lightbox */}
      {showLightbox && (
        <div
          className="fixed inset-0 z-40"
          onClick={closeLightbox}
        />
      )}
    </>
  );
}
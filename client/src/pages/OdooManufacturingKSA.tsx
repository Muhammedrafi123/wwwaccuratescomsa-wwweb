import { useLanguage } from "@/contexts/LanguageContext";
import { SEO } from "@/components/shared/SEO";
import { useHreflang } from "@/hooks/useHreflang";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link } from "wouter";
import { useState } from "react";
import { 
  CheckCircle2,
  BarChart3,
  Settings,
  Wrench,
  ClipboardCheck,
  Award,
  Globe,
  Shield,
  ArrowRight,
  Package,
  TrendingUp,
  MessageCircle,
  Phone,
  CheckCircle,
  Factory,
  Cog,
  FileText,
  Users,
  Target,
  Zap,
  Building2,
  Gauge,
  RotateCcw,
  AlertTriangle
} from "lucide-react";

export default function OdooManufacturingKSA() {
  const { t, language } = useLanguage();
  const hreflangLinks = useHreflang();
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    city: '',
    email: '',
    notes: ''
  });

  // Manufacturing capabilities for proof bar
  const ksaFeatures = [
    {
      icon: <Globe className="h-5 w-5" />,
      title: language === 'ar' ? "دعم اللغة العربية وRTL" : "Arabic & RTL Support",
      description: language === 'ar' ? "واجهة كاملة باللغة العربية مع دعم RTL" : "Full Arabic interface with RTL support"
    },
    {
      icon: <Shield className="h-5 w-5" />,
      title: language === 'ar' ? "ضريبة القيمة المضافة 15%" : "15% VAT Ready",
      description: language === 'ar' ? "محاسبة ضريبة القيمة المضافة السعودية" : "Saudi VAT accounting configured"
    },
    {
      icon: <FileText className="h-5 w-5" />,
      title: language === 'ar' ? "زاتكا المرحلة 2" : "ZATCA Phase 2",
      description: language === 'ar' ? "فواتير إلكترونية متوافقة مع زاتكا" : "ZATCA-compliant e-invoicing"
    },
    {
      icon: <Award className="h-5 w-5" />,
      title: language === 'ar' ? "شريك أودو معتمد" : "Certified Partner",
      description: language === 'ar' ? "شريك أودو الفضي المعتمد في السعودية" : "Silver Odoo Partner in Saudi Arabia"
    }
  ];

  // Screenshot gallery data - placeholders for the 9 images mentioned in prompt
  const screenshotGallery = [
    {
      id: "01-operations-management",
      title: language === 'ar' ? "إدارة العمليات" : "Operations Management",
      description: language === 'ar' ? "التحكم الشامل في أوامر التصنيع وأوامر العمل وحركات المخزون للحفاظ على تدفق الخطوط" : "Top-down control of MOs, WOs & stock moves to keep lines flowing",
      painSolved: language === 'ar' ? "يحل مشكلة تعقيد إدارة العمليات" : "Solves complex operations management"
    },
    {
      id: "02-work-centers-config",
      title: language === 'ar' ? "تكوين مراكز العمل" : "Work Centers Configuration", 
      description: language === 'ar' ? "السعة وأهداف كفاءة المعدات والتكلفة وإعدادات إنترنت الأشياء في مكان واحد" : "Capacity, OEE goals, costing & IoT settings in one place",
      painSolved: language === 'ar' ? "يبسط تكوين مراكز الإنتاج" : "Simplifies production center setup"
    },
    {
      id: "03-manufacturing-orders-overview",
      title: language === 'ar' ? "نظرة عامة على أوامر التصنيع" : "Manufacturing Orders Overview",
      description: language === 'ar' ? "التحكم في أوامر التصنيع القائمة على المراحل مع النقص والطلبات المتأخرة" : "Stage-based MO control with shortages & backorders",
      painSolved: language === 'ar' ? "يتتبع حالة الإنتاج بوضوح" : "Tracks production status clearly"
    },
    {
      id: "04-oee-analysis",
      title: language === 'ar' ? "تحليل كفاءة المعدات الإجمالية" : "OEE Analysis",
      description: language === 'ar' ? "التوفر × الأداء × الجودة لتحديد الاختناقات بنظرة واحدة" : "Availability × Performance × Quality to pinpoint bottlenecks",
      painSolved: language === 'ar' ? "يحدد اختناقات الإنتاج" : "Identifies production bottlenecks"
    },
    {
      id: "05-production-analysis-chart",
      title: language === 'ar' ? "مخطط تحليل الإنتاج" : "Production Analysis Chart",
      description: language === 'ar' ? "اتجاهات الإنتاجية ووقت الدورة ووقت التسليم" : "Throughput, cycle time & lead time trends",
      painSolved: language === 'ar' ? "يوضح اتجاهات الأداء" : "Reveals performance trends"
    },
    {
      id: "06-scrap-orders-overview",
      title: language === 'ar' ? "نظرة عامة على أوامر التالف" : "Scrap Orders Overview",
      description: language === 'ar' ? "التحكم في التالف مع الأسباب وردود فعل الجودة" : "Controlled scrap with reasons and quality feedback",
      painSolved: language === 'ar' ? "يتحكم في خسائر الإنتاج" : "Controls production losses"
    },
    {
      id: "07-unbuild-orders-overview",
      title: language === 'ar' ? "نظرة عامة على أوامر الفك" : "Unbuild Orders Overview",
      description: language === 'ar' ? "إعادة تفكيك المنتجات النهائية بأمان إلى مكونات" : "Safely reverse finished goods into components",
      painSolved: language === 'ar' ? "يدير عكس الإنتاج بأمان" : "Manages production reversal safely"
    },
    {
      id: "08-work-centers-overview",
      title: language === 'ar' ? "نظرة عامة على مراكز العمل" : "Work Centers Overview",
      description: language === 'ar' ? "الحمولة والاستخدام ووقت التوقف المخطط له بنظرة واحدة" : "Load, utilization & planned downtime at a glance",
      painSolved: language === 'ar' ? "يحسن استخدام المعدات" : "Optimizes equipment utilization"
    },
    {
      id: "09-work-orders-overview", 
      title: language === 'ar' ? "نظرة عامة على أوامر العمل" : "Work Orders Overview",
      description: language === 'ar' ? "جهاز لوحي للمشغل مع التعليمات وخطوات مراقبة الجودة وتتبع الوقت" : "Operator tablet with instructions, QC steps & time tracking",
      painSolved: language === 'ar' ? "يرشد عمال الإنتاج" : "Guides production workers"
    }
  ];

  // Manufacturing flow steps
  const manufacturingFlow = [
    {
      step: 1,
      title: language === 'ar' ? "قائمة المواد والمسارات" : "BOM & Routings",
      description: language === 'ar' ? "تحديد المكونات والعمليات" : "Define components and operations"
    },
    {
      step: 2, 
      title: language === 'ar' ? "أوامر العمل" : "Work Orders",
      description: language === 'ar' ? "جدولة وتنفيذ الإنتاج" : "Schedule and execute production"
    },
    {
      step: 3,
      title: language === 'ar' ? "الجودة والصيانة" : "Quality & Maintenance", 
      description: language === 'ar' ? "ضمان الجودة والموثوقية" : "Ensure quality and reliability"
    },
    {
      step: 4,
      title: language === 'ar' ? "المنتجات النهائية" : "Finished Goods",
      description: language === 'ar' ? "إكمال الإنتاج والمخزون" : "Complete production and inventory"
    },
    {
      step: 5,
      title: language === 'ar' ? "فاتورة جاهزة لزاتكا" : "ZATCA-ready Invoice",
      description: language === 'ar' ? "فواتير متوافقة تلقائياً" : "Automatically compliant invoices"
    }
  ];

  // Use case types
  const useCases = [
    {
      icon: <Factory className="h-8 w-8" />,
      title: language === 'ar' ? "التصنيع المنفصل" : "Discrete Manufacturing",
      description: language === 'ar' ? "إنتاج وحدات فردية مميزة مثل الالكترونيات والسيارات" : "Production of distinct individual units like electronics and automobiles"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: language === 'ar' ? "التصنيع العملي" : "Process Manufacturing", 
      description: language === 'ar' ? "إنتاج متدفق مثل الكيماويات والأغذية والمشروبات" : "Continuous flow production like chemicals, food, and beverages"
    },
    {
      icon: <Package className="h-8 w-8" />,
      title: language === 'ar' ? "التجميع والحزم" : "Assembly/Kit",
      description: language === 'ar' ? "تجميع المكونات المشتراة في منتجات نهائية" : "Assembling purchased components into finished products"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: language === 'ar' ? "التعاقد من الباطن" : "Subcontracting",
      description: language === 'ar' ? "إدارة الموردين الخارجيين والعمليات المتعاقد عليها" : "Managing external vendors and contracted operations"
    }
  ];

  // FAQ data
  const faqData = [
    {
      question: language === 'ar' ? "هل يدعم هذا زاتكا المرحلة 2؟" : "Does this support ZATCA Phase 2?",
      answer: language === 'ar' 
        ? "نعم، أودو الإصدار 15+ يدعم متطلبات زاتكا المرحلة 2 بالكامل مع أكواد QR على الفواتير المبسطة وتنسيق XML/UBL للفواتير الإلكترونية. فريق أكيوريت يكون التطبيق مع فتورة للتكامل السلس."
        : "Yes, Odoo v15+ fully supports ZATCA Phase 2 requirements with QR codes on simplified invoices and XML/UBL format for e-invoicing. Accurates team configures the application with Fatoora for seamless integration."
    },
    {
      question: language === 'ar' ? "اللغة العربية/RTL والفواتير ثنائية اللغة؟" : "Arabic/RTL and dual-language invoices?",
      answer: language === 'ar'
        ? "أودو يدعم اللغة العربية بالكامل مع تخطيط RTL والفواتير ثنائية اللغة (عربي/إنجليزي). جميع وحدات التصنيع متاحة باللغة العربية مع التنسيق الصحيح للنصوص والأرقام."
        : "Odoo fully supports Arabic with RTL layout and dual-language invoices (Arabic/English). All manufacturing modules are available in Arabic with proper text and number formatting."
    },
    {
      question: language === 'ar' ? "كيف نتتبع كفاءة المعدات الإجمالية (OEE)؟" : "How do we track OEE?",
      answer: language === 'ar'
        ? "كفاءة المعدات الإجمالية تُحسب تلقائياً كما يلي: التوفر × الأداء × الجودة. أودو يتتبع أوقات التشغيل، السرعة، ومعدلات الجودة لكل مركز عمل مع لوحات معلومات في الوقت الحقيقي."
        : "OEE is calculated automatically as: Availability × Performance × Quality. Odoo tracks uptime, speed, and quality rates for each work center with real-time dashboards."
    },
    {
      question: language === 'ar' ? "هل يمكننا التعامل مع التالف/الفك بأمان؟" : "Can we handle scrap/unbuild safely?",
      answer: language === 'ar'
        ? "نعم، أودو يوفر أوامر تالف محكمة مع تتبع الأسباب وأوامر فك آمنة لإعادة تفكيك المنتجات النهائية إلى مكونات مع تتبع كامل للمخزون."
        : "Yes, Odoo provides controlled scrap orders with reason tracking and safe unbuild orders to disassemble finished products back to components with full inventory traceability."
    },
    {
      question: language === 'ar' ? "الجدول الزمني للتشغيل وترحيل البيانات؟" : "Go-live timeline & data migration?",
      answer: language === 'ar'
        ? "التنفيذ النموذجي يستغرق 3-6 أشهر حسب التعقيد. نحن نتعامل مع ترحيل البيانات من أنظمة ERP الموجودة وملفات Excel مع تدريب شامل وإدارة التغيير."
        : "Typical implementation takes 3-6 months depending on complexity. We handle data migration from existing ERP systems and Excel files with comprehensive training and change management."
    }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(`Hello! I'm interested in Odoo Manufacturing for Saudi Arabia. Please provide more information about ZATCA-ready solutions.`);
    window.open(`https://wa.me/966920003229?text=${message}`, '_blank');
  };

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "أودو التصنيع (MRP) في السعودية | جاهز لزاتكا | أكيوريت" 
          : "Odoo Manufacturing (MRP) in Saudi Arabia | ZATCA-Ready | Accurates"
        }
        description={language === 'ar'
          ? "خطط وأنتج وتتبع مع أودو MRP في السعودية. قائمة المواد، أوامر العمل، كفاءة المعدات، الجودة، الصيانة—بالإضافة إلى فواتير زاتكا الإلكترونية، العربية/RTL، وضريبة 15%."
          : "Plan, produce, and trace with Odoo MRP in KSA. BOM, Work Orders, OEE, Quality, Maintenance—plus ZATCA e-invoicing, Arabic/RTL, and 15% VAT."
        }
        keywords={[
          language === 'ar' ? "أودو التصنيع السعودية" : "Odoo Manufacturing Saudi Arabia",
          language === 'ar' ? "MRP زاتكا" : "MRP ZATCA", 
          language === 'ar' ? "نظام التصنيع السعودي" : "Saudi Manufacturing System",
          language === 'ar' ? "إدارة الإنتاج أودو" : "Odoo Production Management",
          language === 'ar' ? "برنامج المصانع السعودية" : "Saudi Factory Software"
        ]}
        ogType="website"
        alternateLanguages={hreflangLinks}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Product",
          "name": language === 'ar' ? "أودو التصنيع للسعودية" : "Odoo Manufacturing for Saudi Arabia",
          "description": language === 'ar' 
            ? "حل شامل لإدارة التصنيع مع دعم زاتكا والعربية"
            : "Comprehensive manufacturing management solution with ZATCA and Arabic support",
          "provider": {
            "@type": "Organization", 
            "name": "Accurate Management System",
            "address": {
              "@type": "PostalAddress",
              "addressCountry": "SA"
            }
          },
          "areaServed": "Saudi Arabia"
        }}
      />
      
      <main className={`overflow-hidden ${language === 'ar' ? 'rtl' : ''}`}>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-8`}>
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                  {language === 'ar' ? "العربية/RTL" : "Arabic/RTL"}
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                  {language === 'ar' ? "ضريبة 15%" : "15% VAT"}
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                  {language === 'ar' ? "فواتير زاتكا الإلكترونية" : "ZATCA e-Invoicing"}
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                  {language === 'ar' ? "شريك معتمد" : "Certified Partner"}
                </Badge>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 tracking-tight">
                {language === 'ar' ? "أودو التصنيع للسعودية" : "Odoo Manufacturing for Saudi Arabia (KSA)"}
              </h1>
              
              <p className="text-xl md:text-2xl mb-6 font-medium text-teal-50">
                {language === 'ar' ? "خطط، أنتج، افوتر—جاهز لزاتكا" : "Plan, Produce, Invoice—ZATCA Ready"}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" className="rounded-full px-8 shadow-lg" onClick={handleWhatsAppClick}>
                  <MessageCircle className={`h-5 w-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  {language === 'ar' ? "واتساب عرض توضيحي سعودي" : "Book a Saudi Demo"}
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-8 border-white text-white hover:bg-white hover:text-primary" asChild>
                  <Link href="/contact">
                    <Phone className={`h-5 w-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    {language === 'ar' ? "اتصل بنا" : "Contact Us"}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Why for KSA Proof Bar */}
        <section className="py-12 bg-white border-b">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {ksaFeatures.map((feature, index) => (
                <div key={index} className={`text-center ${language === 'ar' ? 'text-right' : ''}`}>
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <div className="text-primary">
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                  <Link href="#" className="text-primary text-xs hover:underline mt-1 inline-block">
                    {language === 'ar' ? "اعرف أكثر" : "Learn more"} →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Screenshot Gallery */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-gray-900 mb-12">
              {language === 'ar' ? "معرض لقطات الشاشة" : "Screenshot Gallery"}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {screenshotGallery.map((screenshot, index) => (
                <Card key={screenshot.id} className="group hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center mb-3">
                      <div className="text-center text-gray-500">
                        <Package className="h-12 w-12 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">{language === 'ar' ? "صورة قادمة" : "Image Placeholder"}</p>
                        <p className="text-xs opacity-75">{screenshot.id}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-primary mb-1">
                      <CheckCircle className="h-3 w-3" />
                      <span>{screenshot.painSolved}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardTitle className="text-lg mb-2">{screenshot.title}</CardTitle>
                    <p className="text-gray-600 text-sm">{screenshot.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* KSA Compliance Card */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="border-primary/20">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl text-gray-900 mb-2">
                    {language === 'ar' ? "امتثال السعودية" : "KSA Compliance"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className={`text-center ${language === 'ar' ? 'text-right' : ''}`}>
                      <Globe className="h-8 w-8 text-primary mx-auto mb-2" />
                      <h4 className="font-semibold mb-2">
                        {language === 'ar' ? "التوطين المالي للسعودية" : "KSA Fiscal Localization"}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {language === 'ar' ? "العربية، الريال السعودي، ضريبة 15%" : "Arabic, SAR, 15% VAT"}
                      </p>
                    </div>
                    
                    <div className={`text-center ${language === 'ar' ? 'text-right' : ''}`}>
                      <FileText className="h-8 w-8 text-primary mx-auto mb-2" />
                      <h4 className="font-semibold mb-2">
                        {language === 'ar' ? "فواتير زاتكا المرحلة 2" : "ZATCA Phase 2 E-invoicing"}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {language === 'ar' ? "متطلب الإصدار 15+، أكواد QR على الفواتير المبسطة" : "v15+ requirement, QR on simplified invoices"}
                      </p>
                    </div>
                    
                    <div className={`text-center ${language === 'ar' ? 'text-right' : ''}`}>
                      <Settings className="h-8 w-8 text-primary mx-auto mb-2" />
                      <h4 className="font-semibold mb-2">
                        {language === 'ar' ? "تكوين أكيوريت" : "Accurates Configuration"}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {language === 'ar' ? "إعداد فواتير المبيعات/التصنيع للامتثال" : "Sales/Manufacturing invoices configured for compliance"}
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h5 className="font-semibold mb-3 flex items-center">
                      <CheckCircle className="h-5 w-5 text-primary mr-2" />
                      {language === 'ar' ? "قائمة التحقق" : "Compliance Checklist"}
                    </h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {[
                        language === 'ar' ? "✓ واجهة عربية كاملة" : "✓ Full Arabic interface",
                        language === 'ar' ? "✓ تخطيط RTL" : "✓ RTL layout",
                        language === 'ar' ? "✓ ضريبة القيمة المضافة 15%" : "✓ 15% VAT calculation", 
                        language === 'ar' ? "✓ أكواد QR زاتكا" : "✓ ZATCA QR codes",
                        language === 'ar' ? "✓ تنسيق XML/UBL" : "✓ XML/UBL format",
                        language === 'ar' ? "✓ تكامل فتورة" : "✓ Fatoora integration"
                      ].map((item, idx) => (
                        <p key={idx} className="text-sm text-gray-700">{item}</p>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* From BOM to ZATCA Invoice Flow */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-gray-900 mb-12">
              {language === 'ar' ? "من قائمة المواد إلى فاتورة زاتكا" : "From BOM to ZATCA Invoice"}
            </h2>
            
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                {manufacturingFlow.map((step, index) => (
                  <div key={step.step} className="text-center">
                    <div className="relative">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                        {step.step}
                      </div>
                      {index < manufacturingFlow.length - 1 && (
                        <div className={`hidden md:block absolute top-8 w-full ${language === 'ar' ? 'right-8' : 'left-8'}`}>
                          <ArrowRight className={`h-6 w-6 text-gray-400 ${language === 'ar' ? 'rotate-180' : ''}`} />
                        </div>
                      )}
                    </div>
                    <h4 className="font-bold text-lg mb-2 text-gray-900">{step.title}</h4>
                    <p className="text-gray-600 text-sm">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Use Case Tiles */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-gray-900 mb-12">
              {language === 'ar' ? "حالات الاستخدام" : "Use Cases"}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {useCases.map((useCase, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <div className="text-primary">
                        {useCase.icon}
                      </div>
                    </div>
                    <CardTitle className="text-lg">{useCase.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm">{useCase.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-gray-900 mb-12">
              {language === 'ar' ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
            </h2>
            
            <div className="max-w-4xl mx-auto">
              <Accordion type="single" collapsible>
                {faqData.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className={`text-left ${language === 'ar' ? 'text-right' : ''}`}>
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className={`${language === 'ar' ? 'text-right' : ''}`}>
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA Section with Lead Form */}
        <section className="py-16 bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-black mb-4">
                  {language === 'ar' ? "ابدأ مع أودو التصنيع اليوم" : "Get Started with Odoo Manufacturing Today"}
                </h2>
                <p className="text-xl text-teal-50">
                  {language === 'ar' 
                    ? "احصل على عرض توضيحي مخصص لعملك في السعودية"
                    : "Get a demo tailored to your Saudi Arabian business"}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Lead Form */}
                <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                  <CardHeader>
                    <CardTitle className="text-white">
                      {language === 'ar' ? "احجز استشارتك المجانية" : "Book Your Free Consultation"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name" className="text-white">
                          {language === 'ar' ? "الاسم" : "Name"}
                        </Label>
                        <Input 
                          id="name"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
                          placeholder={language === 'ar' ? "اسمك الكامل" : "Your full name"}
                        />
                      </div>
                      <div>
                        <Label htmlFor="company" className="text-white">
                          {language === 'ar' ? "الشركة" : "Company"}
                        </Label>
                        <Input 
                          id="company"
                          value={formData.company}
                          onChange={(e) => handleInputChange('company', e.target.value)}
                          className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
                          placeholder={language === 'ar' ? "اسم شركتك" : "Your company name"}
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="phone" className="text-white">
                          {language === 'ar' ? "الهاتف" : "Phone"}
                        </Label>
                        <Input 
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
                          placeholder={language === 'ar' ? "+966 5X XXX XXXX" : "+966 5X XXX XXXX"}
                        />
                      </div>
                      <div>
                        <Label htmlFor="city" className="text-white">
                          {language === 'ar' ? "المدينة" : "City"}
                        </Label>
                        <Select onValueChange={(value) => handleInputChange('city', value)}>
                          <SelectTrigger className="bg-white/20 border-white/30 text-white">
                            <SelectValue placeholder={language === 'ar' ? "اختر المدينة" : "Select city"} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="riyadh">{language === 'ar' ? "الرياض" : "Riyadh"}</SelectItem>
                            <SelectItem value="jeddah">{language === 'ar' ? "جدة" : "Jeddah"}</SelectItem>
                            <SelectItem value="dammam">{language === 'ar' ? "الدمام" : "Dammam"}</SelectItem>
                            <SelectItem value="khobar">{language === 'ar' ? "الخبر" : "Khobar"}</SelectItem>
                            <SelectItem value="jubail">{language === 'ar' ? "الجبيل" : "Jubail"}</SelectItem>
                            <SelectItem value="other">{language === 'ar' ? "أخرى" : "Other"}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-white">
                        {language === 'ar' ? "البريد الإلكتروني" : "Email"}
                      </Label>
                      <Input 
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
                        placeholder={language === 'ar' ? "your@email.com" : "your@email.com"}
                      />
                    </div>

                    <div>
                      <Label htmlFor="notes" className="text-white">
                        {language === 'ar' ? "ملاحظات" : "Notes"}
                      </Label>
                      <Textarea 
                        id="notes"
                        value={formData.notes}
                        onChange={(e) => handleInputChange('notes', e.target.value)}
                        className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
                        placeholder={language === 'ar' ? "أخبرنا عن احتياجات التصنيع الخاصة بك" : "Tell us about your manufacturing needs"}
                        rows={3}
                      />
                    </div>

                    <Button size="lg" variant="secondary" className="w-full" asChild>
                      <Link href="/contact">
                        {language === 'ar' ? "إرسال الطلب" : "Submit Request"}
                      </Link>
                    </Button>
                  </CardContent>
                </Card>

                {/* WhatsApp CTA */}
                <div className="flex flex-col justify-center">
                  <div className="text-center mb-8">
                    <MessageCircle className="h-16 w-16 mx-auto mb-4 text-white" />
                    <h3 className="text-2xl font-bold mb-2">
                      {language === 'ar' ? "تحدث مع خبير" : "Speak with an Expert"}
                    </h3>
                    <p className="text-teal-50 mb-6">
                      {language === 'ar' 
                        ? "احصل على استشارة فورية عبر واتساب"
                        : "Get instant consultation via WhatsApp"}
                    </p>
                    
                    <Button 
                      size="lg" 
                      variant="outline" 
                      className="border-white text-white hover:bg-white hover:text-primary"
                      onClick={handleWhatsAppClick}
                    >
                      <MessageCircle className={`h-5 w-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {language === 'ar' ? "واتساب +966 92 000 3229" : "WhatsApp +966 92 000 3229"}
                    </Button>
                  </div>

                  <div className="space-y-3">
                    {[
                      language === 'ar' ? "✓ استشارة مجانية 30 دقيقة" : "✓ Free 30-minute consultation",
                      language === 'ar' ? "✓ تحليل احتياجاتك" : "✓ Needs analysis", 
                      language === 'ar' ? "✓ عرض أسعار مخصص" : "✓ Custom quote",
                      language === 'ar' ? "✓ خطة التنفيذ" : "✓ Implementation roadmap"
                    ].map((item, idx) => (
                      <div key={idx} className={`flex items-center ${language === 'ar' ? 'flex-row-reverse justify-end' : ''}`}>
                        <CheckCircle className={`h-5 w-5 text-teal-200 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        <span className="text-teal-50">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
import { useState, useEffect } from "react";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { 
  Calendar, 
  Clock, 
  User, 
  Linkedin, 
  Mail, 
  Share2, 
  ChevronRight, 
  Copy, 
  MessageCircle,
  Settings,
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
  Zap,
  LayoutGrid,
  GitPullRequest,
  Database,
  ArrowRight
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useHreflang } from "@/hooks/useHreflang";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { initImageOptimizations } from "@/utils/imageOptimization";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import bannerPath from "../assets/Odoo_Customization_Banner.png";
import driversPath from "../assets/Odoo_Customization_Drivers.png";
import decisionPath from "../assets/Odoo_Customization_Decision.png";
import filterPath from "../assets/Odoo_Customization_Filter.png";

export default function OdooCustomizationBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "تخصيص Odoo: عندما لا يكون Odoo القياسي كافياً للشركات السعودية"
    : "Odoo Customization: When Standard Odoo Is Not Enough for Saudi Businesses";
  
  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  
  const shareViaEmail = () => {
    window.location.href = `mailto:?subject=${encodeURIComponent(blogTitle)}&body=${encodeURIComponent(`Check out this article: ${currentUrl}`)}`;
  };
  
  const shareViaLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`, '_blank');
  };
  
  const shareViaWhatsApp = () => {
    window.open(`https://wa.me/966536326303?text=${encodeURIComponent(`${blogTitle}: ${currentUrl}`)}`, '_blank');
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": blogTitle,
    "description": language === 'ar'
      ? "تعرف على متى يكون تخصيص Odoo ضرورياً للشركات السعودية وكيفية القيام بذلك بشكل صحيح لتجنب المخاطر طويلة المدى."
      : "Learn when Odoo customization is necessary for Saudi businesses and how to do it correctly to avoid long-term risks.",
    "image": bannerPath,
    "author": {
      "@type": "Person",
      "name": "Muhammed Roshan",
      "jobTitle": language === 'ar'
        ? "استشاري Odoo ERP الوظيفي"
        : "Odoo ERP Techno Functional Consultant",
      "worksFor": {
        "@type": "Organization",
        "name": language === 'ar' ? "أنظمة الإدارة الدقيقة" : "Accurate Management Systems"
      }
    },
    "publisher": {
      "@type": "Organization",
      "name": language === 'ar' ? "أنظمة الإدارة الدقيقة" : "Accurate Management Systems",
      "logo": {
        "@type": "ImageObject",
        "url": "https://accurates.com.sa/logo.png"
      }
    },
    "datePublished": "2025-12-21",
    "dateModified": "2025-12-21"
  };

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "تخصيص Odoo للشركات السعودية | Accurates"
          : "Odoo Customization for Saudi Businesses | Accurates"
        }
        description={language === 'ar'
          ? "دليل شامل حول تخصيص Odoo: متى تحتاجه، الأخطاء الشائعة، وأفضل الممارسات للشركات في المملكة العربية السعودية."
          : "Comprehensive guide on Odoo customization: when you need it, common mistakes, and best practices for businesses in Saudi Arabia."
        }
      />
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>

      <main className={language === 'ar' ? 'rtl text-right' : 'ltr text-left'}>
        {/* Banner Section */}
        <section className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
          <img 
            src={bannerPath} 
            alt={language === 'ar' ? "تخصيص Odoo للشركات السعودية" : "Odoo Customization for Saudi Businesses"}
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
        </section>

        {/* Header Section */}
        <section className="bg-white border-b">
          <div className="container mx-auto px-6 py-8 max-w-4xl">
            <div className="flex flex-wrap gap-4 items-center mb-6">
              <div className="flex items-center gap-2 text-neutral-600">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">2025-12-21</span>
              </div>
              <div className="flex items-center gap-2 text-neutral-600">
                <Clock className="w-4 h-4" />
                <span className="text-sm">{language === 'ar' ? '15 دقيقة قراءة' : '15 min read'}</span>
              </div>
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {language === 'ar' ? 'تطوير وتخصيص' : 'Development & Customization'}
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6 leading-tight">
              {language === 'ar'
                ? "تخصيص Odoo: عندما لا يكون Odoo القياسي كافياً للشركات السعودية"
                : "Odoo Customization: When Standard Odoo Is Not Enough for Saudi Businesses"}
            </h1>

            <div className="flex justify-between items-center gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/50 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-neutral-900">Muhammed Roshan</p>
                  <p className="text-sm text-neutral-600">
                    {language === 'ar'
                      ? "استشاري Odoo ERP الوظيفي"
                      : "Odoo ERP Techno Functional Consultant"}
                  </p>
                </div>
              </div>

              <Popover open={shareOpen} onOpenChange={setShareOpen}>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Share2 className="w-4 h-4" />
                    {language === 'ar' ? 'مشاركة' : 'Share'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className={`w-64 ${language === 'ar' ? 'text-right' : ''}`}>
                  <div className="space-y-3">
                    <button onClick={shareViaEmail} className="w-full flex items-center gap-3 p-2 hover:bg-neutral-100 rounded transition-colors">
                      <Mail className="w-4 h-4 text-primary" />
                      <span>{language === 'ar' ? 'مشاركة عبر البريد' : 'Share via Email'}</span>
                    </button>
                    <button onClick={shareViaLinkedIn} className="w-full flex items-center gap-3 p-2 hover:bg-neutral-100 rounded transition-colors">
                      <Linkedin className="w-4 h-4 text-primary" />
                      <span>{language === 'ar' ? 'مشاركة على LinkedIn' : 'Share on LinkedIn'}</span>
                    </button>
                    <button onClick={shareViaWhatsApp} className="w-full flex items-center gap-3 p-2 hover:bg-neutral-100 rounded transition-colors">
                      <MessageCircle className="w-4 h-4 text-primary" />
                      <span>{language === 'ar' ? 'مشاركة على WhatsApp' : 'Share on WhatsApp'}</span>
                    </button>
                    <button onClick={handleCopyLink} className="w-full flex items-center gap-3 p-2 hover:bg-neutral-100 rounded transition-colors">
                      <Copy className="w-4 h-4 text-primary" />
                      <span>{copied ? (language === 'ar' ? 'تم النسخ' : 'Copied!') : (language === 'ar' ? 'نسخ الرابط' : 'Copy Link')}</span>
                    </button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="bg-white">
          <div className="container mx-auto px-6 py-12 max-w-4xl">
            <div className="prose prose-neutral max-w-none">
              <p className="text-lg text-neutral-800 mb-8">
                {language === 'ar'
                  ? "تم تصميم Odoo ليعمل مع مجموعة واسعة من الشركات بمجرد إخراجه من الصندوق. بالنسبة للعديد من الشركات السعودية، يكفي تكوين Odoo القياسي لإدارة العمليات اليومية."
                  : "Odoo is designed to work for a wide range of businesses out of the box. For many Saudi companies, standard Odoo configuration is enough to run daily operations."
                }
              </p>

              <p className="text-lg text-neutral-800 mb-8">
                {language === 'ar'
                  ? "ولكن ليس دائماً."
                  : "But not always."
                }
              </p>

              <p className="text-lg text-neutral-800 mb-8">
                {language === 'ar'
                  ? "تصل بعض الشركات إلى نقطة حيث لا يمكن للميزات القياسية دعم سير عملها بالكامل، أو احتياجات الامتثال، أو الحجم. هنا يصبح تخصيص Odoo ذا صلة."
                  : "Some businesses reach a point where standard features cannot fully support their workflows, compliance needs, or scale. This is where Odoo customization becomes relevant."
                }
              </p>

              <p className="text-lg text-neutral-800 mb-12 font-medium italic">
                {language === 'ar'
                  ? "تشرح هذه المقالة متى يكون تخصيص Odoo منطقياً، ومتى لا يكون كذلك، وكيف ينبغي للشركات السعودية التعامل مع التخصيص دون زيادة المخاطر طويلة المدى."
                  : "This article explains when Odoo customization makes sense, when it does not, and how Saudi businesses should approach customization without increasing long term risk."
                }
              </p>

              <div className="space-y-12 mb-16">
                <section>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-6">{language === 'ar' ? "ما هو تخصيص Odoo؟" : "What Is Odoo Customization?"}</h2>
                  <p className="mb-6">
                    {language === 'ar'
                      ? "يشير تخصيص Odoo إلى تعديل أو توسيع وظائف Odoo القياسية لتلبية متطلبات عمل محددة."
                      : "Odoo customization refers to modifying or extending standard Odoo functionality to meet specific business requirements."
                    }
                  </p>
                  <p className="font-semibold mb-4">{language === 'ar' ? "يمكن أن يشمل التخصيص:" : "Customization can include:"}</p>
                  <div className="grid md:grid-cols-2 gap-4 mb-8">
                    {[
                      { en: "Custom workflows and approvals", ar: "سير عمل وموافقات مخصصة" },
                      { en: "Additional fields and logic", ar: "حقول ومنطق إضافي" },
                      { en: "Tailored reports and dashboards", ar: "تقارير ولوحات معلومات مصممة خصيصاً" },
                      { en: "Integrations with external systems", ar: "التكامل مع الأنظمة الخارجية" },
                      { en: "Automation of manual processes", ar: "أتمتة العمليات اليدوية" }
                    ].map((item, idx) => (
                      <div key={idx} className="bg-neutral-50 p-4 rounded-xl border border-neutral-100 flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                        <span className="font-medium text-neutral-700">{language === 'ar' ? item.ar : item.en}</span>
                      </div>
                    ))}
                  </div>
                  <p className="italic text-neutral-600 bg-primary/5 p-4 rounded-lg">
                    {language === 'ar'
                      ? "التخصيص لا يتعلق بتغيير كل شيء. بل يتعلق بمعالجة الفجوات الحقيقية التي لا يمكن للتكوين وحده حلها."
                      : "Customization is not about changing everything. It is about addressing genuine gaps that configuration alone cannot solve."
                    }
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-6">{language === 'ar' ? "متى يكون Odoo القياسي كافياً عادةً" : "When Standard Odoo Is Usually Enough"}</h2>
                  <p className="mb-4">
                    {language === 'ar'
                      ? "في كثير من الحالات، تندفع الشركات إلى التخصيص دون داعٍ. غالباً ما يكون تكوين Odoo القياسي كافياً عندما:"
                      : "In many cases, businesses rush into customization unnecessarily. Standard Odoo configuration is often sufficient when:"
                    }
                  </p>
                  <ul className={`space-y-2 mb-6 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li>{language === 'ar' ? "تتبع العمليات التجارية ممارسات الصناعة الشائعة" : "Business processes follow common industry practices"}</li>
                    <li>{language === 'ar' ? "يتم التعامل مع متطلبات الامتثال من خلال إعداد المحاسبة القياسي" : "Compliance requirements are handled through standard accounting setup"}</li>
                    <li>{language === 'ar' ? "احتياجات التقارير واضحة وبسيطة" : "Reporting needs are straightforward"}</li>
                    <li>{language === 'ar' ? "العمل لا يزال في مراحل النمو المبكرة" : "The business is still in early growth stages"}</li>
                  </ul>
                  <p className="font-bold text-red-600">
                    {language === 'ar'
                      ? "المبالغة في التخصيص في هذه المرحلة عادة ما تخلق مشاكل أكثر من الفوائد."
                      : "Over customizing at this stage usually creates more problems than benefits."
                    }
                  </p>
                </section>
              </div>

              {/* Decision Flow Infographic */}
              <div className="mb-16">
                <h2 className="text-2xl font-bold text-neutral-900 mb-8 text-center">
                  {language === 'ar' ? "متى يجب على الشركات السعودية تخصيص Odoo؟" : "When Should Saudi Businesses Customize Odoo?"}
                </h2>
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-all shadow-lg">
                      <img src={decisionPath} alt="Odoo Customization Decision Flow" className="w-full h-auto" />
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl max-h-[90vh]">
                    <img src={decisionPath} alt="Odoo Customization Decision Flow" className="w-full h-auto" />
                  </DialogContent>
                </Dialog>
              </div>

              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? "علامات واضحة على الحاجة للتخصيص" : "Clear Signs That Customization Is Needed"}
              </h2>
              <p className="mb-8">
                {language === 'ar'
                  ? "يصبح التخصيص ضرورياً عند تطبيق واحد أو أكثر مما يلي."
                  : "Customization becomes necessary when one or more of the following apply."
                }
              </p>
              <div className="grid md:grid-cols-2 gap-8 mb-16">
                <Card className="border-neutral-200">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-bold mb-4">{language === 'ar' ? "هياكل موافقة معقدة" : "Complex Approval Structures"}</h3>
                    <p className="text-neutral-700 m-0">
                      {language === 'ar'
                        ? "غالباً ما تعمل الشركات السعودية مع عمليات موافقة متعددة الطبقات. عندما تعتمد الموافقات على القسم أو القيمة أو المشروع أو الفرع، قد تحتاج عمليات سير العمل القياسية إلى توسيع."
                        : "Saudi businesses often operate with layered approval processes. When approvals depend on department, value, project, or branch, standard workflows may need extension."
                      }
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-neutral-200">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-bold mb-4">{language === 'ar' ? "عمليات خاصة بالصناعة" : "Industry Specific Operations"}</h3>
                    <p className="text-neutral-700 mb-4">
                      {language === 'ar'
                        ? "قد تتطلب الشركات في مجالات البناء أو المقاولات أو الخدمات اللوجستية أو التجارة:"
                        : "Businesses in construction, contracting, logistics, or trading may require:"
                      }
                    </p>
                    <ul className="text-sm space-y-1">
                      <li>{language === 'ar' ? "تتبع تكاليف مخصص" : "Custom cost tracking"}</li>
                      <li>{language === 'ar' ? "ضوابط قائمة على المشروع" : "Project based controls"}</li>
                      <li>{language === 'ar' ? "منطق فوترة خاص" : "Special billing logic"}</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Key Drivers Infographic */}
              <div className="mb-16">
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-all shadow-lg">
                      <img src={driversPath} alt="4 Key Saudi Drivers for Odoo Customization" className="w-full h-auto" />
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl max-h-[90vh]">
                    <img src={driversPath} alt="4 Key Saudi Drivers for Odoo Customization" className="w-full h-auto" />
                  </DialogContent>
                </Dialog>
              </div>

              <div className="space-y-8 mb-16">
                <section>
                  <h3 className="text-xl font-bold mb-4">{language === 'ar' ? "ZATCA والمنطق القائم على الامتثال" : "ZATCA and Compliance Driven Logic"}</h3>
                  <p>
                    {language === 'ar'
                      ? "بينما يدعم Odoo ضريبة القيمة المضافة والفواتير الإلكترونية، تتطلب بعض الشركات:"
                      : "While Odoo supports VAT and e invoicing, some businesses require:"
                    }
                  </p>
                  <ul className="space-y-1">
                    <li>{language === 'ar' ? "تنسيقات فواتير مخصصة" : "Custom invoice layouts"}</li>
                    <li>{language === 'ar' ? "منطق تحقق إضافي" : "Additional validation logic"}</li>
                    <li>{language === 'ar' ? "التكامل مع الأنظمة المتعلقة بالامتثال" : "Integration with compliance related systems"}</li>
                  </ul>
                </section>

                <section>
                  <h3 className="text-xl font-bold mb-4">{language === 'ar' ? "التكامل مع الأنظمة الخارجية" : "Integration With External Systems"}</h3>
                  <p>
                    {language === 'ar'
                      ? "غالبًا ما يكون التخصيص مطلوبًا لربط Odoo بـ:"
                      : "Customization is often required to connect Odoo with:"
                    }
                  </p>
                  <ul className="space-y-1">
                    <li>{language === 'ar' ? "البوابات الحكومية" : "Government portals"}</li>
                    <li>{language === 'ar' ? "الأنظمة البنكية" : "Banking systems"}</li>
                    <li>{language === 'ar' ? "منصات اللوجستيات التابعة لجهات خارجية" : "Third party logistics platforms"}</li>
                    <li>{language === 'ar' ? "الأنظمة القديمة" : "Legacy systems"}</li>
                  </ul>
                </section>
              </div>

              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? "أخطاء التخصيص الشائعة التي ترتكبة الشركات السعودية" : "Common Customization Mistakes Saudi Businesses Make"}
              </h2>
              <div className="space-y-6 mb-16">
                <div className="flex items-start gap-4">
                  <AlertTriangle className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "التخصيص في وقت مبكر جداً" : "Customizing Too Early"}</h3>
                    <p className="text-neutral-700 mb-2">
                      {language === 'ar'
                        ? "تطوير مخصص قبل وضوح العمليات يؤدي إلى:"
                        : "Custom development before process clarity leads to:"
                      }
                    </p>
                    <ul className="text-sm space-y-1">
                      <li>{language === 'ar' ? "إعادة العمل" : "Rework"}</li>
                      <li>{language === 'ar' ? "تكلفة أعلى" : "Higher cost"}</li>
                      <li>{language === 'ar' ? "صعوبات في الترقية" : "Upgrade difficulties"}</li>
                    </ul>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <AlertTriangle className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "نسخ التخصيصات من شركات أخرى" : "Copying Customizations From Other Companies"}</h3>
                    <p className="text-neutral-700 m-0">
                      {language === 'ar'
                        ? "ما ينجح لشركة واحدة قد لا ينجح لأخرى. غالباً ما يؤدي نسخ الوحدات النمطية المخصصة بشكل أعمى إلى حدوث مشكلات تشغيلية."
                        : "What works for one business may not work for another. Blindly copying custom modules often creates operational issues."
                      }
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <AlertTriangle className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "تجاهل تأثير الترقية" : "Ignoring Upgrade Impact"}</h3>
                    <p className="text-neutral-700 mb-2">
                      {language === 'ar'
                        ? "يمكن للتخصيص سيئ التصميم أن:"
                        : "Poorly designed customization can:"
                      }
                    </p>
                    <ul className="text-sm space-y-1">
                      <li>{language === 'ar' ? "يتعطل أثناء الترقية" : "Break during upgrades"}</li>
                      <li>{language === 'ar' ? "يزيد من جهد الصيانة" : "Increase maintenance effort"}</li>
                      <li>{language === 'ar' ? "يقيد العمل في إصدارات قديمة" : "Lock the business into outdated versions"}</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Customization Funnel Infographic */}
              <div className="mb-16">
                <h2 className="text-2xl font-bold text-neutral-900 mb-8 text-center">
                  {language === 'ar' ? "مرشح تخصيص Odoo: نهج استراتيجي للأعمال السعودية" : "The Odoo Customization Filter: A Strategic Approach for Saudi Businesses"}
                </h2>
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-all shadow-lg">
                      <img src={filterPath} alt="The Odoo Customization Filter" className="w-full h-auto" />
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl max-h-[90vh]">
                    <img src={filterPath} alt="The Odoo Customization Filter" className="w-full h-auto" />
                  </DialogContent>
                </Dialog>
              </div>

              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? "كيفية تخصيص Odoo بالطريقة الصحيحة" : "How to Customize Odoo the Right Way"}
              </h2>
              <div className="grid md:grid-cols-2 gap-12 mb-16">
                <div className="space-y-8">
                  <div>
                    <h4 className="text-lg font-bold mb-2 text-primary">{language === 'ar' ? "1. ابدأ بالتكوين أولاً" : "1. Start With Configuration First"}</h4>
                    <p className="text-sm text-neutral-600">
                      {language === 'ar'
                        ? "استكشف دائماً التكوين القياسي قبل التطوير. يمكن حل العديد من المتطلبات دون كتابة كود."
                        : "Always explore standard configuration before development. Many requirements can be solved without writing code."
                      }
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2 text-primary">{language === 'ar' ? "2. توثيق حاجة العمل بوضوح" : "2. Document the Business Need Clearly"}</h4>
                    <p className="text-sm text-neutral-600">
                      {language === 'ar'
                        ? "يجب أن يجيب كل تخصيص على سؤال واحد: ما هي مشكلة العمل التي يحلها هذا؟ إذا كانت الإجابة غير واضحة، فلا يجب المضي قدماً في التخصيص."
                        : "Every customization should answer one question: What business problem does this solve? If the answer is unclear, the customization should not proceed."
                      }
                    </p>
                  </div>
                </div>
                <div className="space-y-8">
                  <div>
                    <h4 className="text-lg font-bold mb-2 text-primary">{language === 'ar' ? "3. اجعل التخصيص ضئيلاً وتركيبياً" : "3. Keep Customization Minimal and Modular"}</h4>
                    <p className="text-sm text-neutral-600">
                      {language === 'ar'
                        ? "التخصيصات المصممة جيداً تحل مشاكل محددة، لا تتدخل في المنطق الأساسي، وسهلة الصيانة والترقية."
                        : "Well designed customizations solve specific problems, do not interfere with core logic, and are easy to maintain and upgrade."
                      }
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2 text-primary">{language === 'ar' ? "4. الاختبار مع سيناريوهات حقيقية" : "4. Test With Real Scenarios"}</h4>
                    <p className="text-sm text-neutral-600">
                      {language === 'ar'
                        ? "يجب اختبار التخصيص باستخدام معاملات حقيقية، وليس بيانات عينة. هذا يقلل من المفاجآت بعد التشغيل."
                        : "Customization must be tested using real transactions, not sample data. This reduces surprises after go live."
                      }
                    </p>
                  </div>
                </div>
              </div>

              <section className="mb-16">
                <h2 className="text-2xl font-bold text-neutral-900 mb-6">{language === 'ar' ? "واقع تكلفة تخصيص Odoo" : "Cost Reality of Odoo Customization"}</h2>
                <p>
                  {language === 'ar'
                    ? "التخصيص لا يعني تلقائياً تكلفة عالية. التخصيص غير المخطط له هو ما يفعل ذلك."
                    : "Customization does not automatically mean high cost. Unplanned customization does."
                  }
                </p>
                <div className="grid md:grid-cols-2 gap-8 mt-6">
                  <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                    <h4 className="font-bold text-green-800 mb-3">{language === 'ar' ? "عندما يتم بشكل صحيح:" : "When done correctly:"}</h4>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>{language === 'ar' ? "يتم التحكم في تكلفة التطوير" : "Development cost is controlled"}</li>
                      <li>{language === 'ar' ? "جهد صيانة أقل" : "Maintenance effort is lower"}</li>
                      <li>{language === 'ar' ? "الحفاظ على استقرار النظام" : "System stability is preserved"}</li>
                    </ul>
                  </div>
                  <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                    <h4 className="font-bold text-red-800 mb-3">{language === 'ar' ? "عندما يتم بشكل سيئ:" : "When done poorly:"}</h4>
                    <ul className="text-sm text-red-700 space-y-1">
                      <li>{language === 'ar' ? "تنمو التكاليف بمرور الوقت" : "Costs grow over time"}</li>
                      <li>{language === 'ar' ? "يتأثر الأداء سلباً" : "Performance suffers"}</li>
                      <li>{language === 'ar' ? "تصبح الترقيات المستقبلية مخاطرة" : "Future upgrades become risky"}</li>
                    </ul>
                  </div>
                </div>
              </section>

              <div className="bg-primary/5 p-8 rounded-2xl border-2 border-primary/20 mb-16">
                <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                  {language === 'ar' ? "كيف تتعامل Accurates مع تخصيص Odoo" : "How Accurates Approaches Odoo Customization"}
                </h2>
                <p className="text-neutral-700 mb-6">
                  {language === 'ar'
                    ? "في Accurates، يتم التعامل مع التخصيص كملجأ أخير، وليس كنقطة انطلاق. يركز النهج على:"
                    : "At Accurates, customization is treated as a last resort, not a starting point. The approach focuses on:"
                  }
                </p>
                <ul className="space-y-3 mb-0">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>{language === 'ar' ? "تحليل واضح لمتطلبات العمل" : "Clear business requirement analysis"}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>{language === 'ar' ? "أقصى استفادة من ميزات Odoo القياسية" : "Maximum use of standard Odoo features"}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>{language === 'ar' ? "التطوير المخصص فقط حيث تكون القيمة واضحة" : "Custom development only where value is clear"}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>{language === 'ar' ? "قابلية الصيانة والامتثال على المدى الطويل" : "Long term maintainability and compliance"}</span>
                  </li>
                </ul>
                <p className="mt-6 text-sm text-neutral-600 italic">
                  {language === 'ar' ? "هذا يضمن أن التخصيص يدعم النمو بدلاً من خلق ديون تقنية." : "This ensures that customization supports growth rather than creating technical debt."}
                </p>
              </div>

              <section className="mb-16">
                <h2 className="text-2xl font-bold text-neutral-900 mb-6">{language === 'ar' ? "متى يجب مراجعة التخصيصات الحالية" : "When to Revisit Existing Customizations"}</h2>
                <p className="mb-4">
                  {language === 'ar'
                    ? "يجب على الشركات السعودية مراجعة التخصيصات الحالية إذا:"
                    : "Saudi businesses should review existing customizations if:"
                  }
                </p>
                <ul className={`grid md:grid-cols-2 gap-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                  <li className="bg-neutral-50 p-4 rounded-lg border border-neutral-100">{language === 'ar' ? "أداء النظام بطيء" : "System performance is slow"}</li>
                  <li className="bg-neutral-50 p-4 rounded-lg border border-neutral-100">{language === 'ar' ? "التقارير غير موثوقة" : "Reporting is unreliable"}</li>
                  <li className="bg-neutral-50 p-4 rounded-lg border border-neutral-100">{language === 'ar' ? "يتم تجنب الترقيات بسبب الخوف من التعطل" : "Upgrades are avoided due to fear of breakage"}</li>
                  <li className="bg-neutral-50 p-4 rounded-lg border border-neutral-100">{language === 'ar' ? "يعتمد المستخدمون بشكل كبير على الحلول البديلة" : "Users rely heavily on workarounds"}</li>
                </ul>
                <p className="mt-6 font-medium">
                  {language === 'ar' ? "في كثير من الحالات، يؤدي تبسيط التخصيصات إلى تحسين صحة النظام بشكل عام." : "In many cases, simplifying customizations improves overall system health."}
                </p>
              </section>

              <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-3xl font-bold text-neutral-900 mb-6">
                  {language === 'ar' ? "فكرة أخيرة" : "Final Thought"}
                </h2>
                <p className="text-lg text-neutral-700 mb-6">
                  {language === 'ar'
                    ? "تخصيص Odoo ليس جيداً أو سيئاً بطبيعته. تعتمد قيمته بالكامل على سبب وكيفية القيام به. بالنسبة للشركات السعودية، يجب أن يكون الهدف دائماً هو نظام مستقر يدعم الامتثال والنمو والوضوح التشغيلي."
                    : "Odoo customization is not good or bad by default. Its value depends entirely on why and how it is done. For Saudi businesses, the goal should always be a stable system that supports compliance, growth, and operational clarity."
                  }
                </p>
                <p className="text-xl font-bold text-primary">
                  {language === 'ar'
                    ? "عندما لا يكون Odoo القياسي كافياً، يجب أن يكون التخصيص حذراً وبسيطاً وموجهاً نحو الغرض."
                    : "When standard Odoo is not enough, customization should be careful, minimal, and purpose driven."
                  }
                </p>
              </div>

              <div className="bg-primary/5 p-8 rounded-2xl border-2 border-primary/20 mb-12 text-center">
                <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                  <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white h-12 px-8 text-lg font-bold">
                    {language === 'ar' ? 'ناقش احتياجات تخصيص Odoo' : 'Discuss Your Odoo Customization Needs'}
                    <ChevronRight className={`ml-2 w-5 h-5 ${language === 'ar' ? 'rotate-180' : ''}`} />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

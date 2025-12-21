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
  Zap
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
import bannerPath from "../assets/GCC_Case_Study_Banner_1766348564768.png";
import transformationPath from "../assets/GCC_SAP_Odoo_Transformation_1766349739704.png";
import comparisonPath from "../assets/SAP_vs_Odoo_Comparison_1766349936237.png";

export default function GCCCaseStudy() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "دراسة حالة: كيف حسنت شركة بناء سعودية رؤية المشاريع بالهجرة من SAP إلى Odoo"
    : "Case Study: How a Saudi Construction Firm Improved Project Visibility by Migrating from SAP to Odoo";
  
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
      ? "دراسة حالة توضح كيف حسنت GCC رؤية المشاريع والتبني والإبلاغ بالهجرة من SAP إلى Odoo مع Accurates."
      : "Case study showing how GCC improved project visibility, user adoption, and reporting by migrating from SAP to Odoo with Accurates.",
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

  const challenges = [
    {
      en: 'Complex user interface leading to low user adoption',
      ar: 'واجهة مستخدم معقدة تؤدي إلى اعتماد منخفض'
    },
    {
      en: 'Limited real-time visibility into project data',
      ar: 'رؤية محدودة في الوقت الفعلي لبيانات المشروع'
    },
    {
      en: 'Reports taking days to generate',
      ar: 'استغراق التقارير أياماً للإنشاء'
    },
    {
      en: 'Dependence on IT teams for basic insights',
      ar: 'الاعتماد على فرق تكنولوجيا المعلومات للحصول على رؤى أساسية'
    }
  ];

  const requirements = [
    {
      en: 'Provide real-time dashboards for projects and finance',
      ar: 'توفير لوحات معلومات في الوقت الفعلي للمشاريع والمالية'
    },
    {
      en: 'Improve adoption among field engineers and staff',
      ar: 'تحسين التبني بين مهندسي الميدان والموظفين'
    },
    {
      en: 'Deliver faster reporting for management decisions',
      ar: 'تقديم التقارير بشكل أسرع لقرارات الإدارة'
    },
    {
      en: 'Act as a single source of truth across departments',
      ar: 'العمل كمصدر واحد للحقيقة عبر الأقسام'
    }
  ];

  const improvements = [
    {
      en: 'Instant Real-Time Reporting',
      ar: 'الإبلاغ الفوري في الوقت الفعلي'
    },
    {
      en: 'Improved User Adoption',
      ar: 'تحسن التبني من قبل المستخدمين'
    },
    {
      en: 'Single Source of Truth',
      ar: 'مصدر واحد للحقيقة'
    },
    {
      en: 'Faster Decision Making',
      ar: 'اتخاذ قرارات أسرع'
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "دراسة حالة GCC | Accurates"
          : "GCC Case Study | Accurates"
        }
        description={language === 'ar'
          ? "دراسة حالة توضح كيف حسنت GCC رؤية المشاريع والتبني بالهجرة من SAP إلى Odoo."
          : "Case study showing how GCC improved project visibility and user adoption by migrating from SAP to Odoo with Accurates."
        }
      />
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>

      <main className={language === 'ar' ? 'rtl' : 'ltr'}>
        {/* Banner Section */}
        <section className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
          <img 
            src={bannerPath} 
            alt={language === 'ar' ? "دراسة حالة GCC" : "GCC Case Study"}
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
                <span className="text-sm">{language === 'ar' ? '8 دقائق قراءة' : '8 min read'}</span>
              </div>
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {language === 'ar' ? 'دراسة حالة' : 'Case Study'}
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6 leading-tight">
              {language === 'ar'
                ? "دراسة حالة: كيف حسنت شركة بناء سعودية رؤية المشاريع بالهجرة من SAP إلى Odoo"
                : "Case Study: How a Saudi Construction Firm Improved Project Visibility by Migrating from SAP to Odoo"}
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
            {/* Client Overview */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'نظرة عامة على العميل' : 'Client Overview'}
              </h2>
              <Card className="border-neutral-200">
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {[
                      { label: language === 'ar' ? 'المنظمة:' : 'Organisation:', value: 'Gulf Consolidated Contractors (GCC)' },
                      { label: language === 'ar' ? 'الصناعة:' : 'Industry:', value: language === 'ar' ? 'البناء والمقاولات' : 'Construction and Contracting' },
                      { label: language === 'ar' ? 'الموقع:' : 'Location:', value: language === 'ar' ? 'المملكة العربية السعودية' : 'Saudi Arabia' },
                      { label: language === 'ar' ? 'النظام القديم:' : 'Legacy System:', value: 'SAP Business One' }
                    ].map((item, idx) => (
                      <div key={idx}>
                        <p className="text-sm font-semibold text-neutral-600 mb-1">{item.label}</p>
                        <p className="text-neutral-900 font-medium">{item.value}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-neutral-700 mt-6">
                    {language === 'ar'
                      ? "GCC شركة بناء كبيرة تتعامل مع مشاريع معقدة عبر المملكة العربية السعودية. التحكم في المشروع وتتبع التكاليف والرؤية في الوقت الفعلي حاسمة لنجاح العمليات."
                      : "Gulf Consolidated Contractors is a large construction firm handling complex projects across Saudi Arabia. Project control, cost tracking, and real time visibility are critical for operational success."
                    }
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* The Challenge */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'التحدي: التبني المنخفض والإبلاغ البطيء مع SAP Business One' : 'The Challenge: Low Adoption and Slow Reporting with SAP Business One'}
              </h2>
              <Card className="border-red-200 bg-red-50">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-6">
                    {language === 'ar'
                      ? "كانت GCC تستخدم SAP Business One لإدارة العمليات. مع مرور الوقت، أصبح النظام عائقاً بدلاً من أن يكون تمكيناً. كانت التحديات الرئيسية تشمل:"
                      : "GCC was using SAP Business One to manage operations. Over time, the system became a barrier rather than an enabler. Key challenges included:"
                    }
                  </p>
                  <ul className="space-y-2">
                    {challenges.map((challenge, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-neutral-700">
                        <span className="w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center flex-shrink-0 text-xs font-bold">×</span>
                        <span>{language === 'ar' ? challenge.ar : challenge.en}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-neutral-700 mt-6">
                    {language === 'ar'
                      ? "كافح مهندسو الميدان وموظفو التشغيل لاستخدام النظام بفعالية، مما أسفر عن تأخير وبيانات غير كاملة."
                      : "Field engineers and operational staff struggled to use the system effectively, resulting in delayed and incomplete data."
                    }
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Why GCC Chose to Move */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'لماذا اختارت GCC الانتقال بعيداً عن SAP' : 'Why GCC Chose to Move Away from SAP'}
              </h2>
              <Card className="border-neutral-200">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "احتاجت GCC إلى نظام ERP يمكنه:"
                      : "GCC required an ERP system that could:"
                    }
                  </p>
                  <ul className="space-y-2">
                    {requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-neutral-700">
                        <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 text-xs font-bold">✓</span>
                        <span>{language === 'ar' ? req.ar : req.en}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-neutral-700 mt-6">
                    {language === 'ar'
                      ? "بعد مراجعة مقارنة مفصلة بين Odoo و SAP، اختارت GCC Odoo مع Accurates لتحديث بيئة ERP الخاصة بها."
                      : "After reviewing a detailed Odoo vs SAP comparison, GCC selected Odoo with Accurates to modernise its ERP environment."
                    }
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Transformation Infographic */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'تحول GCC: SAP إلى Odoo مع Accurates' : "GCC's ERP Transformation: SAP to Odoo with Accurates"}
              </h2>
              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-colors">
                    <img 
                      src={transformationPath}
                      alt={language === 'ar' ? 'التحول من SAP إلى Odoo' : 'SAP to Odoo Transformation'}
                      className="w-full h-auto"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh]">
                  <img 
                    src={transformationPath}
                    alt={language === 'ar' ? 'التحول من SAP إلى Odoo' : 'SAP to Odoo Transformation'}
                    className="w-full h-auto"
                    decoding="async"
                  />
                </DialogContent>
              </Dialog>
            </div>

            {/* The Solution */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'الحل: تطبيق Odoo ERP مع Accurates' : 'The Solution: Odoo ERP Implementation with Accurates'}
              </h2>
              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-6">
                    {language === 'ar'
                      ? "طبقت Accurates Odoo مع التركيز القوي على سهولة الاستخدام والتحكم في الوقت الفعلي. تضمنت الحل:"
                      : "Accurates implemented Odoo with a strong focus on usability and real time control. The solution included:"
                    }
                  </p>
                  <ul className="space-y-3">
                    {[
                      { en: 'Project management dashboards', ar: 'لوحات معلومات إدارة المشاريع' },
                      { en: 'Integrated finance and supply chain visibility', ar: 'رؤية المالية وسلسلة التوريد المتكاملة' },
                      { en: 'Web and mobile access for field teams', ar: 'الوصول عبر الويب والجوال لفرق الميدان' },
                      { en: 'Simplified workflows designed for daily use', ar: 'سير عمل مبسط مصمم للاستخدام اليومي' }
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-neutral-700">
                        <Zap className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span>{language === 'ar' ? item.ar : item.en}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-neutral-700 mt-6">
                    {language === 'ar'
                      ? "ركز التطبيق على تجربة المستخدم لضمان إدخال بيانات متسقة والتبني."
                      : "The implementation prioritised user experience to ensure consistent data entry and adoption."
                    }
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* The Results */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'النتائج: قرارات أسرع وجودة بيانات أفضل' : 'The Results: Faster Decisions and Better Data Quality'}
              </h2>
              
              <div className="space-y-6">
                {[
                  {
                    en: { title: 'Real Time Reporting', desc: 'Reports that previously took days in SAP were now generated instantly. Management gained live visibility into project performance.' },
                    ar: { title: 'الإبلاغ في الوقت الفعلي', desc: 'التقارير التي استغرقت أياماً في SAP تم إنشاؤها فوراً. حصلت الإدارة على رؤية مباشرة لأداء المشروع.' }
                  },
                  {
                    en: { title: 'Improved User Adoption', desc: 'Field engineers actively used the system via web and mobile. Data accuracy improved due to real time updates.' },
                    ar: { title: 'تحسن التبني من قبل المستخدمين', desc: 'استخدم مهندسو الميدان النظام بنشاط عبر الويب والجوال. تحسنت دقة البيانات بسبب التحديثات في الوقت الفعلي.' }
                  },
                  {
                    en: { title: 'Single Source of Truth', desc: 'Unified data across projects, finance, and supply chain. Reduced reliance on spreadsheets and manual follow ups.' },
                    ar: { title: 'مصدر واحد للحقيقة', desc: 'بيانات موحدة عبر المشاريع والمالية وسلسلة التوريد. تقليل الاعتماد على جداول البيانات والمتابعات اليدوية.' }
                  }
                ].map((item, idx) => (
                  <Card key={idx} className="border-green-200 bg-green-50">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-bold text-neutral-900 mb-2">
                        {language === 'ar' ? item.ar.title : item.en.title}
                      </h3>
                      <p className="text-neutral-700">
                        {language === 'ar' ? item.ar.desc : item.en.desc}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <p className="text-neutral-700 mt-6">
                {language === 'ar'
                  ? "هذا سمح لـ GCC باتخاذ قرارات أسرع وأكثر استنارة والحفاظ على تحكم أكثر إحكاماً في مشاريع البناء."
                  : "This allowed GCC to make faster, more informed decisions and maintain tighter control over construction projects."
                }
              </p>
            </div>

            {/* Comparison */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'SAP مقابل Odoo ERP: المقارنة' : 'SAP vs. Odoo ERP: A Comparison'}
              </h2>
              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-colors">
                    <img 
                      src={comparisonPath}
                      alt={language === 'ar' ? 'مقارنة SAP و Odoo' : 'SAP vs Odoo Comparison'}
                      className="w-full h-auto"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh]">
                  <img 
                    src={comparisonPath}
                    alt={language === 'ar' ? 'مقارنة SAP و Odoo' : 'SAP vs Odoo Comparison'}
                    className="w-full h-auto"
                    decoding="async"
                  />
                </DialogContent>
              </Dialog>
            </div>

            {/* Conclusion */}
            <div className="bg-primary/5 border-l-4 border-primary p-8 rounded-lg mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">
                {language === 'ar' ? 'الخلاصة' : 'Conclusion'}
              </h2>
              <p className="text-neutral-700">
                {language === 'ar'
                  ? "يعتمد نجاح ERP في البناء على الرؤية وسهولة الاستخدام والبيانات في الوقت الفعلي. يوضح انتقال GCC من SAP Business One إلى Odoo كيف يمكن لشركات البناء السعودية تحسين التحكم في المشاريع والتبني من قبل المستخدمين واتخاذ القرارات باختيار منصة ERP مرنة. مع Accurates كشريك التطبيق، حققت GCC الوضوح التشغيلي دون تعقيد إضافي."
                  : "ERP success in construction depends on visibility, usability, and real time data. GCC's migration from SAP Business One to Odoo shows how Saudi construction firms can improve project control, user adoption, and decision making by choosing a flexible ERP platform. With Accurates as the implementation partner, GCC achieved operational clarity without added complexity."
                }
              </p>
            </div>

            {/* FAQ */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'الأسئلة الشائعة' : 'FAQ: SAP to Odoo Migration'}
              </h2>
              <div className="space-y-4">
                {[
                  {
                    en: { q: 'Why do construction companies move away from SAP Business One?', a: 'Common reasons include complexity, low adoption, and slow reporting.' },
                    ar: { q: 'لماذا تنتقل شركات البناء بعيداً عن SAP Business One؟', a: 'تشمل الأسباب الشائعة التعقيد والتبني المنخفض والإبلاغ البطيء.' }
                  },
                  {
                    en: { q: 'How does Odoo improve project visibility?', a: 'Odoo provides real time dashboards and integrated project, finance, and supply chain data.' },
                    ar: { q: 'كيف يحسن Odoo رؤية المشروع؟', a: 'يوفر Odoo لوحات معلومات في الوقت الفعلي وبيانات مشروع ومالية وسلسلة توريد متكاملة.' }
                  },
                  {
                    en: { q: 'Is Odoo suitable for large construction firms?', a: 'Yes. Odoo supports multi project operations and real time reporting at scale.' },
                    ar: { q: 'هل Odoo مناسب لشركات البناء الكبيرة؟', a: 'نعم. يدعم Odoo العمليات متعددة المشاريع والإبلاغ في الوقت الفعلي على نطاق واسع.' }
                  }
                ].map((item, idx) => (
                  <Card key={idx} className="border-neutral-200">
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-neutral-900 mb-2">
                        {language === 'ar' ? item.ar.q : item.en.q}
                      </h3>
                      <p className="text-neutral-700">
                        {language === 'ar' ? item.ar.a : item.en.a}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="grid md:grid-cols-2 gap-6">
              <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                <Button className="w-full bg-primary hover:bg-primary/90 text-white h-12 text-base">
                  {language === 'ar' ? 'تحدث معنا عن الهجرة من ERP' : 'Discuss ERP Migration'}
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href={language === 'ar' ? '/ar/services' : '/services'}>
                <Button variant="outline" className="w-full h-12 text-base">
                  {language === 'ar' ? 'استكشف خدماتنا' : 'Explore Our Services'}
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

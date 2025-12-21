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
  TrendingDown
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
import bannerPath from "../assets/NITI_Case_Study_Banner_1766347969058.png";
import transformationPath from "../assets/NITI_Oracle_Odoo_Transformation_1766348021724.png";
import comparisonPath from "../assets/Odoo_vs_Oracle_Comparison_1766348270300.png";

export default function NITICaseStudy() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "دراسة حالة: كيف قللت NITI تكاليف ERP بنسبة 90% بالهجرة من Oracle إلى Odoo"
    : "Case Study: How NITI Reduced ERP Costs by 90% by Migrating from Oracle to Odoo";
  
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
      ? "دراسة حالة توضح كيف خفضت NITI تكاليف ERP من 1 مليون ريال إلى 100 ألف ريال بنسبة 90% بالهجرة من Oracle إلى Odoo مع Accurates."
      : "Case study showing how NITI reduced ERP costs from 1 million SAR to 100,000 SAR (90% reduction) by migrating from Oracle to Odoo with Accurates.",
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
      en: 'Extremely high annual license and maintenance costs',
      ar: 'تكاليف الترخيص والصيانة السنوية المرتفعة جداً'
    },
    {
      en: 'Slow system updates and limited flexibility',
      ar: 'تحديثات النظام البطيئة والمرونة المحدودة'
    },
    {
      en: 'Fragmented data across departments',
      ar: 'البيانات المجزأة عبر الأقسام'
    },
    {
      en: 'Poor visibility for management and decision makers',
      ar: 'رؤية ضعيفة للإدارة وصانعي القرار'
    }
  ];

  const requirements = [
    {
      en: 'Reduce operational costs significantly',
      ar: 'تقليل تكاليف التشغيل بشكل كبير'
    },
    {
      en: 'Integrate training, finance, and HR into one platform',
      ar: 'دمج التدريب والمالية والموارد البشرية في منصة واحدة'
    },
    {
      en: 'Offer better reporting and visibility',
      ar: 'توفير تقارير أفضل ورؤية محسّنة'
    },
    {
      en: 'Scale with future institutional growth',
      ar: 'التوسع مع النمو المؤسسي المستقبلي'
    }
  ];

  const improvements = [
    {
      en: 'End-to-end process integration across departments',
      ar: 'التكامل الشامل للعمليات عبر الأقسام'
    },
    {
      en: 'Improved visibility for management',
      ar: 'تحسن الرؤية للإدارة'
    },
    {
      en: 'Faster access to accurate reports',
      ar: 'وصول أسرع إلى التقارير الدقيقة'
    },
    {
      en: 'Scalable system without heavy licensing constraints',
      ar: 'نظام قابل للتوسع بدون قيود الترخيص الثقيلة'
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "دراسة حالة NITI | Accurates"
          : "NITI Case Study | Accurates"
        }
        description={language === 'ar'
          ? "دراسة حالة توضح كيف قللت NITI تكاليف ERP بنسبة 90% بالهجرة من Oracle إلى Odoo."
          : "Case study showing how NITI reduced ERP costs by 90% by migrating from Oracle to Odoo with Accurates."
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
            alt={language === 'ar' ? "دراسة حالة NITI" : "NITI Case Study"}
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
                ? "دراسة حالة: كيف قللت NITI تكاليف ERP بنسبة 90% بالهجرة من Oracle إلى Odoo"
                : "Case Study: How NITI Reduced ERP Costs by 90% by Migrating from Oracle to Odoo"}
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
                      { label: language === 'ar' ? 'المنظمة:' : 'Organisation:', value: 'National Industrial Training Institute (NITI)' },
                      { label: language === 'ar' ? 'الصناعة:' : 'Industry:', value: language === 'ar' ? 'التعليم والتدريب الصناعي' : 'Education and Industrial Training' },
                      { label: language === 'ar' ? 'الموقع:' : 'Location:', value: language === 'ar' ? 'المملكة العربية السعودية' : 'Saudi Arabia' },
                      { label: language === 'ar' ? 'النظام القديم:' : 'Legacy System:', value: 'Oracle ERP' }
                    ].map((item, idx) => (
                      <div key={idx}>
                        <p className="text-sm font-semibold text-neutral-600 mb-1">{item.label}</p>
                        <p className="text-neutral-900 font-medium">{item.value}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-neutral-700 mt-6">
                    {language === 'ar'
                      ? "تلعب NITI دوراً حاسماً في تنمية القوى العاملة والتدريب الصناعي في المملكة العربية السعودية. مع نمو المنظمة، أصبح نظام ERP الحالي عبئاً مالياً وتشغيلياً طويل الأجل."
                      : "NITI plays a critical role in workforce development and industrial training in Saudi Arabia. As the organisation grew, its existing ERP system became increasingly difficult to manage and justify from a cost and operational perspective."
                    }
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* The Challenge */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'التحدي: التكاليف العالية والرؤية المحدودة مع Oracle ERP' : 'The Challenge: High Cost and Limited Visibility with Oracle ERP'}
              </h2>
              <Card className="border-red-200 bg-red-50">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-6">
                    {language === 'ar'
                      ? "كانت NITI تعمل على نظام ERP قائم على Oracle أصبح عبئاً مالياً وتشغيلياً طويل الأجل. كانت التحديات الرئيسية تشمل:"
                      : "NITI was operating on an Oracle based ERP system that had become a long term financial and operational burden. The key challenges included:"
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
                  <div className="mt-6 p-4 bg-white border border-red-200 rounded">
                    <p className="text-neutral-900 font-semibold">
                      {language === 'ar' ? 'التكلفة السنوية الإجمالية: ~1 مليون ريال سعودي' : 'Total annual ERP cost: ~1 million SAR'}
                    </p>
                    <p className="text-sm text-neutral-600 mt-1">
                      {language === 'ar'
                        ? "لم تعد مستدامة لمنظمة تركز على الكفاءة والقابلية للتوسع"
                        : "This was no longer sustainable for an organisation focused on efficiency and scalability."
                      }
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Why NITI Considered Migration */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'لماذا اعتبرت NITI الهجرة' : 'Why NITI Considered ERP Migration'}
              </h2>
              <Card className="border-neutral-200">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "احتاجت NITI إلى نظام ERP يستطيع:"
                      : "NITI needed an ERP system that could:"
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
                      ? "بعد تقييم البدائل ومقارنة مفصلة بين Odoo و Oracle، اختارت NITI الهجرة إلى Odoo مع Accurates، شريك Odoo الموثوق في المملكة العربية السعودية."
                      : "After evaluating alternatives and a detailed comparison of Odoo vs Oracle, NITI chose to migrate to Odoo with Accurates, a trusted Odoo Partner in Saudi Arabia."
                    }
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Transformation Infographic */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'تحول NITI: Oracle إلى Odoo مع Accurates' : "NITI's ERP Transformation: Oracle to Odoo with Accurates"}
              </h2>
              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-colors">
                    <img 
                      src={transformationPath}
                      alt={language === 'ar' ? 'التحول من Oracle إلى Odoo' : 'Oracle to Odoo Transformation'}
                      className="w-full h-auto"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh]">
                  <img 
                    src={transformationPath}
                    alt={language === 'ar' ? 'التحول من Oracle إلى Odoo' : 'Oracle to Odoo Transformation'}
                    className="w-full h-auto"
                    decoding="async"
                  />
                </DialogContent>
              </Dialog>
            </div>

            {/* The Solution */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'الحل: الهجرة من Oracle إلى Odoo مع Accurates' : 'The Solution: Migration from Oracle to Odoo with Accurates'}
              </h2>
              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-6">
                    {language === 'ar'
                      ? "قادت Accurates عملية الهجرة الكاملة لـ ERP، مع التركيز على تحسين التكاليف والاستدامة على المدى الطويل. تضمنت التطبيق على Odoo:"
                      : "Accurates led the complete ERP migration process, focusing on both cost optimisation and long term sustainability. The Odoo implementation included:"
                    }
                  </p>
                  <ul className="space-y-3">
                    {[
                      { en: 'Centralised ERP platform replacing Oracle', ar: 'منصة ERP مركزية تحل محل Oracle' },
                      { en: 'Unified data for training operations, finance, and HR', ar: 'بيانات موحدة لعمليات التدريب والمالية والموارد البشرية' },
                      { en: 'Simplified workflows aligned with real operational needs', ar: 'سير عمل مبسط متوافق مع احتياجات التشغيل الحقيقية' },
                      { en: 'Configurable reporting for management and compliance', ar: 'تقارير قابلة للتكوين للإدارة والامتثال' }
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-neutral-700">
                        <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 text-xs">●</span>
                        <span>{language === 'ar' ? item.ar : item.en}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-neutral-700 mt-6">
                    {language === 'ar'
                      ? "تم تنفيذ الهجرة بحد أدنى من الانقطاع مع ضمان دقة البيانات واستمرارية العملية."
                      : "The migration was executed with minimal disruption while ensuring data accuracy and process continuity."
                    }
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* The Results */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'النتائج: تأثير قابل للقياس على التكاليف والعمليات' : 'The Results: Measurable Cost and Operational Impact'}
              </h2>
              
              {/* Cost Reduction */}
              <Card className="border-green-200 bg-green-50 mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-neutral-900 mb-4">
                    {language === 'ar' ? 'تقليل تكاليف ERP' : 'ERP Cost Reduction'}
                  </h3>
                  <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="flex-1">
                      <p className="text-sm text-neutral-600 mb-1">{language === 'ar' ? 'قبل:' : 'Before:'}</p>
                      <p className="text-3xl font-bold text-red-600">~1,000,000 SAR</p>
                      <p className="text-xs text-neutral-600">{language === 'ar' ? 'سنوياً' : 'annually'}</p>
                    </div>
                    <div className="text-4xl text-primary">→</div>
                    <div className="flex-1">
                      <p className="text-sm text-neutral-600 mb-1">{language === 'ar' ? 'بعد:' : 'After:'}</p>
                      <p className="text-3xl font-bold text-green-600">~100,000 SAR</p>
                      <p className="text-xs text-neutral-600">{language === 'ar' ? 'سنوياً' : 'annually'}</p>
                    </div>
                  </div>
                  <div className="mt-6 p-4 bg-white border border-green-200 rounded flex items-center gap-3">
                    <TrendingDown className="w-6 h-6 text-green-600" />
                    <p className="text-neutral-900 font-semibold">
                      {language === 'ar' ? 'توفير بنسبة 90% وتحرير الميزانية لمبادرات التدريب الأساسية' : '90% cost reduction, freeing up budget for core training initiatives'}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Operational Improvements */}
              <Card className="border-neutral-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-neutral-900 mb-4">
                    {language === 'ar' ? 'تحسينات العمليات' : 'Operational Improvements'}
                  </h3>
                  <ul className="space-y-3">
                    {improvements.map((imp, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-neutral-700">
                        <span className="w-5 h-5 rounded-full bg-green-600 text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">✓</span>
                        <span>{language === 'ar' ? imp.ar : imp.en}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-neutral-700 mt-6">
                    {language === 'ar'
                      ? "تعمل NITI الآن على منصة ERP مستدامة تدعم العمليات الحالية والتوسع المستقبلي."
                      : "NITI now operates on a sustainable ERP platform that supports both current operations and future expansion."
                    }
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Comparison */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'Odoo مقابل Oracle ERP: المقارنة' : 'Odoo vs. Oracle ERP: A Comparison'}
              </h2>
              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-colors">
                    <img 
                      src={comparisonPath}
                      alt={language === 'ar' ? 'مقارنة Odoo و Oracle' : 'Odoo vs Oracle Comparison'}
                      className="w-full h-auto"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh]">
                  <img 
                    src={comparisonPath}
                    alt={language === 'ar' ? 'مقارنة Odoo و Oracle' : 'Odoo vs Oracle Comparison'}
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
                  ? "بالنسبة للمنظمات التي تدير أنظمة ERP قديمة مرتفعة التكلفة، الهجرة ليست مجرد قرار تقني بل قرار استراتيجي. يوضح انتقال NITI من Oracle إلى Odoo كيف يمكن للمنظمات السعودية تقليل تكاليف ERP بشكل كبير مع تحسين الرؤية والكفاءة والقابلية للتوسع. قدمت Accurates حلاً عملياً وفعالاً من حيث التكلفة متوافقاً مع الأهداف طويلة الأجل لـ NITI."
                  : "For organisations running high cost legacy ERP systems, migration is not just a technical decision but a strategic one. NITI's move from Oracle to Odoo demonstrates how Saudi organisations can significantly reduce ERP costs while improving visibility, efficiency, and scalability. Accurates delivered a practical, cost effective ERP solution aligned with NITI's long term goals."
                }
              </p>
            </div>

            {/* FAQ */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'الأسئلة الشائعة' : 'FAQ: Oracle to Odoo Migration'}
              </h2>
              <div className="space-y-4">
                {[
                  {
                    en: { q: 'Why migrate from Oracle ERP to Odoo?', a: 'Odoo offers lower costs, greater flexibility, and easier customisation compared to Oracle.' },
                    ar: { q: 'لماذا الهجرة من Oracle ERP إلى Odoo؟', a: 'يوفر Odoo تكاليف أقل ومرونة أكبر وتخصيص أسهل مقارنة بـ Oracle.' }
                  },
                  {
                    en: { q: 'How much cost reduction is possible with Odoo?', a: 'In NITI\'s case, ERP costs were reduced by nearly 90 percent.' },
                    ar: { q: 'ما مقدار توفير التكاليف الممكن مع Odoo؟', a: 'في حالة NITI، تم تقليل تكاليف ERP بنسبة تقارب 90 بالمائة.' }
                  },
                  {
                    en: { q: 'Is Odoo suitable for large institutions?', a: 'Yes. Odoo supports complex operations across finance, HR, and operational workflows.' },
                    ar: { q: 'هل Odoo مناسب للمؤسسات الكبيرة؟', a: 'نعم. يدعم Odoo العمليات المعقدة عبر المالية والموارد البشرية وسير العمل التشغيلي.' }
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

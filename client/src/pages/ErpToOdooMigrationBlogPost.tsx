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
  ArrowRight,
  CheckCircle2,
  Database,
  Search,
  Target,
  FileCheck,
  Settings,
  Zap,
  UserPlus,
  PlayCircle,
  AlertTriangle,
  LayoutGrid,
  Map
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
import bannerPath from "../assets/ERP_to_Odoo_Migration_Banner.png";
import roadmapPath from "../assets/Saudi_ERP_to_Odoo_Migration_Roadmap.png";
import comparisonPath from "../assets/Migration_Trap_vs_Structured_Path.png";

export default function ErpToOdooMigrationBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "الهجرة من ERP إلى Odoo: دليل خطوة بخطوة للشركات السعودية"
    : "ERP to Odoo Migration: A Step by Step Guide for Saudi Companies";
  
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
      ? "دليل شامل للشركات السعودية حول كيفية الهجرة من أنظمة ERP القديمة إلى Odoo بنجاح وبدون تعطل العمليات."
      : "Comprehensive guide for Saudi companies on how to migrate from legacy ERP systems to Odoo successfully without operational disruption.",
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
    "datePublished": "2026-01-03",
    "dateModified": "2026-01-03"
  };

  const migrationSteps = [
    {
      icon: <Search className="w-6 h-6" />,
      title: language === 'ar' ? "الخطوة 1: تقييم نظام ERP الحالي" : "Step 1: Assess the Current ERP System",
      description: language === 'ar' 
        ? "فهم ما تقوم بالهجرة منه، بما في ذلك الوحدات المستخدمة، الميزات المخصصة، جودة البيانات، وعمليات الامتثال."
        : "Understand what you are migrating from, including modules in use, custom features, data quality, and compliance processes."
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: language === 'ar' ? "الخطوة 2: تحديد نطاق الهجرة بوضوح" : "Step 2: Define Migration Scope Clearly",
      description: language === 'ar'
        ? "قرر ما يجب نقله إلى Odoo وما يجب تحسينه أو استبعاده. نطاق واضح يقلل من مخاطر الهجرة."
        : "Decide what moves to Odoo and what stays behind. A clear scope prevents complexity and reduces migration risk."
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: language === 'ar' ? "الخطوة 3: تجهيز البيانات للهجرة" : "Step 3: Prepare Data for Migration",
      description: language === 'ar'
        ? "تنظيف البيانات، إزالة التكرار، والتحقق من صحتها مقابل قواعد العمل. جودة البيانات الضعيفة تؤدي إلى مشاكل الثقة لاحقاً."
        : "Clean, deduplicate, and validate data against business rules. Poor data quality leads to trust issues after go-live."
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: language === 'ar' ? "الخطوة 4: تهيئة Odoo قبل الهجرة" : "Step 4: Configure Odoo Before Migration",
      description: language === 'ar'
        ? "يجب تهيئة Odoo بشكل صحيح، بما في ذلك الحسابات المتوافقة مع ضريبة القيمة المضافة السعودية وأدوار المستخدمين، قبل استيراد البيانات."
        : "Odoo must be properly configured, including Saudi VAT-aligned accounting and user roles, before importing data."
    },
    {
      icon: <LayoutGrid className="w-6 h-6" />,
      title: language === 'ar' ? "الخطوة 5: تنفيذ الهجرة على مراحل" : "Step 5: Execute Data Migration in Phases",
      description: language === 'ar'
        ? "ابدأ بالبيانات الرئيسية، ثم الأرصدة الافتتاحية، وأخيراً البيانات التعاملية. النهج التدريجي أفضل من الهجرة الجماعية الواحدة."
        : "Start with master data, then opening balances, then transactions. A phased approach works better than one big bang."
    },
    {
      icon: <FileCheck className="w-6 h-6" />,
      title: language === 'ar' ? "الخطوة 6: التحقق من الامتثال والتقارير" : "Step 6: Validate Compliance and Reporting",
      description: language === 'ar'
        ? "تحقق من حسابات ضريبة القيمة المضافة، صيغ الفواتير، وجاهزية ZATCA لتجنب المفاجآت والمخاطر التنظيمية."
        : "Validate VAT calculations, invoice formats, and ZATCA readiness to avoid surprises and regulatory risks."
    },
    {
      icon: <UserPlus className="w-6 h-6" />,
      title: language === 'ar' ? "الخطوة 7: اختبار المستخدمين والتدريب" : "Step 7: User Testing and Training",
      description: language === 'ar'
        ? "يجب على المستخدمين اختبار سيناريوهات حقيقية. يجب أن يركز التدريب على المهام اليومية لتحسين تبني النظام."
        : "Users should test real scenarios. Training should focus on daily tasks to improve system adoption."
    },
    {
      icon: <PlayCircle className="w-6 h-6" />,
      title: language === 'ar' ? "الخطوة 8: الانطلاق المباشر مع الدعم" : "Step 8: Go Live With Support",
      description: language === 'ar'
        ? "يتطلب الانطلاق الناجح مراقبة وثيقة وحلاً فورياً للمشكلات. الدعم الفوري يمنع تعطل العمل."
        : "Successful go-live requires close monitoring and immediate issue resolution. Prompt support prevents disruption."
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "دليل الهجرة من ERP إلى Odoo للشركات السعودية | Accurates"
          : "ERP to Odoo Migration Guide for Saudi Companies | Accurates"
        }
        description={language === 'ar'
          ? "دليل شامل خطوة بخطوة حول كيفية الهجرة من أنظمة ERP الحالية إلى Odoo. تعرف على أفضل الممارسات والأخطاء الشائعة للشركات السعودية."
          : "Comprehensive step-by-step guide on how to migrate from current ERP systems to Odoo. Learn best practices and common mistakes for Saudi businesses."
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
            alt={language === 'ar' ? "الهجرة من ERP إلى Odoo" : "ERP to Odoo Migration Guide"}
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
                <span className="text-sm">2026-01-03</span>
              </div>
              <div className="flex items-center gap-2 text-neutral-600">
                <Clock className="w-4 h-4" />
                <span className="text-sm">{language === 'ar' ? '15 دقيقة قراءة' : '15 min read'}</span>
              </div>
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {language === 'ar' ? 'الهجرة والتحول' : 'Migration & Transformation'}
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6 leading-tight">
              {language === 'ar'
                ? "الهجرة من ERP إلى Odoo: دليل خطوة بخطوة للشركات السعودية"
                : "ERP to Odoo Migration: A Step by Step Guide for Saudi Companies"}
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
                <PopoverContent className="w-56 p-2" align="end">
                  <div className="grid gap-1">
                    <Button variant="ghost" size="sm" className="justify-start gap-2" onClick={handleCopyLink}>
                      <Copy className="w-4 h-4" />
                      {copied 
                        ? (language === 'ar' ? 'تم النسخ!' : 'Copied!')
                        : (language === 'ar' ? 'نسخ الرابط' : 'Copy link')}
                    </Button>
                    <Button variant="ghost" size="sm" className="justify-start gap-2" onClick={shareViaEmail}>
                      <Mail className="w-4 h-4" />
                      {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                    </Button>
                    <Button variant="ghost" size="sm" className="justify-start gap-2" onClick={shareViaLinkedIn}>
                      <Linkedin className="w-4 h-4" />
                      LinkedIn
                    </Button>
                    <Button variant="ghost" size="sm" className="justify-start gap-2" onClick={shareViaWhatsApp}>
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <article className="bg-neutral-50 py-12">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="prose prose-lg max-w-none">

              {/* Introduction */}
              <p className="text-xl text-neutral-700 leading-relaxed mb-8">
                {language === 'ar'
                  ? "تصل العديد من الشركات السعودية إلى نقطة يبدأ فيها نظام ERP الحالي في إبطائها. تستغرق التقارير وقتاً طويلاً، وتكون التكاملات محدودة، وتصبح الترقيات مكلفة أو محفوفة بالمخاطر."
                  : "Many Saudi companies reach a point where their existing ERP system starts slowing them down. Reports take too long, integrations are limited, and upgrades become expensive or risky."}
              </p>
              
              <p className="text-lg text-neutral-700 leading-relaxed mb-8">
                {language === 'ar'
                  ? "الهجرة إلى Odoo ليست مجرد خطوة تقنية؛ إنها تحول للأعمال يؤثر على التمويل والعمليات والامتثال واتخاذ القرار. عندما تتم بشكل صحيح، تحسن الهجرة الكفاءة والرؤية."
                  : "Migrating to Odoo is not just a technical move. It is a business transformation that affects finance, operations, compliance, and decision making. When done properly, migration improves efficiency and visibility."}
              </p>

              {/* What Is ERP to Odoo Migration */}
              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6">
                {language === 'ar' ? "ما هي الهجرة من ERP إلى Odoo؟" : "What Is ERP to Odoo Migration?"}
              </h2>

              <p className="text-lg text-neutral-700 leading-relaxed mb-6">
                {language === 'ar'
                  ? "هي عملية نقل البيانات والعمليات وسير العمل التشغيلي من نظام ERP الحالي إلى Odoo. يتضمن ذلك الهجرة من أنظمة ERP القديمة، الأنظمة المخصصة، أو البرمجيات المحاسبية المحدودة."
                  : "ERP to Odoo migration is the process of moving data, processes, and operational workflows from an existing ERP system into Odoo. This may involve migrating from legacy on-premise ERPs, industry specific ERPs, or accounting focused software."}
              </p>

              {/* Why Saudi Companies Are Migrating */}
              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6">
                {language === 'ar' ? "لماذا تهاجر الشركات السعودية إلى Odoo" : "Why Saudi Companies Are Migrating to Odoo"}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <Card className="bg-white border-l-4 border-l-primary">
                  <CardContent className="p-4 flex items-center gap-3">
                    <Zap className="w-5 h-5 text-primary" />
                    <span className="font-medium">{language === 'ar' ? "تكلفة ملكية أقل على المدى الطويل" : "Lower long term ownership cost"}</span>
                  </CardContent>
                </Card>
                <Card className="bg-white border-l-4 border-l-primary">
                  <CardContent className="p-4 flex items-center gap-3">
                    <Settings className="w-5 h-5 text-primary" />
                    <span className="font-medium">{language === 'ar' ? "تهيئة مرنة" : "Flexible configuration"}</span>
                  </CardContent>
                </Card>
                <Card className="bg-white border-l-4 border-l-primary">
                  <CardContent className="p-4 flex items-center gap-3">
                    <FileCheck className="w-5 h-5 text-primary" />
                    <span className="font-medium">{language === 'ar' ? "دعم كامل لـ VAT و ZATCA" : "Support for VAT and ZATCA compliance"}</span>
                  </CardContent>
                </Card>
                <Card className="bg-white border-l-4 border-l-primary">
                  <CardContent className="p-4 flex items-center gap-3">
                    <ArrowRight className="w-5 h-5 text-primary" />
                    <span className="font-medium">{language === 'ar' ? "قابلية التوسع للنمو" : "Scalability for growing operations"}</span>
                  </CardContent>
                </Card>
              </div>

              {/* Roadmap Infographic */}
              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6 flex items-center gap-3">
                <Map className="w-6 h-6 text-primary" />
                {language === 'ar' ? "خارطة طريق الهجرة: رحلة منظمة" : "Migration Roadmap: A Structured Journey"}
              </h2>

              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer hover:opacity-90 transition-opacity my-8">
                    <img 
                      src={roadmapPath} 
                      alt={language === 'ar' ? "خارطة طريق الهجرة من ERP إلى Odoo" : "ERP to Odoo Migration Roadmap"}
                      className="w-full rounded-xl shadow-lg"
                      loading="lazy"
                    />
                    <p className="text-center text-sm text-neutral-500 mt-2">
                      {language === 'ar' ? "انقر للتكبير" : "Click to enlarge"}
                    </p>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-5xl">
                  <img 
                    src={roadmapPath} 
                    alt={language === 'ar' ? "خارطة طريق الهجرة من ERP إلى Odoo" : "ERP to Odoo Migration Roadmap"}
                    className="w-full"
                  />
                </DialogContent>
              </Dialog>

              {/* Steps Detail */}
              <div className="space-y-6 mb-12">
                {migrationSteps.map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-lg">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-neutral-900 mb-2">{step.title}</h3>
                      <p className="text-neutral-700 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Comparison Infographic */}
              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6 flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-primary" />
                {language === 'ar' ? "فخ الهجرة المتسرعة مقابل المسار المنظم" : "The Rushed Trap vs. Structured Path"}
              </h2>

              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer hover:opacity-90 transition-opacity my-8">
                    <img 
                      src={comparisonPath} 
                      alt={language === 'ar' ? "مقارنة بين الهجرة المتسرعة والمنظمة" : "Rushed vs Structured Migration Comparison"}
                      className="w-full rounded-xl shadow-lg"
                      loading="lazy"
                    />
                    <p className="text-center text-sm text-neutral-500 mt-2">
                      {language === 'ar' ? "انقر للتكبير" : "Click to enlarge"}
                    </p>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-5xl">
                  <img 
                    src={comparisonPath} 
                    alt={language === 'ar' ? "مقارنة بين الهجرة المتسرعة والمنظمة" : "Rushed vs Structured Migration Comparison"}
                    className="w-full"
                  />
                </DialogContent>
              </Dialog>

              {/* Accurates Approach */}
              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6">
                {language === 'ar' ? "كيف تتعامل Accurates مع هجرة Odoo" : "How Accurates Approaches Odoo Migration"}
              </h2>

              <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 mb-8">
                <CardContent className="p-6">
                  <p className="text-lg text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "في Accurates، يتم التعامل مع هجرة ERP إلى Odoo كمشروع عمل منظم، وليس مجرد مهمة تقنية."
                      : "At Accurates, ERP to Odoo migration is handled as a structured business project, not just a technical task."}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      <span>{language === 'ar' ? "وضوح العمليات" : "Process clarity"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      <span>{language === 'ar' ? "بيانات نظيفة ودقيقة" : "Clean and accurate data"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      <span>{language === 'ar' ? "جاهزية الامتثال" : "Compliance readiness"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      <span>{language === 'ar' ? "ثقة المستخدمين" : "User confidence"}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* When is the right time? */}
              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6">
                {language === 'ar' ? "متى يكون الوقت المناسب للهجرة؟" : "When Is the Right Time to Migrate?"}
              </h2>

              <p className="text-lg text-neutral-700 leading-relaxed mb-6">
                {language === 'ar' ? "الهجرة عادة ما تكون القرار الصحيح عندما:" : "Migration is usually the right decision when:"}
              </p>
              <ul className="list-disc list-inside space-y-2 text-neutral-700 mb-8">
                <li>{language === 'ar' ? "ترقيات ERP الحالية مكلفة أو محفوفة بالمخاطر" : "Current ERP upgrades are expensive or risky"}</li>
                <li>{language === 'ar' ? "تفتقر التقارير إلى الوضوح" : "Reporting lacks clarity"}</li>
                <li>{language === 'ar' ? "تزايد العمليات اليدوية والحلول المؤقتة" : "Manual workarounds are increasing"}</li>
                <li>{language === 'ar' ? "نمو متطلبات الامتثال" : "Compliance requirements are growing"}</li>
                <li>{language === 'ar' ? "حجم العمل تجاوز قدرات النظام" : "Business scale has outgrown the system"}</li>
              </ul>

              {/* Final Thought */}
              <div className="bg-primary rounded-xl p-8 text-white mt-12 shadow-lg">
                <h2 className="text-2xl font-bold mb-4">
                  {language === 'ar' ? "كلمة أخيرة" : "Final Thought"}
                </h2>
                <p className="text-lg leading-relaxed font-medium">
                  {language === 'ar'
                    ? "الهجرة من ERP إلى Odoo هي فرصة لتصحيح قيود النظام السابقة وبناء أساس تشغيلي أقوى. للشركات السعودية، يعتمد النجاح على التخطيط المنظم والبيانات النظيفة والتنفيذ الواقعي."
                    : "ERP to Odoo migration is a chance to correct past system limitations and build a stronger operational foundation. For Saudi companies, success depends on structured planning, clean data, and realistic execution."}
                </p>
              </div>

            </div>
          </div>
        </article>

        {/* CTA Section */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">
              {language === 'ar'
                ? "هل تفكر في الانتقال إلى Odoo؟"
                : "Considering a Move to Odoo?"}
            </h2>
            <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
              {language === 'ar'
                ? "دع فريق Accurates يقود هجرة نظامك بفعالية وأمان. نضمن لك انتقالاً سلساً لبياناتك وعملياتك."
                : "Let the Accurates team lead your system migration effectively and safely. We ensure a smooth transition of your data and processes."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="gap-2">
                  {language === 'ar' ? "احصل على استشارة مجانية" : "Get a Free Consultation"}
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/services/odoo-migration">
                <Button size="lg" variant="outline" className="gap-2">
                  {language === 'ar' ? "خدمات الهجرة" : "Migration Services"}
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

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
  CheckCircle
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
import bannerPath from "@assets/Rig_Management_System_for_Oil_and_Gas_Operations_Features,_Ben_1765737938077.png";
import thumbnailPath from "@assets/Rig_Management_System_for_Oil_and_Gas_Operations_Features,_Ben_1765737938077.png";
import operationalFlowPath from "@assets/Rig_Management_Operation_Workflow_1765737922040.png";
import fivePillarsPath from "@assets/5_Pillars_of_Modern_Rig_Mangement_1765737922041.png";
import genericVsCustomPath from "@assets/Generic_vs_Custom_Rig_Management_1765737922042.png";

export default function RigManagementSystemBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "نظام إدارة الحفارات: نظام شامل لعمليات النفط والغاز"
    : "Rig Management System for Oil and Gas Operations: Features, Benefits and Real Use Cases";
  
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
      ? "نظام إدارة الحفارات الشامل: دليل لتتبع وإدارة عمليات الحفر والصيانة والسلامة. حلول Accurates المخصصة للنفط والغاز."
      : "Comprehensive rig management system: A guide to managing drilling operations, maintenance, and safety. Accurates custom solutions for oil and gas.",
    "image": bannerPath,
    "author": {
      "@type": "Person",
      "name": "Abin CI",
      "jobTitle": language === 'ar'
        ? "متخصص تطبيقات الويب المخصصة / استشاري Odoo الوظيفي"
        : "Custom Web App Specialist / Odoo Implementation Functional Consultant",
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
    "datePublished": "2025-12-14",
    "dateModified": "2025-12-14"
  };

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "نظام إدارة الحفارات للنفط والغاز | Accurates"
          : "Rig Management System for Oil and Gas | Accurates"
        }
        description={language === 'ar'
          ? "نظام إدارة الحفارات الشامل: تتبع وصيانة ومراقبة السلامة. حلول Accurates للعمليات البحرية والبرية. الامتثال والكفاءة التشغيلية."
          : "Comprehensive rig management system: Track, maintain, and monitor safety. Accurates solutions for offshore and onshore operations. Compliance and operational efficiency."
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
            alt={language === 'ar' ? "نظام إدارة الحفارات" : "Rig Management System"}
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
                <span className="text-sm">2025-12-14</span>
              </div>
              <div className="flex items-center gap-2 text-neutral-600">
                <Clock className="w-4 h-4" />
                <span className="text-sm">{language === 'ar' ? '11 دقيقة قراءة' : '11 min read'}</span>
              </div>
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {language === 'ar' ? 'إدارة العمليات' : 'Operations Management'}
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6 leading-tight">
              {language === 'ar'
                ? "نظام إدارة الحفارات: الميزات والفوائد وحالات الاستخدام الفعلية"
                : "Rig Management System for Oil and Gas Operations: Features, Benefits and Real Use Cases"}
            </h1>

            <div className="flex justify-between items-center gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/50 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-neutral-900">Abin CI</p>
                  <p className="text-sm text-neutral-600">
                    {language === 'ar'
                      ? "متخصص تطبيقات الويب المخصصة"
                      : "Custom Web App Specialist"}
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
                    <button
                      onClick={shareViaEmail}
                      className="w-full flex items-center gap-3 p-2 hover:bg-neutral-100 rounded transition-colors"
                    >
                      <Mail className="w-4 h-4 text-primary" />
                      <span>{language === 'ar' ? 'مشاركة عبر البريد' : 'Share via Email'}</span>
                    </button>
                    <button
                      onClick={shareViaLinkedIn}
                      className="w-full flex items-center gap-3 p-2 hover:bg-neutral-100 rounded transition-colors"
                    >
                      <Linkedin className="w-4 h-4 text-primary" />
                      <span>{language === 'ar' ? 'مشاركة على LinkedIn' : 'Share on LinkedIn'}</span>
                    </button>
                    <button
                      onClick={shareViaWhatsApp}
                      className="w-full flex items-center gap-3 p-2 hover:bg-neutral-100 rounded transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-primary" />
                      <span>{language === 'ar' ? 'مشاركة على WhatsApp' : 'Share on WhatsApp'}</span>
                    </button>
                    <button
                      onClick={handleCopyLink}
                      className="w-full flex items-center gap-3 p-2 hover:bg-neutral-100 rounded transition-colors"
                    >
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
            {/* Table of Contents */}
            <Card className="bg-primary/5 border-primary/10 mb-12">
              <CardContent className="p-6">
                <h3 className="font-bold text-primary mb-4">
                  {language === 'ar' ? 'جدول المحتويات' : 'Table of Contents'}
                </h3>
                <ul className="space-y-2 text-sm">
                  {[
                    { en: 'What Is a Rig Management System?', ar: 'ما هو نظام إدارة الحفارات؟' },
                    { en: 'Why Manual Rig Management Creates Risk', ar: 'لماذا تخلق الإدارة اليدوية للحفارات مخاطر' },
                    { en: 'Key Features of Modern Systems', ar: 'الميزات الأساسية للأنظمة الحديثة' },
                    { en: 'Operational Benefits', ar: 'الفوائد التشغيلية' },
                    { en: 'Industry Use Cases', ar: 'حالات الاستخدام الصناعية' },
                    { en: 'Accurates Solutions', ar: 'حلول Accurates' },
                    { en: 'Custom vs Generic Systems', ar: 'الأنظمة المخصصة مقابل الأنظمة العامة' },
                    { en: 'Saudi and GCC Operations', ar: 'العمليات السعودية والخليجية' }
                  ].map((item) => (
                    <li key={item.en} className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <a href={`#${item.en.toLowerCase().replace(/\s+/g, '-')}`} className="text-primary hover:underline">
                        {language === 'ar' ? item.ar : item.en}
                      </a>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Introduction */}
            <div className="prose prose-neutral max-w-none mb-12">
              <p className="text-lg leading-relaxed text-neutral-700">
                {language === 'ar'
                  ? "إدارة الحفارات تمثل أحد أعقد التحديات التشغيلية في صناعة النفط والغاز. تتضمن الحفارات معدات ثقيلة وتتطلب معايير سلامة صارمة وفرق متعددة وضغوط تشغيلية مستمرة. عندما تكون بيانات الحفارات موزعة عبر جداول البيانات والسجلات الورقية والأنظمة المنفصلة، تزداد المخاطر بسرعة."
                  : "Managing drilling rigs is one of the most complex operational challenges in the oil and gas industry. Rigs involve heavy equipment, strict safety requirements, multiple teams, and constant operational pressure. When rig data is scattered across spreadsheets, paper logs, and disconnected systems, risks increase quickly."
                }
              </p>
            </div>

            {/* Section 1 */}
            <div id="what-is-a-rig-management-system" className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'ما هو نظام إدارة الحفارات؟' : 'What Is a Rig Management System?'}
              </h2>
              <Card className="bg-blue-50 border-blue-100 mb-6">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "نظام إدارة الحفارات هو منصة رقمية تُستخدم لإدارة عمليات الحفر والمعدات والفحوصات والصيانة والتقارير من نظام مركزي واحد."
                      : "A rig management system is a digital platform used to manage drilling rig operations, equipment, inspections, maintenance, and reporting from a central system."
                    }
                  </p>
                  <ul className="space-y-2">
                    {[
                      { en: 'Track rig assets and equipment', ar: 'تتبع أصول ومعدات الحفارات' },
                      { en: 'Monitor inspections and maintenance', ar: 'مراقبة الفحوصات والصيانة' },
                      { en: 'Record operational activities', ar: 'تسجيل الأنشطة التشغيلية' },
                      { en: 'Maintain safety and compliance records', ar: 'الحفاظ على سجلات السلامة والامتثال' },
                      { en: 'Generate reports for management and audits', ar: 'إنشاء تقارير للإدارة والتدقيق' }
                    ].map((item) => (
                      <li key={item.en} className="flex items-start gap-2 text-neutral-700">
                        <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span>{language === 'ar' ? item.ar : item.en}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Section 2 */}
            <div id="why-manual-rig-management-creates-risk" className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'لماذا تخلق الإدارة اليدوية للحفارات مخاطر' : 'Why Manual Rig Management Creates Operational Risk'}
              </h2>
              <Card className="bg-red-50 border-red-100 mb-6">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "العديد من عمليات الحفر لا تزال تعتمد على جداول البيانات والقوائم الورقية والأدوات المنفصلة. بينما قد يعمل هذا في الإعدادات الصغيرة، إلا أنه ينشئ مشاكل خطيرة في الحجم الكبير."
                      : "Many drilling operations still rely on spreadsheets, paper checklists, and disconnected tools. While this may work in small setups, it creates serious issues at scale."
                    }
                  </p>
                  <ul className="space-y-2">
                    {[
                      { en: 'Missed inspections and maintenance tasks', ar: 'تفويت الفحوصات والمهام الصيانية' },
                      { en: 'Incomplete or inconsistent rig records', ar: 'سجلات الحفارات غير الكاملة أو غير المتسقة' },
                      { en: 'Delayed reporting from rig sites', ar: 'تأخر التقارير من مواقع الحفر' },
                      { en: 'Limited visibility for management', ar: 'رؤية محدودة للإدارة' },
                      { en: 'Increased safety and compliance risks', ar: 'زيادة مخاطر السلامة والامتثال' }
                    ].map((item) => (
                      <li key={item.en} className="flex items-start gap-2 text-neutral-700">
                        <span className="text-red-600 text-xl">×</span>
                        <span>{language === 'ar' ? item.ar : item.en}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Infographic 1 - Five Pillars */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'الميزات الأساسية للأنظمة الحديثة' : 'Key Features of Modern Rig Management Systems'}
              </h2>
              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-colors">
                    <img 
                      src={fivePillarsPath}
                      alt={language === 'ar' ? 'أركان إدارة الحفارات' : 'Five Pillars of Rig Management'}
                      className="w-full h-auto"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh]">
                  <img 
                    src={fivePillarsPath}
                    alt={language === 'ar' ? 'أركان إدارة الحفارات' : 'Five Pillars of Rig Management'}
                    className="w-full h-auto"
                    decoding="async"
                  />
                </DialogContent>
              </Dialog>
            </div>

            {/* Section 3 - Operational Benefits */}
            <div id="operational-benefits" className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'الفوائد التشغيلية' : 'Rig Management System for Drilling Operations'}
              </h2>
              <Card className="bg-green-50 border-green-100 mb-6">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "نظام إدارة الحفارات يدعم الأنشطة اليومية للحفر من خلال تحسين التنسيق بين فرق الميدان والإدارة."
                      : "A drilling rig management system supports daily drilling activities by improving coordination between field teams and management."
                    }
                  </p>
                  <ul className="space-y-2">
                    {[
                      { en: 'Clear visibility into rig status', ar: 'وضوح الرؤية إلى حالة الحفارة' },
                      { en: 'Faster issue identification', ar: 'تحديد المشاكل بشكل أسرع' },
                      { en: 'Better communication between teams', ar: 'تحسين التواصل بين الفريق' },
                      { en: 'Reduced downtime', ar: 'تقليل وقت التوقف' },
                      { en: 'Improved safety compliance', ar: 'تحسين الامتثال للسلامة' }
                    ].map((item) => (
                      <li key={item.en} className="flex items-start gap-2 text-neutral-700">
                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{language === 'ar' ? item.ar : item.en}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Infographic 2 - Operational Flow */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'دورة العمل التشغيلية' : 'Operational Workflow'}
              </h2>
              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-colors">
                    <img 
                      src={operationalFlowPath}
                      alt={language === 'ar' ? 'دورة العمل التشغيلية' : 'Operational Workflow'}
                      className="w-full h-auto"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh]">
                  <img 
                    src={operationalFlowPath}
                    alt={language === 'ar' ? 'دورة العمل التشغيلية' : 'Operational Workflow'}
                    className="w-full h-auto"
                    decoding="async"
                  />
                </DialogContent>
              </Dialog>
            </div>

            {/* Section 4 - Industry Use Cases */}
            <div id="industry-use-cases" className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'حالات الاستخدام الصناعية' : 'Industry Use Cases for Rig Management Software'}
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="bg-blue-50 border-blue-100">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-neutral-900 mb-3">
                      {language === 'ar' ? 'عمليات الحفر البحرية' : 'Offshore Rig Operations'}
                    </h3>
                    <p className="text-neutral-700 text-sm">
                      {language === 'ar'
                        ? "تتطلب الحفارات البحرية ضوابط سلامة صارمة والإبلاغ الدقيق. تساعد أنظمة إدارة الحفارات الرقمية الفريق على الحفاظ على الامتثال أثناء العمل في بيئات عالية المخاطر."
                        : "Offshore rigs require strict safety controls and accurate reporting. Digital rig management systems help teams maintain compliance while operating in high-risk environments."
                      }
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-green-50 border-green-100">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-neutral-900 mb-3">
                      {language === 'ar' ? 'مواقع الحفر البرية' : 'Onshore Drilling Sites'}
                    </h3>
                    <p className="text-neutral-700 text-sm">
                      {language === 'ar'
                        ? "تستفيد العمليات البرية من تحسين جدولة الصيانة وتتبع الفحوصات وإدارة الأصول عبر حفارات ومواقع متعددة."
                        : "Onshore operations benefit from improved maintenance scheduling, inspection tracking, and asset management across multiple rigs and locations."
                      }
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-primary/5 border-primary/10">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-neutral-900 mb-3">
                      {language === 'ar' ? 'شركات خدمات النفط والغاز' : 'Oil & Gas Service Companies'}
                    </h3>
                    <p className="text-neutral-700 text-sm">
                      {language === 'ar'
                        ? "تستخدم مقدمو الخدمات برنامج إدارة الحفارات لإدارة حفارات العملاء والفحوصات والسجلات التشغيلية بطريقة متسقة وقابلة للتدقيق."
                        : "Service providers use rig management software to manage client rigs, inspections, and operational records in a consistent and auditable manner."
                      }
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Section 5 - Accurates Solution */}
            <div id="accurates-solution" className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'حل Accurates لإدارة الحفارات' : 'Accurates Rig Management System for Oil and Gas Enterprises'}
              </h2>
              <Card className="bg-primary/5 border-primary/10 mb-6">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "تُبني أنظمة إدارة الحفارات المخصصة من Accurates لتلبية الاحتياجات التشغيلية الحقيقية لشركات النفط والغاز. البرنامج العام غالباً ما يفتقر إلى المرونة، خاصة عندما تتسع العمليات عبر حفارات ومواقع متعددة."
                      : "Accurates builds custom rig management systems designed for the real operational needs of oil and gas companies. Generic rig management software often lacks flexibility, especially when operations scale across multiple rigs and locations."
                    }
                  </p>
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "الأنظمة الثابتة والتكاملات المحدودة تجعل من الصعب تكييف الأنظمة مع عمليات الحفر الحقيقية."
                      : "Fixed workflows and limited integrations make it difficult to adapt systems to real-world drilling operations."
                    }
                  </p>
                  <p className="font-semibold text-neutral-900 mb-4">
                    {language === 'ar' ? 'نظام Accurates لإدارة الحفارات يوفر:' : 'The Accurates Rig Management System provides:'}
                  </p>
                  <ul className="space-y-2">
                    {[
                      { en: 'Centralised rig and asset tracking', ar: 'تتبع مركزي للحفارات والأصول' },
                      { en: 'Digital inspection and maintenance workflows', ar: 'سير عمل الفحص والصيانة الرقمية' },
                      { en: 'Safety and compliance record management', ar: 'إدارة سجلات السلامة والامتثال' },
                      { en: 'Real-time operational visibility', ar: 'رؤية تشغيلية فورية' },
                      { en: 'Integration with existing enterprise systems', ar: 'التكامل مع الأنظمة المؤسسية الموجودة' }
                    ].map((item) => (
                      <li key={item.en} className="flex items-start gap-2 text-neutral-700">
                        <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span>{language === 'ar' ? item.ar : item.en}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Infographic 3 - Generic vs Custom */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'الخيار الاستراتيجي: الأنظمة العامة مقابل المخصصة' : 'Generic vs Custom Rig Management Systems'}
              </h2>
              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-colors">
                    <img 
                      src={genericVsCustomPath}
                      alt={language === 'ar' ? 'الأنظمة العامة مقابل المخصصة' : 'Generic vs Custom Systems'}
                      className="w-full h-auto"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh]">
                  <img 
                    src={genericVsCustomPath}
                    alt={language === 'ar' ? 'الأنظمة العامة مقابل المخصصة' : 'Generic vs Custom Systems'}
                    className="w-full h-auto"
                    decoding="async"
                  />
                </DialogContent>
              </Dialog>
            </div>

            {/* Section 6 - Saudi and GCC Operations */}
            <div id="saudi-gcc-operations" className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'عمليات النفط والغاز السعودية والخليجية' : 'Rig Management Systems for Saudi and GCC Oil and Gas Operations'}
              </h2>
              <Card className="bg-green-50 border-green-100">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "تعمل عمليات النفط والغاز في المملكة العربية السعودية والخليج تحت بيئات سلامة وتنظيمية صارمة. إدارة حفارات متعددة عبر مناطق جغرافية واسعة تتطلب تحكماً تشغيلياً قوياً."
                      : "Oil and gas operations in Saudi Arabia and the GCC operate under strict safety and regulatory environments. Managing multiple rigs across large geographic areas requires strong operational control."
                    }
                  </p>
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar' ? 'الأنظمة المخصصة المبنية رقمياً توفر:' : 'Custom-built rig management systems support:'}
                  </p>
                  <ul className="space-y-2">
                    {[
                      { en: 'Regional compliance requirements', ar: 'متطلبات الامتثال الإقليمية' },
                      { en: 'Multi-rig operations', ar: 'عمليات حفارات متعددة' },
                      { en: 'Secure data management', ar: 'إدارة البيانات الآمنة' },
                      { en: 'Long-term operational reporting', ar: 'الإبلاغ التشغيلي طويل الأجل' }
                    ].map((item) => (
                      <li key={item.en} className="flex items-start gap-2 text-neutral-700">
                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{language === 'ar' ? item.ar : item.en}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Conclusion */}
            <div className="bg-primary/5 border-l-4 border-primary p-8 rounded-lg mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">
                {language === 'ar' ? 'الخلاصة: بناء عمليات حفر أكثر أماناً وكفاءة' : 'Conclusion: Building Safer and More Efficient Rig Operations'}
              </h2>
              <p className="text-neutral-700 mb-4">
                {language === 'ar'
                  ? "نظام إدارة الحفارات هو منصة تشغيلية حرجة لشركات النفط والغاز. يحسن الإشراف على السلامة والتحكم في الصيانة والرؤية التشغيلية عبر عمليات الحفر."
                  : "A rig management system is a critical operational platform for oil and gas companies. It improves safety oversight, maintenance control, and operational visibility across drilling operations."
                }
              </p>
              <p className="text-neutral-700">
                {language === 'ar'
                  ? "بالانتقال من العمليات اليدوية واعتماد نظام إدارة حفارات رقمي منظم، يمكن للمنظمات تقليل المخاطر وتحسين الكفاءة والحفاظ على الامتثال. بالنسبة لمؤسسات النفط والغاز التي تحتاج إلى المرونة والقابلية للتوسع والتحكم التشغيلي الحقيقي، تقدم Accurates حلول إدارة حفارات موثوقة وجاهزة للمستقبل."
                  : "By moving away from manual processes and adopting a structured digital rig management system, organisations can reduce risk, improve efficiency, and maintain compliance. For oil and gas enterprises that need flexibility, scalability, and real operational control, Accurates rig management systems provide a reliable and future-ready solution."
                }
              </p>
            </div>

            {/* CTAs */}
            <div className="grid md:grid-cols-2 gap-6">
              <Link href={language === 'ar' ? '/ar/custom-web-apps/rig-management-system' : '/custom-web-apps/rig-management-system'}>
                <Button className="w-full bg-primary hover:bg-primary/90 text-white h-12 text-base">
                  {language === 'ar' ? 'استكشاف الحل' : 'Explore Solution'}
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                <Button variant="outline" className="w-full h-12 text-base">
                  {language === 'ar' ? 'اتصل بنا' : 'Contact Us'}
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

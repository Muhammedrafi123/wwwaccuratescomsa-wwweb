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
import bannerPath from "@assets/Freight_Forwarding_System_How_Logistics_Companies_Gain_Control_1765738177847.png";
import thumbnailPath from "@assets/Freight_Forwarding_System_How_Logistics_Companies_Gain_Control_1765738209920.png";
import commandCenterPath from "@assets/Logistics_Command_Center_in_Freight_Forwarding_System_1765738228001.png";
import genericVsCustomPath from "@assets/Generic_vs_Custom_Freight_Mangement_1765738228002.png";
import chaosVsControlPath from "@assets/Chaos_vs_Control_in_Freight_Forwarding_1765738228002.png";

export default function FreightForwardingSystemBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "نظام الشحن والخدمات اللوجستية: كيف تكتسب شركات الخدمات اللوجستية التحكم والرؤية والكفاءة"
    : "Freight Forwarding System: How Logistics Companies Gain Control, Visibility and Efficiency";
  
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
      ? "نظام الشحن والخدمات اللوجستية الشامل: دليل لإدارة عمليات الشحن والتتبع والامتثال. حلول Accurates المخصصة للخدمات اللوجستية."
      : "Comprehensive freight forwarding system: A guide to managing shipments, tracking, and compliance. Accurates custom solutions for logistics operations.",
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
          ? "نظام الشحن والخدمات اللوجستية | Accurates"
          : "Freight Forwarding System | Accurates"
        }
        description={language === 'ar'
          ? "نظام شحن وخدمات لوجستية شامل: إدارة الشحنات والتتبع والامتثال. حلول Accurates للشركات اللوجستية. التحكم والكفاءة التشغيلية."
          : "Comprehensive freight forwarding system: Manage shipments, tracking, and compliance. Accurates solutions for logistics companies. Control and operational efficiency."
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
            alt={language === 'ar' ? "نظام الشحن والخدمات اللوجستية" : "Freight Forwarding System"}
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
                <span className="text-sm">{language === 'ar' ? '10 دقائق قراءة' : '10 min read'}</span>
              </div>
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {language === 'ar' ? 'الخدمات اللوجستية' : 'Logistics'}
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6 leading-tight">
              {language === 'ar'
                ? "نظام الشحن والخدمات اللوجستية: كيف تكتسب الكفاءة والرؤية والتحكم"
                : "Freight Forwarding System: How Logistics Companies Gain Control, Visibility and Efficiency"}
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
                    { en: 'What Is a Freight Forwarding System?', ar: 'ما هو نظام الشحن والخدمات اللوجستية؟' },
                    { en: 'Why Manual Operations Fail', ar: 'لماذا تفشل العمليات اليدوية' },
                    { en: 'Key Features Required', ar: 'الميزات الأساسية المطلوبة' },
                    { en: 'Freight Forwarding Workflow', ar: 'سير عمل الشحن والخدمات اللوجستية' },
                    { en: 'Use Cases', ar: 'حالات الاستخدام' },
                    { en: 'Accurates Solution', ar: 'حل Accurates' },
                    { en: 'Generic vs Custom Systems', ar: 'الأنظمة العامة مقابل المخصصة' },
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
                  ? "الشحن والخدمات اللوجستية هي عملية ثقيلة على التنسيق. تتضمن كل شحنة عدة أطراف ووثائق وجداول زمنية ومتطلبات امتثال. عندما تُدار هذه العمليات عبر رسائل البريد الإلكتروني والجداول الحسابية والأدوات المنفصلة، يصبح من الصعب تجنب الأخطاء والتأخيرات."
                  : "Freight forwarding is a coordination-heavy business. Every shipment involves multiple parties, documents, timelines, and compliance requirements. When these processes are handled through emails, spreadsheets, and disconnected tools, errors and delays become difficult to avoid."
                }
              </p>
            </div>

            {/* Section 1 */}
            <div id="what-is-a-freight-forwarding-system" className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'ما هو نظام الشحن والخدمات اللوجستية؟' : 'What Is a Freight Forwarding System?'}
              </h2>
              <Card className="bg-blue-50 border-blue-100 mb-6">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "نظام الشحن والخدمات اللوجستية هو منصة رقمية تُستخدم لإدارة عمليات الشحن من البداية إلى النهاية. يدعم تخطيط الشحنات والتتبع والتوثيق والتنسيق بين الفريق الداخلي والشركاء الخارجيين."
                      : "A freight forwarding system is a digital platform used to manage end-to-end freight operations. It supports shipment planning, tracking, documentation, and coordination between internal teams and external partners."
                    }
                  </p>
                  <ul className="space-y-2">
                    {[
                      { en: 'Track shipments from origin to destination', ar: 'تتبع الشحنات من المصدر إلى الوجهة' },
                      { en: 'Manage freight forwarding workflows', ar: 'إدارة سير عمل الشحن والخدمات اللوجستية' },
                      { en: 'Handle export and import documentation', ar: 'التعامل مع الوثائق الخاصة بالتصدير والاستيراد' },
                      { en: 'Monitor shipment status and exceptions', ar: 'مراقبة حالة الشحنة والاستثناءات' },
                      { en: 'Maintain a clear operational record', ar: 'الحفاظ على سجل تشغيلي واضح' }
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
            <div id="why-manual-operations-fail" className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'لماذا تفشل العمليات اليدوية' : 'Why Manual Freight Forwarding Operations Fail at Scale'}
              </h2>
              <Card className="bg-red-50 border-red-100 mb-6">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "تبدأ العديد من شركات الخدمات اللوجستية بأدوات أساسية لإدارة عمليات الشحن. مع زيادة حجم الشحنات، ينشئ هذا النهج ضغوط تشغيلية."
                      : "Many logistics companies start with basic tools to manage freight operations. As shipment volumes grow, this approach creates operational pressure."
                    }
                  </p>
                  <ul className="space-y-2">
                    {[
                      { en: 'Limited visibility into shipment status', ar: 'رؤية محدودة لحالة الشحنة' },
                      { en: 'Errors in export and import documentation', ar: 'أخطاء في الوثائق المتعلقة بالتصدير والاستيراد' },
                      { en: 'Delayed updates between teams', ar: 'تأخر التحديثات بين الفريق' },
                      { en: 'Difficulty tracking multiple shipments', ar: 'صعوبة تتبع الشحنات المتعددة' },
                      { en: 'Lack of central operational reporting', ar: 'غياب التقارير التشغيلية المركزية' }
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

            {/* Infographic 1 - Command Center */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'ميزات نظام الشحن والخدمات اللوجستية' : 'Key Features of a Freight Forwarding System'}
              </h2>
              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-colors">
                    <img 
                      src={commandCenterPath}
                      alt={language === 'ar' ? 'مركز القيادة اللوجستي' : 'Logistics Command Center'}
                      className="w-full h-auto"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh]">
                  <img 
                    src={commandCenterPath}
                    alt={language === 'ar' ? 'مركز القيادة اللوجستي' : 'Logistics Command Center'}
                    className="w-full h-auto"
                    decoding="async"
                  />
                </DialogContent>
              </Dialog>
            </div>

            {/* Section 3 - Workflow */}
            <div id="freight-forwarding-workflow" className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'سير عمل الشحن والخدمات اللوجستية' : 'Freight Forwarding Workflow Explained'}
              </h2>
              <Card className="bg-green-50 border-green-100">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "يساعد فهم سير عمل الشحن والخدمات اللوجستية على توضيح قيمة النظام الرقمي. يتضمن سير العمل النموذجي:"
                      : "Understanding the freight forwarding workflow helps clarify the value of a digital system. A typical workflow includes:"
                    }
                  </p>
                  <ul className="space-y-2">
                    {[
                      { en: 'Shipment booking and planning', ar: 'حجز وتخطيط الشحنات' },
                      { en: 'Carrier coordination', ar: 'تنسيق شركات النقل' },
                      { en: 'Documentation preparation', ar: 'تحضير الوثائق' },
                      { en: 'Shipment tracking and updates', ar: 'تتبع الشحنات والتحديثات' },
                      { en: 'Delivery and confirmation', ar: 'التسليم والتأكيد' }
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

            {/* Infographic 2 - Generic vs Custom */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'الخيار الاستراتيجي: الأنظمة العامة مقابل المخصصة' : 'Generic vs Custom Freight Forwarding Systems'}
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

            {/* Section 4 - Accurates Solution */}
            <div id="accurates-solution" className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'حل Accurates للشحن والخدمات اللوجستية' : 'Accurates Freight Forwarding System for Logistics Operations'}
              </h2>
              <Card className="bg-primary/5 border-primary/10 mb-6">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "تبني Accurates أنظمة شحن وخدمات لوجستية مخصصة مصممة لاحتياجات الخدمات اللوجستية الفعلية. غالباً ما يفرض البرنامج العام على فرق الخدمات اللوجستية التكيف مع سير عمل ثابت وتكاملات محدودة."
                      : "Accurates builds custom freight forwarding systems designed for real-world logistics operations. Off-the-shelf freight forwarding software often forces logistics teams to adapt to fixed workflows and limited integrations."
                    }
                  </p>
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "مع نمو العمليات، تنشئ هذه القيود عدم كفاءات وفجوات في الرؤية."
                      : "As operations grow, these limitations create inefficiencies and visibility gaps."
                    }
                  </p>
                  <p className="font-semibold text-neutral-900 mb-4">
                    {language === 'ar' ? 'نظام Accurates للشحن والخدمات اللوجستية يوفر:' : 'The Accurates Freight Forwarding System provides:'}
                  </p>
                  <ul className="space-y-2">
                    {[
                      { en: 'Centralise shipment and freight data', ar: 'مركزة بيانات الشحن والخدمات اللوجستية' },
                      { en: 'Track shipments with clear operational visibility', ar: 'تتبع الشحنات برؤية تشغيلية واضحة' },
                      { en: 'Manage freight forwarding workflows effectively', ar: 'إدارة سير عمل الشحن والخدمات اللوجستية بكفاءة' },
                      { en: 'Organise export and import documentation', ar: 'تنظيم وثائق التصدير والاستيراد' },
                      { en: 'Gain accurate reporting for decision-making', ar: 'الحصول على تقارير دقيقة لاتخاذ القرارات' }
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

            {/* Infographic 3 - Chaos vs Control */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'التحول من الفوضى إلى التحكم' : 'The Chaos vs Control Transformation'}
              </h2>
              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-colors">
                    <img 
                      src={chaosVsControlPath}
                      alt={language === 'ar' ? 'الفوضى مقابل التحكم' : 'Chaos vs Control'}
                      className="w-full h-auto"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh]">
                  <img 
                    src={chaosVsControlPath}
                    alt={language === 'ar' ? 'الفوضى مقابل التحكم' : 'Chaos vs Control'}
                    className="w-full h-auto"
                    decoding="async"
                  />
                </DialogContent>
              </Dialog>
            </div>

            {/* Section 5 - Saudi and GCC */}
            <div id="saudi-gcc-operations" className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'أنظمة الشحن والخدمات اللوجستية السعودية والخليجية' : 'Freight Forwarding Systems for Saudi and GCC Logistics Companies'}
              </h2>
              <Card className="bg-green-50 border-green-100">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "تتضمن عمليات الخدمات اللوجستية في المملكة العربية السعودية والخليج لوائح إقليمية وعدة مسارات تجارية وأحجام شحنات عالية."
                      : "Logistics operations in Saudi Arabia and the GCC involve regional regulations, multiple trade routes, and high shipment volumes."
                    }
                  </p>
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar' ? 'الأنظمة المخصصة المبنية رقمياً تساعد في:' : 'Custom freight forwarding systems help address:'}
                  </p>
                  <ul className="space-y-2">
                    {[
                      { en: 'Regional compliance requirements', ar: 'متطلبات الامتثال الإقليمية' },
                      { en: 'Multi-country shipment coordination', ar: 'تنسيق شحنات متعددة الدول' },
                      { en: 'Secure document management', ar: 'إدارة المستندات الآمنة' },
                      { en: 'Operational visibility across locations', ar: 'الرؤية التشغيلية عبر المواقع' }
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
                {language === 'ar' ? 'الخلاصة: بناء عمليات شحن وخدمات لوجستية أكثر ذكاءً' : 'Conclusion: Building Smarter Freight Forwarding Operations'}
              </h2>
              <p className="text-neutral-700 mb-4">
                {language === 'ar'
                  ? "نظام الشحن والخدمات اللوجستية لم يعد اختياراً للعمليات اللوجستية المتنامية. إنه منصة تشغيلية حرجة تحسن الرؤية وتقلل الأخطاء وتدعم التنفيذ المتسق."
                  : "A freight forwarding system is no longer optional for growing logistics operations. It is a critical operational platform that improves visibility, reduces errors, and supports consistent execution."
                }
              </p>
              <p className="text-neutral-700">
                {language === 'ar'
                  ? "بالانتقال من العمليات اليدوية واعتماد نظام شحن وخدمات لوجستية رقمي منظم، يمكن لشركات الخدمات اللوجستية الحصول على تحكم أفضل في الشحنات والوثائق والعمليات. بالنسبة للمنظمات التي تحتاج إلى المرونة والقابلية للتوسع والوضوح التشغيلي، توفر Accurates حلول شحن وخدمات لوجستية موثوقة وجاهزة للمستقبل."
                  : "By moving away from manual processes and adopting a structured digital freight forwarding system, logistics companies can gain better control over shipments, documentation, and workflows. For organisations that need flexibility, scalability, and operational clarity, Accurates freight forwarding systems provide a reliable and future-ready solution."
                }
              </p>
            </div>

            {/* CTAs */}
            <div className="grid md:grid-cols-2 gap-6">
              <Link href={language === 'ar' ? '/ar/custom-web-apps/freight-forwarding' : '/custom-web-apps/freight-forwarding'}>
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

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
  Link2,
  Database,
  ShieldCheck,
  Zap,
  RefreshCw,
  Server,
  Globe,
  FileText,
  Truck,
  CreditCard,
  ShoppingCart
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
import bannerPath from "../assets/Odoo_API_Integration_Banner.png";
import integrationDiagramPath from "../assets/Fully_Integrated_Enterprise_Diagram.png";
import comparisonPath from "../assets/Manual_Entry_vs_API_Integration_Comparison.png";

export default function OdooAPIIntegrationBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "شرح تكامل Odoo API: ربط Odoo مع الأنظمة الأخرى"
    : "Odoo API Integration Explained: Connecting Odoo with Other Systems";
  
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
      ? "تعرف على تكامل Odoo API وكيفية ربط Odoo بأنظمة التجارة الإلكترونية والخدمات اللوجستية والبنوك وبوابات الامتثال في السعودية."
      : "Learn about Odoo API integration and how to connect Odoo with e-commerce, logistics, banking, and compliance systems in Saudi Arabia.",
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

  const useCases = [
    {
      useCase: language === 'ar' ? "مزامنة التجارة الإلكترونية" : "E-commerce sync",
      dataFlow: language === 'ar' ? "الطلبات، المخزون، العملاء" : "Orders, stock, customers",
      benefit: language === 'ar' ? "تنفيذ أسرع، أخطاء أقل" : "Faster fulfillment, fewer errors"
    },
    {
      useCase: language === 'ar' ? "اتصال بوابة الامتثال" : "Compliance portal connection",
      dataFlow: language === 'ar' ? "بيانات الفواتير" : "Invoice data",
      benefit: language === 'ar' ? "تقارير ضريبية دقيقة" : "Accurate tax reporting"
    },
    {
      useCase: language === 'ar' ? "تكامل الخدمات اللوجستية" : "Logistics integration",
      dataFlow: language === 'ar' ? "حالة الشحن" : "Shipment status",
      benefit: language === 'ar' ? "تتبع في الوقت الفعلي" : "Real-time tracking"
    },
    {
      useCase: language === 'ar' ? "تكامل نقاط البيع" : "POS integration",
      dataFlow: language === 'ar' ? "المبيعات والمخزون" : "Sales and inventory",
      benefit: language === 'ar' ? "تقارير موحدة" : "Unified reporting"
    },
    {
      useCase: language === 'ar' ? "اتصال البنوك" : "Banking connection",
      dataFlow: language === 'ar' ? "المعاملات وكشوف الحساب" : "Transactions and statements",
      benefit: language === 'ar' ? "تسوية فعالة" : "Efficient reconciliation"
    }
  ];

  const bestPractices = [
    {
      icon: <FileText className="w-6 h-6" />,
      title: language === 'ar' ? "فهم المتطلبات قبل البناء" : "Understand Requirements Before Building",
      description: language === 'ar' 
        ? "ابدأ بمراجعة تفصيلية لهياكل بيانات النظام المصدر، والحقول المستهدفة في Odoo، وتكرار التحديثات، ومتطلبات معالجة الأخطاء."
        : "Start with a detailed review of source system data structures, target fields in Odoo, update frequency, and error handling requirements."
    },
    {
      icon: <Server className="w-6 h-6" />,
      title: language === 'ar' ? "استخدم واجهات API القياسية حيثما أمكن" : "Use Standard APIs Where Possible",
      description: language === 'ar'
        ? "واجهات Odoo المدمجة مصممة لتكون مستقرة وآمنة. يجب بناء واجهات مخصصة فقط عندما لا تلبي القياسية المتطلبات."
        : "Odoo's built-in APIs are designed to be stable and secure. Custom APIs should only be built when standard ones cannot meet requirements."
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      title: language === 'ar' ? "البناء مع معالجة الأخطاء والتسجيل" : "Build with Error Handling and Logging",
      description: language === 'ar'
        ? "يجب ألا يفشل التكامل بصمت. عندما تفشل البيانات في المزامنة، يجب على النظام تسجيل المشكلة وإخطار المستخدمين المعنيين."
        : "Integration should not silently fail. When data fails to sync, the system should log the issue and notify relevant users or administrators."
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: language === 'ar' ? "تأمين التكامل الخاص بك" : "Secure Your Integration",
      description: language === 'ar'
        ? "يجب أن يكون الأمان أولوية. تتضمن الممارسات الجيدة اتصالات HTTPS، مفاتيح مصادقة API، قواعد التحكم في الوصول، والتدقيقات المنتظمة."
        : "Security must be a priority. Good practices include HTTPS connections, API authentication keys, access control rules, and regular audits."
    },
    {
      icon: <CheckCircle2 className="w-6 h-6" />,
      title: language === 'ar' ? "الاختبار مع سيناريوهات عمل حقيقية" : "Test With Real Business Scenarios",
      description: language === 'ar'
        ? "الاختبار مع بيانات وسيناريوهات حقيقية أمر بالغ الأهمية. العديد من التكاملات تعمل في بيئات الاختبار لكنها تفشل مع أنماط البيانات الحقيقية."
        : "Testing with real data and scenarios is crucial. Many integrations work in test environments but fail when real data patterns occur."
    }
  ];

  const businessBenefits = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: language === 'ar' ? "توفير الوقت" : "Save Time",
      description: language === 'ar'
        ? "إدخال البيانات اليدوي بطيء وعرضة للأخطاء. يقوم التكامل بأتمتة المهام الروتينية حتى تتمكن الفرق من التركيز على العمل ذي القيمة المضافة."
        : "Manual data entry is slow and error-prone. Integration automates routine tasks so teams can focus on value-adding work."
    },
    {
      icon: <CheckCircle2 className="w-8 h-8" />,
      title: language === 'ar' ? "تحسين الدقة" : "Improve Accuracy",
      description: language === 'ar'
        ? "تدفق البيانات التلقائي يعني أخطاء أقل وثقة أفضل في التقارير."
        : "Automatic data flow means fewer mistakes and better reporting confidence."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: language === 'ar' ? "تعزيز اتخاذ القرار" : "Enhance Decision Making",
      description: language === 'ar'
        ? "البيانات في الوقت الفعلي عبر الأنظمة توفر معلومات دقيقة للقرارات مثل الشراء واستراتيجية المبيعات والتمويل."
        : "Real-time data across systems gives accurate information for decisions such as purchasing, sales strategy, and finance."
    },
    {
      icon: <ArrowRight className="w-8 h-8" />,
      title: language === 'ar' ? "دعم النمو" : "Support Growth",
      description: language === 'ar'
        ? "الأنظمة المتكاملة تتوسع بشكل أفضل مع زيادة حجم المعاملات."
        : "Integrated systems scale better as transaction volumes increase."
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "شرح تكامل Odoo API: ربط Odoo مع الأنظمة الأخرى | Accurates"
          : "Odoo API Integration Explained: Connecting Odoo with Other Systems | Accurates"
        }
        description={language === 'ar'
          ? "تعرف على كيفية ربط Odoo بأنظمة التجارة الإلكترونية والخدمات اللوجستية والبنوك وبوابات الامتثال. دليل شامل لتكامل API للشركات السعودية."
          : "Learn how to connect Odoo with e-commerce, logistics, banking, and compliance systems. Comprehensive API integration guide for Saudi businesses."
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
            alt={language === 'ar' ? "شرح تكامل Odoo API" : "Odoo API Integration Explained"}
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
                <span className="text-sm">{language === 'ar' ? '12 دقيقة قراءة' : '12 min read'}</span>
              </div>
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {language === 'ar' ? 'التكامل والاتصال' : 'Integration & Connectivity'}
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6 leading-tight">
              {language === 'ar'
                ? "شرح تكامل Odoo API: ربط Odoo مع الأنظمة الأخرى"
                : "Odoo API Integration Explained: Connecting Odoo with Other Systems"}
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
                  ? "نادراً ما تعمل أنظمة الأعمال بمعزل عن بعضها. في المملكة العربية السعودية، غالباً ما تعتمد الشركات على تقنيات متعددة مثل منصات الخدمات اللوجستية وأنظمة البنوك وأدوات الامتثال وقنوات التجارة الإلكترونية."
                  : "Business systems rarely operate in isolation. In Saudi Arabia, companies often rely on multiple technologies such as logistics platforms, banking systems, compliance tools, and e-commerce channels."}
              </p>
              
              <p className="text-lg text-neutral-700 leading-relaxed mb-8">
                {language === 'ar'
                  ? "لجعل هذه الأنظمة تعمل معاً بسلاسة، يصبح تكامل Odoo API ضرورياً. عند تنفيذه بشكل صحيح، يربط تكامل API بين Odoo والأنظمة الخارجية بطريقة موثوقة وآمنة وقابلة للصيانة."
                  : "To make these systems work together smoothly, Odoo API integration becomes essential. Done correctly, API integration connects Odoo to external systems in a reliable, secure, and maintainable way."}
              </p>

              {/* What Is Odoo API Integration */}
              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6 flex items-center gap-3">
                <Link2 className="w-6 h-6 text-primary" />
                {language === 'ar' ? "ما هو تكامل Odoo API؟" : "What Is Odoo API Integration?"}
              </h2>

              <p className="text-lg text-neutral-700 leading-relaxed mb-6">
                {language === 'ar'
                  ? "واجهات API هي مجموعات من القواعد التي تسمح لأنظمة البرمجيات بالتواصل مع بعضها البعض. عندما نتحدث عن \"تكامل Odoo API\"، نعني استخدام واجهات API رسمية أو مخصصة لربط Odoo بمنصات أخرى بحيث تتدفق البيانات تلقائياً بينها."
                  : "APIs are sets of rules that let software systems communicate with each other. When we talk about \"Odoo API integration,\" we mean using official or custom APIs to link Odoo with other platforms so that data flows automatically between them."}
              </p>

              <Card className="bg-white border-l-4 border-l-primary mb-8">
                <CardContent className="p-6">
                  <p className="font-semibold text-neutral-900 mb-3">
                    {language === 'ar' ? "بدلاً من إدخال البيانات يدوياً، يضمن التكامل:" : "Instead of manual data entry, integration ensures:"}
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>{language === 'ar' ? "مشاركة البيانات في الوقت الفعلي" : "Data is shared in real time"}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>{language === 'ar' ? "تقليل الأخطاء التشغيلية" : "Operational errors are reduced"}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>{language === 'ar' ? "سير العمل يمتد عبر الأنظمة بدون فجوات" : "Workflows span systems without gaps"}</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <div className="bg-white rounded-xl p-6 mb-8 border">
                <p className="font-semibold text-neutral-900 mb-4">
                  {language === 'ar' ? "الأنظمة الشائعة التي تستفيد من التكامل:" : "Common systems that benefit from integration include:"}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5 text-primary" />
                    <span>{language === 'ar' ? "أسواق التجارة الإلكترونية" : "E-commerce marketplaces"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="w-5 h-5 text-primary" />
                    <span>{language === 'ar' ? "برمجيات المستودعات والخدمات اللوجستية" : "Warehouse and logistics software"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-5 h-5 text-primary" />
                    <span>{language === 'ar' ? "بوابات الامتثال الحكومية" : "Government compliance portals"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-primary" />
                    <span>{language === 'ar' ? "أنظمة البنوك والمدفوعات" : "Banking and payment systems"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Database className="w-5 h-5 text-primary" />
                    <span>{language === 'ar' ? "أنظمة الأعمال القديمة" : "Legacy business systems"}</span>
                  </div>
                </div>
              </div>

              {/* How Odoo API Integration Works */}
              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6 flex items-center gap-3">
                <Server className="w-6 h-6 text-primary" />
                {language === 'ar' ? "كيف يعمل تكامل Odoo API" : "How Odoo API Integration Works"}
              </h2>

              <p className="text-lg text-neutral-700 leading-relaxed mb-6">
                {language === 'ar'
                  ? "يتضمن Odoo واجهة API مستقرة وموثقة تسمح للمطورين بقراءة وكتابة البيانات من وحدات Odoo مثل جهات الاتصال والشركاء، أوامر المبيعات، الفواتير، تحويلات المخزون، والقيود المحاسبية."
                  : "Odoo includes a stable and documented API that allows developers to read and write data from Odoo modules such as Contacts and partners, Sales orders, Invoices, Inventory transfers, and Accounting entries."}
              </p>

              <Card className="bg-gradient-to-br from-blue-50 to-white mb-8">
                <CardContent className="p-6">
                  <p className="font-semibold text-neutral-900 mb-4">
                    {language === 'ar' ? "يمكن إعداد التكامل بطرق مختلفة:" : "Integration can be set up in different ways:"}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-primary font-bold text-sm">1</span>
                      </div>
                      <div>
                        <p className="font-medium">{language === 'ar' ? "استدعاءات REST API" : "REST API calls"}</p>
                        <p className="text-sm text-neutral-600">{language === 'ar' ? "بين الأنظمة" : "between systems"}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-primary font-bold text-sm">2</span>
                      </div>
                      <div>
                        <p className="font-medium">{language === 'ar' ? "محفزات Webhook" : "Webhook triggers"}</p>
                        <p className="text-sm text-neutral-600">{language === 'ar' ? "تُخطر الأنظمة بالتغييرات" : "that notify systems of changes"}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-primary font-bold text-sm">3</span>
                      </div>
                      <div>
                        <p className="font-medium">{language === 'ar' ? "مزامنة البيانات المجدولة" : "Scheduled data synchronization"}</p>
                        <p className="text-sm text-neutral-600">{language === 'ar' ? "للتحديثات الدورية" : "for periodic updates"}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-primary font-bold text-sm">4</span>
                      </div>
                      <div>
                        <p className="font-medium">{language === 'ar' ? "موصلات مخصصة" : "Custom connectors"}</p>
                        <p className="text-sm text-neutral-600">{language === 'ar' ? "لمتطلبات المؤسسات المعقدة" : "for complex enterprise requirements"}</p>
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 text-neutral-700 italic">
                    {language === 'ar'
                      ? "في جميع الحالات، يجب أن يكون كود التكامل موثوقاً وآمناً وقابلاً للصيانة."
                      : "In all cases, integration code must be reliable, secure, and maintainable."}
                  </p>
                </CardContent>
              </Card>

              {/* Why Saudi Businesses Need Odoo API Integration */}
              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6 flex items-center gap-3">
                <Globe className="w-6 h-6 text-primary" />
                {language === 'ar' ? "لماذا تحتاج الشركات السعودية إلى تكامل Odoo API" : "Why Saudi Businesses Need Odoo API Integration"}
              </h2>

              <p className="text-lg text-neutral-700 leading-relaxed mb-6">
                {language === 'ar'
                  ? "العديد من الشركات في المملكة العربية السعودية لديها أنظمة أعمال يجب أن تعمل معاً. غالباً ما لا يسد تكوين Odoo القياسي وحده جميع الفجوات. فيما يلي بعض السيناريوهات المحددة التي يصبح فيها تكامل API مهماً:"
                  : "Many companies in Saudi Arabia have business systems that must work together. Standard Odoo configuration alone often does not bridge all gaps. Here are some specific scenarios where API integration becomes important:"}
              </p>

              {/* Infographic - Fully Integrated Enterprise */}
              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer hover:opacity-90 transition-opacity my-8">
                    <img 
                      src={integrationDiagramPath} 
                      alt={language === 'ar' ? "المؤسسة السعودية المتكاملة بالكامل" : "The Fully Integrated Saudi Enterprise"}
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
                    src={integrationDiagramPath} 
                    alt={language === 'ar' ? "المؤسسة السعودية المتكاملة بالكامل" : "The Fully Integrated Saudi Enterprise"}
                    className="w-full"
                  />
                </DialogContent>
              </Dialog>

              <div className="space-y-6 mb-8">
                <Card className="bg-white">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg text-neutral-900 mb-2 flex items-center gap-2">
                      <span className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold text-sm">1</span>
                      {language === 'ar' ? "الامتثال الحكومي والتقارير" : "Government Compliance and Reporting"}
                    </h3>
                    <p className="text-neutral-700">
                      {language === 'ar'
                        ? "مع تطبيق الشركات السعودية لضريبة القيمة المضافة والفواتير الإلكترونية ZATCA، يزيل التكامل مع بوابات الامتثال أو أدوات التقارير الضريبية الخطوات اليدوية ويقلل من مخاطر الأخطاء."
                        : "As Saudi businesses implement VAT and ZATCA e-invoicing, integration with compliance portals or tax reporting tools removes manual steps and reduces the risk of errors."}
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-white">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg text-neutral-900 mb-2 flex items-center gap-2">
                      <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-sm">2</span>
                      {language === 'ar' ? "أسواق التجارة الإلكترونية" : "E-Commerce Marketplaces"}
                    </h3>
                    <p className="text-neutral-700 mb-3">
                      {language === 'ar'
                        ? "الشركات التي تبيع على منصات مثل Amazon.sa أو Noon أو الأسواق المحلية تحتاج إلى مزامنة تلقائية لـ:"
                        : "Companies selling on platforms such as Amazon.sa, Noon, or local marketplaces need automatic synchronization of:"}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <span className="text-sm bg-neutral-100 px-3 py-1 rounded">{language === 'ar' ? "معلومات المنتج" : "Product information"}</span>
                      <span className="text-sm bg-neutral-100 px-3 py-1 rounded">{language === 'ar' ? "مستويات المخزون" : "Stock levels"}</span>
                      <span className="text-sm bg-neutral-100 px-3 py-1 rounded">{language === 'ar' ? "تفاصيل الطلبات" : "Order details"}</span>
                      <span className="text-sm bg-neutral-100 px-3 py-1 rounded">{language === 'ar' ? "التسعير" : "Pricing"}</span>
                    </div>
                    <p className="text-neutral-600 mt-3 text-sm italic">
                      {language === 'ar'
                        ? "تكامل API يحافظ على توافق هذه البيانات بدون رفع يدوي."
                        : "API integration keeps this data aligned without manual uploads."}
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-white">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg text-neutral-900 mb-2 flex items-center gap-2">
                      <span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-sm">3</span>
                      {language === 'ar' ? "أنظمة الخدمات اللوجستية والمستودعات" : "Logistics and Warehouse Systems"}
                    </h3>
                    <p className="text-neutral-700">
                      {language === 'ar'
                        ? "غالباً ما تستخدم شركات التوزيع والتجارة السعودية أنظمة مستودعات متخصصة أو أنظمة شحن GPS. يضمن تكامل API تحديث المخزون وحالة الشحن وتأكيدات التسليم في Odoo فور حدوثها."
                        : "Saudi distribution and trading companies often use specialized warehouse or GPS freight systems. API integration ensures that inventory, shipping status, and delivery confirmations are updated in Odoo as they happen."}
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-white">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg text-neutral-900 mb-2 flex items-center gap-2">
                      <span className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-sm">4</span>
                      {language === 'ar' ? "البنوك وتسوية المدفوعات" : "Banking and Payment Reconciliation"}
                    </h3>
                    <p className="text-neutral-700">
                      {language === 'ar'
                        ? "ربط Odoo مباشرة بموجزات البنك يسرع التسوية، ويحسن رؤية التدفق النقدي، ويبسط إقفال نهاية الشهر."
                        : "Linking Odoo directly with bank feeds speeds up reconciliation, improves cash flow visibility, and simplifies month-end closing."}
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Common API Integration Use Cases Table */}
              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6">
                {language === 'ar' ? "حالات استخدام تكامل API الشائعة" : "Common API Integration Use Cases"}
              </h2>

              <div className="overflow-x-auto mb-8">
                <table className="w-full border-collapse bg-white rounded-xl overflow-hidden shadow-sm">
                  <thead>
                    <tr className="bg-primary text-white">
                      <th className="px-4 py-3 text-left font-semibold">{language === 'ar' ? "حالة الاستخدام" : "Use Case"}</th>
                      <th className="px-4 py-3 text-left font-semibold">{language === 'ar' ? "تدفق البيانات" : "Data Flow"}</th>
                      <th className="px-4 py-3 text-left font-semibold">{language === 'ar' ? "الفائدة التجارية" : "Business Benefit"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {useCases.map((item, index) => (
                      <tr key={index} className={index % 2 === 0 ? "bg-neutral-50" : "bg-white"}>
                        <td className="px-4 py-3 font-medium">{item.useCase}</td>
                        <td className="px-4 py-3 text-neutral-600">{item.dataFlow}</td>
                        <td className="px-4 py-3 text-neutral-600">{item.benefit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-neutral-600 italic mb-8">
                {language === 'ar'
                  ? "هذه الحالات شائعة عبر الشركات السعودية الكبيرة والمتوسطة."
                  : "These use cases are common across Saudi enterprises and mid-size businesses."}
              </p>

              {/* Manual vs API Comparison Infographic */}
              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer hover:opacity-90 transition-opacity my-8">
                    <img 
                      src={comparisonPath} 
                      alt={language === 'ar' ? "الإدخال اليدوي مقابل تكامل API" : "Manual Entry vs API Integration"}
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
                    alt={language === 'ar' ? "الإدخال اليدوي مقابل تكامل API" : "Manual Entry vs API Integration"}
                    className="w-full"
                  />
                </DialogContent>
              </Dialog>

              {/* Best Practices for Odoo API Integration */}
              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6 flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-primary" />
                {language === 'ar' ? "أفضل الممارسات لتكامل Odoo API" : "Best Practices for Odoo API Integration"}
              </h2>

              <p className="text-lg text-neutral-700 leading-relaxed mb-6">
                {language === 'ar'
                  ? "يجب التعامل مع تكامل API بحذر. يمكن أن يتسبب التكامل المصمم بشكل سيء في تلف البيانات أو مشاكل الأداء أو مشاكل الامتثال."
                  : "API integration should be approached carefully. A poorly designed integration can cause data corruption, performance issues, or compliance problems."}
              </p>

              <div className="space-y-4 mb-8">
                {bestPractices.map((practice, index) => (
                  <Card key={index} className="bg-white hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 text-primary">
                          {practice.icon}
                        </div>
                        <div>
                          <h3 className="font-bold text-lg text-neutral-900 mb-2">{practice.title}</h3>
                          <p className="text-neutral-700">{practice.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Integration as a Service at Accurates */}
              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6">
                {language === 'ar' ? "التكامل كخدمة في Accurates" : "Integration as a Service at Accurates"}
              </h2>

              <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 mb-8">
                <CardContent className="p-6">
                  <p className="text-lg text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "في Accurates، يُعامل التكامل كخدمة استراتيجية. نحن لا نبني الاتصالات فقط. نحن نضمن توافقها مع نتائج الأعمال."
                      : "At Accurates, integration is treated as a strategic service. We do not just build connections. We ensure they align with business outcomes."}
                  </p>
                  <p className="font-semibold text-neutral-900 mb-3">
                    {language === 'ar' ? "يتضمن نهج التكامل لدينا:" : "Our integration approach includes:"}
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span>{language === 'ar' ? "جمع المتطلبات وتعيين البيانات" : "Requirement gathering and data mapping"}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span>{language === 'ar' ? "تصميم التكامل باستخدام واجهات API القياسية حيثما أمكن" : "Integration design using standard APIs where possible"}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span>{language === 'ar' ? "تطوير موصلات آمنة وقابلة للتوسع" : "Secure, scalable connector development"}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span>{language === 'ar' ? "الاختبار مع حالات استخدام الأعمال الحقيقية" : "Testing with real business use cases"}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span>{language === 'ar' ? "دعم النشر والمراقبة" : "Deployment and monitoring support"}</span>
                    </li>
                  </ul>
                  <p className="mt-4 text-neutral-600 italic">
                    {language === 'ar'
                      ? "هذا النهج يقلل المخاطر ويحسن القيمة على المدى الطويل."
                      : "This approach reduces risk and improves long-term value."}
                  </p>
                </CardContent>
              </Card>

              {/* How Integration Improves Business Value */}
              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6 flex items-center gap-3">
                <Zap className="w-6 h-6 text-primary" />
                {language === 'ar' ? "كيف يحسن التكامل قيمة الأعمال" : "How Integration Improves Business Value"}
              </h2>

              <p className="text-lg text-neutral-700 leading-relaxed mb-6">
                {language === 'ar'
                  ? "يساعد تكامل API الشركات السعودية بطرق قابلة للقياس:"
                  : "API integration helps Saudi businesses in measurable ways:"}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {businessBenefits.map((benefit, index) => (
                  <Card key={index} className="bg-white">
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                        {benefit.icon}
                      </div>
                      <h3 className="font-bold text-lg text-neutral-900 mb-2">{benefit.title}</h3>
                      <p className="text-neutral-600 text-sm">{benefit.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Final Thought */}
              <div className="bg-gradient-to-r from-primary to-primary/80 rounded-xl p-8 text-white mt-12">
                <h2 className="text-2xl font-bold mb-4">
                  {language === 'ar' ? "الخلاصة" : "Final Thought"}
                </h2>
                <p className="text-lg leading-relaxed mb-4">
                  {language === 'ar'
                    ? "تكامل Odoo API ليس ترفاً. للشركات السعودية التي تهدف إلى النمو والدقة والامتثال، إنه متطلب عملي."
                    : "Odoo API integration is not a luxury. For Saudi businesses aiming for growth, accuracy, and compliance, it is a practical requirement."}
                </p>
                <p className="text-lg leading-relaxed mb-4">
                  {language === 'ar'
                    ? "التكامل الجيد يجعل نظامين يتصرفان كنظام واحد. هذا يعني أخطاء أقل، عمليات أسرع، وتقارير أفضل."
                    : "Good integration makes two systems behave like one. That means fewer errors, faster operations, and better reporting."}
                </p>
                <p className="text-lg leading-relaxed font-medium">
                  {language === 'ar'
                    ? "إذا كان عملك السعودي يستخدم أكثر من نظام للعمليات الأساسية، فمن المؤكد تقريباً أنك تحتاج إلى التكامل. عند تنفيذه بالطريقة الصحيحة، سيفتح كفاءة تشغيلية حقيقية."
                    : "If your Saudi business uses more than one system for essential operations, it is almost certain you need integration. Done the right way, it will unlock real operational efficiency."}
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
                ? "هل تحتاج إلى ربط Odoo بأنظمتك؟"
                : "Need to Connect Odoo with Your Systems?"}
            </h2>
            <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
              {language === 'ar'
                ? "دع فريق Accurates يساعدك في بناء تكاملات موثوقة وآمنة تربط Odoo بأنظمة التجارة الإلكترونية والخدمات اللوجستية والبنوك وبوابات الامتثال."
                : "Let the Accurates team help you build reliable, secure integrations that connect Odoo with your e-commerce, logistics, banking, and compliance systems."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="gap-2">
                  {language === 'ar' ? "تواصل معنا" : "Contact Us"}
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/services/odoo-integration">
                <Button size="lg" variant="outline" className="gap-2">
                  {language === 'ar' ? "خدمات التكامل" : "Integration Services"}
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Related Articles */}
        <section className="bg-neutral-50 py-16">
          <div className="container mx-auto px-6 max-w-6xl">
            <h2 className="text-2xl font-bold text-neutral-900 mb-8 text-center">
              {language === 'ar' ? "مقالات ذات صلة" : "Related Articles"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link href="/blog/odoo-integrations-accurates">
                <Card className="bg-white hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Link2 className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-bold text-neutral-900 mb-2">
                      {language === 'ar' ? "14 تكامل Odoo في العالم الحقيقي" : "14 Real-World Odoo Integrations"}
                    </h3>
                    <p className="text-sm text-neutral-600">
                      {language === 'ar'
                        ? "اكتشف التكاملات العملية التي تجعل الأعمال أكثر سلاسة."
                        : "Discover practical integrations that make business smoother."}
                    </p>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/blog/zatca-e-invoicing-fatoorah-guide-2025">
                <Card className="bg-white hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <FileText className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-bold text-neutral-900 mb-2">
                      {language === 'ar' ? "دليل ZATCA للفواتير الإلكترونية 2025" : "ZATCA E-Invoicing Guide 2025"}
                    </h3>
                    <p className="text-sm text-neutral-600">
                      {language === 'ar'
                        ? "كل ما تحتاج معرفته عن امتثال FATOORAH."
                        : "Everything you need to know about FATOORAH compliance."}
                    </p>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/blog/odoo-customization-when-standard-odoo-is-not-enough-for-saudi-businesses">
                <Card className="bg-white hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Database className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-bold text-neutral-900 mb-2">
                      {language === 'ar' ? "تخصيص Odoo للشركات السعودية" : "Odoo Customization for Saudi Businesses"}
                    </h3>
                    <p className="text-sm text-neutral-600">
                      {language === 'ar'
                        ? "متى يكون تخصيص Odoo ضرورياً وكيفية القيام به بشكل صحيح."
                        : "When customization is necessary and how to do it right."}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

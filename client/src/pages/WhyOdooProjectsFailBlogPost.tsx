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
  AlertTriangle,
  CheckCircle2,
  Users,
  Briefcase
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
import bannerPath from "../assets/Odoo_Functional_Consultant_Banner.png";
import comparisonPath from "../assets/Functional_vs_Technical_Chart.png";
import bridgePath from "../assets/Odoo_Implementation_Bridge.png";

export default function WhyOdooProjectsFailBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "لماذا تفشل مشاريع Odoo بدون استشاري وظيفي في المملكة العربية السعودية"
    : "Why Odoo Projects Fail Without a Functional Consultant in Saudi Arabia";
  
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
      ? "اكتشف لماذا يعتبر الاستشاري الوظيفي لـ Odoo حاسماً لنجاح تطبيق نظام ERP في الشركات السعودية، مع التركيز على ضريبة القيمة المضافة وZATCA."
      : "Discover why an Odoo Functional Consultant is critical for ERP implementation success in Saudi businesses, focusing on VAT, ZATCA, and operational alignment.",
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
          ? "لماذا تفشل مشاريع Odoo بدون استشاري وظيفي | Accurates"
          : "Why Odoo Projects Fail Without a Functional Consultant | Accurates"
        }
        description={language === 'ar'
          ? "اكتشف أهمية الدور الوظيفي في نجاح مشاريع Odoo في السعودية وكيف يقلل التكاليف ويضمن الامتثال."
          : "Learn why Odoo projects fail without a functional consultant in Saudi Arabia and how this role ensures ROI and compliance."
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
            alt={language === 'ar' ? "لماذا تفشل مشاريع Odoo" : "Why Odoo Projects Fail"}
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
                <span className="text-sm">{language === 'ar' ? '10 دقائق قراءة' : '10 min read'}</span>
              </div>
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {language === 'ar' ? 'دليل استراتيجي' : 'Strategic Guide'}
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6 leading-tight">
              {language === 'ar'
                ? "لماذا تفشل مشاريع Odoo بدون استشاري وظيفي في المملكة العربية السعودية"
                : "Why Odoo Projects Fail Without a Functional Consultant in Saudi Arabia"}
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
              <p className="text-xl text-neutral-700 leading-relaxed mb-8">
                {language === 'ar'
                  ? "تفشل العديد من تطبيقات Odoo في المملكة العربية السعودية لسبب بسيط واحد: تم تكوين البرنامج، لكن لم يتم فهم العمل التجاري."
                  : "Many Odoo implementations in Saudi Arabia fail for one simple reason. The software is configured, but the business is not understood."
                }
              </p>

              <Card className="bg-primary/5 border-primary/20 mb-12">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-neutral-900 mb-4">
                    {language === 'ar' ? "ما هو الاستشاري الوظيفي لـ Odoo؟" : "What Is an Odoo Functional Consultant?"}
                  </h2>
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "الاستشاري الوظيفي مسؤول عن مواءمة العمليات التجارية مع كيفية تكوين Odoo. وظيفتهم ليست كتابة الكود، بل التأكد من أن النظام يعكس كيف تعمل الشركة حقاً."
                      : "An Odoo functional consultant is responsible for aligning business operations with how Odoo is configured. Their job is not to write code. Their job is to ensure the system reflects how the business actually works."
                    }
                  </p>
                  <div className="flex items-center gap-4 text-primary font-semibold">
                    <Users className="w-6 h-6" />
                    <span>{language === 'ar' ? "الجسر بين أصحاب العمل والمطورين" : "The bridge between business owners and developers"}</span>
                  </div>
                </CardContent>
              </Card>

              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? "لماذا تحتاج الشركات السعودية لاستشاريين وظيفيين؟" : "Why Saudi Businesses Need Functional Consultants"}
              </h2>
              <div className="grid md:grid-cols-2 gap-6 mb-12">
                {[
                  { 
                    en: "VAT compliance and reporting", 
                    ar: "الامتثال لضريبة القيمة المضافة والتقارير" 
                  },
                  { 
                    en: "ZATCA e-invoicing Phase 1 & 2", 
                    ar: "الفوترة الإلكترونية لـ ZATCA المرحلة 1 و 2" 
                  },
                  { 
                    en: "Arabic and bilingual usage", 
                    ar: "الاستخدام باللغة العربية وثنائية اللغة" 
                  },
                  { 
                    en: "Vision 2030 rapid growth projects", 
                    ar: "مشاريع النمو السريع لرؤية 2030" 
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-neutral-50 p-4 rounded-lg">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                    <span className="text-neutral-800 font-medium">{language === 'ar' ? item.ar : item.en}</span>
                  </div>
                ))}
              </div>

              {/* Infographic 1: Bridge */}
              <div className="mb-12">
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-colors shadow-lg">
                      <img 
                        src={bridgePath}
                        alt={language === 'ar' ? 'الجسر في تطبيق Odoo' : 'The Bridge in Odoo Implementation'}
                        className="w-full h-auto"
                      />
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh]">
                    <img src={bridgePath} alt="Odoo Implementation Bridge" className="w-full h-auto" />
                  </DialogContent>
                </Dialog>
                <p className="text-center text-sm text-neutral-500 mt-2">
                  {language === 'ar' ? "يوضح هذا الرسم البياني الفجوة التي يسدها الاستشاري الوظيفي" : "This diagram shows the gap filled by a functional consultant"}
                </p>
              </div>

              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? "المسؤوليات الجوهرية" : "Core Responsibilities"}
              </h2>
              <div className="space-y-6 mb-12">
                {[
                  {
                    title: language === 'ar' ? "فهم العمليات التجارية الحقيقية" : "Understanding Real Business Processes",
                    desc: language === 'ar' ? "دراسة كيفية إنجاز العمل فعلياً، وليس كما يبدو على الورق." : "Studying how work is actually done, not how it looks on paper."
                  },
                  {
                    title: language === 'ar' ? "ترجمة الاحتياجات إلى تكوين" : "Translating Needs into Configuration",
                    desc: language === 'ar' ? "اتخاذ قرارات حاسمة حول الوحدات المطلوبة وهيكل سير العمل." : "Making critical decisions on required modules and workflow structure."
                  },
                  {
                    title: language === 'ar' ? "تحديد الفجوات والتحكم في التخصيص" : "Identifying Gaps and Controlling Customisation",
                    desc: language === 'ar' ? "حماية العمل من التخصيص المفرط الذي يعقد النظام." : "Protecting the business from over-customisation that complicates the system."
                  }
                ].map((item, idx) => (
                  <div key={idx} className="border-l-4 border-primary pl-6 py-2">
                    <h3 className="text-xl font-bold text-neutral-900 mb-2">{item.title}</h3>
                    <p className="text-neutral-700">{item.desc}</p>
                  </div>
                ))}
              </div>

              {/* Infographic 2: Comparison Chart */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">
                  {language === 'ar' ? "مقارنة: الاستشاري الوظيفي مقابل التقني" : "Functional vs. Technical Consultant Comparison"}
                </h2>
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-colors shadow-lg">
                      <img 
                        src={comparisonPath}
                        alt={language === 'ar' ? 'مقارنة الوظيفي والتقني' : 'Functional vs Technical Comparison'}
                        className="w-full h-auto"
                      />
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh]">
                    <img src={comparisonPath} alt="Functional vs Technical Comparison" className="w-full h-auto" />
                  </DialogContent>
                </Dialog>
              </div>

              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? "واقع التكلفة للشركات السعودية" : "Cost Reality for Saudi Businesses"}
              </h2>
              <p className="text-neutral-700 mb-8">
                {language === 'ar'
                  ? "توظيف استشاري وظيفي لا يزيد من تكلفة المشروع في معظم الحالات، بل يقلل من التكلفة الإجمالية عن طريق تجنب التخصيص غير الضروري وإعادة العمل."
                  : "Hiring a functional consultant does not increase project cost in most cases. It usually reduces total cost by avoiding unnecessary customisation and rework."
                }
              </p>

              <div className="bg-neutral-900 text-white p-8 rounded-2xl mb-12">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Briefcase className="w-8 h-8 text-primary" />
                  {language === 'ar' ? "فريق الاستشارات في Accurates" : "Accurates Consulting Team"}
                </h2>
                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    { 
                      name: "Abin C.I", 
                      role: language === 'ar' ? "قائد الاستشارات الوظيفية" : "Functional Lead",
                      link: "https://www.linkedin.com/in/abinc/"
                    },
                    { 
                      name: "Mohammed Roshan", 
                      role: language === 'ar' ? "استشاري عمليات سعودي" : "KSA Process Consultant",
                      link: "https://www.linkedin.com/in/mohammed-roshan-056b2bb4/"
                    },
                    { 
                      name: "Shihas Subairkutty", 
                      role: language === 'ar' ? "خبير تقني-وظيفي" : "Techno-Functional Expert",
                      link: "https://www.linkedin.com/in/shihas-subairkutty-a86b2a7b/"
                    }
                  ].map((member, idx) => (
                    <a 
                      key={idx} 
                      href={member.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-white/10 p-4 rounded-xl border border-white/20 hover:bg-white/20 transition-colors block"
                    >
                      <p className="font-bold text-lg flex items-center justify-between">
                        {member.name}
                        <Linkedin className="w-4 h-4 text-primary" />
                      </p>
                      <p className="text-primary text-sm">{member.role}</p>
                    </a>
                  ))}
                </div>
              </div>

              <div className="bg-red-50 border-r-4 border-red-600 p-6 rounded-lg mb-12">
                <h2 className="text-xl font-bold text-red-900 mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-6 h-6" />
                  {language === 'ar' ? "متى يجب عليك الاستعانة باستشاري وظيفي؟" : "When Should You Engage a Functional Consultant?"}
                </h2>
                <ul className="space-y-3 text-red-900">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full" />
                    {language === 'ar' ? "العمليات تشمل أقساماً أو فروعاً متعددة" : "Operations span multiple departments or branches"}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full" />
                    {language === 'ar' ? "متطلبات الامتثال (ZATCA) صارمة" : "Compliance requirements (ZATCA) are strict"}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full" />
                    {language === 'ar' ? "تريد إدارة ميزانية وجدول زمني متوقعين" : "You want predictable budget and timelines"}
                  </li>
                </ul>
              </div>

              <div className="flex flex-col md:flex-row gap-6 mt-12">
                <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white h-12 px-8">
                    {language === 'ar' ? 'ابدأ مشروع Odoo الخاص بك' : 'Start Your Odoo Project'}
                    <ChevronRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Link href={language === 'ar' ? '/ar/services' : '/services'}>
                  <Button variant="outline" className="w-full h-12 px-8">
                    {language === 'ar' ? 'استكشف خدماتنا' : 'Explore Our Services'}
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

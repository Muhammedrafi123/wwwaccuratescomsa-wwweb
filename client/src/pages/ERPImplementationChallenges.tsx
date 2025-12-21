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
  AlertCircle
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
import bannerPath from "../assets/ERP_Implementation_Challenges_Banner_1766346553660.png";
import challengesPath from "../assets/Navigating_ERP_Challenges_1766346584670.png";

export default function ERPImplementationChallenges() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "تحديات تطبيق ERP وكيفية حلها"
    : "ERP Implementation Challenges and How to Solve Them";
  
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
      ? "تحديات تطبيق ERP وكيفية حلها. من المتطلبات غير الواضحة إلى المواعيد غير الواقعية. دليل شامل لنجاح التطبيق."
      : "ERP Implementation Challenges and How to Solve Them. From unclear requirements to unrealistic timelines. A comprehensive guide to successful deployment.",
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
      en: { title: 'Unclear Requirements', problem: 'Expanding scope, budget overruns.', solution: 'Document core business processes and prioritise essential features before implementation begins.' },
      ar: { title: 'المتطلبات غير الواضحة', problem: 'توسع النطاق وتجاوز الميزانية.', solution: 'وثّق العمليات الأساسية للأعمال وحدد أولويات الميزات الأساسية قبل بدء التطبيق.' }
    },
    {
      en: { title: 'Resistance to Change', problem: 'Fear of new systems, low adoption.', solution: 'Introduce ERP as a business improvement initiative. Provide early training and involve users in testing.' },
      ar: { title: 'المقاومة للتغيير', problem: 'الخوف من الأنظمة الجديدة والتبني المنخفض.', solution: 'قدّم ERP كمبادرة تحسين الأعمال. وفّر التدريب المبكر وشرك المستخدمين في الاختبار.' }
    },
    {
      en: { title: 'Poor Data Migration', problem: 'Inaccurate reporting, operational errors.', solution: 'Audit and clean data before migration. Validate data during testing stages.' },
      ar: { title: 'ترحيل البيانات السيء', problem: 'تقارير غير دقيقة وأخطاء تشغيلية.', solution: 'قيّم ونظّف البيانات قبل الترحيل. تحقق من البيانات خلال مراحل الاختبار.' }
    },
    {
      en: { title: 'Integration Issues', problem: 'Disconnected tools, data silos.', solution: 'Plan integrations early and use standard APIs wherever possible.' },
      ar: { title: 'مشاكل التكامل', problem: 'أدوات غير متصلة وصوامع البيانات.', solution: 'خطط للتكاملات مبكراً واستخدم APIs القياسية حيثما أمكن.' }
    },
    {
      en: { title: 'Unrealistic Timelines', problem: 'Increased errors, high stress.', solution: 'Use phased rollouts and realistic milestones based on business complexity.' },
      ar: { title: 'المواعيد غير الواقعية', problem: 'أخطاء متزايدة وضغط عالي.', solution: 'استخدم الإطلاقات المرحلية والمعالم الواقعية بناءً على تعقيد الأعمال.' }
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "تحديات ERP | Accurates"
          : "ERP Implementation Challenges | Accurates"
        }
        description={language === 'ar'
          ? "تحديات تطبيق ERP الشائعة وحلولها. من المتطلبات إلى التكامل وإدارة التغيير."
          : "Common ERP implementation challenges and how to solve them. From requirements to integration and change management."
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
            alt={language === 'ar' ? "تحديات ERP" : "ERP Implementation Challenges"}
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
                <span className="text-sm">{language === 'ar' ? '7 دقائق قراءة' : '7 min read'}</span>
              </div>
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {language === 'ar' ? 'نظام ERP' : 'ERP System'}
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6 leading-tight">
              {language === 'ar'
                ? "تحديات تطبيق ERP وكيفية حلها"
                : "ERP Implementation Challenges and How to Solve Them"}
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
            {/* Introduction */}
            <div className="prose prose-neutral max-w-none mb-12">
              <p className="text-lg leading-relaxed text-neutral-700">
                {language === 'ar'
                  ? "تطبيق ERP يمكن أن يحول العمليات التجارية، لكنه يأتي أيضاً مع تحديات. تفشل العديد من مشاريع ERP بسبب فجوات التخطيط بدلاً من قيود البرامج. يجب على الشركات السعودية إدارة تطبيق ERP بعناية لتجنب التأخيرات وتجاوز التكاليف والتبني المنخفض."
                  : "ERP implementation can transform business operations, but it also comes with challenges. Many ERP projects fail due to planning gaps rather than software limitations. Saudi businesses must manage ERP implementation carefully to avoid delays, cost overruns, and low adoption."
                }
              </p>
            </div>

            {/* Challenges */}
            <div className="mb-12 space-y-8">
              {challenges.map((challenge, idx) => (
                <Card key={idx} className="border-neutral-200">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                        <AlertCircle className="w-5 h-5 text-red-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-neutral-900 mb-2">
                          {language === 'ar' ? `${idx + 1}. ${challenge.ar.title}` : `${idx + 1}. ${challenge.en.title}`}
                        </h3>
                        <p className="text-neutral-700 mb-3">
                          <span className="font-semibold">{language === 'ar' ? 'المشكلة: ' : 'Problem: '}</span>
                          {language === 'ar' ? challenge.ar.problem : challenge.en.problem}
                        </p>
                        <p className="text-neutral-700">
                          <span className="font-semibold">{language === 'ar' ? 'الحل: ' : 'Solution: '}</span>
                          {language === 'ar' ? challenge.ar.solution : challenge.en.solution}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Infographic */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'الملاحة عبر تحديات ERP' : 'Navigating ERP Implementation Challenges'}
              </h2>
              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-colors">
                    <img 
                      src={challengesPath}
                      alt={language === 'ar' ? 'تحديات ERP' : 'ERP Challenges'}
                      className="w-full h-auto"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh]">
                  <img 
                    src={challengesPath}
                    alt={language === 'ar' ? 'تحديات ERP' : 'ERP Challenges'}
                    className="w-full h-auto"
                    decoding="async"
                  />
                </DialogContent>
              </Dialog>
            </div>

            {/* Best Practices */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'أفضل ممارسات تطبيق ERP' : 'ERP Implementation Best Practices'}
              </h2>
              <Card className="bg-green-50 border-green-100">
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    {[
                      { en: 'Assign a dedicated project owner', ar: 'تعيين مالك مشروع مخصص' },
                      { en: 'Involve key departments early', ar: 'إشراك الأقسام الرئيسية مبكراً' },
                      { en: 'Test workflows before go live', ar: 'اختبر سير العمل قبل البدء' },
                      { en: 'Monitor performance after deployment', ar: 'راقب الأداء بعد النشر' }
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-neutral-700">
                        <span className="w-6 h-6 rounded-full bg-green-600 text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">✓</span>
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
                {language === 'ar' ? 'الخلاصة' : 'Conclusion'}
              </h2>
              <p className="text-neutral-700">
                {language === 'ar'
                  ? "نجاح تطبيق ERP يعتمد على التخطيط والتواصل والتوقعات الواقعية. معالجة التحديات مبكراً تضمن نشراً أكثر سلاسة ونتائج أطول أجلاً أقوى."
                  : "ERP implementation success depends on planning, communication, and realistic expectations. Addressing challenges early ensures smoother deployment and stronger long term results."
                }
              </p>
            </div>

            {/* FAQ */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'الأسئلة الشائعة' : 'FAQ: ERP Implementation'}
              </h2>
              <div className="space-y-4">
                {[
                  {
                    en: { q: 'What are the biggest ERP implementation challenges?', a: 'Common challenges include poor planning, data issues, resistance to change, and unrealistic timelines.' },
                    ar: { q: 'ما أكبر تحديات تطبيق ERP؟', a: 'تشمل التحديات الشائعة التخطيط السيء ومشاكل البيانات والمقاومة للتغيير والمواعيد غير الواقعية.' }
                  },
                  {
                    en: { q: 'How long does ERP implementation take?', a: 'ERP implementation timelines vary based on business size and modules, typically ranging from a few weeks to several months.' },
                    ar: { q: 'كم من الوقت يستغرق تطبيق ERP؟', a: 'تختلف مواعيد تطبيق ERP بناءً على حجم الأعمال والوحدات، وعادة ما تتراوح من بضعة أسابيع إلى عدة أشهر.' }
                  },
                  {
                    en: { q: 'Can ERP implementation be done in phases?', a: 'Yes. Phased ERP deployment reduces risk and improves adoption.' },
                    ar: { q: 'هل يمكن تطبيق ERP على مراحل؟', a: 'نعم. يقلل النشر المرحلي لـ ERP المخاطر ويحسن التبني.' }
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
                  {language === 'ar' ? 'تحدث معنا حول ERP' : 'Discuss ERP Implementation'}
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

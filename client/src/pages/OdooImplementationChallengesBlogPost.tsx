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
  ShieldAlert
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
import bannerPath from "../assets/Odoo_Challenges_Banner.png";
import roadmapPath from "../assets/Odoo_Journey_Roadmap.png";
import comparisonPath from "../assets/Odoo_Trap_vs_Solution.png";

export default function OdooImplementationChallengesBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "أبرز تحديات تطبيق Odoo في السعودية وكيفية حلها"
    : "Top Odoo Implementation Challenges in Saudi Arabia and How to Solve Them";
  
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
      ? "اكتشف التحديات الأكثر شيوعاً التي تواجه الشركات السعودية عند تطبيق Odoo وكيفية معالجتها لضمان نجاح المشروع."
      : "Discover the most common challenges Saudi companies face when implementing Odoo and how to address them for project success.",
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
          ? "تحديات تطبيق Odoo في السعودية وحلولها | Accurates"
          : "Odoo Implementation Challenges in Saudi & Solutions | Accurates"
        }
        description={language === 'ar'
          ? "تعرف على أبرز التحديات التي تواجه تطبيق Odoo في الشركات السعودية وكيفية التغلب عليها لضمان نجاح مشروعك."
          : "Learn the top challenges facing Odoo implementation in Saudi companies and how to overcome them for project success."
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
            alt={language === 'ar' ? "تحديات تطبيق Odoo في السعودية" : "Odoo Implementation Challenges in Saudi Arabia"}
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
                <span className="text-sm">{language === 'ar' ? '12 دقيقة قراءة' : '12 min read'}</span>
              </div>
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {language === 'ar' ? 'إدارة المشاريع' : 'Project Management'}
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6 leading-tight">
              {language === 'ar'
                ? "أبرز تحديات تطبيق Odoo في السعودية وكيفية حلها"
                : "Top Odoo Implementation Challenges in Saudi Arabia and How to Solve Them"}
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
                  ? "يتم اعتماد Odoo على نطاق واسع من قبل الشركات السعودية نظراً لمرونته وفعاليته من حيث التكلفة. ومع ذلك، تفشل العديد من عمليات التنفيذ في تقديم النتائج المتوقعة."
                  : "Odoo is widely adopted by Saudi businesses because of its flexibility and cost effectiveness. Yet many implementations fail to deliver expected results."
                }
              </p>

              <p className="text-lg text-neutral-800 mb-8 font-semibold">
                {language === 'ar'
                  ? "السبب نادراً ما يكون البرنامج نفسه. المشاكل الحقيقية تأتي من فجوات التخطيط، وعدم تطابق العمليات، وإغفال الامتثال المحلي."
                  : "The reason is rarely the software. The real problems come from planning gaps, process mismatches, and local compliance oversight."
                }
              </p>

              <p className="text-lg text-neutral-800 mb-12">
                {language === 'ar'
                  ? "تشرح هذه المقالة تحديات تطبيق Odoo الأكثر شيوعاً التي تواجهها الشركات السعودية وكيفية معالجتها بشكل واقعي."
                  : "This article explains the most common Odoo implementation challenges faced by Saudi companies and how they can be addressed realistically."
                }
              </p>

              <div className="space-y-12 mb-16">
                <section>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-6">{language === 'ar' ? "التحدي 1: ضعف فهم العمليات التجارية" : "Challenge 1: Poor Understanding of Business Processes"}</h2>
                  <p className="mb-4">
                    {language === 'ar'
                      ? "أحد الأخطاء الأكثر شيوعاً هو البدء في التكوين قبل الفهم الكامل لكيفية عمل الشركة فعلياً."
                      : "One of the most common mistakes is starting configuration before fully understanding how the business actually operates."
                    }
                  </p>
                  <p className="font-semibold mb-2">{language === 'ar' ? "يؤدي هذا عادةً إلى:" : "This usually results in:"}</p>
                  <ul className={`space-y-1 mb-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li>{language === 'ar' ? "سير عمل غير صحيح" : "Incorrect workflows"}</li>
                    <li>{language === 'ar' ? "موافقات غير متوافقة" : "Misaligned approvals"}</li>
                    <li>{language === 'ar' ? "تقارير لا تتطابق مع توقعات الإدارة" : "Reports that do not match management expectations"}</li>
                  </ul>
                  <div className="bg-primary/5 p-4 rounded-lg border-l-4 border-primary">
                    <p className="font-bold text-primary mb-1">{language === 'ar' ? "كيفية حله" : "How to solve it"}</p>
                    <p className="m-0 text-sm">
                      {language === 'ar'
                        ? "إجراء مراجعة تفصيلية لعمليات العمل قبل بدء التكوين. يجب على كل قسم شرح كيفية سير العمل اليوم، وليس كيف ينبغي أن يعمل بشكل مثالي."
                        : "Conduct a detailed business process review before configuration begins. Every department must explain how work is done today, not how it should work ideally."
                      }
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-6">{language === 'ar' ? "التحدي 2: التعامل مع Odoo كنظام جاهز للتشغيل الفوري" : "Challenge 2: Treating Odoo as a Plug and Play System"}</h2>
                  <p className="mb-4">
                    {language === 'ar'
                      ? "يوفر Odoo العديد من الميزات، ولكنه لا يزال يتطلب تكويناً دقيقاً."
                      : "Odoo offers many features, but it still requires careful configuration."
                    }
                  </p>
                  <p className="font-semibold mb-2">{language === 'ar' ? "تفترض العديد من الشركات:" : "Many businesses assume:"}</p>
                  <ul className={`space-y-1 mb-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li>{language === 'ar' ? "الوحدات القياسية ستناسب تماماً" : "Standard modules will fit perfectly"}</li>
                    <li>{language === 'ar' ? "الحد الأدنى من الإعداد كافٍ" : "Minimal setup is enough"}</li>
                    <li>{language === 'ar' ? "يمكن تجنب التخصيص تماماً" : "Customisation can be avoided entirely"}</li>
                  </ul>
                  <div className="bg-primary/5 p-4 rounded-lg border-l-4 border-primary">
                    <p className="font-bold text-primary mb-1">{language === 'ar' ? "كيفية حله" : "How to solve it"}</p>
                    <p className="m-0 text-sm">
                      {language === 'ar'
                        ? "استخدم Odoo القياسي قدر الإمكان، ولكن لا تفرض العمليات لتناسب النظام. يجب أن تعكس قرارات التكوين الاحتياجات التشغيلية الحقيقية."
                        : "Use standard Odoo wherever possible, but do not force processes to fit the system. Configuration decisions should reflect real operational needs."
                      }
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-6">{language === 'ar' ? "التحدي 3: المبالغة في التخصيص في مرحلة مبكرة" : "Challenge 3: Over Customisation at an Early Stage"}</h2>
                  <p className="font-semibold mb-2">{language === 'ar' ? "غالباً ما يؤدي التخصيص المبكر إلى:" : "Early customisation often leads to:"}</p>
                  <ul className={`space-y-1 mb-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li>{language === 'ar' ? "تكاليف أعلى" : "Higher costs"}</li>
                    <li>{language === 'ar' ? "جداول زمنية أطول" : "Longer timelines"}</li>
                    <li>{language === 'ar' ? "صعوبات في الترقية" : "Upgrade difficulties"}</li>
                  </ul>
                  <div className="bg-primary/5 p-4 rounded-lg border-l-4 border-primary">
                    <p className="font-bold text-primary mb-1">{language === 'ar' ? "كيفية حله" : "How to solve it"}</p>
                    <p className="m-0 text-sm">
                      {language === 'ar'
                        ? "ابدأ بالتكوين أولاً. لا تقدم التطوير المخصص إلا بعد تأكيد وجود فجوات حقيقية."
                        : "Start with configuration first. Introduce custom development only after genuine gaps are confirmed."
                      }
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-6">{language === 'ar' ? "التحدي 4: فجوات الامتثال لضريبة القيمة المضافة وZATCA" : "Challenge 4: VAT and ZATCA Compliance Gaps"}</h2>
                  <p className="mb-4">
                    {language === 'ar'
                      ? "متطلبات الامتثال السعودية صارمة وغير قابلة للتفاوض."
                      : "Saudi compliance requirements are strict and non negotiable."
                    }
                  </p>
                  <p className="font-semibold mb-2">{language === 'ar' ? "الأخطاء الشائعة تشمل:" : "Common mistakes include:"}</p>
                  <ul className={`space-y-1 mb-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li>{language === 'ar' ? "النظر المتأخر في تقارير ضريبة القيمة المضافة" : "Late consideration of VAT reporting"}</li>
                    <li>{language === 'ar' ? "تنسيقات فواتير غير صحيحة" : "Incorrect invoice formats"}</li>
                    <li>{language === 'ar' ? "عدم الجاهزية الكاملة لـ ZATCA" : "Incomplete ZATCA readiness"}</li>
                  </ul>
                  <div className="bg-primary/5 p-4 rounded-lg border-l-4 border-primary">
                    <p className="font-bold text-primary mb-1">{language === 'ar' ? "كيفية حله" : "How to solve it"}</p>
                    <p className="m-0 text-sm">
                      {language === 'ar'
                        ? "يجب معالجة متطلبات الامتثال أثناء تصميم النظام. يجب التحقق من سير عمل المحاسبة وهياكل الفواتير في وقت مبكر."
                        : "Compliance requirements must be addressed during system design. Accounting workflows and invoice structures should be validated early."
                      }
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-6">{language === 'ar' ? "التحدي 5: ضعف التخطيط لترحيل البيانات" : "Challenge 5: Weak Data Migration Planning"}</h2>
                  <p className="mb-4">
                    {language === 'ar'
                      ? "غالباً ما يتم الاستهانة بترحيل البيانات."
                      : "Data migration is often underestimated."
                    }
                  </p>
                  <p className="font-semibold mb-2">{language === 'ar' ? "القضايا النموذجية تشمل:" : "Typical issues include:"}</p>
                  <ul className={`space-y-1 mb-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li>{language === 'ar' ? "أرصدة افتتاحية غير مكتملة" : "Incomplete opening balances"}</li>
                    <li>{language === 'ar' ? "جودة بيانات رئيسية ضعيفة" : "Poor master data quality"}</li>
                    <li>{language === 'ar' ? "سجلات تاريخية مفقودة" : "Missing historical records"}</li>
                  </ul>
                  <div className="bg-primary/5 p-4 rounded-lg border-l-4 border-primary">
                    <p className="font-bold text-primary mb-1">{language === 'ar' ? "كيفية حله" : "How to solve it"}</p>
                    <p className="m-0 text-sm">
                      {language === 'ar'
                        ? "خطط للترحيل بعناية. قم بتنظيف واختبار البيانات باستخدام سيناريوهات عمل حقيقية قبل التشغيل."
                        : "Plan migration carefully. Clean and test data using real business scenarios before go live."
                      }
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-6">{language === 'ar' ? "التحدي 6: مشاركة المستخدمين المحدودة" : "Challenge 6: Limited User Involvement"}</h2>
                  <p className="mb-4">
                    {language === 'ar'
                      ? "عندما يشارك المستخدمون في وقت متأخر، يتضرر التبني."
                      : "When users are involved late, adoption suffers."
                    }
                  </p>
                  <p className="font-semibold mb-2">{language === 'ar' ? "يؤدي هذا إلى:" : "This results in:"}</p>
                  <ul className={`space-y-1 mb-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li>{language === 'ar' ? "مقاومة التغيير" : "Resistance to change"}</li>
                    <li>{language === 'ar' ? "أخطاء تشغيلية" : "Operational errors"}</li>
                    <li>{language === 'ar' ? "إنتاجية بطيئة" : "Slow productivity"}</li>
                  </ul>
                  <div className="bg-primary/5 p-4 rounded-lg border-l-4 border-primary">
                    <p className="font-bold text-primary mb-1">{language === 'ar' ? "كيفية حله" : "How to solve it"}</p>
                    <p className="m-0 text-sm">
                      {language === 'ar'
                        ? "إشراك المستخدمين أثناء الاختبار والتحقق. تدريب المستخدمين على سير العمل الفعلي، وليس فقط شاشات النظام."
                        : "Involve users during testing and validation. Train users on actual workflows, not just system screens."
                      }
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-6">{language === 'ar' ? "التحدي 7: جداول زمنية غير واقعية" : "Challenge 7: Unrealistic Timelines"}</h2>
                  <p className="mb-4">
                    {language === 'ar'
                      ? "غالباً ما تتخطى عمليات التنفيذ المتسرعة خطوات أساسية."
                      : "Rushed implementations often skip essential steps."
                    }
                  </p>
                  <div className="bg-primary/5 p-4 rounded-lg border-l-4 border-primary">
                    <p className="font-bold text-primary mb-1">{language === 'ar' ? "كيفية حله" : "How to solve it"}</p>
                    <p className="m-0 text-sm">
                      {language === 'ar'
                        ? "حدد الجداول الزمنية بناءً على النطاق والتعقيد. اسمح بوقت للاختبار والتدريب والتعديل."
                        : "Set timelines based on scope and complexity. Allow time for testing, training, and adjustment."
                      }
                    </p>
                  </div>
                </section>
              </div>

              <div className="mb-16">
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-all shadow-lg">
                      <img src={roadmapPath} alt="Odoo Journey Roadmap" className="w-full h-auto" />
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl max-h-[90vh]">
                    <img src={roadmapPath} alt="Odoo Journey Roadmap" className="w-full h-auto" />
                  </DialogContent>
                </Dialog>
              </div>

              <div className="mb-16">
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-all shadow-lg">
                      <img src={comparisonPath} alt="Odoo Trap vs Solution" className="w-full h-auto" />
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl max-h-[90vh]">
                    <img src={comparisonPath} alt="Odoo Trap vs Solution" className="w-full h-auto" />
                  </DialogContent>
                </Dialog>
              </div>

              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? "لماذا هذه التحديات شائعة في المملكة العربية السعودية" : "Why These Challenges Are Common in Saudi Arabia"}
              </h2>
              <p className="mb-6">
                {language === 'ar'
                  ? "غالباً ما تعمل الشركات السعودية في ظل:"
                  : "Saudi businesses often operate with:"
                }
              </p>
              <ul className={`grid md:grid-cols-3 gap-4 mb-8 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                <li className="bg-neutral-50 p-4 rounded-lg border border-neutral-100 flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-primary" />
                  <span>{language === 'ar' ? "فروع متعددة" : "Multiple branches"}</span>
                </li>
                <li className="bg-neutral-50 p-4 rounded-lg border border-neutral-100 flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-primary" />
                  <span>{language === 'ar' ? "توسع سريع" : "Rapid expansion"}</span>
                </li>
                <li className="bg-neutral-50 p-4 rounded-lg border border-neutral-100 flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-primary" />
                  <span>{language === 'ar' ? "ضغوط امتثال قوية" : "Strong compliance pressure"}</span>
                </li>
              </ul>
              <p className="mb-12 font-medium">
                {language === 'ar'
                  ? "تتطلب هذه العوامل تخطيطاً منظماً وتنفيذاً منضبطاً."
                  : "These factors require structured planning and disciplined execution."
                }
              </p>

              <div className="bg-neutral-900 text-white p-8 rounded-2xl mb-12 shadow-xl">
                <h2 className="text-2xl font-bold mb-6">
                  {language === 'ar' ? "كيف تتعامل Accurates مع تطبيقات Odoo" : "How Accurates Approaches Odoo Implementations"}
                </h2>
                <p className="text-neutral-300 mb-6">
                  {language === 'ar'
                    ? "في Accurates، تتبع تطبيقات Odoo نهجاً منظماً:"
                    : "At Accurates, Odoo implementations follow a structured approach:"
                  }
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>{language === 'ar' ? "وضوح عملية العمل قبل التكوين" : "Business process clarity before configuration"}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>{language === 'ar' ? "اعتبارات الامتثال المدمجة في تصميم النظام" : "Compliance considerations built into system design"}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>{language === 'ar' ? "تخصيص محكوم" : "Controlled customisation"}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>{language === 'ar' ? "تركيز قوي على جاهزية المستخدم" : "Strong focus on user readiness"}</span>
                  </li>
                </ul>
                <p className="text-primary font-bold italic">
                  {language === 'ar' ? "هذا يقلل من المخاطر ويحسن استقرار النظام على المدى الطويل." : "This reduces risk and improves long term system stability."}
                </p>
              </div>

              <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                  {language === 'ar' ? "فكرة أخيرة" : "Final Thought"}
                </h2>
                <p className="text-lg text-neutral-700 mb-6">
                  {language === 'ar'
                    ? "معظم تحديات تطبيق Odoo يمكن تجنبها. إنها تنشأ عندما يتم الاستعجال في التخطيط وتجاهل الواقع المحلي. الشركات السعودية التي تتعامل مع Odoo بعمليات واضحة، وتوقعات واقعية، وتطبيق منظم تحقق نتائج أفضل بكثير."
                    : "Most Odoo implementation challenges are avoidable. They arise when planning is rushed and local realities are ignored. Saudi businesses that approach Odoo with clear processes, realistic expectations, and structured implementation achieve far better outcomes."
                  }
                </p>
                <p className="text-xl font-bold text-primary">
                  {language === 'ar'
                    ? "الفرق ليس في البرنامج. بل في كيفية التعامل مع التنفيذ."
                    : "The difference is not the software. It is how the implementation is handled."
                  }
                </p>
              </div>

              <div className="bg-primary/5 p-8 rounded-2xl border-2 border-primary/20 mb-12 text-center">
                <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                  <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white h-12 px-8">
                    {language === 'ar' ? 'ابدأ رحلة Odoo الناجحة' : 'Start Your Successful Odoo Journey'}
                    <ChevronRight className={`ml-2 w-4 h-4 ${language === 'ar' ? 'rotate-180' : ''}`} />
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

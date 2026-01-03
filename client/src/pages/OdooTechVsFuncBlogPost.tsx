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
  Cpu,
  Settings2,
  CheckCircle2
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
import bannerPath from "../assets/Odoo_Tech_vs_Func_Banner.png";
import comparisonPath from "../assets/Odoo_Tech_vs_Func_Comparison.png";
import architectPath from "../assets/Odoo_Architect_vs_Builder.png";

export default function OdooTechVsFuncBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "مستشار Odoo التقني مقابل الوظيفي: من الذي تحتاجه الشركات السعودية حقاً؟"
    : "Odoo Technical vs Functional Consultant: Who Do Saudi Businesses Really Need?";
  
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
      ? "تعرف على الفرق بين المستشار التقني والوظيفي لنظام Odoo وكيف تختار التوازن الصحيح لمشروعك في السعودية."
      : "Learn the difference between Odoo technical and functional consultants and how to choose the right balance for your project in Saudi Arabia.",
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
          ? "الاستشاري التقني مقابل الوظيفي في Odoo | Accurates"
          : "Odoo Technical vs Functional Consultant | Accurates"
        }
        description={language === 'ar'
          ? "مقارنة شاملة بين الأدوار التقنية والوظيفية في مشاريع Odoo السعودية لمساعدتك في اتخاذ قرار توظيف صحيح."
          : "Comprehensive comparison between technical and functional roles in Saudi Odoo projects to help you make the right hiring decision."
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
            alt={language === 'ar' ? "مستشار Odoo التقني مقابل الوظيفي" : "Odoo Technical vs Functional Consultant"}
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
                {language === 'ar' ? 'مقارنة الأدوار' : 'Role Comparison'}
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6 leading-tight">
              {language === 'ar'
                ? "مستشار Odoo التقني مقابل الوظيفي: من الذي تحتاجه الشركات السعودية حقاً؟"
                : "Odoo Technical vs Functional Consultant: Who Do Saudi Businesses Really Need?"}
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
                  ? "عندما تخطط الشركات السعودية لتطبيق Odoo، يبرز سؤال واحد مبكراً وغالباً. هل نحتاج إلى مستشار تقني أم مستشار وظيفي؟"
                  : "When Saudi businesses plan an Odoo implementation, one question comes up early and often. Do we need a technical consultant or a functional consultant?"
                }
              </p>

              <p className="text-lg text-neutral-800 mb-8">
                {language === 'ar'
                  ? "تفشل العديد من المشاريع ليس بسبب اختيار البرنامج الخاطئ، ولكن بسبب إعطاء الأولوية للدور الخاطئ في الوقت الخاطئ. إن فهم الفرق بين هذين الدورين يمكن أن يوفر الوقت والمال والإحباط."
                  : "Many projects struggle not because the wrong software was chosen, but because the wrong role was prioritised at the wrong time. Understanding the difference between these two roles can save time, money, and frustration."
                }
              </p>

              <p className="text-lg text-neutral-800 mb-8 font-medium">
                {language === 'ar'
                  ? "تشرح هذه المقالة الفرق الحقيقي بين مستشاري Odoo التقنيين ومستشاري Odoo الوظيفيين، وكيف تختلف مسؤولياتهم، وكيف ينبغي للشركات السعودية أن تقرر ما تحتاجه بالفعل."
                  : "This article explains the real difference between Odoo technical consultants and Odoo functional consultants, how their responsibilities differ, and how Saudi businesses should decide what they actually need."
                }
              </p>

              <div className="space-y-12 mb-12">
                <section>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-6">{language === 'ar' ? "فهم الدورين بكلمات بسيطة" : "Understanding the Two Roles in Simple Terms"}</h2>
                  <div className="grid md:grid-cols-2 gap-8">
                    <Card className="border-primary/20 bg-primary/5">
                      <CardContent className="p-8">
                        <div className="flex items-center gap-3 mb-4">
                          <Settings2 className="w-8 h-8 text-primary" />
                          <h3 className="text-2xl font-bold text-neutral-900 m-0">
                            {language === 'ar' ? "ما هو مستشار Odoo الوظيفي؟" : "What Is an Odoo Functional Consultant?"}
                          </h3>
                        </div>
                        <p className="text-neutral-700 mb-4">
                          {language === 'ar'
                            ? "يركز المستشار الوظيفي على كيفية عمل الشركة وكيفية عكس هذه العمليات في Odoo."
                            : "A functional consultant focuses on how the business operates and how those operations should be reflected in Odoo."
                          }
                        </p>
                        <p className="font-semibold mb-2">{language === 'ar' ? "يعملون بشكل وثيق مع:" : "They work closely with:"}</p>
                        <ul className={`space-y-1 mb-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                          <li>{language === 'ar' ? "أصحاب الأعمال" : "Business owners"}</li>
                          <li>{language === 'ar' ? "الفرق المالية" : "Finance teams"}</li>
                          <li>{language === 'ar' ? "مديري العمليات" : "Operations managers"}</li>
                          <li>{language === 'ar' ? "المستخدمين النهائيين" : "End users"}</li>
                        </ul>
                        <p className="mt-4 text-sm">
                          {language === 'ar'
                            ? "مسؤوليتهم هي التأكد من تكوين Odoo بطريقة تدعم سير العمل الحقيقي، الموافقات، احتياجات التقارير، ومتطلبات الامتثال في المملكة العربية السعودية."
                            : "Their responsibility is to make sure Odoo is configured in a way that supports real workflows, approvals, reporting needs, and compliance requirements in Saudi Arabia."
                          }
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-blue-200 bg-blue-50">
                      <CardContent className="p-8">
                        <div className="flex items-center gap-3 mb-4">
                          <Cpu className="w-8 h-8 text-blue-600" />
                          <h3 className="text-2xl font-bold text-neutral-900 m-0">
                            {language === 'ar' ? "ما هو مستشار Odoo التقني؟" : "What Is an Odoo Technical Consultant?"}
                          </h3>
                        </div>
                        <p className="text-neutral-700 mb-4">
                          {language === 'ar'
                            ? "يركز المستشار التقني على كيفية عمل النظام داخلياً."
                            : "A technical consultant focuses on how the system works internally."
                          }
                        </p>
                        <p className="font-semibold mb-2">{language === 'ar' ? "يتعاملون مع:" : "They handle:"}</p>
                        <ul className={`space-y-1 mb-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                          <li>{language === 'ar' ? "تطوير الوحدات المخصصة" : "Custom module development"}</li>
                          <li>{language === 'ar' ? "التكامل مع أنظمة الطرف الثالث" : "Integrations with third-party systems"}</li>
                          <li>{language === 'ar' ? "تحسين الأداء" : "Performance optimisation"}</li>
                          <li>{language === 'ar' ? "نصوص ترحيل البيانات" : "Data migration scripts"}</li>
                          <li>{language === 'ar' ? "منطق الأمان والوصول" : "Security and access logic"}</li>
                        </ul>
                        <p className="mt-4 text-sm">
                          {language === 'ar'
                            ? "يعمل المستشارون التقنيون بشكل أساسي مع الكود وبنية النظام بدلاً من تصميم العمليات التجارية."
                            : "Technical consultants work primarily with code and system architecture rather than business process design."
                          }
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-6">{language === 'ar' ? "الفرق الجوهري الذي يهم" : "The Core Difference That Matters"}</h2>
                  <p className="text-lg text-neutral-800 mb-6">
                    {language === 'ar'
                      ? "أبسط طريقة لفهم الفرق هي كالتالي:"
                      : "The simplest way to understand the difference is this:"
                    }
                  </p>
                  <div className="bg-neutral-50 p-8 rounded-2xl border border-neutral-200 flex flex-col md:flex-row gap-8 items-center justify-around text-center mb-8">
                    <div className="flex-1">
                      <p className="text-primary font-bold text-xl mb-2">{language === 'ar' ? "المستشارون الوظيفيون يقررون ما يجب أن يفعله النظام" : "Functional consultants decide what the system should do"}</p>
                    </div>
                    <div className="h-px w-12 bg-neutral-300 md:h-12 md:w-px"></div>
                    <div className="flex-1">
                      <p className="text-blue-600 font-bold text-xl mb-2">{language === 'ar' ? "المستشارون التقنيون يقررون كيف يجب أن يفعل النظام ذلك" : "Technical consultants decide how the system should do it"}</p>
                    </div>
                  </div>
                  <p className="text-lg text-neutral-800">
                    {language === 'ar'
                      ? "تنشأ المشاكل عندما تتخطى الشركات التخطيط الوظيفي وتنتقل مباشرة إلى التطوير التقني."
                      : "Problems arise when businesses skip functional planning and jump directly into technical development."
                    }
                  </p>
                </section>
              </div>

              <div className="mb-12">
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-all shadow-lg">
                      <img src={architectPath} alt="Odoo Architect vs Builder" className="w-full h-auto" />
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh]">
                    <img src={architectPath} alt="Odoo Architect vs Builder" className="w-full h-auto" />
                  </DialogContent>
                </Dialog>
              </div>

              <div className="mb-12">
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-all shadow-lg">
                      <img src={comparisonPath} alt="Odoo Tech vs Func Comparison" className="w-full h-auto" />
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh]">
                    <img src={comparisonPath} alt="Odoo Tech vs Func Comparison" className="w-full h-auto" />
                  </DialogContent>
                </Dialog>
                <p className="mt-4 text-center text-neutral-600 italic">
                  {language === 'ar' ? "كلا الدورين مهمان، لكنهما غير قابلين للتبادل." : "Both roles are important, but they are not interchangeable."}
                </p>
              </div>

              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? "لماذا هذا القرار حاسم في المملكة العربية السعودية" : "Why This Decision Is Critical in Saudi Arabia"}
              </h2>
              <p className="text-lg text-neutral-800 mb-6">
                {language === 'ar'
                  ? "تعمل الشركات السعودية تحت ظروف محددة تزيد من التعقيد:"
                  : "Saudi businesses operate under specific conditions that increase complexity:"
                }
              </p>
              <ul className={`space-y-1 mb-8 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                <li>{language === 'ar' ? "الامتثال لضريبة القيمة المضافة والتقارير" : "VAT compliance and reporting"}</li>
                <li>{language === 'ar' ? "الفاتورة الإلكترونية (ZATCA) المرحلة الأولى والثانية" : "ZATCA e-invoicing Phase 1 and Phase 2"}</li>
                <li>{language === 'ar' ? "عمليات الفروع المتعددة" : "Multi-branch operations"}</li>
                <li>{language === 'ar' ? "الاستخدام باللغة العربية وثنائية اللغة" : "Arabic and bilingual usage"}</li>
                <li>{language === 'ar' ? "التوسع السريع المرتبط بمشاريع رؤية 2030" : "Rapid scaling tied to Vision 2030 projects"}</li>
              </ul>
              
              <p className="text-lg text-neutral-800 mb-6">
                {language === 'ar'
                  ? "هذه ليست مشاكل برمجية أولاً. إنها مشاكل عمليات وامتثال أولاً. بدون وضوح وظيفي، غالباً ما يتحرك التطوير التقني في الاتجاه الخاطئ."
                  : "These are not coding problems first. They are process and compliance problems first. Without functional clarity, technical development often moves in the wrong direction."
                }
              </p>

              <div className="grid md:grid-cols-2 gap-12 my-12">
                <section>
                  <h3 className="text-xl font-bold text-primary mb-4">{language === 'ar' ? "متى تحتاج الشركات السعودية لمستشار وظيفي أولاً" : "When Saudi Businesses Need a Functional Consultant First"}</h3>
                  <p className="mb-4">{language === 'ar' ? "يجب إشراك المستشار الوظيفي مبكراً إذا:" : "A functional consultant should be involved early if:"}</p>
                  <ul className={`space-y-2 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <span>{language === 'ar' ? "سير عمل الأعمال معقد أو غير موثق" : "Business workflows are complex or undocumented"}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <span>{language === 'ar' ? "مشاركة أقسام متعددة" : "Multiple departments are involved"}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <span>{language === 'ar' ? "تريد الإدارة تكلفة وجداول زمنية متوقعة" : "Management wants predictable cost and timelines"}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <span>{language === 'ar' ? "الامتثال يمثل مصدر قلق" : "Compliance is a concern"}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <span>{language === 'ar' ? "الشركة تنتقل من نظام ERP آخر" : "The company is migrating from another ERP"}</span>
                    </li>
                  </ul>
                  <p className="mt-4 font-medium">
                    {language === 'ar' ? "في معظم مشاريع Odoo السعودية، تحدد الاستشارات الوظيفية النجاح أو الفشل." : "In most Saudi Odoo projects, functional consulting defines success or failure."}
                  </p>
                </section>
                <section>
                  <h3 className="text-xl font-bold text-blue-600 mb-4">{language === 'ar' ? "متى يصبح المستشار التقني ضرورياً" : "When a Technical Consultant Becomes Essential"}</h3>
                  <p className="mb-4">{language === 'ar' ? "يصبح المستشار التقني حاسماً عندما:" : "A technical consultant becomes critical when:"}</p>
                  <ul className={`space-y-2 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                      <span>{language === 'ar' ? "سير العمل المخصص لا مفر منه" : "Custom workflows are unavoidable"}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                      <span>{language === 'ar' ? "التكامل مع البوابات الحكومية أو الأنظمة الخارجية" : "Integrations with government portals or external systems are required"}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                      <span>{language === 'ar' ? "الحاجة لتحسين الأداء" : "Performance needs optimisation"}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                      <span>{language === 'ar' ? "ترحيل كميات كبيرة من البيانات" : "Large data migration is involved"}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                      <span>{language === 'ar' ? "هناك حاجة لقواعد أمان متقدمة" : "Advanced security rules are needed"}</span>
                    </li>
                  </ul>
                  <p className="mt-4 italic">
                    {language === 'ar' ? "ومع ذلك، يجب أن يبدأ العمل التقني بعد الانتهاء من القرارات الوظيفية، وليس قبل ذلك." : "However, technical work should start after functional decisions are finalised, not before."}
                  </p>
                </section>
              </div>

              <section className="bg-red-50 p-8 rounded-2xl border-2 border-red-200 mb-12">
                <h2 className="text-2xl font-bold text-red-900 mb-4">
                  {language === 'ar' ? "خطأ شائع ترتكبه الشركات السعودية" : "A Common Mistake Saudi Businesses Make"}
                </h2>
                <p className="text-red-800 mb-4 font-medium">
                  {language === 'ar'
                    ? "تقوم العديد من الشركات بتوظيف مستشارين تقنيين في وقت مبكر جداً."
                    : "Many companies hire technical consultants too early."
                  }
                </p>
                <p className="text-red-800 mb-2">{language === 'ar' ? "غالباً ما يؤدي هذا إلى:" : "This often leads to:"}</p>
                <ul className={`space-y-1 text-red-700 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                  <li>{language === 'ar' ? "التخصيص قبل فهم الاحتياجات" : "Customisation before understanding needs"}</li>
                  <li>{language === 'ar' ? "إعادة العمل عند تغير المتطلبات" : "Rework when requirements change"}</li>
                  <li>{language === 'ar' ? "تكلفة صيانة عالية على المدى الطويل" : "Higher long-term maintenance cost"}</li>
                  <li>{language === 'ar' ? "تأخيرات قرب موعد التشغيل" : "Delays near go-live"}</li>
                </ul>
                <p className="mt-4 font-bold text-red-900">
                  {language === 'ar' ? "العمل التقني بدون وضوح وظيفي مكلف ومخاطرة كبيرة." : "Technical work without functional clarity is expensive and risky."}
                </p>
              </section>

              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? "كيف تتعامل Accurates مع هذا الأمر بشكل صحيح" : "How Accurates Approaches This Correctly"}
              </h2>
              <p className="text-lg text-neutral-800 mb-8">
                {language === 'ar'
                  ? "في Accurates، يتم هيكلة مشاريع Odoo بحيث يأتي مواءمة الأعمال أولاً ويتبعه التنفيذ التقني. يعمل المستشارون الوظيفيون والتقنيون معاً، ولكن بمسؤوليات محددة بوضوح."
                  : "At Accurates, Odoo projects are structured so that business alignment comes first and technical execution follows. Functional and technical consultants work together, but with clearly defined responsibilities."
                }
              </p>

              {/* Consultants Section */}
              <div id="consultants" className="my-16">
                <div className="flex flex-col items-center mb-10 text-center">
                  <h3 className="text-3xl font-bold text-neutral-900 mb-4">
                    {language === 'ar' ? "المستشارون وراء مشاريع Odoo الناجحة في Accurates" : "Meet the Consultants Behind Successful Odoo Projects at Accurates"}
                  </h3>
                  <div className="w-20 h-1.5 bg-primary rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    { 
                      name: "Abin C.I", 
                      role: language === 'ar' ? "يقود الاستشارات الوظيفية وتنسيق المشاريع" : "Functional Lead & Project Coordinator",
                      link: "https://www.linkedin.com/in/abinc/",
                      desc: language === 'ar' ? "يركز على فهم متطلبات العمل، وتحديد سير العمل، وضمان أن قرارات التكوين تدعم العمليات الحقيقية بدلاً من الافتراضات." : "Abin leads functional consulting and project coordination. He focuses on understanding business requirements, defining workflows, and ensuring configuration decisions support real operations rather than assumptions."
                    },
                    { 
                      name: "Mohammed Roshan", 
                      role: language === 'ar' ? "استشاري عمليات سعودي" : "KSA Process Consultant",
                      link: "https://www.linkedin.com/in/mohammed-roshan-056b2bb4/",
                      desc: language === 'ar' ? "يعمل بشكل وثيق مع الفرق المحلية للتحقق من المتطلبات، وتكوين Odoo بدقة، والتأكد من ثقة المستخدمين قبل التشغيل." : "Based in Saudi Arabia, Roshan works closely with local teams to validate requirements, configure Odoo accurately, and ensure users are confident before go-live."
                    },
                    { 
                      name: "Shihas Subairkutty", 
                      role: language === 'ar' ? "خبير تقني-وظيفي" : "Techno-Functional Expert",
                      link: "https://www.linkedin.com/in/shihas-subairkutty-a86b2a7b/",
                      desc: language === 'ar' ? "يربط بين التخطيط الوظيفي والتنفيذ التقني، خاصة في مجالات مثل امتثال ZATCA والتكاملات وسلوك النظام المعقد." : "Shihas bridges functional planning with technical execution, especially in areas such as ZATCA compliance, integrations, and complex system behaviour."
                    }
                  ].map((member, idx) => (
                    <Card key={idx} className="border-neutral-200 hover:border-primary/50 hover:shadow-xl transition-all duration-300 group overflow-hidden flex flex-col h-full bg-white">
                      <CardContent className={`p-8 flex flex-col h-full ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                        <div className="mb-6">
                          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                            <User className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                          </div>
                          <h4 className="text-2xl font-bold text-neutral-900 mb-2 group-hover:text-primary transition-colors">
                            {member.name}
                          </h4>
                          <p className="text-primary font-semibold text-sm uppercase tracking-wider">
                            {member.role}
                          </p>
                        </div>
                        
                        <p className="text-neutral-600 leading-relaxed mb-8 flex-grow text-sm">
                          {member.desc}
                        </p>

                        <div className="pt-6 border-t border-neutral-100 flex items-center justify-between">
                          <a 
                            href={member.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-neutral-500 hover:text-primary transition-colors font-medium text-sm"
                          >
                            <Linkedin className="w-5 h-5" />
                            <span>LinkedIn Profile</span>
                          </a>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="bg-primary/5 p-8 rounded-2xl border-2 border-primary/20 mb-12 text-center">
                <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                  {language === 'ar' ? "إذن، من الذي تحتاجه؟" : "So, Who Do You Need?"}
                </h2>
                <p className="text-neutral-700 mb-8 max-w-2xl mx-auto">
                  {language === 'ar'
                    ? "بالنسبة لمعظم الشركات السعودية، الإجابة هي كلاهما، ولكن ليس في نفس الوقت."
                    : "For most Saudi businesses, the answer is both, but not at the same time."
                  }
                </p>
                <ul className={`space-y-2 mb-8 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                  <li>{language === 'ar' ? "ابدأ بمستشار وظيفي لتحديد المتطلبات" : "Start with a functional consultant to define requirements"}</li>
                  <li>{language === 'ar' ? "قدم مستشاراً تقنياً عندما يكون التطوير مبرراً" : "Introduce a technical consultant when development is justified"}</li>
                  <li>{language === 'ar' ? "حافظ على مواءمة كلاهما طوال المشروع" : "Keep both aligned throughout the project"}</li>
                </ul>
                <p className="text-neutral-600 italic mb-8">
                  {language === 'ar' ? "تخطي الخطوات أو عكس الترتيب يؤدي عادةً إلى مشاكل يمكن تجنبها." : "Skipping steps or reversing the order usually leads to avoidable problems."}
                </p>
                
                <h3 className="text-xl font-bold text-neutral-900 mb-4">{language === 'ar' ? "فكرة أخيرة" : "Final Thought"}</h3>
                <p className="text-neutral-700 mb-8 max-w-3xl mx-auto">
                  {language === 'ar'
                    ? "Odoo مرن، لكن المرونة بدون هيكل تخلق مخاطر. الشركات السعودية التي تفهم الفرق بين الاستشارات الوظيفية والتقنية تتخذ قرارات أفضل، وتتحكم في التكاليف بفعالية أكبر، وتحقق تطبيقات أكثر سلاسة. اختيار الدور الصحيح في الوقت المناسب ليس قراراً تقنياً. إنه قرار تجاري."
                    : "Odoo is flexible, but flexibility without structure creates risk. Saudi businesses that understand the difference between functional and technical consulting make better decisions, control costs more effectively, and achieve smoother implementations. Choosing the right role at the right time is not a technical decision. It is a business decision."
                  }
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                    <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white h-12 px-8">
                      {language === 'ar' ? 'تواصل مع خبراء Odoo' : 'Connect with Odoo Experts'}
                      <ChevronRight className={`ml-2 w-4 h-4 ${language === 'ar' ? 'rotate-180' : ''}`} />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

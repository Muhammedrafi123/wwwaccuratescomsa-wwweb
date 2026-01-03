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
      ? "كثير من تطبيقات Odoo في المملكة العربية السعودية تفشل لسبب بسيط واحد: يتم تكوين البرنامج ولكن لا يتم فهم العمل التجاري."
      : "Many Odoo implementations in Saudi Arabia fail for one simple reason. The software is configured, but the business is not understood.",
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
          ? "لماذا تفشل مشاريع Odoo بدون استشاري وظيفي في المملكة العربية السعودية - تعرف على الأسباب وكيفية تجنبها."
          : "Why Odoo Projects Fail Without a Functional Consultant in Saudi Arabia - learn the reasons and how to avoid them."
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
              <p className="text-lg text-neutral-800 leading-relaxed mb-6">
                {language === 'ar'
                  ? "تفشل العديد من تطبيقات Odoo في المملكة العربية السعودية لسبب بسيط واحد. يتم تكوين البرنامج، لكن لم يتم فهم العمل التجاري."
                  : "Many Odoo implementations in Saudi Arabia fail for one simple reason. The software is configured, but the business is not understood."
                }
              </p>
              <p className="text-lg text-neutral-800 leading-relaxed mb-8">
                {language === 'ar'
                  ? "Odoo بحد ذاته مرن وقوي. لكن المرونة بدون هيكل تؤدي إلى الارتباك والتأخير وإعادة العمل. هذا هو السبب في أن دور استشاري Odoo الوظيفي حاسم، خاصة للشركات السعودية التي تعمل بموجب ضريبة القيمة المضافة، والفوترة الإلكترونية لـ ZATCA، وبيئات الفروع المتعددة."
                  : "Odoo itself is flexible and powerful. But flexibility without structure leads to confusion, delays, and rework. This is why the role of an Odoo Functional Consultant is critical, especially for Saudi businesses operating under VAT, ZATCA e-invoicing, and multi-branch environments."
                }
              </p>
              <p className="text-lg text-neutral-800 leading-relaxed mb-12">
                {language === 'ar'
                  ? "يشرح هذا المقال ما يفعله استشاري Odoo الوظيفي حقاً، ولماذا يهم هذا الدور في المملكة العربية السعودية، وكيف يؤثر ذلك بشكل مباشر على التكلفة والجداول الزمنية واستقرار النظام على المدى الطويل."
                  : "This article explains what an Odoo functional consultant really does, why this role matters in Saudi Arabia, and how it directly affects cost, timelines, and long-term system stability."
                }
              </p>

              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? "ما هو الاستشاري الوظيفي لـ Odoo؟" : "What Is an Odoo Functional Consultant?"}
              </h2>
              <p className="text-lg text-neutral-800 leading-relaxed mb-6">
                {language === 'ar'
                  ? "الاستشاري الوظيفي لـ Odoo مسؤول عن مواءمة العمليات التجارية مع كيفية تكوين Odoo."
                  : "An Odoo functional consultant is responsible for aligning business operations with how Odoo is configured."
                }
              </p>
              <p className="text-lg font-semibold text-primary mb-6">
                {language === 'ar' ? "مهمتهم ليست كتابة الكود." : "Their job is not to write code."}
              </p>
              <p className="text-lg text-neutral-800 leading-relaxed mb-6">
                {language === 'ar'
                  ? "مهمتهم هي ضمان أن يعكس النظام كيفية عمل الشركة فعلياً."
                  : "Their job is to ensure the system reflects how the business actually works."
                }
              </p>
              <p className="text-lg text-neutral-800 leading-relaxed mb-6">
                {language === 'ar' ? "يعملون كجسر بين:" : "They act as the bridge between:"}
              </p>
              <ul className="list-disc pl-6 mb-8 space-y-2 text-neutral-800">
                <li>{language === 'ar' ? "أصحاب الأعمال والمديرين" : "Business owners and managers"}</li>
                <li>{language === 'ar' ? "المستخدمين النهائيين" : "End users"}</li>
                <li>{language === 'ar' ? "فرق التطوير التقني" : "Technical development teams"}</li>
              </ul>
              <p className="text-lg text-neutral-800 leading-relaxed mb-12">
                {language === 'ar'
                  ? "بدون هذا الدور، غالباً ما تنتهي الشركات بنظام ERP يعمل تقنياً ولكنه يفشل تشغيلياً."
                  : "Without this role, businesses often end up with an ERP system that technically works but operationally fails."
                }
              </p>

              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? "لماذا تحتاج الشركات السعودية إلى استشاريين وظيفيين أكثر من أي وقت مضى" : "Why Saudi Businesses Need Functional Consultants More Than Ever"}
              </h2>
              <p className="text-lg text-neutral-800 leading-relaxed mb-6">
                {language === 'ar'
                  ? "تواجه الشركات السعودية حقائق تشغيلية وتنظيمية لا تغطيها إعدادات ERP العامة بشكل جيد افتراضياً:"
                  : "Saudi companies face operational and regulatory realities that generic ERP setups do not cover well by default:"
                }
              </p>
              <ul className="list-disc pl-6 mb-12 space-y-2 text-neutral-800">
                <li>{language === 'ar' ? "الامتثال لضريبة القيمة المضافة والتقارير" : "VAT compliance and reporting"}</li>
                <li>{language === 'ar' ? "الفوترة الإلكترونية لـ ZATCA المرحلة 1 والمرحلة 2" : "ZATCA e-invoicing Phase 1 and Phase 2"}</li>
                <li>{language === 'ar' ? "الاستخدام باللغة العربية وثنائي اللغة" : "Arabic and bilingual usage"}</li>
                <li>{language === 'ar' ? "عمليات الفروع المتعددة عبر المدن" : "Multi-branch operations across cities"}</li>
                <li>{language === 'ar' ? "النمو السريع مدفوعاً بمشاريع رؤية 2030" : "Rapid growth driven by Vision 2030 projects"}</li>
              </ul>

              {/* Bridge Infographic */}
              <div className="mb-12">
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-all shadow-md">
                      <img src={bridgePath} alt="Odoo Implementation Bridge" className="w-full h-auto" />
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh]">
                    <img src={bridgePath} alt="Odoo Implementation Bridge" className="w-full h-auto" />
                  </DialogContent>
                </Dialog>
              </div>

              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? "المسؤوليات الجوهرية لاستشاري Odoo الوظيفي" : "Core Responsibilities of an Odoo Functional Consultant"}
              </h2>
              
              <h3 className="text-xl font-bold text-neutral-900 mb-4">{language === 'ar' ? "فهم العمليات التجارية الحقيقية" : "Understanding Real Business Processes"}</h3>
              <p className="text-lg text-neutral-800 leading-relaxed mb-6">
                {language === 'ar'
                  ? "يدرس الاستشاري كيفية إنجاز العمل فعلياً، وليس كيف يبدو على الورق. يتضمن ذلك تدفق المبيعات، وموافقات الشراء، وحركة المخزون، والقيود المحاسبية، وتتبع المشاريع أو العقود."
                  : "The consultant studies how work is actually done, not how it looks on paper. This includes sales flow, purchasing approvals, inventory movement, accounting entries, and project or contract tracking."
                }
              </p>

              <h3 className="text-xl font-bold text-neutral-900 mb-4">{language === 'ar' ? "ترجمة احتياجات العمل إلى تكوين Odoo" : "Translating Business Needs into Odoo Configuration"}</h3>
              <p className="text-lg text-neutral-800 leading-relaxed mb-6">
                {language === 'ar'
                  ? "يقدم Odoo العديد من الميزات، لكن قرارات التكوين تهم. يقرر الاستشاري الوظيفي الوحدات المطلوبة، وكيفية هيكلة سير العمل، والموافقات والضوابط اللازمة."
                  : "Odoo offers many features, but configuration decisions matter. The functional consultant decides which modules are required, how workflows should be structured, and what approvals and controls are needed."
                }
              </p>

              <h3 className="text-xl font-bold text-neutral-900 mb-4">{language === 'ar' ? "تحديد الفجوات والتحكم في التخصيص" : "Identifying Gaps and Controlling Customisation"}</h3>
              <p className="text-lg text-neutral-800 leading-relaxed mb-12">
                {language === 'ar'
                  ? "لا يتناسب كل متطلب مع معايير Odoo. يحدد الاستشاري ما يحتاج فعلياً إلى تخصيص وما لا يحتاج. يساعدون صناع القرار على فهم تأثير التكلفة والجدول الزمني."
                  : "Not every requirement fits standard Odoo. The consultant identifies what genuinely needs customisation and what does not. They help decision makers understand cost impact and timeline impact."
                }
              </p>

              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? "الاستشاري الوظيفي مقابل الاستشاري التقني" : "Functional Consultant vs Technical Consultant"}
              </h2>
              
              {/* Comparison Infographic */}
              <div className="mb-12">
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-all shadow-md">
                      <img src={comparisonPath} alt="Functional vs Technical Comparison" className="w-full h-auto" />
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
              <p className="text-lg text-neutral-800 leading-relaxed mb-6">
                {language === 'ar'
                  ? "توظيف استشاري وظيفي لا يزيد من تكلفة المشروع في معظم الحالات. بل إنه يقلل عادة من التكلفة الإجمالية."
                  : "Hiring a functional consultant does not increase project cost in most cases. It usually reduces total cost."
                }
              </p>
              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <Card className="bg-red-50 border-red-200">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-red-900 mb-4">{language === 'ar' ? "بدون استشاري وظيفي:" : "Without a functional consultant:"}</h4>
                    <ul className="space-y-2 text-red-800 text-sm">
                      <li>• {language === 'ar' ? "تتغير المتطلبات بشكل متأخر" : "Requirements change late"}</li>
                      <li>• {language === 'ar' ? "يزداد التخصيص" : "Customisation increases"}</li>
                      <li>• {language === 'ar' ? "يتأخر التشغيل الفعلي" : "Go-live is delayed"}</li>
                      <li>• {language === 'ar' ? "تتضاعف إصلاحات ما بعد التنفيذ" : "Post-implementation fixes multiply"}</li>
                    </ul>
                  </CardContent>
                </Card>
                <Card className="bg-green-50 border-green-200">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-green-900 mb-4">{language === 'ar' ? "مع استشاري وظيفي:" : "With a functional consultant:"}</h4>
                    <ul className="space-y-2 text-green-800 text-sm">
                      <li>• {language === 'ar' ? "المتطلبات واضحة في وقت مبكر" : "Requirements are clear early"}</li>
                      <li>• {language === 'ar' ? "التكوين مستقر" : "Configuration is stable"}</li>
                      <li>• {language === 'ar' ? "الصيانة طويلة الأمد أبسط" : "Long-term maintenance is simpler"}</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? "استشارات Odoo الوظيفية في Accurates" : "Odoo Functional Consulting at Accurates"}
              </h2>
              <p className="text-lg text-neutral-800 leading-relaxed mb-8">
                {language === 'ar'
                  ? "في Accurates، لا يتم التعامل مع الاستشارات الوظيفية كإضافة اختيارية. إنها الأساس لكل تطبيق ناجح. يعمل مستشارونا الوثيق مع الشركات السعودية لضمان أن يعكس Odoo العمليات الحقيقية، والمتطلبات التنظيمية، وخطط النمو."
                  : "At Accurates, functional consulting is not treated as an optional add-on. It is the foundation of every successful implementation. Our consultants work closely with Saudi businesses to ensure Odoo reflects real operations, regulatory requirements, and growth plans."
                }
              </p>

              {/* Consultants Section */}
              <div id="consultants" className="my-16">
                <div className="flex flex-col items-center mb-10 text-center">
                  <h3 className="text-3xl font-bold text-neutral-900 mb-4">
                    {language === 'ar' ? "مستشارو Odoo لدينا" : "Our Odoo Consultants"}
                  </h3>
                  <div className="w-20 h-1.5 bg-primary rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    { 
                      name: "Abin C.I", 
                      role: language === 'ar' ? "يقود الاستشارات الوظيفية وتنسيق المشاريع" : "Functional Lead & Project Coordinator",
                      link: "https://www.linkedin.com/in/abinc/",
                      desc: language === 'ar' ? "يركز على وضوح المتطلبات، والجداول الزمنية الواقعية، وضمان ترجمة التوقعات بدقة." : "Focuses on requirement clarity, realistic timelines, and ensuring business expectations are correctly translated."
                    },
                    { 
                      name: "Mohammed Roshan", 
                      role: language === 'ar' ? "استشاري عمليات سعودي" : "KSA Process Consultant",
                      link: "https://www.linkedin.com/in/mohammed-roshan-056b2bb4/",
                      desc: language === 'ar' ? "يعمل عن كثب مع العملاء المحليين على رسم خرائط العمليات والتكوين والتحقق من المستخدمين." : "Works closely with local clients on process mapping, configuration, and user validation."
                    },
                    { 
                      name: "Shihas Subairkutty", 
                      role: language === 'ar' ? "خبير تقني-وظيفي" : "Techno-Functional Expert",
                      link: "https://www.linkedin.com/in/shihas-subairkutty-a86b2a7b/",
                      desc: language === 'ar' ? "يجلب خبرة في مجالات مثل امتثال ZATCA وبيئات ERP المعقدة." : "Brings expertise in areas like ZATCA compliance and complex ERP environments."
                    }
                  ].map((member, idx) => (
                    <Card key={idx} className="border-neutral-200 hover:border-primary/50 hover:shadow-xl transition-all duration-300 group overflow-hidden flex flex-col h-full bg-white">
                      <CardContent className="p-8 flex flex-col h-full">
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
                        
                        <p className="text-neutral-600 leading-relaxed mb-8 flex-grow">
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
                          <div className="w-8 h-8 rounded-full bg-neutral-50 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                            <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-primary" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="bg-primary/5 p-8 rounded-2xl border-2 border-primary/20 mb-12 text-center">
                <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                  {language === 'ar' ? "هل تريد التحدث مع مستشار؟" : "Want to Talk to a Consultant?"}
                </h2>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                    <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white h-12 px-8">
                      {language === 'ar' ? 'احجز استشارة مجانية' : 'Book a Free Consultation'}
                      <ChevronRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href={language === 'ar' ? '/ar/services' : '/services'}>
                    <Button variant="outline" className="w-full sm:w-auto h-12 px-8">
                      {language === 'ar' ? 'استكشف خدماتنا' : 'Explore Our Services'}
                    </Button>
                  </Link>
                </div>
              </div>

              <p className="text-center text-neutral-500 italic">
                {language === 'ar'
                  ? "Odoo ليس مجرد برنامج. إنه نظام أعمال. بدون توجيه وظيفي مناسب، حتى أفضل ERP يمكن أن يفشل في تقديم قيمة."
                  : "Odoo is not just software. It is a business system. Without proper functional guidance, even the best ERP can fail to deliver value."
                }
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

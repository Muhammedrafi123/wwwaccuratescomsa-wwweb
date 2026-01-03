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
  CheckCircle2,
  Users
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
  const hreflangLinks = useHreflang();
  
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

      <main className={language === 'ar' ? 'rtl' : 'ltr'}>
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
                  ? "عندما تخطط الشركات السعودية لتطبيق Odoo، يبرز سؤال واحد مبكراً وغالباً: هل نحتاج إلى مستشار تقني أم مستشار وظيفي؟"
                  : "When Saudi businesses plan an Odoo implementation, one question comes up early and often. Do we need a technical consultant or a functional consultant?"
                }
              </p>

              {/* Roles Section */}
              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <Card className="border-primary/20 bg-primary/5">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <Settings2 className="w-8 h-8 text-primary" />
                      <h2 className="text-2xl font-bold text-neutral-900 m-0">
                        {language === 'ar' ? "المستشار الوظيفي" : "Functional Consultant"}
                      </h2>
                    </div>
                    <p className="text-neutral-700">
                      {language === 'ar'
                        ? "يركز على كيفية عمل الشركة وكيفية عكس ذلك في Odoo. يعمل مع الإدارة، الفرق المالية، والعمليات لضمان مواءمة النظام مع الواقع السعودي."
                        : "Focuses on how the business operates and how those operations should be reflected in Odoo. Works with management, finance, and ops to ensure alignment."
                      }
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-blue-200 bg-blue-50">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <Cpu className="w-8 h-8 text-blue-600" />
                      <h2 className="text-2xl font-bold text-neutral-900 m-0">
                        {language === 'ar' ? "المستشار التقني" : "Technical Consultant"}
                      </h2>
                    </div>
                    <p className="text-neutral-700">
                      {language === 'ar'
                        ? "يركز على كيفية عمل النظام داخلياً. يتعامل مع تطوير الوحدات المخصصة، التكاملات، تحسين الأداء، وهيكل النظام البرمجي."
                        : "Focuses on how the system works internally. Handles custom module development, integrations, performance, and system architecture."
                      }
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Architect vs Builder Infographic */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">
                  {language === 'ar' ? "المهندس المعماري مقابل البناء" : "The Architect vs. The Builder"}
                </h2>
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
                <div className="mt-6 flex flex-col md:flex-row gap-8 justify-center items-center text-center">
                  <div className="flex-1">
                    <p className="font-bold text-primary text-lg mb-1">{language === 'ar' ? "المستشار الوظيفي يقرر:" : "Functional consultants decide:"}</p>
                    <p className="text-neutral-700">{language === 'ar' ? "ما الذي يجب أن يفعله النظام" : "What the system should do"}</p>
                  </div>
                  <div className="text-3xl text-neutral-300 hidden md:block">|</div>
                  <div className="flex-1">
                    <p className="font-bold text-blue-600 text-lg mb-1">{language === 'ar' ? "المستشار التقني يقرر:" : "Technical consultants decide:"}</p>
                    <p className="text-neutral-700">{language === 'ar' ? "كيف يجب أن يفعل النظام ذلك" : "How the system should do it"}</p>
                  </div>
                </div>
              </div>

              {/* Comparison Chart Infographic */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">
                  {language === 'ar' ? "مقارنة تفصيلية للأدوار" : "Detailed Role Comparison"}
                </h2>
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
              </div>

              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? "لماذا هذا القرار حاسم في السعودية؟" : "Why This Decision Is Critical in Saudi Arabia"}
              </h2>
              <p className="text-lg text-neutral-800 mb-6">
                {language === 'ar'
                  ? "تعمل الشركات السعودية تحت ظروف محددة تزيد من التعقيد مثل ZATCA ورؤية 2030. هذه ليست مشاكل برمجية أولاً؛ إنها مشاكل عمليات وامتثال أولاً."
                  : "Saudi businesses operate under specific conditions like ZATCA and Vision 2030. These are not coding problems first; they are process and compliance problems first."
                }
              </p>

              <div className="grid md:grid-cols-2 gap-12 my-12">
                <div>
                  <h3 className="text-xl font-bold text-primary mb-4">{language === 'ar' ? "متى تحتاج لوظيفي أولاً؟" : "When You Need Functional First"}</h3>
                  <ul className="space-y-3">
                    {[
                      { en: "Workflows are complex or undocumented", ar: "سير العمل معقد أو غير موثق" },
                      { en: "Multiple departments are involved", ar: "مشاركة أقسام متعددة" },
                      { en: "Compliance is a core concern (ZATCA)", ar: "الامتثال مصدر قلق أساسي (ZATCA)" }
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-neutral-700">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                        <span>{language === 'ar' ? item.ar : item.en}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-blue-600 mb-4">{language === 'ar' ? "متى يصبح التقني ضرورياً؟" : "When Technical Becomes Essential"}</h3>
                  <ul className="space-y-3">
                    {[
                      { en: "Custom modules are unavoidable", ar: "لا يمكن تجنب الوحدات المخصصة" },
                      { en: "Integrations with government portals", ar: "التكامل مع البوابات الحكومية" },
                      { en: "Large-scale data migration", ar: "هجرة بيانات واسعة النطاق" }
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-neutral-700">
                        <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                        <span>{language === 'ar' ? item.ar : item.en}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Consultants Section */}
              <div id="consultants" className="my-16">
                <div className="flex flex-col items-center mb-10 text-center">
                  <h3 className="text-3xl font-bold text-neutral-900 mb-4">
                    {language === 'ar' ? "فريق خبراء Accurates" : "Meet the Accurates Team"}
                  </h3>
                  <div className="w-20 h-1.5 bg-primary rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    { 
                      name: "Abin C.I", 
                      role: language === 'ar' ? "قائد الاستشارات الوظيفية" : "Functional Lead",
                      link: "https://www.linkedin.com/in/abinc/",
                      desc: language === 'ar' ? "يركز على فهم متطلبات العمل وضمان أن قرارات التكوين تدعم العمليات الحقيقية." : "Focuses on understanding business requirements and ensuring configuration supports real operations."
                    },
                    { 
                      name: "Mohammed Roshan", 
                      role: language === 'ar' ? "استشاري عمليات سعودي" : "KSA Process Consultant",
                      link: "https://www.linkedin.com/in/mohammed-roshan-056b2bb4/",
                      desc: language === 'ar' ? "يعمل عن كثب مع الفرق المحلية للتحقق من المتطلبات وتكوين Odoo بدقة." : "Works closely with local teams to validate requirements and configure Odoo accurately."
                    },
                    { 
                      name: "Shihas Subairkutty", 
                      role: language === 'ar' ? "خبير تقني-وظيفي" : "Techno-Functional Expert",
                      link: "https://www.linkedin.com/in/shihas-subairkutty-a86b2a7b/",
                      desc: language === 'ar' ? "يربط التخطيط الوظيفي بالتنفيذ التقني، خاصة في مجالات ZATCA والتكاملات." : "Bridges functional planning with technical execution, especially for ZATCA and integrations."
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
                  {language === 'ar' ? "من الذي تحتاجه حقاً؟" : "Who Do You Really Need?"}
                </h2>
                <p className="text-neutral-700 mb-8 max-w-2xl mx-auto">
                  {language === 'ar'
                    ? "بالنسبة لمعظم الشركات السعودية، الإجابة هي كلاهما، ولكن ليس في نفس الوقت. ابدأ بالوظيفي لتحديد المتطلبات، ثم قدم التقني عندما يكون التطوير مبرراً."
                    : "For most Saudi businesses, the answer is both, but not at the same time. Start with functional to define requirements, then introduce technical when development is justified."
                  }
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                    <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white h-12 px-8">
                      {language === 'ar' ? 'ناقش احتياجات فريقك' : 'Discuss Your Team Needs'}
                      <ChevronRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href={language === 'ar' ? '/ar/services' : '/services'}>
                    <Button variant="outline" className="w-full sm:w-auto h-12 px-8">
                      {language === 'ar' ? 'خدمات الاستشارات لدينا' : 'Our Consulting Services'}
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

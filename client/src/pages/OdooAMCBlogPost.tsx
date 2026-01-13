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
  ShieldCheck,
  Wrench,
  TrendingUp,
  Users,
  Timer,
  FileText,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { initImageOptimizations } from "@/utils/imageOptimization";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import bannerPath from "../assets/Odoo_AMC_Banner.png";
import shieldPath from "../assets/Odoo_AMC_Shield.png";
import enginePath from "../assets/Odoo_AMC_Engine.png";

export default function OdooAMCBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "ما هو Odoo AMC؟ شرح الدعم والصيانة واتفاقية مستوى الخدمة"
    : "What Is Odoo AMC? Support, Maintenance & SLA Explained";
  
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
      ? "دليل شامل حول عقد الصيانة السنوي (AMC) لـ Odoo ، بما في ذلك خدمات الدعم واتفاقيات مستوى الخدمة (SLAs) وفوائدها للشركات."
      : "Comprehensive guide on Odoo Annual Maintenance Contract (AMC), including support services, SLAs, and benefits for businesses.",
    "image": bannerPath,
    "author": {
      "@type": "Person",
      "name": "Muhammed Roshan",
      "jobTitle": language === 'ar' ? "استشاري أودو" : "Odoo Consultant"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Accurate Management Systems",
      "logo": {
        "@type": "ImageObject",
        "url": "https://accurates.com.sa/logo.png"
      }
    },
    "datePublished": "2026-01-13",
    "dateModified": "2026-01-13"
  };

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "ما هو Odoo AMC؟ | أكيوريت"
          : "What is Odoo AMC? | Accurates"
        }
        description={language === 'ar'
          ? "تعرف على عقد الصيانة السنوي (AMC) لنظام Odoo. اكتشف كيف يضمن استقرار نظامك من خلال الدعم المخصص واتفاقيات مستوى الخدمة."
          : "Learn about the Odoo Annual Maintenance Contract (AMC). Discover how it ensures your system's stability through dedicated support and SLAs."
        }
      />
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>

      <main className={language === 'ar' ? 'rtl text-right' : 'ltr text-left'}>
        <section className="relative w-full h-[300px] md:h-[450px] overflow-hidden">
          <img 
            src={bannerPath} 
            alt={blogTitle}
            className="w-full h-full object-cover"
            loading="eager"
          />
        </section>

        <section className="bg-white border-b">
          <div className="container mx-auto px-6 py-8 max-w-4xl">
            <div className="flex flex-wrap gap-4 items-center mb-6">
              <div className="flex items-center gap-2 text-neutral-600">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">2026-01-13</span>
              </div>
              <div className="flex items-center gap-2 text-neutral-600">
                <Clock className="w-4 h-4" />
                <span className="text-sm">{language === 'ar' ? '8 دقائق قراءة' : '8 min read'}</span>
              </div>
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {language === 'ar' ? 'خدمات AMC' : 'AMC Services'}
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6 leading-tight">
              {blogTitle}
            </h1>

            <div className="flex justify-between items-center gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-neutral-900">Muhammed Roshan</p>
                  <p className="text-sm text-neutral-600">Odoo ERP Consultant</p>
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
                      {copied ? (language === 'ar' ? 'تم النسخ!' : 'Copied!') : (language === 'ar' ? 'نسخ الرابط' : 'Copy link')}
                    </Button>
                    <Button variant="ghost" size="sm" className="justify-start gap-2" onClick={shareViaWhatsApp}>
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp
                    </Button>
                    <Button variant="ghost" size="sm" className="justify-start gap-2" onClick={shareViaLinkedIn}>
                      <Linkedin className="w-4 h-4" />
                      LinkedIn
                    </Button>
                    <Button variant="ghost" size="sm" className="justify-start gap-2" onClick={shareViaEmail}>
                      <Mail className="w-4 h-4" />
                      Email
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </section>

        <article className="bg-neutral-50 py-12">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-neutral-700 leading-relaxed mb-8">
                {language === 'ar' 
                  ? "يرمز \"Odoo AMC\" إلى عقد الصيانة السنوي. من الناحية العملية ، فإن AMC هو اتفاقية دعم وصيانة سنوية توقعها مع شريك Odoo (أو مزود خدمة) لتغطية نظام Odoo الخاص بك. باختصار ، هي حزمة دعم مضمونة تضمن حصولك على المساعدة طالما أنك تحتفظ بالعقد."
                  : "“Odoo AMC” stands for Annual Maintenance Contract. In practice, an AMC is a yearly support and maintenance agreement you sign with an Odoo partner (or service provider) to cover your Odoo system. Essentially, it is a bundled support package that guarantees you’ll have help as long as you maintain the contract."}
              </p>

              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer hover:opacity-95 transition-opacity my-12">
                    <img src={shieldPath} alt="Odoo AMC Protective Shield" className="w-full rounded-xl shadow-lg border" />
                    <p className="text-center text-sm text-neutral-500 mt-2">{language === 'ar' ? "انقر للتكبير: درع حماية Odoo AMC" : "Click to enlarge: The Odoo AMC Protective Shield"}</p>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-5xl">
                  <img src={shieldPath} alt="Odoo AMC Protective Shield" className="w-full h-auto" />
                </DialogContent>
              </Dialog>

              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6">{language === 'ar' ? "بموجب Odoo AMC، تتلقى بشكل عام:" : "Under an Odoo AMC, you generally receive:"}</h2>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "فريق دعم مخصص" : "Dedicated support team"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "يقوم مزود الخدمة الخاص بك بتعيين مستشارين ومطورين يفهمون نظامك. يقومون بمعالجة المشكلات فور ظهورها وإصلاح الأخطاء والحفاظ على عمل النظام بسلاسة. وهذا يعني أنه بدلاً من انتظار تذكرة خدمة عشوائية ، لديك أشخاص معروفون يدعمون بيئة Odoo الخاصة بك." : "Your provider assigns consultants and developers who understand your system. They handle issues as they arise, fix bugs, and keep the system running smoothly. This means instead of waiting for an ad-hoc service ticket, you have known people who backstop your Odoo environment."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Wrench className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "الصيانة والتحديثات الدورية" : "Regular maintenance and updates"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "غالبًا ما يغطي العقد صيانة النظام الدورية - تطبيق تحديثات Odoo البسيطة ، وإجراء تحسين لقاعدة البيانات ، والتأكد من عمل النسخ الاحتياطية. يمكن أن يشمل فحوصات الصحة الروتينية مثل ضبط الأداء ومراجعات السجلات." : "The contract often covers periodic system maintenance – applying minor Odoo updates, performing database optimization, and ensuring backups are working. It can include routine health checks (performance tuning, log reviews)."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "الترقيات والتحسينات" : "Upgrades and enhancements"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "اعتماداً على خطتك ، تتضمن بعض حزم AMC عدداً معيناً من الساعات للتحسينات البسيطة أو الاستشارات. لذا ، إذا كنت بحاجة إلى تقرير جديد أو تعديل بسيط في الوحدة ، فيمكن القيام بذلك بموجب عقد AMC." : "Depending on your plan, some AMC packages include a certain number of hours for minor enhancements or consulting. So if you need a new report or a small module tweak, it can be done under the AMC."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Timer className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "ضمانات وقت الاستجابة (SLA)" : "Response time guarantees (SLA)"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "تحدد معظم عقود AMC اتفاقيات مستوى الخدمة. على سبيل المثال ، \"يتم الرد على المشكلات الحرجة في غضون 24 ساعة ، والمشكلات العادية في غضون 72 ساعة\". وهذا يمنحك راحة البال بشأن وقت التشغيل." : "Most AMCs define SLAs. For example, “critical issues responded to within 24 hours, normal issues within 72 hours.” This gives you peace of mind on uptime."}</p>
                  </div>
                </div>
              </div>

              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer hover:opacity-95 transition-opacity my-12">
                    <img src={enginePath} alt="Odoo AMC Value Engine" className="w-full rounded-xl shadow-lg border" />
                    <p className="text-center text-sm text-neutral-500 mt-2">{language === 'ar' ? "انقر للتكبير: محرك قيمة Odoo AMC" : "Click to enlarge: The Odoo AMC Value Engine"}</p>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-5xl">
                  <img src={enginePath} alt="Odoo AMC Value Engine" className="w-full h-auto" />
                </DialogContent>
              </Dialog>

              <div className="bg-white p-8 rounded-2xl border shadow-sm my-12">
                <h3 className="text-xl font-bold mb-4">{language === 'ar' ? "لماذا تحتاج إلى AMC؟" : "Why do you need an AMC?"}</h3>
                <p className="text-neutral-700 mb-6">
                  {language === 'ar' 
                    ? "برامج الأعمال تحتاج دائماً إلى دعم. قد ينسى الموظفون كيفية القيام بعملية ما ، أو قد تتغير القواعد الضريبية ، أو قد تنشأ مشكلة في الشبكة. إذا لم يكن لديك خبرة داخلية في Odoo ، فإن AMC يضمن وجود خبراء تحت الطلب. بدون ذلك ، ستكلف المشكلات البسيطة أو التعديلات المطلوبة وقتاً ومالاً في كل مرة تحدث فيها."
                    : "Business software always needs support. Employees may forget how to do a process, tax rules may change, or a network issue may arise. If you don’t have in-house Odoo expertise, an AMC ensures you have experts on call. Without it, minor issues or needed tweaks would cost time and money each time they occur."}
                </p>
                <div className="flex items-start gap-3 bg-primary/5 p-4 rounded-lg">
                  <AlertCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <p className="text-sm font-medium">
                    {language === 'ar'
                      ? "بالنسبة لنسخ On-premise أو Community، يعد AMC ضرورياً غالباً لضمان استقرار عمليات ERP وتجنب الأخطاء غير المتوقعة."
                      : "For on-premise or Community setups, an AMC is often essential to ensure stable ERP operations and avoid unpredictable errors."}
                  </p>
                </div>
              </div>

              <div className="bg-primary text-white p-8 rounded-2xl shadow-xl mt-16">
                <div className="flex items-center gap-4 mb-4">
                  <ShieldCheck className="w-8 h-8" />
                  <h3 className="text-2xl font-bold">{language === 'ar' ? "باختصار" : "In short"}</h3>
                </div>
                <p className="text-lg opacity-90 leading-relaxed">
                  {language === 'ar'
                    ? "عقد Odoo AMC هو اتفاقية دعم سنوية توفر مساعدة مستمرة لنظام Odoo الخاص بك. يتضمن عادةً موظفي دعم مخصصين ، ومهام صيانة ، وتحديثات ، واتفاقيات مستوى خدمة متفق عليها لحل المشكلات. فكر فيه كعقد خدمة يحمي استثمارك ويحافظ على سير نظام Odoo ERP الخاص بك بسلاسة طوال العام."
                    : "An Odoo AMC is a yearly support agreement providing ongoing help with your Odoo system. It typically includes dedicated support personnel, maintenance tasks, updates, and agreed SLAs for issue resolution. Think of it as a service contract that protects your investment and keeps your Odoo ERP running smoothly year-round."}
                </p>
              </div>
            </div>
          </div>
        </article>

        <section className="bg-white py-16">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <h2 className="text-3xl font-bold text-neutral-900 mb-6">{language === 'ar' ? "هل تبحث عن عقد صيانة موثوق لـ Odoo؟" : "Need a Reliable Odoo AMC?"}</h2>
            <p className="text-lg text-neutral-600 mb-10">
              {language === 'ar'
                ? "تقدم أكيوريت خطط AMC مخصصة تضمن حماية عملك واستمرارية نظامك."
                : "Accurates offers customized AMC plans that ensure your business is protected and your system stays stable."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="gap-2">
                  {language === 'ar' ? "اطلب عرض سعر AMC" : "Request an AMC Quote"}
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

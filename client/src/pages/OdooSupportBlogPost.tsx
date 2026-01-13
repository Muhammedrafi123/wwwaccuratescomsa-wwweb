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
  LifeBuoy,
  Wrench,
  GraduationCap,
  TrendingUp,
  RotateCw,
  ShieldCheck,
  FileText,
  Headphones
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { initImageOptimizations } from "@/utils/imageOptimization";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import bannerPath from "../assets/Odoo_Support_Banner.png";
import safetyNetPath from "../assets/Odoo_Support_Safety_Net.png";
import evolutionCyclePath from "../assets/Odoo_Evolution_Cycle.png";

export default function OdooSupportBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "شرح خدمات دعم Odoo: ماذا تتوقع بعد الانطلاق المباشر"
    : "Odoo Support Services Explained: What to Expect After Go-Live";
  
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
      ? "دليل شامل حول خدمات دعم Odoo بعد الانطلاق المباشر ، بما في ذلك مكاتب المساعدة والصيانة والتدريب والتحسينات المستمرة."
      : "Comprehensive guide on Odoo support services after go-live, including helpdesk, maintenance, training, and continuous improvements.",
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
          ? "خدمات دعم Odoo بعد الانطلاق | أكيوريت"
          : "Odoo Support Services Post Go-Live | Accurates"
        }
        description={language === 'ar'
          ? "تعرف على ما يمكن توقعه من خدمات دعم Odoo بعد الانطلاق المباشر. اكتشف أهمية الصيانة والتدريب واتفاقيات مستوى الخدمة (SLAs)."
          : "Learn what to expect from Odoo support services after go-live. Discover the importance of maintenance, training, and SLAs."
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
                <span className="text-sm">{language === 'ar' ? '10 دقائق قراءة' : '10 min read'}</span>
              </div>
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {language === 'ar' ? 'الدعم والصيانة' : 'Support & Maintenance'}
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
                  ? "بعد انطلاق نظام Odoo الخاص بك، يصبح الدعم والصيانة المستمران ضروريين. فكر في الأمر كبوليصة تأمين: حتى بعد التنفيذ الناجح، ستحتاج إلى مساعدة في استكشاف الأخطاء وإصلاحها والتحديثات والتدريب. تشترك معظم الشركات إما مع Odoo (لسحابة Enterprise) أو شريك معتمد لدعم ما بعد الإطلاق."
                  : "After your Odoo system goes live, ongoing support and maintenance become essential. Think of it as an insurance policy: even after successful implementation, you will need help with troubleshooting, updates, and training. Most businesses engage either Odoo (for Enterprise cloud) or a certified partner for post-launch support."}
              </p>

              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer hover:opacity-95 transition-opacity my-12">
                    <img src={safetyNetPath} alt="Odoo Support Safety Net" className="w-full rounded-xl shadow-lg border" />
                    <p className="text-center text-sm text-neutral-500 mt-2">{language === 'ar' ? "انقر للتكبير: شبكة أمان دعم Odoo" : "Click to enlarge: The Odoo Support Safety Net"}</p>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-5xl">
                  <img src={safetyNetPath} alt="Odoo Support Safety Net" className="w-full h-auto" />
                </DialogContent>
              </Dialog>

              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6">{language === 'ar' ? "إليك ما يتضمنه الدعم عادةً:" : "Here’s what support typically includes:"}</h2>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Headphones className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "مكتب المساعدة وحل المشكلات" : "Helpdesk and issue resolution"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "يجب أن يكون لديك طريقة للإبلاغ عن المشكلات (نظام تذاكر أو خط ساخن). سيقوم فريق الدعم بإصلاح الأخطاء أو أخطاء التكوين عند ظهورها. قد يكون هذا دعماً على مدار الساعة طوال أيام الأسبوع أو خلال ساعات العمل حسب عقدك. تحدد بعض الشركات اتفاقيات مستوى الخدمة (SLAs) الصارمة لأوقات الاستجابة." : "You should have a way to report problems (a ticket system or hotline). The support team will fix bugs or configuration errors as they arise. This might be 24/7 or business-hours support depending on your contract. Some providers define strict SLAs (service level agreements) for response times."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Wrench className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "مهام الصيانة الدورية" : "Regular maintenance tasks"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "ضمان بقاء النظام سليماً. يتضمن ذلك تطبيق التحديثات الطفيفة، إجراء صيانة قاعدة البيانات، تنظيف السجلات، ومراقبة الأداء. تتعامل Odoo Online و Odoo.sh مع الكثير من هذا تلقائياً (مثل النسخ الاحتياطي التلقائي)، ولكن يمكن للشركاء المساعدة في عمليات التثبيت الخاصة." : "Ensure the system stays healthy. This includes applying minor updates, performing database upkeep, cleaning up logs, and monitoring performance. Odoo Online and Odoo.sh handle much of this automatically (e.g. automatic backups), but partners can help on private installs."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "تدريب المستخدمين والتوثيق" : "User training and documentation"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "حتى بعد الانطلاق المباشر، قد يحتاج المستخدمون إلى تدريب تنشيطي أو أدلة حول الميزات الجديدة. تشمل خدمات الدعم الجيدة مساعدة المستخدمين النهائيين على الشعور بالراحة مع النظام، سواء كان ذلك تدريب الموظفين الجدد أو ورش عمل دورية." : "Even after go-live, users may need refresher training or guides on new features. Good support services include helping end users get comfortable with the system, whether through new staff training or occasional workshops."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "التحسينات والتطويرات" : "Enhancements and improvements"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "تسمح العديد من عقود الدعم بعدد معين من الساعات شهرياً للتحسينات الطفيفة – على سبيل المثال ، إضافة تقرير جديد أو تعديل تدفقات العمل. يساعد هذا النظام على التطور دون الحاجة إلى عرض أسعار مشروع جديد كامل في كل مرة." : "Many support contracts allow a certain number of hours per month for minor enhancements – for example, adding a new report or tweaking workflows. This helps the system evolve without requiring a full new project quote each time."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <RotateCw className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "حلقة تغذية راجعة مستمرة" : "Continuous feedback loop"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "قد يقوم الشريك بالتواصل معك بانتظام لمراجعة استخدام النظام والتخطيط للتحسينات. الدعم ليس مجرد إطفاء للحرائق؛ بل يتعلق بتنمية النظام مع نمو الشركة. \"الدعم المستمر بعد التنفيذ والاختبار وملاحظات المستخدمين ضرورية للحفاظ على الأداء والتكيف مع احتياجات العمل المتطورة\"." : "A partner may regularly check in with you to review system usage and plan improvements. Support isn’t just fire-fighting; it’s about growing the system as the company grows. “Continuous post-implementation support, testing, and user feedback are essential for maintaining performance and adapting to evolving business needs”."}</p>
                  </div>
                </div>
              </div>

              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer hover:opacity-95 transition-opacity my-12">
                    <img src={evolutionCyclePath} alt="Cycle of Odoo Evolution" className="w-full rounded-xl shadow-lg border" />
                    <p className="text-center text-sm text-neutral-500 mt-2">{language === 'ar' ? "انقر للتكبير: دورة تطور Odoo المستمرة" : "Click to enlarge: The Cycle of Continuous Odoo Evolution"}</p>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-5xl">
                  <img src={evolutionCyclePath} alt="Cycle of Odoo Evolution" className="w-full h-auto" />
                </DialogContent>
              </Dialog>

              <div className="bg-white p-8 rounded-2xl border shadow-sm my-12">
                <h3 className="text-xl font-bold mb-4">{language === 'ar' ? "من يقدم الدعم؟" : "Who provides support?"}</h3>
                <p className="text-neutral-700 mb-6">
                  {language === 'ar' 
                    ? "إذا اشتريت Odoo Enterprise (سحابي)، فلاحظ أن Odoo نفسها تقدم الدعم الأساسي: فهي تتعامل مع وقت التشغيل وإصلاح الأخطاء والترقيات كجزء من الاشتراك. بالنسبة لإصدار Community أو الإعدادات المحلية، يأتي الدعم من شريك التنفيذ الخاص بك أو مزود طرف ثالث."
                    : "If you purchase Odoo Enterprise (cloud), note that Odoo itself provides core support: they handle uptime, bug fixes, and upgrades as part of the subscription. For the Community edition or on-premise setups, support comes from your implementation partner or a third-party provider."}
                </p>
                <div className="flex items-start gap-3 bg-primary/5 p-4 rounded-lg">
                  <ShieldCheck className="w-6 h-6 text-primary mt-1" />
                  <p className="text-sm font-medium">
                    {language === 'ar'
                      ? "تأكد من توضيح اتفاقيات مستوى الخدمة (SLAs) الخاصة بك (ضمانات وقت التشغيل وأوقات الاستجابة) مسبقاً، حتى تعرف بالضبط مستوى الخدمة الذي ستتلقاه بعد الإطلاق."
                      : "Be sure to clarify your SLAs (uptime guarantees and response times) ahead of time, so you know exactly what level of service you’ll receive after launch."}
                  </p>
                </div>
              </div>

              <div className="bg-primary text-white p-8 rounded-2xl shadow-xl mt-16">
                <div className="flex items-center gap-4 mb-4">
                  <LifeBuoy className="w-8 h-8" />
                  <h3 className="text-2xl font-bold">{language === 'ar' ? "باختصار" : "In summary"}</h3>
                </div>
                <p className="text-lg opacity-90 leading-relaxed">
                  {language === 'ar'
                    ? "بعد الانطلاق المباشر، يجب أن تتوقع: مكتب مساعدة سريع الاستجابة، صيانة وتحديثات روتينية، تدريب مستمر للمستخدمين، وتوجيه للتحسينات. التفاصيل تعتمد على عقد الدعم أو الاشتراك الخاص بك."
                    : "After go-live you should expect: a responsive helpdesk, routine maintenance and updates, ongoing user training, and guidance for improvements. The specifics depend on your support contract or subscription."}
                </p>
              </div>
            </div>
          </div>
        </article>

        <section className="bg-white py-16">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <h2 className="text-3xl font-bold text-neutral-900 mb-6">{language === 'ar' ? "هل تبحث عن دعم موثوق لـ Odoo؟" : "Looking for Reliable Odoo Support?"}</h2>
            <p className="text-lg text-neutral-600 mb-10">
              {language === 'ar'
                ? "يوفر فريق أكيوريت خطط دعم شاملة لضمان استقرار ونمو نظامك."
                : "Accurates team provides comprehensive support plans to ensure the stability and growth of your system."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="gap-2">
                  {language === 'ar' ? "استكشف خطط الدعم لدينا" : "Explore Our Support Plans"}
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

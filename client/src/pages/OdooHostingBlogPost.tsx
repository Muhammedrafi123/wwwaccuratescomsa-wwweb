import { useState, useEffect } from "react";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { 
  Calendar, 
  Clock, 
  User, 
  Users,
  Linkedin, 
  Mail, 
  Share2, 
  ChevronRight, 
  Copy, 
  MessageCircle,
  ArrowRight,
  Cloud,
  Server,
  Terminal,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Cpu,
  Database,
  ShieldCheck,
  Scale
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { initImageOptimizations } from "@/utils/imageOptimization";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import bannerPath from "../assets/Odoo_Hosting_Banner.png";
import scalePath from "../assets/Odoo_Hosting_Scale.png";
import treePath from "../assets/Odoo_Hosting_Decision_Tree.png";

export default function OdooHostingBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "شرح خيارات استضافة أودو: مقارنة بين الاستضافة المحلية والسحابية و Odoo.sh"
    : "Odoo Hosting Options Explained: On-Premise vs Cloud vs Odoo.sh";
  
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
      ? "دليل شامل حول خيارات استضافة Odoo وقابلية التوسع ، يساعدك في اختيار البيئة الأنسب لنمو شركتك."
      : "Comprehensive guide on Odoo hosting options and scalability, helping you choose the best environment for your company's growth.",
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
          ? "خيارات استضافة Odoo وقابلية التوسع | أكيوريت"
          : "Odoo Hosting Options & Scalability | Accurates"
        }
        description={language === 'ar'
          ? "قارن بين Odoo Online و Odoo.sh والاستضافة المحلية. تعرف على كيفية توسيع نظامك للتعامل مع آلاف المستخدمين."
          : "Compare Odoo Online, Odoo.sh, and On-Premise hosting. Learn how to scale your system to handle thousands of users."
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
                <span className="text-sm">{language === 'ar' ? '15 دقيقة قراءة' : '15 min read'}</span>
              </div>
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {language === 'ar' ? 'البنية التحتية' : 'Infrastructure'}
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
                  ? "يمكن استضافة Odoo بعدة طرق ، لكل منها ميزاتها. الخيارات الرئيسية هي الاستضافة المحلية (On-Premise) و Odoo Online (SaaS) و Odoo.sh (PaaS). اختر بناءً على مهاراتك التقنية واحتياجات التخصيص والميزانية."
                  : "Odoo can be hosted in several ways, each with trade-offs. The main options are On-Premise (self-hosted), Odoo Online (cloud SaaS), and Odoo.sh (cloud PaaS). Choose based on your technical skill, customization needs, and budget."}
              </p>

              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer hover:opacity-95 transition-opacity my-12">
                    <img src={scalePath} alt="Odoo Hosting Balance" className="w-full rounded-xl shadow-lg border" />
                    <p className="text-center text-sm text-neutral-500 mt-2">{language === 'ar' ? "انقر للتكبير: ميزان خيارات استضافة أودو" : "Click to enlarge: The Balance of Odoo Hosting Options"}</p>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-5xl">
                  <img src={scalePath} alt="Odoo Hosting Balance" className="w-full h-auto" />
                </DialogContent>
              </Dialog>

              <div className="space-y-12">
                <section>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-3">
                    <Cloud className="w-6 h-6 text-primary" />
                    {language === 'ar' ? "1. Odoo Online (SaaS)" : "1. Odoo Online (SaaS)"}
                  </h2>
                  <p>
                    {language === 'ar'
                      ? "هذه خدمة سحابية مدارة بالكامل من قبل شركة Odoo SA. يمكنك تشغيل نسخة Odoo في غضون دقائق - لا يلزم إعداد خادم. تتعامل Odoo مع جميع عمليات صيانة النظام: فهي تضمن توفر الخدمة بنسبة 99.9٪ تقريباً ، وتراقب المنصة على مدار الساعة طوال أيام الأسبوع ، وتقوم بنسخ احتياطي يومي. جميع التطبيقات الأساسية \"المعتمدة\" متاحة. المقايضة: لا يمكنك تثبيت وحدات مخصصة أو تعديل كود المصدر على Odoo Online."
                      : "This is a fully managed cloud service by Odoo SA. You get an Odoo instance up in minutes – no server setup needed. Odoo handles all system maintenance: they guarantee ~99.9% uptime, monitor the platform 24/7, and do daily backups. All core “certified” apps are available. The trade-off: you cannot install custom modules or modify source code on Odoo Online."}
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-3">
                    <Server className="w-6 h-6 text-primary" />
                    {language === 'ar' ? "2. الاستضافة المحلية (On-Premises)" : "2. On-Premises (Self-Hosted)"}
                  </h2>
                  <p>
                    {language === 'ar'
                      ? "تقوم بنشر Odoo على بنيتك التحتية الخاصة. يمنحك هذا حرية كاملة: وصول كامل إلى الخادم والكود وقاعدة البيانات. يمكنك تثبيت أي تطبيقات مخصصة أو من جهات خارجية دون قيود. ومع ذلك ، فإنك تتحمل أيضاً كل المسؤولية. تنصح Odoo بهذا فقط إذا كان لديك خبرة تقنية قوية. يجب عليك التعامل مع الأمان والنسخ الاحتياطي والتحديثات والقياس."
                      : "You deploy Odoo on your own infrastructure. This gives you complete freedom: full access to the server, code, and database. You can install any custom or third-party apps with no restrictions. However, you also take on all responsibility. Odoo recommends this only if you have strong technical expertise. You must handle security, backups, updates, and scaling."}
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-3">
                    <Terminal className="w-6 h-6 text-primary" />
                    {language === 'ar' ? "3. Odoo.sh (Cloud PaaS)" : "3. Odoo.sh (Cloud PaaS)"}
                  </h2>
                  <p>
                    {language === 'ar'
                      ? "منصة كخدمة من Odoo SA ، مصممة لعمليات التنفيذ المخصصة. إنها تجمع بين البيئة المدارة (مثل Odoo Online) والتحكم الكامل في الكود. يمكنك نشر أي تطبيقات معتمدة أو مجتمعية ، وحتى وحداتك المخصصة. يتضمن Odoo.sh أدوات للمطورين: التكامل مع GitHub ، ومحرر كود عبر الويب ، واختباراً مؤتمتاً."
                      : "A platform-as-a-service by Odoo SA, designed for customized implementations. It combines a managed environment (like Odoo Online) with full control over code. You can deploy any certified or community apps, and even your own custom modules. Odoo.sh includes developer tools: GitHub integration, web-based code editor, and automated testing."}
                  </p>
                </section>
              </div>

              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer hover:opacity-95 transition-opacity my-12">
                    <img src={treePath} alt="Odoo Hosting Decision Tree" className="w-full rounded-xl shadow-lg border" />
                    <p className="text-center text-sm text-neutral-500 mt-2">{language === 'ar' ? "انقر للتكبير: شجرة قرار استضافة أودو" : "Click to enlarge: The Odoo Hosting Decision Tree"}</p>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-5xl">
                  <img src={treePath} alt="Odoo Hosting Decision Tree" className="w-full h-auto" />
                </DialogContent>
              </Dialog>

              <h2 className="text-2xl font-bold text-neutral-900 mt-16 mb-6">{language === 'ar' ? "هل أودو قابل للتوسع؟" : "Is Odoo Scalable?"}</h2>
              <p>
                {language === 'ar'
                  ? "نعم - يمكن لـ Odoo التوسع لتلبية احتياجات الأعمال المتنامية ، ولكن يجب تصميمه للنمو من البداية. أثبت Odoo قدرته على التوسع في كلا الاتجاهين ، لكن كل حالة تتطلب هيكليتها الخاصة. وهذا يعني التخطيط لجوانب رئيسية:"
                  : "Yes – Odoo can scale to meet growing business needs, but it must be designed for growth from the start. Odoo has proven it can scale in both directions, but each case requires its own architecture. That means planning key aspects:"}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                <Card className="bg-white border-l-4 border-l-primary">
                  <CardContent className="p-6">
                    <Users className="w-8 h-8 text-primary mb-4" />
                    <h3 className="font-bold mb-2">{language === 'ar' ? "توسع عدد المستخدمين" : "User Scalability"}</h3>
                    <p className="text-sm text-neutral-600">{language === 'ar' ? "يمكن لـ Odoo دعم آلاف المستخدمين المتزامنين مع موازنة الحمل المناسبة وإعدادات العمال." : "Odoo can support thousands of simultaneous users with proper load balancing and worker settings."}</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-l-4 border-l-primary">
                  <CardContent className="p-6">
                    <Database className="w-8 h-8 text-primary mb-4" />
                    <h3 className="font-bold mb-2">{language === 'ar' ? "توسع البيانات" : "Data Scalability"}</h3>
                    <p className="text-sm text-neutral-600">{language === 'ar' ? "معالجة أكثر من 100,000 طلب يومياً من خلال تحسين قاعدة البيانات واستخدام نسخ القراءة." : "Processing over 100,000 orders per day through DB optimization and read replicas."}</p>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-primary/5 p-8 rounded-2xl border border-primary/10 my-12">
                <h3 className="text-xl font-bold mb-4">{language === 'ar' ? "كيفية توسيع Odoo بنجاح:" : "To scale Odoo successfully:"}</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-4 text-primary mt-1 flex-shrink-0" />
                    <span>{language === 'ar' ? "تحسين التصميم: قلل من الكود المخصص واستخدم ميزات Odoo الأصلية." : "Optimize the Design: Minimize custom code and use Odoo's native features."}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-4 text-primary mt-1 flex-shrink-0" />
                    <span>{language === 'ar' ? "اختيار استضافة قوية: استخدم خوادم قوية أو مجموعات قواعد بيانات." : "Choose Robust Hosting: Use powerful servers or database clusters."}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-4 text-primary mt-1 flex-shrink-0" />
                    <span>{language === 'ar' ? "الصيانة الدورية: أرشفة البيانات القديمة وإعادة بناء الفهارس باستمرار." : "Regular Maintenance: Archive old data and rebuild indexes continually."}</span>
                  </li>
                </ul>
              </div>

              <div className="bg-primary text-white p-8 rounded-2xl shadow-xl mt-16">
                <div className="flex items-center gap-4 mb-4">
                  <TrendingUp className="w-8 h-8" />
                  <h3 className="text-2xl font-bold">{language === 'ar' ? "الخلاصة" : "The Bottom Line"}</h3>
                </div>
                <p className="text-lg opacity-90 leading-relaxed">
                  {language === 'ar'
                    ? "يمكن لـ Odoo أن ينمو مع عملك. ولكن كما هو الحال مع أي نظام ، توقع الاستثمار في التخطيط والموارد المناسبة. مع الإعداد الصحيح ، سيتوسع Odoo بسلاسة ؛ وبدونه ، قد يواجه نظامك صعوبات مع زيادة البيانات والمستخدمين."
                    : "Odoo can grow with your business. But as with any system, expect to invest in proper planning and resources. With the right setup, Odoo will scale smoothly; without it, your system may struggle as data and users increase."}
                </p>
              </div>
            </div>
          </div>
        </article>

        <section className="bg-white py-16">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <h2 className="text-3xl font-bold text-neutral-900 mb-6">{language === 'ar' ? "هل تحتاج لمساعدة في اختيار الاستضافة؟" : "Need Help Choosing Your Hosting?"}</h2>
            <p className="text-lg text-neutral-600 mb-10">
              {language === 'ar'
                ? "يمكن لخبراء أكيوريت مساعدتك في تصميم بنية تحتية تضمن سرعة واستقرار نظامك مع نمو عملك."
                : "Accurates experts can help you design an infrastructure that ensures speed and stability as your business grows."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="gap-2">
                  {language === 'ar' ? "استشارة تقنية مجانية" : "Free Infrastructure Consultation"}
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

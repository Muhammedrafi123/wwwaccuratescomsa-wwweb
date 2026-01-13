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
  RefreshCw,
  AlertTriangle,
  History,
  ShieldCheck,
  Rocket,
  Search,
  Users,
  Database
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { initImageOptimizations } from "@/utils/imageOptimization";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import bannerPath from "../assets/Odoo_Upgrade_Banner.png";
import roadmapPath from "../assets/Odoo_Upgrade_Roadmap.png";
import riskRewardPath from "../assets/Odoo_Upgrade_Risk_Reward.png";

export default function OdooUpgradeBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "دليل ترقية Odoo: متى ولماذا وكيف يتم الترقية بأمان"
    : "Odoo Upgrade Guide: When, Why & How to Upgrade Safely";
  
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
      ? "دليل شامل حول ترقية نظام Odoo، يشمل الأسباب والتوقيت والخطوات العملية لضمان انتقال آمن وسلس."
      : "Comprehensive guide on upgrading Odoo, including why, when, and how to ensure a safe and smooth transition.",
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
          ? "دليل ترقية Odoo | أكيوريت"
          : "Odoo Upgrade Guide | Accurates"
        }
        description={language === 'ar'
          ? "تعلم كيفية ترقية نظام Odoo الخاص بك بأمان. اكتشف فوائد الترقية، وأفضل الممارسات للنسخ الاحتياطي، وكيفية تجنب توقف النظام."
          : "Learn how to upgrade your Odoo system safely. Discover the benefits of upgrading, backup best practices, and how to avoid system downtime."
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
                {language === 'ar' ? 'الصيانة والترقيات' : 'Maintenance & Upgrades'}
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
                  ? "تحافظ الترقيات المنتظمة على أمان Odoo وتحديثه. يأتي كل إصدار جديد من Odoo بميزات جديدة وإصلاحات للأخطاء وتصحيحات أمان، لذا فإن البقاء على إصدار قديم يمكن أن يعرضك لمشكلات."
                  : "Regular upgrades keep Odoo secure and up to date. Every new version of Odoo comes with new features, bug fixes, and security patches, so staying on an outdated release can expose you to issues."}
              </p>

              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer hover:opacity-95 transition-opacity my-12">
                    <img src={riskRewardPath} alt="Odoo Upgrade Risk vs Reward" className="w-full rounded-xl shadow-lg border" />
                    <p className="text-center text-sm text-neutral-500 mt-2">{language === 'ar' ? "انقر للتكبير: توازن المخاطر مقابل المكافآت في ترقية Odoo" : "Click to enlarge: The Odoo Upgrade Risk vs Reward Balance"}</p>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-5xl">
                  <img src={riskRewardPath} alt="Odoo Upgrade Risk vs Reward" className="w-full h-auto" />
                </DialogContent>
              </Dialog>

              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6">{language === 'ar' ? "لماذا يجب الترقية؟" : "Why upgrade?"}</h2>
              <p>
                {language === 'ar'
                  ? "إلى جانب التطبيقات الجديدة والواجهات الأجمل، تتضمن كل ترقية إصلاحات للأخطاء المعروفة والثغرات الأمنية. أيضاً، غالباً ما تعمل الإصدارات الأحدث على تحسين الأداء والقابلية للتوسع. أخيراً، تعني دورة حياة دعم Odoo أن الإصدارات الأقدم من 3 سنوات تصبح غير مدعومة. يضمن البقاء على الإصدارات الحالية الحصول على المساعدة وتجنب الترقيات القسرية في اللحظة الأخيرة."
                  : "Besides new apps and nicer interfaces, each upgrade includes fixes for known bugs and security vulnerabilities. Also, newer versions often improve performance and scaling. Finally, Odoo’s support lifecycle means versions older than 3 years become unsupported. Staying current ensures access to help and avoid forced last-minute upgrades."}
              </p>

              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6">{language === 'ar' ? "متى يجب الترقية؟" : "When to upgrade:"}</h2>
              <p>
                {language === 'ar'
                  ? "بمجرد أن يصبح الإصدار الرئيسي الجديد مستقراً وتحتاج إلى ميزاته أو دعمه، قم بجدولة ترقيتك. إذا كنت تستخدم Odoo.sh أو Online، فستتلقى إشعاراً عندما يصل إصدارك إلى نهاية العمر. يجب على مستخدمي الشركات (On-premise) التخطيط لترقية كل سنة إلى سنتين تقريباً. لا تتخطى أبداً العديد من الإصدارات في وقت واحد - فالفجوات الصغيرة تجعل الهجرة أسهل."
                  : "As soon as a new major version is stable and you need its features or support, schedule your upgrade. If you’re on Odoo.sh or Online, you’ll get a notification when your version reaches end-of-life. On-premise users should plan an upgrade roughly every 1–2 years. Never skip too many versions at once – smaller version gaps make migration easier."}
              </p>

              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6 flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-primary" />
                {language === 'ar' ? "كيفية الترقية بأمان:" : "How to upgrade safely:"}
              </h2>

              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer hover:opacity-95 transition-opacity my-12">
                    <img src={roadmapPath} alt="Odoo Upgrade Roadmap" className="max-w-full rounded-xl shadow-lg border mx-auto" />
                    <p className="text-center text-sm text-neutral-500 mt-2">{language === 'ar' ? "انقر للتكبير: خارطة طريق ترقية Odoo المنظمة" : "Click to enlarge: The Structured Odoo Upgrade Roadmap"}</p>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-5xl">
                  <img src={roadmapPath} alt="Odoo Upgrade Roadmap" className="w-full h-auto" />
                </DialogContent>
              </Dialog>

              <div className="space-y-8 mt-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Database className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "1. نسخ كل شيء احتياطياً" : "1. Backup Everything"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "قبل لمس أي شيء، قم بعمل نسخة احتياطية كاملة من قاعدة بياناتك ومخزن الملفات والكود المخصص. اختبر النسخة الاحتياطية باستعادتها على خادم منفصل للتأكد من عملها." : "Before touching anything, make a full backup of your database, filestore, and custom code. Test the backup by restoring it on a separate server to confirm it works."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Search className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "2. مراجعة الوحدات المخصصة" : "2. Review Custom Modules"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "تحقق من أن جميع الوحدات المخصصة وتطبيقات الطرف الثالث لديها إصدارات متوافقة مع إصدار Odoo الجديد. يحذر Odoo من أنه \"إذا كانت قاعدة بياناتك تحتوي على وحدات مخصصة، فلا يمكن ترقيتها حتى يتوفر إصدار من وحداتك المخصصة للإصدار المستهدف\"." : "Check that all custom modules and third-party apps have compatible versions for the new Odoo release. Odoo warns that “if your database contains custom modules, it cannot be upgraded until a version of your custom modules is available for the target version”."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <RefreshCw className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "3. طلب ترقية تجريبية" : "3. Request a Test Upgrade"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "إذا كنت تستخدم Odoo Online أو Odoo.sh، فاطلب قاعدة بيانات تجريبية مؤقتة تمت ترقيتها. ينصح Odoo بشدة بطلب قاعدة بيانات اختبار تمت ترقيتها أولاً وقضاء الوقت في اختبارها." : "If you use Odoo’s cloud or Odoo.sh, request a temporary upgraded test database. Odoo strongly recommends to request an upgraded test database first and spend time testing it."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "4. تنفيذ عمليات اختبار متعددة" : "4. Perform Multiple Test Runs"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "قم بتشغيل مجموعة الاختبار الكاملة على قاعدة البيانات التي تمت ترقيتها. اطلب من المستخدمين الرئيسيين مقارنة البيانات المهمة (إجمالي المبيعات، الأرصدة) بين القديم والجديد." : "Run your full test suite on the upgraded database. Have key users compare important data (sales totals, balances) between old and new."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "5. إصلاح المشكلات والتكرار" : "5. Fix Issues and Repeat"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "يجب إصلاح أي مشكلات يتم العثور عليها - تخصيصات مفقودة أو فجوات بيانات - وإعادة اختبارها. استمر في التكرار حتى تصبح بيئة الاختبار مستقرة تماماً." : "Any problems found – missing customizations, data gaps, or errors – must be fixed and retested. Keep iterating until the test environment is fully stable."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Rocket className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "6. جدولة الترقية" : "6. Schedule the Upgrade"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "بمجرد الرضا، خطط لتاريخ الانطلاق المباشر. أبلغ المستخدمين بوقت التوقف إذا لزم الأمر. خذ نسخة احتياطية نهائية من النظام المباشر قبل التبديل مباشرة." : "Once satisfied, plan a go-live date. Inform users of downtime if needed. Take a final backup of the live system just before switching."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <History className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "7. فحوصات ما بعد الترقية" : "7. Post-Upgrade Checks"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "بعد الانطلاق المباشر مباشرة، تحقق من عمل الوظائف الرئيسية. راقب أداء النظام وسجلات الأخطاء عن كثب، وقم بتدريب المستخدمين على أي تغييرات في الواجهة." : "Right after go-live, verify that key functions work. Monitor system performance and error logs closely, and train users on any interface changes."}</p>
                  </div>
                </div>
              </div>

              <div className="bg-primary text-white p-8 rounded-2xl shadow-xl mt-16">
                <h3 className="text-2xl font-bold mb-4">{language === 'ar' ? "الخلاصة" : "Summary"}</h3>
                <p className="text-lg opacity-90 leading-relaxed">
                  {language === 'ar'
                    ? "باتباع هذه الخطوات (التخطيط، النسخ الاحتياطي، الاختبار، الإصلاح، الانطلاق المباشر)، يمكنك تقليل المخاطر. تتيح لك النسخ الاحتياطية إمكانية التراجع إذا لزم الأمر، ويضمن الاختبار الشامل عمل الإصدار الجديد مع بياناتك وتخصيصاتك. باختصار: خطط للترقيات، ولا ترتجل، وتحقق دائماً في بيئة معزولة قبل لمس الإنتاج."
                    : "By following these steps (plan, backup, test, fix, go live), you minimize risk. Backups allow rollback if needed. Thorough testing ensures the new version works with your data and customizations. In short: plan upgrades, don’t improvise, and always validate in a sandbox before touching production."}
                </p>
              </div>
            </div>
          </div>
        </article>

        <section className="bg-white py-16">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <h2 className="text-3xl font-bold text-neutral-900 mb-6">{language === 'ar' ? "هل تخطط لترقية نظام Odoo الخاص بك؟" : "Planning to Upgrade Your Odoo System?"}</h2>
            <p className="text-lg text-neutral-600 mb-10">
              {language === 'ar'
                ? "يمكن لخبراء أكيوريت ضمان انتقال سلس وآمن دون فقدان بياناتك."
                : "Accurates experts can ensure a smooth and secure transition without losing your data."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="gap-2">
                  {language === 'ar' ? "احصل على مساعدة في الترقية" : "Get Upgrade Assistance"}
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

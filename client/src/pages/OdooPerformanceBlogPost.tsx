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
  Database,
  Zap,
  Server,
  Layers,
  Cpu,
  MousePointer2,
  HardDrive,
  BarChart3
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { initImageOptimizations } from "@/utils/imageOptimization";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import bannerPath from "../assets/Odoo_Performance_Banner.png";
import pyramidPath from "../assets/Odoo_Performance_Pyramid.png";
import enginePath from "../assets/Odoo_Data_Engine.png";

export default function OdooPerformanceBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "كيفية تحسين أداء Odoo لقواعد البيانات الضخمة"
    : "How to Improve Odoo Performance for Large Databases";
  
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
      ? "دليل شامل حول تحسين أداء Odoo للتعامل مع قواعد البيانات الكبيرة بفعالية وسرعة."
      : "Comprehensive guide on optimizing Odoo performance to handle large databases effectively and quickly.",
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
    "datePublished": "2026-01-10",
    "dateModified": "2026-01-10"
  };

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "تحسين أداء Odoo لقواعد البيانات الكبيرة | أكيوريت"
          : "Improve Odoo Performance for Large Databases | Accurates"
        }
        description={language === 'ar'
          ? "تعرف على كيفية تحسين أداء نظام Odoo للتعامل مع البيانات الضخمة، بما في ذلك الفهرسة، إعدادات العمال، وتحسين البنية التحتية."
          : "Learn how to optimize Odoo performance for large datasets, including indexing, worker settings, and infrastructure tuning."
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
                <span className="text-sm">2026-01-10</span>
              </div>
              <div className="flex items-center gap-2 text-neutral-600">
                <Clock className="w-4 h-4" />
                <span className="text-sm">{language === 'ar' ? '10 دقائق قراءة' : '10 min read'}</span>
              </div>
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {language === 'ar' ? 'الأداء والتحسين' : 'Performance & Optimization'}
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
                  ? "يمكن لقواعد البيانات الضخمة أن تبطئ نظام Odoo إذا لم يتم ضبطها بشكل صحيح. للحفاظ على استجابة نظام Odoo ERP الخاص بك مع نمو البيانات، ركز على عمليات قاعدة البيانات الفعالة وتهيئة Odoo."
                  : "Large databases can slow down Odoo if not properly tuned. To keep your Odoo ERP responsive as data grows, focus on efficient database operations and Odoo configuration."}
              </p>

              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6 flex items-center gap-3">
                <Database className="w-6 h-6 text-primary" />
                {language === 'ar' ? "أولاً: تحسين استعلامات قاعدة البيانات" : "First: Optimize Database Queries"}
              </h2>
              <p>
                {language === 'ar'
                  ? "تأكد من فهرسة حقول البحث الرئيسية. على سبيل المثال، قم بفهرسة حقول _rec_name و default_order بحيث تعمل عمليات البحث والفرز بشكل أسرع بكثير. تجنب الربط الكبير غير الضروري أو عمليات فحص الجداول الكاملة؛ بدلاً من ذلك استخدم LIMIT، و SELECT المفلتر، والربط على الحقول المفهرسة."
                  : "Make sure key search fields are indexed. For example, index the _rec_name and default_order fields so searches and sorting run much faster. Avoid unnecessarily large joins or full-table scans; instead use LIMIT, filtered SELECT, and joins on indexed fields."}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
                <Card className="bg-white border-l-4 border-l-primary">
                  <CardContent className="p-4 flex items-start gap-3">
                    <BarChart3 className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="font-bold">{language === 'ar' ? "الاستعلامات المجمعة" : "Batch queries"}</p>
                      <p className="text-sm text-neutral-600">{language === 'ar' ? "قسم مجموعات البيانات الكبيرة لتقليل حمل قاعدة البيانات." : "Divide large data sets into chunks to reduce database load."}</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-l-4 border-l-primary">
                  <CardContent className="p-4 flex items-start gap-3">
                    <Layers className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="font-bold">{language === 'ar' ? "فهرسة الأعمدة الرئيسية" : "Index key columns"}</p>
                      <p className="text-sm text-neutral-600">{language === 'ar' ? "تأكد من وجود فهارس لحقول البحث والفرز." : "Ensure search and sort fields have indexes."}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer hover:opacity-95 transition-opacity my-12">
                    <img src={enginePath} alt="Odoo Data Engine" className="w-full rounded-xl shadow-lg border" />
                    <p className="text-center text-sm text-neutral-500 mt-2">{language === 'ar' ? "انقر للتكبير: محرك بيانات Odoo المحسن" : "Click to enlarge: The Optimized Odoo Data Engine"}</p>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-5xl">
                  <img src={enginePath} alt="Odoo Data Engine" className="w-full h-auto" />
                </DialogContent>
              </Dialog>

              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6 flex items-center gap-3">
                <MousePointer2 className="w-6 h-6 text-primary" />
                {language === 'ar' ? "ثانياً: استفد من التحميل الكسول والترقيم" : "Second: Leverage Lazy Loading and Pagination"}
              </h2>
              <p>
                {language === 'ar'
                  ? "لا تقم بتحميل سجلات كاملة مقدماً. بدلاً من ذلك، استخدم ميزات ORM في Odoo مثل search(limit=...) وقم بتحميل السجلات فقط عند الحاجة. هذا النهج يقلل بشكل كبير من أوقات تحميل الصفحات."
                  : "Don’t load entire recordsets up front. Instead use Odoo’s ORM features like search(limit=...) and load records only when needed. This lazy approach dramatically cuts page-load times on large datasets."}
              </p>
              <ul className="list-disc list-inside space-y-2 mb-8 text-neutral-700">
                <li>{language === 'ar' ? "التحميل الكسول: جلب السجلات فقط عند الحاجة." : "Lazy loading: Fetch records only when needed."}</li>
                <li>{language === 'ar' ? "تجنب التحميل المسبق: لا تقم بتحميل جميع السجلات في الذاكرة ما لم يكن ذلك ضرورياً." : "Avoid upfront loads: Don’t load all records into memory unless required."}</li>
              </ul>

              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6 flex items-center gap-3">
                <Zap className="w-6 h-6 text-primary" />
                {language === 'ar' ? "ثالثاً: استخدام SQL المباشر للاستعلامات المعقدة" : "Third: Consider Direct SQL for Complex Queries"}
              </h2>
              <p>
                {language === 'ar'
                  ? "ORM الخاص بـ Odoo مريح، ولكن SQL الخام يمكن أن يكون أسرع للاستعلامات الثقيلة جداً. استخدم SQL فقط عند الضرورة واحرص على منع حقن SQL."
                  : "Odoo’s ORM is convenient, but raw SQL can be faster for very heavy queries. Use SQL only when necessary and take care to prevent SQL injection."}
              </p>

              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6 flex items-center gap-3">
                <Cpu className="w-6 h-6 text-primary" />
                {language === 'ar' ? "رابعاً: ضبط إعدادات العمال والذاكرة" : "Fourth: Tune Odoo’s Worker and Memory Settings"}
              </h2>
              <p>
                {language === 'ar'
                  ? "يعتمد أداء Odoo على عدد عمليات العمال (workers) التي تقوم بتشغيلها. المبدأ التوجيهي الشائع هو تعيين عدد عمال Odoo إلى (2 × عدد نوى المعالج) + 1."
                  : "Odoo’s performance depends on how many worker processes you run. A common guideline is to set the number of Odoo workers to (2 × CPU cores) + 1."}
              </p>
              <div className="bg-primary/5 p-6 rounded-xl border border-primary/10 my-8">
                <div className="flex gap-4 items-center mb-4">
                  <Server className="w-6 h-6 text-primary" />
                  <span className="font-bold">{language === 'ar' ? "قاعدة العمال الذهبية" : "Worker Golden Rule"}</span>
                </div>
                <p className="font-mono text-lg text-primary text-center py-4 bg-white rounded border">
                  Workers = (2 × CPU cores) + 1
                </p>
                <p className="mt-4 text-sm text-neutral-600">
                  {language === 'ar' 
                    ? "تأكد من أن الخادم لديه ذاكرة كافية (مثلاً 300 ميجابايت - 1 جيجابايت لكل عامل تحت الضغط)."
                    : "Ensure the server has enough memory (e.g. 300MB–1GB per worker under load)."}
                </p>
              </div>

              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer hover:opacity-95 transition-opacity my-12">
                    <img src={pyramidPath} alt="Odoo Performance Pyramid" className="w-full rounded-xl shadow-lg border" />
                    <p className="text-center text-sm text-neutral-500 mt-2">{language === 'ar' ? "انقر للتكبير: هرم أداء Odoo" : "Click to enlarge: The Odoo Performance Pyramid"}</p>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-5xl">
                  <img src={pyramidPath} alt="Odoo Performance Pyramid" className="w-full h-auto" />
                </DialogContent>
              </Dialog>

              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6 flex items-center gap-3">
                <HardDrive className="w-6 h-6 text-primary" />
                {language === 'ar' ? "خامساً: التخزين المؤقت وإدخال/إخراج القرص" : "Fifth: Cache and Disk I/O"}
              </h2>
              <p>
                {language === 'ar'
                  ? "سيكون أداء Odoo ضعيفاً إذا كان القرص أو الشبكة بطيئة. استخدم أقراص SSD سريعة لقاعدة البيانات ومخزن ملفات Odoo. قم بتمكين أي طبقات تخزين مؤقت مدمجة."
                  : "Odoo will perform poorly if the disk or network is slow. Use fast SSDs for your database and Odoo filestore. Enable any built-in caching layers."}
              </p>
              
              <div className="bg-white p-6 rounded-xl border shadow-sm my-8">
                <h4 className="font-bold mb-4">{language === 'ar' ? "صيانة قاعدة البيانات" : "Database Maintenance"}</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span>{language === 'ar' ? "تشغيل VACUUM و ANALYZE بانتظام على PostgreSQL." : "Run regular VACUUM and ANALYZE on PostgreSQL."}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span>{language === 'ar' ? "أرشفة البيانات القديمة التي لم تعد مطلوبة للعمل اليومي." : "Archive old data no longer needed for day-to-day work."}</span>
                  </div>
                </div>
              </div>

              <div className="bg-primary text-white p-8 rounded-2xl shadow-xl mt-16">
                <h3 className="text-2xl font-bold mb-4">{language === 'ar' ? "الخلاصة" : "The Bottom Line"}</h3>
                <p className="text-lg opacity-90 leading-relaxed">
                  {language === 'ar'
                    ? "من خلال الجمع بين هذه الاستراتيجيات - الفهرسة الصحيحة، الوصول المجمع للبيانات، التحميل الكسول، والعمال ذوي الحجم المناسب - يمكنك التعامل مع أحجام كبيرة في Odoo دون تباطؤ. حافظ على نظافة الجداول، وكفاءة الكود، وضبط الخادم."
                    : "By combining these strategies – proper indexing, batched data access, lazy loading, and right-sized workers – you can handle large volumes in Odoo without slowdown. Keep tables lean, code efficient, and the server tuned."}
                </p>
              </div>
            </div>
          </div>
        </article>

        <section className="bg-white py-16">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <h2 className="text-3xl font-bold text-neutral-900 mb-6">{language === 'ar' ? "هل تواجه بطءاً في نظام Odoo؟" : "Experiencing Odoo Slowdowns?"}</h2>
            <p className="text-lg text-neutral-600 mb-10">
              {language === 'ar'
                ? "يمكن لخبراء أكيوريت مساعدتك في تحليل وضبط نظامك لتحقيق أقصى سرعة."
                : "Accurates experts can help you analyze and tune your system for peak performance."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="gap-2">
                  {language === 'ar' ? "استشارة مجانية للأداء" : "Free Performance Consultation"}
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

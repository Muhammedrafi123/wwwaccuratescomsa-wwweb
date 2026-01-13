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
  GitMerge,
  Layers,
  Zap,
  CheckCircle2,
  Info,
  Users,
  Layout,
  Rocket
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { initImageOptimizations } from "@/utils/imageOptimization";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import bannerPath from "../assets/Odoo_Methodology_Banner.png";
import waterfallAgilePath from "../assets/Odoo_Waterfall_vs_Agile.png";
import hybridModelPath from "../assets/Odoo_Hybrid_Model.png";

export default function OdooMethodologyBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "منهجية تنفيذ أودو: المقارنة بين منهجية أجايل ومنهجيات ERP التقليدية"
    : "Odoo Implementation Methodology: Agile vs Traditional ERP Approaches";
  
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
      ? "مقارنة شاملة بين منهجيات تنفيذ ERP التقليدية (Waterfall) ومنهجية أجايل (Agile) لتنفيذ نظام أودو."
      : "Comprehensive comparison between Traditional (Waterfall) and Agile ERP implementation methodologies for Odoo.",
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
          ? "منهجية تنفيذ أودو | أكيوريت"
          : "Odoo Implementation Methodology | Accurates"
        }
        description={language === 'ar'
          ? "تعرف على الفرق بين منهجيات تنفيذ ERP التقليدية وأجايل لنظام أودو. اكتشف المنهجية الأنسب لمشروعك."
          : "Learn the difference between Traditional and Agile ERP implementation methodologies for Odoo. Discover which is best for your project."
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
                <span className="text-sm">{language === 'ar' ? '12 دقيقة قراءة' : '12 min read'}</span>
              </div>
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {language === 'ar' ? 'منهجية التنفيذ' : 'Implementation Strategy'}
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
                  ? "اختيار منهجية التنفيذ لنظام Odoo يمكن أن يشكل نجاح المشروع. النهجان الكلاسيكيان هما Waterfall (التقليدي) و Agile ، ولكل منهما نقاط قوته الخاصة."
                  : "Choosing an implementation methodology for Odoo can shape the project’s success. The two classic approaches are Waterfall (Traditional) and Agile, each with its own strengths."}
              </p>

              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer hover:opacity-95 transition-opacity my-12">
                    <img src={waterfallAgilePath} alt="Waterfall vs Agile Methodology" className="w-full rounded-xl shadow-lg border" />
                    <p className="text-center text-sm text-neutral-500 mt-2">{language === 'ar' ? "انقر للتكبير: مقارنة بين منهجية Waterfall و Agile" : "Click to enlarge: Comparing Waterfall vs Agile Methodologies"}</p>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-5xl">
                  <img src={waterfallAgilePath} alt="Waterfall vs Agile Methodology" className="w-full h-auto" />
                </DialogContent>
              </Dialog>

              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6 flex items-center gap-3">
                <Layers className="w-6 h-6 text-primary" />
                {language === 'ar' ? "منهجية Waterfall (المتسلسلة):" : "Waterfall (Sequential) Methodology:"}
              </h2>
              <p>
                {language === 'ar'
                  ? "هذا نهج خطي ، مرحلة تلو الأخرى. أولاً ، تقوم بجمع جميع المتطلبات بالتفصيل ، ثم تنتقل إلى التصميم والتطوير والاختبار وأخيراً النشر. يجب أن تنتهي كل مرحلة قبل أن تبدأ المرحلة التالية. تعمل منهجية Waterfall بشكل أفضل عندما تكون عمليات العمل محددة جيداً ومن غير المرجح أن تتغير في منتصف المشروع. يوفر هيكلاً وتوثيقاً واضحاً (رائعاً للامتثال التنظيمي أو النطاق المتوقع)."
                  : "This is a linear, phase-by-phase approach. First you gather all requirements in detail, then you move to design, development, testing, and finally deployment. Each phase must finish before the next begins. Waterfall works best when business processes are well-defined and unlikely to change mid-project. It provides a clear structure and documentation (great for regulatory compliance or predictable scope)."}
              </p>

              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6 flex items-center gap-3">
                <Zap className="w-6 h-6 text-primary" />
                {language === 'ar' ? "منهجية Agile (التكرارية):" : "Agile (Iterative) Methodology:"}
              </h2>
              <p>
                {language === 'ar'
                  ? "يقسم Agile المشروع إلى \"سبرنتات\" أو تكرارات قصيرة. يقدم كل سبرنت (مثل أسبوعين إلى 4 أسابيع) زيادة عمل من النظام. بعد كل سبرنت ، يراجع أصحاب المصلحة التقدم ويقدمون ملاحظات يمكن دمجها في السبرنت التالي. هذا يعني أن المتطلبات والتصميم يتطوران كلما تعلمت أكثر. يزدهر Agile بالتعاون: يجتمع المطورون والمستخدمون وأصحاب المصلحة بشكل متكرر لضمان أن النظام يعكس الاحتياجات الفعلية."
                  : "Agile breaks the project into short “sprints” or iterations. Each sprint (e.g. 2–4 weeks) delivers a working increment of the system. After each sprint, stakeholders review the progress and provide feedback, which can be incorporated in the next sprint. This means requirements and design evolve as you learn more. Agile thrives on collaboration: developers, users, and stakeholders meet frequently to ensure the system reflects actual needs."}
              </p>

              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6 flex items-center gap-3">
                <GitMerge className="w-6 h-6 text-primary" />
                {language === 'ar' ? "أيهما الأفضل لـ Odoo؟ النموذج الهجين" : "Which is best for Odoo? The Hybrid Model"}
              </h2>
              <p>
                {language === 'ar'
                  ? "يستخدم العديد من شركاء Odoo في الواقع نهجاً هجيناً. غالباً ما تمزج مشاريع Odoo الحديثة بين الطريقتين. قد تبدأ بمرحلة تخطيط بأسلوب Waterfall (تحديد الأهداف الرئيسية والهيكل) ، ثم تنفيذها في سبرنتات Agile تكرارية. يمنح هذا استقرار الخطة المسبقة مع القدرة على التكيف وسرعة سبرنتات Agile."
                  : "Many Odoo partners actually use a hybrid approach. Modern Odoo projects often blend both methods. They might start with a Waterfall-style planning phase (defining major goals and architecture), then implement in iterative Agile sprints. This gives the stability of an upfront plan with the adaptability and speed of Agile sprints."}
              </p>

              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer hover:opacity-95 transition-opacity my-12">
                    <img src={hybridModelPath} alt="The Odoo Hybrid Model" className="w-full rounded-xl shadow-lg border" />
                    <p className="text-center text-sm text-neutral-500 mt-2">{language === 'ar' ? "انقر للتكبير: نموذج Odoo الهجين" : "Click to enlarge: The Odoo Hybrid Model"}</p>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-5xl">
                  <img src={hybridModelPath} alt="The Odoo Hybrid Model" className="w-full h-auto" />
                </DialogContent>
              </Dialog>

              <div className="bg-white p-8 rounded-2xl border shadow-sm my-12">
                <h3 className="text-xl font-bold mb-6">{language === 'ar' ? "متى يفضل استخدام كل منهجية؟" : "When each works best:"}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-primary/5 border-none shadow-none">
                    <CardContent className="p-6">
                      <h4 className="font-bold mb-3 flex items-center gap-2">
                        <Layout className="w-5 h-5 text-primary" />
                        {language === 'ar' ? "منهجية Waterfall" : "Waterfall Approach"}
                      </h4>
                      <ul className="space-y-2 text-sm text-neutral-600">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                          <span>{language === 'ar' ? "متطلبات مستقرة ومحددة" : "Stable and defined requirements"}</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                          <span>{language === 'ar' ? "ميزانية وجدول زمني ثابتين" : "Fixed budget and timeline"}</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                          <span>{language === 'ar' ? "احتياجات امتثال صارمة" : "Strict compliance needs"}</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="bg-primary/5 border-none shadow-none">
                    <CardContent className="p-6">
                      <h4 className="font-bold mb-3 flex items-center gap-2">
                        <Rocket className="w-5 h-5 text-primary" />
                        {language === 'ar' ? "منهجية Agile" : "Agile Approach"}
                      </h4>
                      <ul className="space-y-2 text-sm text-neutral-600">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                          <span>{language === 'ar' ? "احتياجات متغيرة باستمرار" : "Fast-changing business needs"}</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                          <span>{language === 'ar' ? "الرغبة في تغذية راجعة سريعة" : "Desire for quick feedback"}</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                          <span>{language === 'ar' ? "طرح تدريجي للموديولات" : "Module-by-module rollout"}</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div className="bg-primary text-white p-8 rounded-2xl shadow-xl mt-16">
                <div className="flex items-center gap-4 mb-4">
                  <Info className="w-8 h-8" />
                  <h3 className="text-2xl font-bold">{language === 'ar' ? "الخلاصة" : "The Bottom Line"}</h3>
                </div>
                <p className="text-lg opacity-90 leading-relaxed">
                  {language === 'ar'
                    ? "تفسح طبيعة Odoo المعيارية المجال في كثير من الأحيان لـ Agile ، حيث يمكنك طرح وحدة واحدة في كل مرة. ولكن إذا كانت شركتك لديها احتياجات امتثال صارمة ، فإن التخطيط الأكثر تنظيماً يكون أكثر أماناً. مهما كان الخيار ، تأكد من إشراك المستخدمين بشكل متكرر ، واختبار كل تسليم ، والتعديل حسب الضرورة."
                    : "Odoo’s modular nature often lends itself to Agile, since you can roll out one module at a time. But if your company has strict compliance needs, a more structured plan is safer. Whatever the choice, make sure to engage users frequently, test each deliverable, and adjust as needed."}
                </p>
              </div>
            </div>
          </div>
        </article>

        <section className="bg-white py-16">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <h2 className="text-3xl font-bold text-neutral-900 mb-6">{language === 'ar' ? "هل تخطط لتنفيذ نظام Odoo؟" : "Planning an Odoo Implementation?"}</h2>
            <p className="text-lg text-neutral-600 mb-10">
              {language === 'ar'
                ? "يمكن لخبراء أكيوريت مساعدتك في اختيار المنهجية الأنسب لتحقيق أهداف عملك."
                : "Accurates experts can help you choose the best methodology to achieve your business goals."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="gap-2">
                  {language === 'ar' ? "استشارة مجانية للمشروع" : "Free Project Consultation"}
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

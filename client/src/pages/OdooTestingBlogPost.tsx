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
  Bug,
  TestTube2,
  Users,
  Zap,
  ShieldCheck,
  ClipboardList,
  Server,
  RefreshCw,
  Rocket
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { initImageOptimizations } from "@/utils/imageOptimization";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import bannerPath from "../assets/Odoo_Testing_Banner.png";
import roadmapPath from "../assets/Odoo_Testing_Roadmap.png";
import shieldPath from "../assets/Odoo_Quality_Shield.png";

export default function OdooTestingBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "لماذا يعد اختبار Odoo أمراً بالغ الأهمية قبل الانطلاق (وكيف تفعله بشكل صحيح)"
    : "Why Odoo Testing Matters Before Go-Live (And How to Do It Right)";
  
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
      ? "دليل شامل حول أهمية اختبار نظام Odoo قبل الانطلاق المباشر وكيفية تنفيذ خطة اختبار ناجحة."
      : "Comprehensive guide on why testing Odoo before go-live is critical and how to execute a successful test plan.",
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
          ? "أهمية اختبار Odoo قبل الانطلاق | أكيوريت"
          : "Why Odoo Testing Matters Before Go-Live | Accurates"
        }
        description={language === 'ar'
          ? "تعرف على سبب ضرورة الاختبار الشامل لنظام Odoo قبل الانطلاق، وأنواع الاختبارات الأساسية مثل UAT واختبار الأداء."
          : "Discover why thorough Odoo testing is essential before launch, and learn about key testing types like UAT and performance testing."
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
                <span className="text-sm">{language === 'ar' ? '12 دقيقة قراءة' : '12 min read'}</span>
              </div>
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {language === 'ar' ? 'الجودة والتحقق' : 'Quality & Validation'}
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
                  ? "الاختبار الشامل ضروري لأي مشروع Odoo لضمان النجاح عند الانطلاق. بدون ذلك، يمكن للأخطاء المخفية أو مشكلات التكوين أن تعطل تدفقات العمل."
                  : "Thorough testing is essential for any Odoo deployment to succeed at go-live. Without it, hidden bugs or configuration issues can disrupt business workflows."}
              </p>

              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer hover:opacity-95 transition-opacity my-12">
                    <img src={shieldPath} alt="Odoo Quality Shield" className="w-full rounded-xl shadow-lg border" />
                    <p className="text-center text-sm text-neutral-500 mt-2">{language === 'ar' ? "انقر للتكبير: درع حماية جودة Odoo" : "Click to enlarge: The Odoo Quality Defense Shield"}</p>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-5xl">
                  <img src={shieldPath} alt="Odoo Quality Shield" className="w-full h-auto" />
                </DialogContent>
              </Dialog>

              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6">{language === 'ar' ? "أنواع الاختبارات الرئيسية" : "Key Testing Types"}</h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <TestTube2 className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "اختبار الوحدات والتكامل" : "Unit and Integration Testing"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "يجب على المطورين كتابة اختبارات مؤتمتة للوحدات البرمجية الجديدة باستخدام أطر عمل اختبار Odoo المدمجة." : "Developers should write automated tests for new code modules using Odoo's built-in Python test frameworks."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Server className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "اختبار النظام" : "System Testing"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "في بيئة تجريبية تحاكي الإنتاج، قم بتشغيل عمليات العمل الكاملة من البداية إلى النهاية." : "In a staging environment that mirrors production, run through complete business processes end-to-end."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "اختبار قبول المستخدم (UAT)" : "User Acceptance Testing (UAT)"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "امنح المستخدمين النهائيين الحقيقيين حق الوصول إلى نظام الاختبار لمحاكاة المهام اليومية وضمان تلبية المتطلبات التشغيلية." : "Give real end-users access to the test system to simulate daily tasks and ensure operational requirements are met."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Zap className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "اختبار الأداء" : "Performance Testing"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "محاكاة أعباء العمل المتوقعة للتحقق من سرعة الاستجابة وقدرة النظام على التعامل مع المستخدمين المتزامنين." : "Simulate expected workloads to check responsiveness and the system's ability to handle concurrent users."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "اختبار الأمان" : "Security Testing"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "التحقق من ضوابط الوصول وحماية البيانات والتحقق من سياسات كلمة المرور والمصادقة الثنائية." : "Verify access controls, data protection, and check password policies and two-factor authentication."}</p>
                  </div>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6 flex items-center gap-3">
                <ClipboardList className="w-6 h-6 text-primary" />
                {language === 'ar' ? "خطة الاختبار المنظمة" : "A Structured Test Plan"}
              </h2>

              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer hover:opacity-95 transition-opacity my-12">
                    <img src={roadmapPath} alt="Odoo Testing Roadmap" className="w-full rounded-xl shadow-lg border" />
                    <p className="text-center text-sm text-neutral-500 mt-2">{language === 'ar' ? "انقر للتكبير: خارطة طريق اختبار انطلاق Odoo" : "Click to enlarge: Odoo Go-Live Testing Roadmap"}</p>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-5xl">
                  <img src={roadmapPath} alt="Odoo Testing Roadmap" className="w-full h-auto" />
                </DialogContent>
              </Dialog>

              <ol className="list-decimal list-inside space-y-4 mb-12 text-neutral-700">
                <li><strong>{language === 'ar' ? "تحديد خطة الاختبار" : "Define a Test Plan"}:</strong> {language === 'ar' ? "توثيق ما يجب اختباره وكيفية ذلك." : "Document what to test and how."}</li>
                <li><strong>{language === 'ar' ? "إعداد بيئة الاختبار" : "Prepare a Test Environment"}:</strong> {language === 'ar' ? "استخدم خادماً منفصلاً مطابقاً تماماً للإنتاج." : "Use a separate server identical to production."}</li>
                <li><strong>{language === 'ar' ? "تنفيذ حالات الاختبار" : "Execute Test Cases"}:</strong> {language === 'ar' ? "قم بتشغيل حالات الاختبار المحددة مسبقاً وتسجيل النتائج." : "Run through predefined test cases and record results."}</li>
                <li><strong>{language === 'ar' ? "التكرار وإشراك أصحاب المصلحة" : "Iterate and Include Stakeholders"}:</strong> {language === 'ar' ? "دع المستخدمين يجربون المهام النموذجية واجمع تعليقاتهم." : "Let users try typical tasks and gather feedback."}</li>
                <li><strong>{language === 'ar' ? "إجراء اختبار التراجع" : "Perform Regression Testing"}:</strong> {language === 'ar' ? "أعد اختبار الوظائف ذات الصلة لضمان عدم تعطل أي شيء آخر بعد الإصلاحات." : "Re-test related functions to ensure nothing else broke after fixes."}</li>
              </ol>

              <div className="bg-primary text-white p-8 rounded-2xl shadow-xl mt-16">
                <div className="flex items-center gap-4 mb-4">
                  <Rocket className="w-8 h-8" />
                  <h3 className="text-2xl font-bold">{language === 'ar' ? "الخلاصة" : "Final Thought"}</h3>
                </div>
                <p className="text-lg opacity-90 leading-relaxed">
                  {language === 'ar'
                    ? "لا تتسرع أبداً في الإنتاج بدون ضمان الجودة. نظام Odoo المختبر جيداً يقلل من المفاجآت، ويتجنب فترات التوقف المكلفة، ويمنح الجميع الثقة في نظام ERP الجديد من اليوم الأول."
                    : "Never rush to production without QA. A well-tested Odoo system minimizes surprises, avoids costly downtime, and gives everyone confidence in the ERP from day one."}
                </p>
              </div>
            </div>
          </div>
        </article>

        <section className="bg-white py-16">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <h2 className="text-3xl font-bold text-neutral-900 mb-6">{language === 'ar' ? "هل تحتاج لمساعدة في اختبار نظامك؟" : "Need Help Testing Your System?"}</h2>
            <p className="text-lg text-neutral-600 mb-10">
              {language === 'ar'
                ? "يضمن فريق الخبراء لدينا انطلاقاً سلساً وخالياً من الأخطاء لنظام Odoo الخاص بك."
                : "Our expert team ensures a smooth, bug-free go-live for your Odoo implementation."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="gap-2">
                  {language === 'ar' ? "احصل على استشارة فنية" : "Get a Technical Consultation"}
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

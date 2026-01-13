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
  Lock,
  Key,
  RefreshCw,
  Users,
  Eye,
  Database,
  FileCheck,
  ShieldAlert
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { initImageOptimizations } from "@/utils/imageOptimization";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import bannerPath from "../assets/Odoo_Security_Banner.png";
import layersPath from "../assets/Odoo_7_Layers.png";
import guidelinesPath from "../assets/Odoo_Security_Guidelines.png";

export default function OdooSecurityBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "أفضل ممارسات أمان Odoo لمستخدمي الشركات والمؤسسات الصغيرة والمتوسطة"
    : "Odoo Security Best Practices for Enterprise & SME Users";
  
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
      ? "دليل شامل حول أفضل ممارسات الأمان في Odoo لحماية بيانات شركتك المالية والتشغيلية."
      : "Comprehensive guide on Odoo security best practices to protect your company's financial and operational data.",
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
          ? "أفضل ممارسات أمان Odoo | أكيوريت"
          : "Odoo Security Best Practices | Accurates"
        }
        description={language === 'ar'
          ? "اكتشف كيف تحمي نظام Odoo الخاص بك. تعرف على المصادقة الثنائية، التحكم في الوصول، والتشفير لضمان أمن البيانات."
          : "Discover how to protect your Odoo system. Learn about 2FA, access control, and encryption to ensure data security."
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
                {language === 'ar' ? 'الأمن السيبراني' : 'Cybersecurity'}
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
                  ? "يعد الأمان مصدر قلق رئيسي لأي شركة تستخدم Odoo. نظرًا لأن أنظمة ERP تحتوي على بيانات مالية وتفاصيل العملاء وسجلات الموارد البشرية والمزيد ، فإن حماية هذه المعلومات أمر بالغ الأهمية."
                  : "Security is a top concern for any business using Odoo. Because ERP systems hold financial data, customer details, HR records, and more, protecting that information is critical. Odoo has several built-in features to help, but organizations must also apply best practices."}
              </p>

              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer hover:opacity-95 transition-opacity my-12">
                    <img src={layersPath} alt="7 Layers of Odoo Defense" className="w-full rounded-xl shadow-lg border" />
                    <p className="text-center text-sm text-neutral-500 mt-2">{language === 'ar' ? "انقر للتكبير: طبقات الدفاع السبع في Odoo" : "Click to enlarge: The 7 Layers of Odoo Defense"}</p>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-5xl">
                  <img src={layersPath} alt="7 Layers of Odoo Defense" className="w-full h-auto" />
                </DialogContent>
              </Dialog>

              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6">{language === 'ar' ? "أمان Odoo المدمج" : "Built-in Odoo security"}</h2>
              <p>
                {language === 'ar'
                  ? "بشكل افتراضي، يستخدم Odoo التحكم في الوصول القائم على الأدوار (RBAC). يتم تعيين دور لكل مستخدم (مثل المسؤول، المدير، الموظف) مع أذونات محددة، مما يضمن أن الأفراد المصرح لهم فقط هم من يرون البيانات الحساسة. يدعم Odoo أيضاً المصادقة الثنائية (2FA): إضافة طبقة تسجيل دخول إضافية تمنع سرقة كلمات المرور. تستخدم جميع عمليات نقل البيانات في Odoo تشفير SSL/TLS."
                  : "By default, Odoo employs role-based access control (RBAC). Each user is assigned a role (e.g. Administrator, Manager, Employee) with specific permissions, ensuring only authorized personnel see sensitive data. Odoo also supports two-factor authentication (2FA): enabling 2FA adds an extra login layer to thwart password theft. All data transmissions in Odoo use SSL/TLS encryption."}
              </p>

              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer hover:opacity-95 transition-opacity my-12">
                    <img src={guidelinesPath} alt="Odoo Security Guidelines" className="w-full rounded-xl shadow-lg border" />
                    <p className="text-center text-sm text-neutral-500 mt-2">{language === 'ar' ? "انقر للتكبير: إرشادات أمان Odoo" : "Click to enlarge: Odoo Security Guidelines Checklist"}</p>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-5xl">
                  <img src={guidelinesPath} alt="Odoo Security Guidelines" className="w-full h-auto" />
                </DialogContent>
              </Dialog>

              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6">{language === 'ar' ? "أفضل الممارسات الموصى بها:" : "Recommended Best Practices:"}</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                <Card className="bg-white border-t-4 border-t-primary">
                  <CardContent className="p-6">
                    <Key className="w-8 h-8 text-primary mb-4" />
                    <h3 className="font-bold text-lg mb-2">{language === 'ar' ? "كلمات مرور قوية" : "Strong Passwords"}</h3>
                    <p className="text-sm text-neutral-600">{language === 'ar' ? "فرض كلمات مرور معقدة (أكثر من 8 أحرف) واستخدام مديري كلمات المرور." : "Enforce complex passwords (8+ chars) and use password managers."}</p>
                  </CardContent>
                </Card>

                <Card className="bg-white border-t-4 border-t-primary">
                  <CardContent className="p-6">
                    <ShieldCheck className="w-8 h-8 text-primary mb-4" />
                    <h3 className="font-bold text-lg mb-2">{language === 'ar' ? "المصادقة الثنائية (2FA)" : "Two-Factor Auth"}</h3>
                    <p className="text-sm text-neutral-600">{language === 'ar' ? "تفعيل 2FA لجميع الحسابات، وخاصة المسؤولين والحسابات المالية." : "Enable 2FA for all accounts, especially admins and finance."}</p>
                  </CardContent>
                </Card>

                <Card className="bg-white border-t-4 border-t-primary">
                  <CardContent className="p-6">
                    <RefreshCw className="w-8 h-8 text-primary mb-4" />
                    <h3 className="font-bold text-lg mb-2">{language === 'ar' ? "تحديثات النظام" : "System Updates"}</h3>
                    <p className="text-sm text-neutral-600">{language === 'ar' ? "تطبيق تصحيحات الأمان والتحديثات فور صدورها من Odoo." : "Apply security patches and updates promptly as they are released."}</p>
                  </CardContent>
                </Card>

                <Card className="bg-white border-t-4 border-t-primary">
                  <CardContent className="p-6">
                    <Users className="w-8 h-8 text-primary mb-4" />
                    <h3 className="font-bold text-lg mb-2">{language === 'ar' ? "الحد من الوصول" : "Limit Access"}</h3>
                    <p className="text-sm text-neutral-600">{language === 'ar' ? "تطبيق مبدأ 'الحد الأدنى من الصلاحيات' لكل موظف." : "Apply the principle of 'least privilege' for every employee."}</p>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6 text-neutral-700">
                <p>
                  <strong>{language === 'ar' ? "التشفير:" : "Encryption:"}</strong> {language === 'ar' ? "تأكد من تمكين SSL/TLS دائماً. قم بتشفير البيانات الحساسة عند السكون إذا كان ذلك ممكناً." : "Ensure SSL/TLS is always enabled. Encrypt sensitive data at rest if possible."}
                </p>
                <p>
                  <strong>{language === 'ar' ? "النسخ الاحتياطي المنتظم:" : "Regular Backups:"}</strong> {language === 'ar' ? "قم بعمل نسخ احتياطية مؤتمتة وتخزينها خارج الموقع واختبار استعادتها بانتظام." : "Make automated backups, store them offsite, and regularly test restoration."}
                </p>
                <p>
                  <strong>{language === 'ar' ? "المراقبة والتدقيق:" : "Monitor and Audit:"}</strong> {language === 'ar' ? "راجع سجلات تدقيق Odoo لتتبع الأنشطة المشبوهة مثل محاولات تسجيل الدخول الفاشلة." : "Review Odoo’s audit logs to track suspicious activities like failed login attempts."}
                </p>
                <p>
                  <strong>{language === 'ar' ? "تدريب الموظفين:" : "Train Staff:"}</strong> {language === 'ar' ? "توعية الموظفين بالتعرف على التصيد الاحتيالي والمخاطر الأمنية." : "Educate employees on recognizing phishing and security risks."}
                </p>
              </div>

              <div className="bg-primary/5 p-8 rounded-2xl border border-primary/10 mt-12">
                <div className="flex items-center gap-4 mb-4">
                  <FileCheck className="w-8 h-8 text-primary" />
                  <h3 className="text-2xl font-bold">{language === 'ar' ? "المراجعات الأمنية الدورية" : "Periodic Security Reviews"}</h3>
                </div>
                <p className="text-lg leading-relaxed">
                  {language === 'ar'
                    ? "اطلب من أخصائي تكنولوجيا المعلومات أو مدقق خارجي تقييم إعداد Odoo الخاص بك. تحقق من التكوين والكود المخصص والبنية التحتية للبحث عن الثغرات. يُنصح بإجراء تقييمات أمنية منتظمة لمعالجة أي نقاط ضعف في نظام Odoo."
                    : "Have an IT specialist or external auditor assess your Odoo setup. Check configuration, custom code, and infrastructure for vulnerabilities. Regular security assessments are recommended to address weaknesses in the Odoo system."}
                </p>
              </div>

              <div className="bg-primary text-white p-8 rounded-2xl shadow-xl mt-16">
                <div className="flex items-center gap-4 mb-4">
                  <ShieldAlert className="w-8 h-8" />
                  <h3 className="text-2xl font-bold">{language === 'ar' ? "الخلاصة" : "The Bottom Line"}</h3>
                </div>
                <p className="text-lg opacity-90 leading-relaxed">
                  {language === 'ar'
                    ? "بالنسبة لعملاء Enterprise على سحابة Odoo، يتم التعامل مع العديد من هذه الممارسات من قبل فريق Odoo. ولكن الشركات الأصغر التي تستضيف Odoo ذاتياً تحتاج إلى تحمل المسؤولية عن هذه الخطوات. في كلتا الحالتين، سيؤدي الجمع بين افتراضيات Odoo القوية ونظافة تكنولوجيا المعلومات الجيدة إلى تقليل المخاطر الأمنية بشكل كبير."
                    : "For Enterprise customers on Odoo’s cloud, many of these practices are handled by Odoo’s team. But smaller businesses on self-hosted Odoo need to take responsibility for these steps. In either case, combining Odoo’s strong defaults with good IT hygiene will greatly reduce security risks."}
                </p>
              </div>
            </div>
          </div>
        </article>

        <section className="bg-white py-16">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <h2 className="text-3xl font-bold text-neutral-900 mb-6">{language === 'ar' ? "هل تريد تأمين نظام Odoo الخاص بك؟" : "Want to Secure Your Odoo System?"}</h2>
            <p className="text-lg text-neutral-600 mb-10">
              {language === 'ar'
                ? "يمكن لخبراء أكيوريت مساعدتك في إجراء مراجعة أمنية شاملة لضمان حماية بياناتك."
                : "Accurates experts can help you conduct a comprehensive security review to ensure your data is protected."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="gap-2">
                  {language === 'ar' ? "اطلب مراجعة أمنية" : "Request a Security Audit"}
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

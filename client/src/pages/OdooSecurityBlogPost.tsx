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
  ShieldAlert,
  Rocket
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
                  ? "يعد الأمان مصدر قلق رئيسي لأي شركة تستخدم Odoo. نظرًا لأن أنظمة ERP تحتوي على بيانات مالية وتفاصيل العملاء وسجلات الموارد البشرية والمزيد ، فإن حماية هذه المعلومات أمر بالغ الأهمية. يمتلك Odoo العديد من الميزات المدمجة للمساعدة ، ولكن يجب على المؤسسات أيضاً تطبيق أفضل الممارسات."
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

              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6">{language === 'ar' ? "أمان Odoo المدمج:" : "Built-in Odoo security:"}</h2>
              <p>
                {language === 'ar'
                  ? "بشكل افتراضي، يستخدم Odoo التحكم في الوصول القائم على الأدوار (RBAC). يتم تعيين دور لكل مستخدم (مثل المسؤول، المدير، الموظف) مع أذونات محددة، مما يضمن أن الأفراد المصرح لهم فقط هم من يرون البيانات الحساسة. يدعم Odoo أيضاً المصادقة الثنائية (2FA): يؤدي تمكين 2FA إلى إضافة طبقة تسجيل دخول إضافية (مثل الأكواد التي تستخدم لمرة واحدة عبر الهاتف أو البريد الإلكتروني) لإحباط سرقة كلمات المرور. تستخدم جميع عمليات نقل البيانات في Odoo تشفير SSL/TLS، وبالتالي فإن المعلومات بين المتصفح والخادم مشفرة."
                  : "By default, Odoo employs role-based access control (RBAC). Each user is assigned a role (e.g. Administrator, Manager, Employee) with specific permissions, ensuring only authorized personnel see sensitive data. Odoo also supports two-factor authentication (2FA): enabling 2FA adds an extra login layer (e.g. one-time codes via phone or email) to thwart password theft. All data transmissions in Odoo use SSL/TLS encryption, so information between the browser and the server is encrypted."}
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

              <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-6">{language === 'ar' ? "بالإضافة إلى الضمانات المدمجة، اتبع أفضل الممارسات التالية:" : "In addition to built-in safeguards, follow these best practices:"}</h2>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Key className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "استخدم كلمات مرور قوية وفريدة" : "Use strong, unique passwords"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "اطلب كلمات مرور معقدة (أحرف مختلطة، طول ≥ 8) لجميع الحسابات، وخاصة المسؤولين. فكر في فرض سياسات تقادم كلمات المرور أو تعقيدها. استخدم مدير كلمات مرور حتى لا يعيد المستخدمون استخدام كلمات المرور أو يكتبونها. وكما يشير أحد الأدلة، \"استخدم كلمات مرور قوية وفريدة لجميع حسابات نظام Odoo، وقم بتحديثها بانتظام\"." : "Require complex passwords (mixed characters, length ≥ 8) for all accounts, especially admins. Consider enforcing password aging or complexity policies. Use a password manager so users don’t reuse or write down passwords. As one guide notes, “Use strong, unique passwords for all Odoo system accounts, and regularly update them”."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "تمكين المصادقة الثنائية" : "Enable two-factor authentication"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "هذه الخطوة البسيطة تقلل بشكل كبير من خطر الحسابات المخترقة. اطلب 2FA لمستخدمي الإدارة والشؤون المالية كحد أدنى." : "This simple step greatly reduces the risk of breached accounts. Require 2FA for administrator and financial users at minimum."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <RefreshCw className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "حافظ على تحديث البرنامج" : "Keep software updated"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "قم دائماً بتطبيق تصحيحات وتحديثات Odoo على الفور. سواء كنت على Odoo.sh أو Odoo Online أو في الموقع، استخدم أحدث إصدار مدعوم. ينصح خبراء الأمن بـ \"الحفاظ على جميع برامج Odoo وبروتوكولات الأمان محدثة بأحدث التصحيحات والتحديثات لإصلاح الثغرات والحماية من التهديدات الجديدة\"." : "Always apply Odoo patches and updates promptly. Whether on Odoo.sh, Odoo Online, or on-premise, use the latest supported version. “Keep all Odoo software and security protocols up to date with the latest patches and updates to fix vulnerabilities and protect against new threats,” advises security experts."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "تحديد وصول المستخدم (مبدأ الحد الأدنى من الصلاحيات)" : "Limit user access (principle of least privilege)"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "امنح كل موظف فقط الحد الأدنى من الوصول الذي يحتاجه. قم بمراجعة وتدقيق حقوق الوصول وقواعد السجلات بانتظام. قم بتنفيذ سياسات إضافية مثل قيود IP أو SSO إذا كانت متاحة. يُنصح بعقلية \"الثقة الصفرية\" - حيث يحصل المستخدمون فقط على الوصول إلى ما يحتاجون إليه بدقة." : "Only give each employee the minimum access they need. Review and refine access rights and record rules regularly. Implement additional policies like IP restrictions or SSO if available. A “zero trust” mindset – where users only get access to what they strictly need – is recommended."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Lock className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "استخدام التشفير" : "Use encryption"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "تأكد من تمكين SSL/TLS دائماً (هذا هو الافتراضي في سحابة Odoo). قم بتشفير البيانات الحساسة عند السكون إذا كان ذلك ممكناً (مثل تشفير قرص قاعدة البيانات). الهدف هو جعل البيانات المسروقة غير قابلة للاستخدام. يغطي SSL المدمج في Odoo والترميز معظم الحالات." : "Ensure SSL/TLS is always enabled (this is default in Odoo cloud). Encrypt sensitive data at rest if possible (e.g. database disk encryption). The goal is to make stolen data unusable. Odoo’s built-in SSL and hashing cover most cases."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Database className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "نسخ احتياطي منتظم" : "Regular backups"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "قم بعمل نسخ احتياطية مؤتمتة متكررة لقاعدة البيانات ومخزن الملفات (لاحظ أيضاً أن Odoo Online يفعل ذلك يومياً). قم بتخزين النسخ الاحتياطية خارج الموقع (سحابة أو خادم منفصل). قم باختبار استعادة نسخة احتياطية بانتظام للتأكد من أنها تعمل." : "Make frequent automated backups of the database and filestore (see also Odoo Online does this daily). Store backups offsite (cloud or separate server). Regularly test restoring a backup to ensure it works."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Eye className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "المراقبة والتدقيق" : "Monitor and audit"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "قم بتمكين ومراجعة سجلات تدقيق Odoo أو استخدام أدوات المراقبة لتتبع الأنشطة المشبوهة (محاولات تسجيل الدخول الفاشلة ، عمليات تصدير البيانات الضخمة ، إلخ). قم بتنفيذ ضوابط أمنية خارجية مثل جدران الحماية أو IDS/IPS إذا كان ذلك ممكناً. يؤكد أحد الأدلة على: \"مراقبة وتسجيل نشاط النظام للكشف عن النشاط المشبوه والاستجابة له\"." : "Enable and review Odoo’s audit logs or use monitoring tools to track suspicious activities (failed login attempts, mass data exports, etc.). Implement external security controls like firewalls or IDS/IPS if possible. One guide emphasizes: “Monitor and log system activity to detect and respond to suspicious activity”."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "تدريب الموظفين" : "Train staff"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "الكثير من الانتهاكات تحدث عبر الهندسة الاجتماعية أو خطأ المستخدم. قم بتوعية الموظفين بالتعرف على التصيد الاحتيالي، واستخدام الشبكات الآمنة، وعدم مشاركة بيانات الاعتماد. تعزيز ثقافة الوعي الأمني." : "A lot of breaches happen via social engineering or user error. Educate employees on recognizing phishing, using secure networks, and not sharing credentials. Promote a security-aware culture."}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <FileCheck className="w-6 h-6 text-pink-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{language === 'ar' ? "إجراء مراجعات أمنية دورية" : "Conduct periodic security reviews"}</h3>
                    <p className="text-neutral-700">{language === 'ar' ? "اطلب من أخصائي تكنولوجيا المعلومات أو مدقق خارجي تقييم إعداد Odoo الخاص بك. تحقق من التكوين والكود المخصص والبنية التحتية بحثاً عن نقاط الضعف. إحدى التوصيات هي \"إجراء تقييمات أمنية منتظمة لتحديد ومعالجة نقاط الضعف في نظام Odoo\"." : "Have an IT specialist or external auditor assess your Odoo setup. Check configuration, custom code, and infrastructure for vulnerabilities. One recommendation is to “Conduct regular security assessments to identify and address vulnerabilities in the Odoo system”."}</p>
                  </div>
                </div>
              </div>

              <div className="bg-primary text-white p-8 rounded-2xl shadow-xl mt-16">
                <div className="flex items-center gap-4 mb-4">
                  <ShieldAlert className="w-8 h-8" />
                  <h3 className="text-2xl font-bold">{language === 'ar' ? "الخلاصة" : "Final Thought"}</h3>
                </div>
                <p className="text-lg opacity-90 leading-relaxed">
                  {language === 'ar'
                    ? "بالنسبة لعملاء Enterprise على سحابة Odoo، يتم التعامل مع العديد من هذه الممارسات (التصحيح، وقت التشغيل، النسخ الاحتياطي) من قبل فريق Odoo. ولكن الشركات الأصغر التي تستضيف Odoo ذاتياً تحتاج إلى تحمل المسؤولية عن هذه الخطوات. في كلتا الحالتين، فإن الجمع بين افتراضيات Odoo القوية (RBAC، 2FA، التشفير) مع نظافة تكنولوجيا المعلومات الجيدة (التحديثات، المراقبة، التدريب) سيقلل بشكل كبير من المخاطر الأمنية."
                    : "For Enterprise customers on Odoo’s cloud, many of these practices (patching, uptime, backups) are handled by Odoo’s team. But smaller businesses on self-hosted Odoo need to take responsibility for these steps. In either case, combining Odoo’s strong defaults (RBAC, 2FA, encryption) with good IT hygiene (updates, monitoring, training) will greatly reduce security risks."}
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

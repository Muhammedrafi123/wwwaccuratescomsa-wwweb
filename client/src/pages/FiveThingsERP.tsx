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
  CheckCircle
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
import bannerPath from "../assets/5_Things_ERP_System_Banner_1766346028971.png";
import stepsPath from "../assets/5_Steps_ERP_Success_1766346033443.png";
import hiddenRealityPath from "../assets/Hidden_Reality_ERP_Implementation_1766346033445.png";

export default function FiveThingsERP() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "5 أشياء يجب أن تعرفها قبل استخدام نظام ERP"
    : "5 Things You Need to Know Before Using an ERP System";
  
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
      ? "5 أشياء يجب أن تعرفها قبل استخدام نظام ERP. من تحديد الأهداف إلى تدريب المستخدمين. دليل شامل لنجاح تطبيق ERP."
      : "5 Things You Need to Know Before Using an ERP System. From defining objectives to user training. A comprehensive guide to ERP success.",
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
          ? "5 أشياء قبل استخدام ERP | Accurates"
          : "5 Things Before Using ERP | Accurates"
        }
        description={language === 'ar'
          ? "5 أشياء يجب أن تعرفها قبل استخدام نظام ERP. من تحديد الأهداف إلى اختيار الوحدات المناسبة وتدريب المستخدمين."
          : "5 Things You Need to Know Before Using an ERP System. From defining objectives to module selection and user training."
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
            alt={language === 'ar' ? "5 أشياء قبل استخدام ERP" : "5 Things Before Using ERP"}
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
                <span className="text-sm">{language === 'ar' ? '8 دقائق قراءة' : '8 min read'}</span>
              </div>
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {language === 'ar' ? 'نظام ERP' : 'ERP System'}
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6 leading-tight">
              {language === 'ar'
                ? "5 أشياء يجب أن تعرفها قبل استخدام نظام ERP"
                : "5 Things You Need to Know Before Using an ERP System"}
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
                    <button
                      onClick={shareViaEmail}
                      className="w-full flex items-center gap-3 p-2 hover:bg-neutral-100 rounded transition-colors"
                    >
                      <Mail className="w-4 h-4 text-primary" />
                      <span>{language === 'ar' ? 'مشاركة عبر البريد' : 'Share via Email'}</span>
                    </button>
                    <button
                      onClick={shareViaLinkedIn}
                      className="w-full flex items-center gap-3 p-2 hover:bg-neutral-100 rounded transition-colors"
                    >
                      <Linkedin className="w-4 h-4 text-primary" />
                      <span>{language === 'ar' ? 'مشاركة على LinkedIn' : 'Share on LinkedIn'}</span>
                    </button>
                    <button
                      onClick={shareViaWhatsApp}
                      className="w-full flex items-center gap-3 p-2 hover:bg-neutral-100 rounded transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-primary" />
                      <span>{language === 'ar' ? 'مشاركة على WhatsApp' : 'Share on WhatsApp'}</span>
                    </button>
                    <button
                      onClick={handleCopyLink}
                      className="w-full flex items-center gap-3 p-2 hover:bg-neutral-100 rounded transition-colors"
                    >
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
            {/* Introduction */}
            <div className="prose prose-neutral max-w-none mb-12">
              <p className="text-lg leading-relaxed text-neutral-700">
                {language === 'ar'
                  ? "كثير من الشركات تستثمر في برامج ERP متوقعة كفاءة فورية ونموا. في الحقيقة، نجاح ERP يعتمد بشكل كبير على الإعداد الجيد. اختيار الوحدات الخاطئة أو تجاهل جاهزية البيانات أو التقليل من أهمية إدارة التغيير غالباً ما يؤدي إلى التأخيرات وإهدار الميزانيات."
                  : "Many businesses invest in ERP software expecting instant efficiency and growth. In reality, ERP success depends heavily on preparation. Choosing the wrong modules, ignoring data readiness, or underestimating change management often leads to delays and wasted budgets."
                }
              </p>
              <p className="text-lg leading-relaxed text-neutral-700">
                {language === 'ar'
                  ? "بالنسبة للشركات السعودية، تطبيق ERP يتضمن أيضاً الامتثال والتوطين وقابلية التوسع على المدى الطويل. فهم بعض المبادئ الأساسية قبل اعتماد نظام ERP يمكن أن يوفر الوقت والتكاليف والضغط التشغيلي."
                  : "For Saudi businesses, ERP implementation also involves compliance, localisation, and long term scalability. Understanding a few key fundamentals before adopting an ERP system can save time, cost, and operational stress."
                }
              </p>
            </div>

            {/* Section 1 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? '1. تحديد أهداف العمل الواضحة' : '1. Define Clear Business Objectives'}
              </h2>
              <Card className="bg-primary/5 border-primary/10 mb-6">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "قبل اختيار برنامج ERP، يجب على الشركات تحديد المشاكل التي تريد حلها بوضوح."
                      : "Before selecting ERP software, businesses must clearly define what problems they want to solve."
                    }
                  </p>
                  <p className="font-semibold text-neutral-900 mb-4">
                    {language === 'ar' ? 'الأهداف الشائعة تشمل:' : 'Common objectives include:'}
                  </p>
                  <ul className="space-y-2">
                    {[
                      { en: 'Improving financial visibility', ar: 'تحسين الرؤية المالية' },
                      { en: 'Automating inventory management', ar: 'أتمتة إدارة المخزون' },
                      { en: 'Centralising customer data', ar: 'مركزة بيانات العملاء' },
                      { en: 'Reducing manual accounting work', ar: 'تقليل العمل المحاسبي اليدوي' }
                    ].map((item) => (
                      <li key={item.en} className="flex items-start gap-2 text-neutral-700">
                        <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span>{language === 'ar' ? item.ar : item.en}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Section 2 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? '2. فهم وحدات ERP وغرضها' : '2. Understand ERP Modules and Their Purpose'}
              </h2>
              <Card className="bg-blue-50 border-blue-100 mb-6">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "أنظمة ERP مصممة بشكل معياري. هذا يعني أن الشركات يمكنها اختيار الوحدات التي تحتاجها فقط."
                      : "ERP systems are modular by design. This means businesses can choose only the modules they need."
                    }
                  </p>
                  <p className="font-semibold text-neutral-900 mb-4">
                    {language === 'ar' ? 'الوحدات الشائعة تشمل:' : 'Common ERP modules include:'}
                  </p>
                  <ul className="space-y-2">
                    {[
                      { en: 'CRM for customer and sales management', ar: 'CRM لإدارة العملاء والمبيعات' },
                      { en: 'Accounting for finance and VAT compliance', ar: 'المحاسبة والمالية والامتثال الضريبي' },
                      { en: 'Inventory for stock tracking', ar: 'المخزون لتتبع الأسهم' },
                      { en: 'HR for payroll and employee records', ar: 'الموارد البشرية للرواتب والسجلات' }
                    ].map((item) => (
                      <li key={item.en} className="flex items-start gap-2 text-neutral-700">
                        <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span>{language === 'ar' ? item.ar : item.en}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Infographic 1 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? '5 خطوات لنجاح ERP: خريطة الطريق' : '5 Steps to ERP Success: Your Readiness Roadmap'}
              </h2>
              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-colors">
                    <img 
                      src={stepsPath}
                      alt={language === 'ar' ? '5 خطوات لنجاح ERP' : '5 Steps to ERP Success'}
                      className="w-full h-auto"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh]">
                  <img 
                    src={stepsPath}
                    alt={language === 'ar' ? '5 خطوات لنجاح ERP' : '5 Steps to ERP Success'}
                    className="w-full h-auto"
                    decoding="async"
                  />
                </DialogContent>
              </Dialog>
            </div>

            {/* Section 3 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? '3. خطط تخصيص ERP بعناية' : '3. Plan ERP Customisation Carefully'}
              </h2>
              <Card className="bg-yellow-50 border-yellow-100">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "تخصيص ERP غالباً ما يساء فهمه. بينما برنامج ERP مرن، التخصيص المفرط يمكن أن يزيد التكاليف ومشاكل الصيانة."
                      : "ERP customisation is often misunderstood. While ERP software is flexible, excessive customisation can increase costs and future maintenance issues."
                    }
                  </p>
                  <p className="font-semibold text-neutral-900 mb-4">
                    {language === 'ar' ? 'يجب على الشركات:' : 'Businesses should:'}
                  </p>
                  <ul className="space-y-2">
                    {[
                      { en: 'Use standard workflows wherever possible', ar: 'استخدام سير العمل القياسي حيثما كان ممكناً' },
                      { en: 'Customise only when a process provides clear business value', ar: 'التخصيص فقط عندما تقدم العملية قيمة عمل واضحة' },
                      { en: 'Avoid changing ERP logic to match outdated manual practices', ar: 'تجنب تغيير منطق ERP ليطابق الممارسات اليدوية القديمة' }
                    ].map((item) => (
                      <li key={item.en} className="flex items-start gap-2 text-neutral-700">
                        <CheckCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                        <span>{language === 'ar' ? item.ar : item.en}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Section 4 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? '4. حضر بيانات ERP قبل التطبيق' : '4. Prepare Your Data Before ERP Implementation'}
              </h2>
              <Card className="bg-green-50 border-green-100 mb-6">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "ترحيل البيانات هو أحد أهم مراحل تطبيق ERP."
                      : "Data migration is one of the most critical ERP implementation stages."
                    }
                  </p>
                  <p className="font-semibold text-neutral-900 mb-4">
                    {language === 'ar' ? 'قبل الترحيل، يجب على الشركات:' : 'Before migration, businesses should:'}
                  </p>
                  <ul className="space-y-2">
                    {[
                      { en: 'Clean existing customer and supplier data', ar: 'تنظيف بيانات العملاء والموردين الموجودة' },
                      { en: 'Standardise product names and codes', ar: 'توحيد أسماء وأكواد المنتجات' },
                      { en: 'Remove duplicate and outdated records', ar: 'إزالة السجلات المكررة والقديمة' }
                    ].map((item) => (
                      <li key={item.en} className="flex items-start gap-2 text-neutral-700">
                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{language === 'ar' ? item.ar : item.en}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Infographic 2 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'الواقع الخفي لتطبيق ERP' : 'The Hidden Reality of ERP Implementation'}
              </h2>
              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-colors">
                    <img 
                      src={hiddenRealityPath}
                      alt={language === 'ar' ? 'الواقع الخفي لتطبيق ERP' : 'Hidden Reality of ERP Implementation'}
                      className="w-full h-auto"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh]">
                  <img 
                    src={hiddenRealityPath}
                    alt={language === 'ar' ? 'الواقع الخفي لتطبيق ERP' : 'Hidden Reality of ERP Implementation'}
                    className="w-full h-auto"
                    decoding="async"
                  />
                </DialogContent>
              </Dialog>
            </div>

            {/* Section 5 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? '5. التركيز على تدريب وتبني المستخدمين' : '5. Focus on User Training and Adoption'}
              </h2>
              <Card className="bg-purple-50 border-purple-100">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "أنظمة ERP تفشل في الأغلب بسبب نقص تبني المستخدمين، وليس مشاكل التكنولوجيا."
                      : "ERP systems fail most often due to lack of user adoption, not technology issues."
                    }
                  </p>
                  <p className="font-semibold text-neutral-900 mb-4">
                    {language === 'ar' ? 'الشركات الناجحة تستثمر في:' : 'Successful businesses invest in:'}
                  </p>
                  <ul className="space-y-2">
                    {[
                      { en: 'Role based training', ar: 'التدريب بناءً على الأدوار' },
                      { en: 'Clear documentation', ar: 'التوثيق الواضح' },
                      { en: 'Internal champions who support teams during transition', ar: 'أبطال داخليون يدعمون الفرق أثناء الانتقال' }
                    ].map((item) => (
                      <li key={item.en} className="flex items-start gap-2 text-neutral-700">
                        <CheckCircle className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                        <span>{language === 'ar' ? item.ar : item.en}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Conclusion */}
            <div className="bg-primary/5 border-l-4 border-primary p-8 rounded-lg mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">
                {language === 'ar' ? 'الخلاصة' : 'Conclusion'}
              </h2>
              <p className="text-neutral-700 mb-4">
                {language === 'ar'
                  ? "برنامج ERP هو أداة عمل قوية، لكن فقط عندما يتم تطبيقه مع إعداد وضوح. فهم وحدات ERP وجاهزية البيانات وتبني المستخدمين يضمن أن الشركات تحقق قيمة طويلة الأجل بدلاً من الاضطراب قصير الأجل."
                  : "ERP software is a powerful business tool, but only when implemented with preparation and clarity. Understanding ERP modules, data readiness, and user adoption ensures that businesses achieve long term value rather than short term disruption."
                }
              </p>
            </div>

            {/* FAQ */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'الأسئلة الشائعة عن ERP' : 'FAQ: ERP Software Basics'}
              </h2>
              <div className="space-y-4">
                {[
                  {
                    en: { q: 'What is ERP software used for?', a: 'ERP software helps businesses manage accounting, sales, inventory, HR, and operations in one system.' },
                    ar: { q: 'ما هو الغرض من برنامج ERP؟', a: 'يساعد برنامج ERP الشركات على إدارة المحاسبة والمبيعات والمخزون والموارد البشرية والعمليات في نظام واحد.' }
                  },
                  {
                    en: { q: 'Which ERP modules are essential for small businesses?', a: 'Accounting, CRM, and inventory modules are essential ERP modules for most small businesses.' },
                    ar: { q: 'أي وحدات ERP ضرورية للشركات الصغيرة؟', a: 'وحدات المحاسبة وإدارة علاقات العملاء والمخزون هي الوحدات الأساسية لمعظم الشركات الصغيرة.' }
                  },
                  {
                    en: { q: 'Is ERP software suitable for Saudi SMEs?', a: 'Yes. ERP systems help Saudi SMEs improve efficiency, VAT compliance, and operational control.' },
                    ar: { q: 'هل برنامج ERP مناسب للمتوسطة والصغيرة السعودية؟', a: 'نعم. تساعد أنظمة ERP المتوسطة والصغيرة السعودية على تحسين الكفاءة والامتثال الضريبي والتحكم التشغيلي.' }
                  }
                ].map((item, idx) => (
                  <Card key={idx} className="border-neutral-200">
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-neutral-900 mb-2">
                        {language === 'ar' ? item.ar.q : item.en.q}
                      </h3>
                      <p className="text-neutral-700">
                        {language === 'ar' ? item.ar.a : item.en.a}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="grid md:grid-cols-2 gap-6">
              <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                <Button className="w-full bg-primary hover:bg-primary/90 text-white h-12 text-base">
                  {language === 'ar' ? 'تحدث معنا حول ERP' : 'Discuss ERP Implementation'}
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href={language === 'ar' ? '/ar/services' : '/services'}>
                <Button variant="outline" className="w-full h-12 text-base">
                  {language === 'ar' ? 'استكشف خدماتنا' : 'Explore Our Services'}
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

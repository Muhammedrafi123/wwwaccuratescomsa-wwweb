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
import bannerPath from "../assets/How_ERP_Systems_Drive_Digital_Transformation_1766344931428.png";
import digitalTransformationPath from "../assets/Digital_Transformation_The_ERP_Difference_1766345113849.png";
import erpGrowthPath from "../assets/How_ERP_drives_Growth_in_Saudi_Arabia_1766345113850.png";

export default function ERPSystemsDrivingDigitalTransformationBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "كيف تدفع أنظمة ERP التحول الرقمي للشركات الحديثة"
    : "How ERP Systems Drive Digital Transformation for Modern Businesses";
  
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
      ? "كيف تدفع أنظمة ERP التحول الرقمي للشركات الحديثة. من مركزة البيانات إلى أتمتة العمليات والامتثال المحلي. حلول Accurates المخصصة."
      : "How ERP systems drive digital transformation for modern businesses. From centralizing data to process automation and local compliance. Accurates custom solutions.",
    "image": bannerPath,
    "author": {
      "@type": "Person",
      "name": "Abin CI",
      "jobTitle": language === 'ar'
        ? "متخصص تطبيقات الويب المخصصة / استشاري Odoo الوظيفي"
        : "Custom Web App Specialist / Odoo Implementation Functional Consultant",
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
          ? "نظام ERP والتحول الرقمي | Accurates"
          : "ERP Systems and Digital Transformation | Accurates"
        }
        description={language === 'ar'
          ? "كيف تدفع أنظمة ERP التحول الرقمي للشركات الحديثة. أتمتة العمليات والامتثال المحلي والكفاءة التشغيلية."
          : "How ERP systems drive digital transformation for modern businesses. Process automation, local compliance, and operational efficiency."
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
            alt={language === 'ar' ? "أنظمة ERP والتحول الرقمي" : "ERP Systems Digital Transformation"}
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
                <span className="text-sm">{language === 'ar' ? '10 دقائق قراءة' : '10 min read'}</span>
              </div>
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {language === 'ar' ? 'نظام ERP' : 'ERP System'}
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6 leading-tight">
              {language === 'ar'
                ? "كيف تدفع أنظمة ERP التحول الرقمي للشركات الحديثة"
                : "How ERP Systems Drive Digital Transformation for Modern Businesses"}
            </h1>

            <div className="flex justify-between items-center gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/50 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-neutral-900">Abin CI</p>
                  <p className="text-sm text-neutral-600">
                    {language === 'ar'
                      ? "متخصص تطبيقات الويب المخصصة"
                      : "Custom Web App Specialist"}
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
            {/* Table of Contents */}
            <Card className="bg-primary/5 border-primary/10 mb-12">
              <CardContent className="p-6">
                <h3 className="font-bold text-primary mb-4">
                  {language === 'ar' ? 'جدول المحتويات' : 'Table of Contents'}
                </h3>
                <ul className="space-y-2 text-sm">
                  {[
                    { en: 'What Digital Transformation Means for Saudi Businesses', ar: 'ما يعنيه التحول الرقمي للشركات السعودية' },
                    { en: 'How ERP Systems Enable Digital Transformation', ar: 'كيف تمكّن أنظمة ERP التحول الرقمي' },
                    { en: 'Business Growth Benefits of ERP Systems', ar: 'فوائد نمو الأعمال من أنظمة ERP' },
                    { en: 'ERP as a Long Term Digital Strategy', ar: 'نظام ERP كاستراتيجية رقمية طويلة الأجل' },
                    { en: 'Common Mistakes to Avoid', ar: 'الأخطاء الشائعة التي يجب تجنبها' },
                    { en: 'Conclusion', ar: 'الخلاصة' }
                  ].map((item) => (
                    <li key={item.en} className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <a href={`#${item.en.toLowerCase().replace(/\s+/g, '-')}`} className="text-primary hover:underline">
                        {language === 'ar' ? item.ar : item.en}
                      </a>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Introduction */}
            <div className="prose prose-neutral max-w-none mb-12">
              <p className="text-lg leading-relaxed text-neutral-700">
                {language === 'ar'
                  ? "التحول الرقمي لم يعد مفهوماً محصوراً على المؤسسات الكبيرة. في المملكة العربية السعودية، تُدفع الشركات من جميع الأحجام إلى تحديث عملياتها بسبب مبادرات رؤية 2030 والمنافسة المتزايدة وتوقعات العملاء المتنامية. الشركات التي تعتمد على جداول بيانات غير متصلة والموافقات اليدوية والأنظمة المعزولة غالباً ما تعاني من التأخيرات والأخطاء وضعف الرؤية."
                  : "Digital transformation is no longer a concept limited to large enterprises. In Saudi Arabia, businesses of all sizes are being pushed to modernise operations due to Vision 2030 initiatives, rising competition, and increasing customer expectations. Companies that still rely on disconnected spreadsheets, manual approvals, and siloed systems often struggle with delays, errors, and poor visibility."
                }
              </p>
            </div>

            {/* Section 1 */}
            <div id="what-digital-transformation-means-for-saudi-businesses" className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'ما يعنيه التحول الرقمي للشركات السعودية' : 'What Digital Transformation Means for Saudi Businesses'}
              </h2>
              <Card className="bg-blue-50 border-blue-100 mb-6">
                <CardContent className="p-6">
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "التحول الرقمي لا يتعلق باستبدال الناس بالبرامج. يتعلق بتحسين كيفية عمل الأعمال باستخدام التكنولوجيا."
                      : "Digital transformation is not about replacing people with software. It is about improving how a business operates using technology."
                    }
                  </p>
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "بالنسبة لمتوسط المشاريع السعودي، يعني التحول الرقمي غالباً:"
                      : "For a typical Saudi SME, digital transformation often means:"
                    }
                  </p>
                  <ul className="space-y-2">
                    {[
                      { en: 'Moving from manual records to a single digital system', ar: 'الانتقال من السجلات اليدوية إلى نظام رقمي واحد' },
                      { en: 'Reducing dependency on spreadsheets and WhatsApp approvals', ar: 'تقليل الاعتماد على جداول البيانات والموافقات عبر WhatsApp' },
                      { en: 'Connecting finance, sales, inventory, HR, and operations', ar: 'ربط التمويل والمبيعات والمخزون والموارد البشرية والعمليات' },
                      { en: 'Ensuring compliance with local regulations such as VAT and ZATCA requirements', ar: 'ضمان الامتثال للوائح المحلية مثل متطلبات ضريبة القيمة المضافة والزكاة' }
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
            <div id="how-erp-systems-enable-digital-transformation" className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'كيف تمكّن أنظمة ERP التحول الرقمي' : 'How ERP Systems Enable Digital Transformation'}
              </h2>
              <Card className="bg-green-50 border-green-100 mb-6">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-neutral-900 mb-4">
                    {language === 'ar' ? 'مركزة بيانات الأعمال' : 'Centralised Business Data'}
                  </h3>
                  <p className="text-neutral-700 mb-4">
                    {language === 'ar'
                      ? "أحد أكبر التحديات التي تواجهها الشركات هو تجزئة البيانات. تتواجد بيانات المبيعات في أداة واحدة والمحاسبة في أخرى والسجلات الخاصة بالمخزون غالباً ما تُدار يدوياً."
                      : "One of the biggest challenges businesses face is fragmented data. Sales data sits in one tool, accounting in another, and inventory records are often maintained manually."
                    }
                  </p>
                  <ul className="space-y-2">
                    {[
                      { en: 'Consistent data across departments', ar: 'بيانات متسقة عبر الأقسام' },
                      { en: 'Reduced duplication and errors', ar: 'تقليل التكرار والأخطاء' },
                      { en: 'Easier audits and reporting', ar: 'تدقيق وتقارير أسهل' }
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

            {/* Infographic 1 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'التحول الرقمي: الفرق الذي يحدثه نظام ERP' : 'Digital Transformation: The ERP Difference'}
              </h2>
              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-colors">
                    <img 
                      src={digitalTransformationPath}
                      alt={language === 'ar' ? 'التحول الرقمي والفرق الذي يحدثه نظام ERP' : 'Digital Transformation The ERP Difference'}
                      className="w-full h-auto"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh]">
                  <img 
                    src={digitalTransformationPath}
                    alt={language === 'ar' ? 'التحول الرقمي والفرق الذي يحدثه نظام ERP' : 'Digital Transformation The ERP Difference'}
                    className="w-full h-auto"
                    decoding="async"
                  />
                </DialogContent>
              </Dialog>
            </div>

            {/* Section 3 */}
            <div id="business-growth-benefits-of-erp-systems" className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'فوائد نمو الأعمال من أنظمة ERP' : 'Business Growth Benefits of ERP Systems'}
              </h2>
              <Card className="bg-primary/5 border-primary/10 mb-6">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-neutral-900 mb-4">
                    {language === 'ar' ? 'قابلية التوسع بدون فوضى' : 'Scalability Without Chaos'}
                  </h3>
                  <p className="text-neutral-700">
                    {language === 'ar'
                      ? "مع نمو الأعمال، تزداد التعقيدات. المزيد من العملاء والموظفين والمعاملات غالباً ما تؤدي إلى اختناقات تشغيلية. تسمح أنظمة ERP للشركات بالتوسع دون فقدان التحكم."
                      : "As businesses grow, complexity increases. More customers, more employees, and more transactions often lead to operational bottlenecks. ERP systems allow businesses to scale without losing control."
                    }
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Infographic 2 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'كيف يدفع نظام ERP النمو والامتثال في المملكة العربية السعودية' : 'How ERP Drives Growth & Compliance in Saudi Arabia'}
              </h2>
              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-colors">
                    <img 
                      src={erpGrowthPath}
                      alt={language === 'ar' ? 'نمو والامتثال في المملكة العربية السعودية' : 'ERP Growth and Compliance in Saudi Arabia'}
                      className="w-full h-auto"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh]">
                  <img 
                    src={erpGrowthPath}
                    alt={language === 'ar' ? 'نمو والامتثال في المملكة العربية السعودية' : 'ERP Growth and Compliance in Saudi Arabia'}
                    className="w-full h-auto"
                    decoding="async"
                  />
                </DialogContent>
              </Dialog>
            </div>

            {/* Section 4 */}
            <div id="erp-as-a-long-term-digital-strategy" className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'نظام ERP كاستراتيجية رقمية طويلة الأجل' : 'ERP as a Long Term Digital Strategy'}
              </h2>
              <Card className="bg-red-50 border-red-100">
                <CardContent className="p-6">
                  <p className="text-neutral-700">
                    {language === 'ar'
                      ? "التحول الرقمي ليس مشروعاً لمرة واحدة. إنه عملية مستمرة. تدعم أنظمة ERP التحول طويل الأجل بالتكيف مع الاحتياجات التجارية الجديدة والتكامل مع أدوات الجهات الخارجية وتقديم الوصول القائم على السحابة للفرق البعيدة."
                      : "Digital transformation is not a one time project. It is an ongoing process. ERP systems support long term transformation by adapting to new business needs, integrating with third party tools, and supporting cloud based access for remote teams."
                    }
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Section 5 */}
            <div id="common-mistakes-to-avoid" className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'الأخطاء الشائعة التي يجب تجنبها' : 'Common Mistakes to Avoid When Using ERP for Transformation'}
              </h2>
              <Card className="bg-yellow-50 border-yellow-100">
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    {[
                      { en: 'Implementing ERP without clear business goals', ar: 'تطبيق نظام ERP بدون أهداف تجارية واضحة' },
                      { en: 'Over customising at the start', ar: 'الإفراط في التخصيص في البداية' },
                      { en: 'Ignoring employee training', ar: 'تجاهل تدريب الموظفين' },
                      { en: 'Treating ERP as an IT project instead of a business initiative', ar: 'معاملة نظام ERP كمشروع تقني بدلاً من مبادرة تجارية' }
                    ].map((item) => (
                      <li key={item.en} className="flex items-start gap-2 text-neutral-700">
                        <span className="text-yellow-600 text-xl font-bold">!</span>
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
                  ? "أنظمة ERP ليست مجرد أدوات تشغيلية. إنها منصات استراتيجية تمكّن التحول الرقمي عبر الأعمال بأكملها."
                  : "ERP systems are not just operational tools. They are strategic platforms that enable digital transformation across the entire business."
                }
              </p>
              <p className="text-neutral-700">
                {language === 'ar'
                  ? "بالنسبة للشركات السعودية التي تهدف إلى تحسين الكفاءة والحفاظ على الامتثال والنمو المستدام، يوفر نظام ERP أساساً منظماً وموثوقاً. القيمة الحقيقية تكمن ليس في البرامج نفسها بل في مدى التوافق الجيد مع أهداف العمل والعمليات اليومية."
                  : "For Saudi businesses aiming to improve efficiency, maintain compliance, and scale sustainably, ERP provides a structured and reliable foundation. The real value lies not in the software itself, but in how well it is aligned with business goals and daily operations."
                }
              </p>
            </div>

            {/* CTAs */}
            <div className="grid md:grid-cols-2 gap-6">
              <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                <Button className="w-full bg-primary hover:bg-primary/90 text-white h-12 text-base">
                  {language === 'ar' ? 'تحدث معنا حول نظام ERP' : 'Discuss ERP Implementation'}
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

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
  Zap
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
import bannerPath from "../assets/Latest_ERP_Features_Banner_1766346894289.png";
import infographicPath from "../assets/Latest_ERP_Features_Infographic_1766346959573.png";

export default function LatestERPFeatures() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "أحدث ميزات برامج ERP التي تحسن أتمتة الأعمال"
    : "Latest ERP Software Features That Improve Business Automation";
  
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
      ? "أحدث ميزات برامج ERP التي تحسن أتمتة الأعمال. من الأتمتة إلى الوصول السحابي والتقارير والجوال والتخصيص."
      : "Latest ERP Software Features That Improve Business Automation. From automation to cloud access, reporting, mobile, and customization.",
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

  const features = [
    {
      en: { title: 'Automation Across Business Processes', description: 'ERP automation reduces repetitive manual tasks such as invoice creation, inventory updates, and purchase approvals. Automation improves speed, accuracy, and consistency across departments.' },
      ar: { title: 'الأتمتة عبر عمليات الأعمال', description: 'تقلل أتمتة ERP المهام اليدوية المتكررة مثل إنشاء الفواتير وتحديثات المخزون والموافقات على الشراء. تحسن الأتمتة السرعة والدقة والاتساق عبر الأقسام.' }
    },
    {
      en: { title: 'Cloud ERP for Business Flexibility', description: 'Cloud-based ERP systems allow secure access from any location, reduced IT infrastructure costs, and faster system updates. Cloud ERP supports remote teams and multi-branch operations, which is increasingly important for Saudi businesses.' },
      ar: { title: 'Cloud ERP لمرونة الأعمال', description: 'تسمح أنظمة ERP المستندة إلى السحابة بالوصول الآمن من أي مكان وتقليل تكاليف البنية التحتية للـ IT وتحديثات النظام الأسرع. يدعم ERP السحابي الفرق البعيدة والعمليات متعددة الفروع.' }
    },
    {
      en: { title: 'Advanced Reporting and Analytics', description: 'Modern ERP systems offer real-time dashboards, custom financial reports, and operational performance tracking. Better reporting helps businesses identify issues early and plan strategically.' },
      ar: { title: 'التقارير والتحليلات المتقدمة', description: 'تقدم أنظمة ERP الحديثة لوحات معلومات في الوقت الفعلي وتقارير مالية مخصصة وتتبع الأداء التشغيلي. يساعد التقارير الأفضل الشركات على تحديد المشاكل مبكراً والتخطيط بشكل استراتيجي.' }
    },
    {
      en: { title: 'Mobile Access for On-the-Go Teams', description: 'Mobile ERP access enables managers and field staff to approve requests, track sales, and monitor inventory. This improves responsiveness and operational continuity.' },
      ar: { title: 'الوصول عبر الجوال للفرق المتنقلة', description: 'يمكّن وصول ERP عبر الجوال المديرين والموظفين في الميدان من الموافقة على الطلبات وتتبع المبيعات ومراقبة المخزون. يحسن هذا الاستجابة والاستمرارية التشغيلية.' }
    },
    {
      en: { title: 'ERP Customisation and Integration', description: 'Modern ERP systems integrate easily with payment gateways, e-invoicing platforms, and third-party logistics tools. This ensures ERP fits within the existing business ecosystem.' },
      ar: { title: 'تخصيص وتكامل ERP', description: 'تتكامل أنظمة ERP الحديثة بسهولة مع بوابات الدفع ومنصات الفاتورة الإلكترونية وأدوات الخدمات اللوجستية. يضمن هذا ملاءمة ERP داخل النظام البيئي للأعمال الحالي.' }
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "أحدث ميزات ERP | Accurates"
          : "Latest ERP Features | Accurates"
        }
        description={language === 'ar'
          ? "أحدث ميزات برامج ERP التي تحسن أتمتة الأعمال والكفاءة والنمو."
          : "Latest ERP software features that improve business automation, efficiency, and growth."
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
            alt={language === 'ar' ? "أحدث ميزات ERP" : "Latest ERP Features"}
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
                <span className="text-sm">{language === 'ar' ? '6 دقائق قراءة' : '6 min read'}</span>
              </div>
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {language === 'ar' ? 'نظام ERP' : 'ERP System'}
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6 leading-tight">
              {language === 'ar'
                ? "أحدث ميزات برامج ERP التي تحسن أتمتة الأعمال"
                : "Latest ERP Software Features That Improve Business Automation"}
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
                    <button onClick={shareViaEmail} className="w-full flex items-center gap-3 p-2 hover:bg-neutral-100 rounded transition-colors">
                      <Mail className="w-4 h-4 text-primary" />
                      <span>{language === 'ar' ? 'مشاركة عبر البريد' : 'Share via Email'}</span>
                    </button>
                    <button onClick={shareViaLinkedIn} className="w-full flex items-center gap-3 p-2 hover:bg-neutral-100 rounded transition-colors">
                      <Linkedin className="w-4 h-4 text-primary" />
                      <span>{language === 'ar' ? 'مشاركة على LinkedIn' : 'Share on LinkedIn'}</span>
                    </button>
                    <button onClick={shareViaWhatsApp} className="w-full flex items-center gap-3 p-2 hover:bg-neutral-100 rounded transition-colors">
                      <MessageCircle className="w-4 h-4 text-primary" />
                      <span>{language === 'ar' ? 'مشاركة على WhatsApp' : 'Share on WhatsApp'}</span>
                    </button>
                    <button onClick={handleCopyLink} className="w-full flex items-center gap-3 p-2 hover:bg-neutral-100 rounded transition-colors">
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
                  ? "يستمر برامج ERP في التطور لتلبية احتياجات الأعمال الحديثة. تركز أنظمة ERP اليوم على الأتمتة والوصول والرؤى في الوقت الفعلي. الشركات السعودية التي تعتمد ميزات ERP الحديثة تحقق تحكماً أفضل في العمليات وتستعد للنمو في المستقبل."
                  : "ERP software continues to evolve to meet modern business needs. Today's ERP systems focus on automation, accessibility, and real-time insights. Saudi businesses adopting modern ERP features gain better control over operations and prepare for future growth."
                }
              </p>
            </div>

            {/* Features Grid */}
            <div className="mb-12 space-y-6">
              {features.map((feature, idx) => (
                <Card key={idx} className="border-neutral-200 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Zap className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-neutral-900 mb-3">
                          {language === 'ar' ? feature.ar.title : feature.en.title}
                        </h3>
                        <p className="text-neutral-700 leading-relaxed">
                          {language === 'ar' ? feature.ar.description : feature.en.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Infographic */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'ميزات ERP الحديثة: قيادة أتمتة الأعمال والنمو' : 'Latest ERP Software Features: Driving Business Automation & Growth'}
              </h2>
              <Dialog>
                <DialogTrigger asChild>
                  <div className="cursor-pointer rounded-lg overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-colors">
                    <img 
                      src={infographicPath}
                      alt={language === 'ar' ? 'ميزات ERP' : 'ERP Features'}
                      className="w-full h-auto"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh]">
                  <img 
                    src={infographicPath}
                    alt={language === 'ar' ? 'ميزات ERP' : 'ERP Features'}
                    className="w-full h-auto"
                    decoding="async"
                  />
                </DialogContent>
              </Dialog>
            </div>

            {/* Conclusion */}
            <div className="bg-primary/5 border-l-4 border-primary p-8 rounded-lg mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">
                {language === 'ar' ? 'الخلاصة' : 'Conclusion'}
              </h2>
              <p className="text-neutral-700">
                {language === 'ar'
                  ? "لم تعد ميزات برامج ERP مقتصرة على المحاسبة وحفظ السجلات. تجعل الأتمتة والوصول السحابي وأدوات التقارير ERP منصة أعمال مركزية تدعم الكفاءة والنمو."
                  : "ERP software features are no longer limited to accounting and record keeping. Automation, cloud access, and reporting tools make ERP a central business platform that supports efficiency and growth."
                }
              </p>
            </div>

            {/* FAQ */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                {language === 'ar' ? 'الأسئلة الشائعة' : 'FAQ: ERP Features and Trends'}
              </h2>
              <div className="space-y-4">
                {[
                  {
                    en: { q: 'What are modern ERP features?', a: 'Modern ERP features include automation, cloud access, mobile usability, and real-time reporting.' },
                    ar: { q: 'ما ميزات ERP الحديثة؟', a: 'تشمل ميزات ERP الحديثة الأتمتة والوصول السحابي وقابلية الاستخدام عبر الجوال والتقارير في الوقت الفعلي.' }
                  },
                  {
                    en: { q: 'What is cloud ERP?', a: 'Cloud ERP is hosted online, allowing secure access without local servers.' },
                    ar: { q: 'ما هو Cloud ERP؟', a: 'Cloud ERP مستضاف عبر الإنترنت، مما يسمح بالوصول الآمن بدون خوادم محلية.' }
                  },
                  {
                    en: { q: 'How does ERP automation help businesses?', a: 'ERP automation reduces manual work, errors, and processing time.' },
                    ar: { q: 'كيف تساعد أتمتة ERP الشركات؟', a: 'تقلل أتمتة ERP العمل اليدوي والأخطاء والوقت اللازم للمعالجة.' }
                  },
                  {
                    en: { q: 'Are ERP systems scalable for growing businesses?', a: 'Yes. ERP systems are designed to scale with business growth.' },
                    ar: { q: 'هل أنظمة ERP قابلة للتوسع للشركات المتنامية؟', a: 'نعم. تم تصميم أنظمة ERP للتوسع مع نمو الأعمال.' }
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
                  {language === 'ar' ? 'تحدث معنا عن ميزات ERP' : 'Discuss ERP Features'}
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

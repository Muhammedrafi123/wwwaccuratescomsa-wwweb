import { useState } from "react";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useHreflang } from "@/hooks/useHreflang";
import { 
  Link 
} from "wouter";
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Share2, 
  Mail, 
  Linkedin, 
  Twitter,
  ChevronRight,
  User,
  Copy,
  X,
  ArrowRight,
  Check,
  Phone
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import PatternBackground from "@/assets/svg/PatternBackground";
import odooPartnerBannerPath from "@assets/Choosing the Right Odoo Partner in Saudi Arabia_1751452519752.png";

export default function OdooPartnerBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = "Choosing the Right Odoo Partner in Saudi Arabia";
  
  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  
  const shareViaEmail = () => {
    window.location.href = `mailto:?subject=${encodeURIComponent(blogTitle)}&body=${encodeURIComponent(`Check out this article: ${currentUrl}`)}`;
  };
  
  const shareViaTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(blogTitle)}`, '_blank');
  };
  
  const shareViaLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`, '_blank');
  };
  
  const shareViaWhatsApp = () => {
    window.open(`https://wa.me/966536263303?text=${encodeURIComponent(`${blogTitle}: ${currentUrl}`)}`, '_blank');
  };
  
  const handleCall = () => {
    window.open('tel:+966536326303', '_self');
  };
  
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": ["Article", "TechArticle"],
              "headline": language === 'ar' 
                ? "شريك أودو في المملكة العربية السعودية (KSA) – كيفية الاختيار في 2025"
                : "Odoo Partner in Saudi Arabia (KSA) – How to Choose the Right One in 2025",
              "datePublished": "2025-08-24",
              "dateModified": "2025-08-24",
              "mainEntityOfPage": currentUrl,
              "author": {
                "@type": "Person",
                "name": "Mohammed Roshan"
              },
              "publisher": {
                "@type": "Organization",
                "name": "Accurate Management Systems"
              }
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": language === 'ar' ? "هل هناك قائمة رسمية بشركاء أودو في المملكة؟" : "Is there an official list of Odoo partners in KSA?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": language === 'ar' ? "نعم—استخدم الدليل الرسمي؛ تحقق من المرتبة والصناعات وعدد المشاريع." : "Yes—use the official directory; check grade, industries, and project count."
                  }
                },
                {
                  "@type": "Question",
                  "name": language === 'ar' ? "كيف أتحقق من شريك أودو في المملكة العربية السعودية؟" : "How do I verify an Odoo partner in Saudi Arabia?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": language === 'ar' ? "ابحث عن الشركة، وأكد المرتبة، واطلب مراجع محلية يمكن التواصل معها." : "Look up the company, confirm grade, and request contactable KSA references."
                  }
                },
                {
                  "@type": "Question",
                  "name": language === 'ar' ? "هل يت käitlعامل شركاء أودو في المملكة مع الفوترة الإلكترونية ZATCA وضريبة القيمة المضافة؟" : "Do Odoo partners in KSA handle ZATCA e-invoicing and VAT?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": language === 'ar' ? "الشركاء المؤهلون يجب أن يظهروا تطبيقات حية في المملكة وعرضاً تقديمياً لتدفق الفواتير." : "Qualified partners should show live KSA rollouts and a demo of invoice flows."
                  }
                },
                {
                  "@type": "Question",
                  "name": language === 'ar' ? "ما هي المدن التي تخدمونها؟" : "Which cities do you serve?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": language === 'ar' ? "الرياض، الدمام، وعن بعد في جميع أنحاء المملكة." : "Riyadh, Dammam, and remote across the Kingdom."
                  }
                },
                {
                  "@type": "Question",
                  "name": language === 'ar' ? "أين يمكنني رؤية أمثلة العملاء؟" : "Where can I see client examples?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": language === 'ar' ? "راجع صفحة عملائنا للحصول على شعارات الصناعة ولمحات موجزة عن الحالات." : "See our Clients page for industry logos and brief case snapshots."
                  }
                }
              ]
            },
            {
              "@context": "https://schema.org",
              "@type": "ImageObject",
              "name": language === 'ar' ? "قائمة تقييم شريك أودو – المملكة العربية السعودية (KSA)" : "Odoo partner evaluation checklist – Saudi Arabia (KSA)",
              "caption": language === 'ar' ? "الشكل: شريك أودو في المملكة – قائمة تقييم عملية." : "Figure: Odoo partner in KSA – practical evaluation checklist.",
              "contentUrl": "https://accurates.com.sa/odoo-partner-evaluation-checklist.png",
              "representativeOfPage": true
            }
          ])
        }}
      />
      <SEO
        title={language === 'ar' 
          ? "شريك أودو في المملكة العربية السعودية (KSA) – كيفية الاختيار في 2025"
          : "Odoo Partner in Saudi Arabia (KSA) – How to Choose in 2025"
        }
        description={language === 'ar'
          ? "قارن شركاء أودو في المملكة وتعلم كيفية اختيار الشريك المناسب في السعودية—زاتكا، الواجهة العربية، المراجع المحلية، الأسعار، واتفاقيات الخدمة. احجز عرضاً تقديمياً ثنائي اللغة."
          : "Compare Odoo partners in KSA and learn how to choose the right Odoo partner in Saudi Arabia—ZATCA, Arabic UI, local references, pricing, and SLAs. Book a bilingual demo."
        }
        keywords={language === 'ar'
          ? [
              "شريك أودو في المملكة العربية السعودية",
              "شركاء أودو KSA",
              "شريك أودو في السعودية",
              "شريك أودو في KSA",
              "اختيار شريك أودو",
              "شريك أودو معتمد المملكة العربية السعودية",
              "شريك تطبيق أودو",
              "خبرة أودو السعودية",
              "شريك أودو الفضي"
            ]
          : [
              "Odoo partner in Saudi Arabia", 
              "odoo partners KSA", 
              "odoo partner in Saudi", 
              "odoo partner in KSA",
              "Choose Odoo partner", 
              "Certified Odoo partner KSA", 
              "Odoo implementation partner", 
              "Saudi Odoo expertise", 
              "Odoo Silver Partner"
            ]
        }
        ogType="article"
        alternateLanguages={hreflangLinks?.map(link => ({
          hrefLang: link.lang,
          href: link.url
        })) || []}
      />
      <main className="pb-8">
        {/* Hero Section */}
        {/* Banner */}
        <section className="relative">
          <div className="w-full h-auto">
            <img 
              src={odooPartnerBannerPath} 
              alt={language === 'ar' ? 'اختيار شريك أودو المناسب في المملكة العربية السعودية' : 'Choosing the Right Odoo Partner in Saudi Arabia'}
              className="w-full h-auto object-contain"
            />
          </div>
          <div className={`container mx-auto px-4 absolute top-0 left-0 right-0 pt-4 z-10 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className="max-w-6xl mx-auto">
              <Link href="/blog">
                <Button variant="secondary" className="mb-4 rounded-full" size="sm">
                  <ArrowLeft className={`h-4 w-4 ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} /> 
                  {language === 'ar' ? 'العودة إلى المدونة' : 'Back to Blog'}
                </Button>
              </Link>
            </div>
          </div>
        </section>
        
        {/* Blog Header */}
        <section className="py-8 bg-white">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className="max-w-5xl mx-auto">
              <div className={`flex flex-wrap items-center gap-3 mb-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <span className="inline-block bg-primary/10 text-primary text-sm px-3 py-1 rounded-full font-black">
                  {language === 'ar' ? 'اختيار شريك أودو' : 'Odoo Partner Selection'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? 'محدث: أغسطس 2025' : 'Updated: August 2025'}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '8 دقائق قراءة' : '8 min read'}</span>
                </div>
                <div className={`flex items-center ${language === 'ar' ? 'mr-auto' : 'ml-auto'}`}>
                  <Popover open={shareOpen} onOpenChange={setShareOpen}>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="rounded-full" size="sm">
                        <Share2 className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} /> 
                        {language === 'ar' ? 'مشاركة' : 'Share'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-2" side="bottom" align="end">
                      <div className="grid gap-2">
                        <div className={`flex items-center justify-between p-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                          <h4 className="font-semibold text-sm">
                            {language === 'ar' ? 'شارك هذا المقال' : 'Share this article'}
                          </h4>
                          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setShareOpen(false)}>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex gap-2 p-2">
                          <Button onClick={shareViaTwitter} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-[#1DA1F2] hover:bg-[#1DA1F2]/90 text-white">
                            <Twitter className="h-4 w-4" />
                          </Button>
                          <Button onClick={shareViaLinkedIn} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-[#0A66C2] hover:bg-[#0A66C2]/90 text-white">
                            <Linkedin className="h-4 w-4" />
                          </Button>
                          <Button onClick={shareViaEmail} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-gray-700 hover:bg-gray-700/90 text-white">
                            <Mail className="h-4 w-4" />
                          </Button>
                          <Button onClick={shareViaWhatsApp} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-[#25D366] hover:bg-[#25D366]/90 text-white">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M17.6 6.31999C16.8669 5.58141 15.9943 4.99596 15.033 4.60351C14.0716 4.21106 13.0406 4.02053 12 4.03999C10.6089 4.03999 9.24248 4.38559 8.03279 5.04064C6.82311 5.69568 5.8086 6.63781 5.09912 7.77919C4.38965 8.92058 4.00843 10.2184 3.99232 11.5479C3.97621 12.8774 4.32582 14.1848 5.00001 15.34L4.00001 19.96L8.64001 19C9.73923 19.6408 10.9745 20.0133 12.24 20.0C14.0743 20.0289 15.8492 19.3418 17.2 18.08C18.5508 16.8181 19.3878 15.0768 19.5621 13.2243C19.7364 11.3718 19.2355 9.52079 18.1568 8.00192C17.0781 6.48304 15.4925 5.40958 13.7 5.00999" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </Button>
                          <Button onClick={handleCall} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-blue-600 hover:bg-blue-600/90 text-white">
                            <Phone className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex items-center rounded-md border p-2">
                          <input
                            className="w-full flex-1 bg-transparent text-sm outline-none"
                            type="text"
                            value={currentUrl}
                            readOnly
                          />
                          <Button onClick={handleCopyLink} variant="ghost" size="icon" className="h-6 w-6">
                            {copied ? <span className="text-xs text-green-600">Copied!</span> : <Copy className="h-3 w-3" />}
                          </Button>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              
              <h1 className={`text-4xl lg:text-5xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'شريك أودو في المملكة العربية السعودية (KSA): كيفية اختيار الشريك المناسب في 2025'
                  : 'Odoo Partner in Saudi Arabia (KSA): How to Choose the Right One in 2025'
                }
              </h1>
              
              <p className={`text-xl text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'اختيار شريك أودو المناسب في المملكة العربية السعودية أمر بالغ الأهمية لنجاح ERP. تعلم العوامل الرئيسية التي يجب مراعاتها عند اختيار شريك أودو معتمد في المملكة العربية السعودية لضمان تطبيق ناجح وامتثال كامل لمتطلبات زاتكا.'
                  : 'Choosing the right Odoo partner in Saudi Arabia is crucial for ERP success. Learn the key factors to consider when selecting a certified Odoo partner in KSA to ensure successful implementation and full ZATCA compliance.'
                }
              </p>
              
              {/* TL;DR Section */}
              <div className={`bg-gradient-to-r from-primary/10 to-green-100 p-6 rounded-lg mb-6 border-l-4 border-primary ${language === 'ar' ? 'text-right border-r-4 border-l-0' : ''}`}>
                <h3 className="font-black text-lg mb-3">
                  {language === 'ar' ? 'ملخص سريع:' : 'TL;DR:'}
                </h3>
                <p className="text-gray-800">
                  {language === 'ar'
                    ? 'تحقق من حالة شريك أودو الرسمي، اطلب مراجع محلية في المملكة، تحقق من اتفاقيات مستوى الخدمة وجدولة التحديثات، أكد التدريب باللغة العربية، وقارن إجمالي تكلفة الملكية—وليس فقط رسوم اليوم الأول.'
                    : 'Verify official Odoo partner status, demand KSA references, check SLAs & upgrade cadence, confirm Arabic training, and compare total cost of ownership—not just day-1 fees.'
                  }
                </p>
              </div>
              
              {/* Author Info */}
              <div className={`flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-gray-500" />
                </div>
                <div>
                  <h3 className="font-black text-lg">
                    {language === 'ar' ? 'محمد روشان' : 'Mohammed Roshan'}
                  </h3>
                  <p className="text-gray-600 text-sm mb-1">
                    {language === 'ar' 
                      ? 'مستشار أودو الوظيفي | أنظمة الإدارة الدقيقة'
                      : 'Odoo Functional Consultant | Accurate Management Systems'
                    }
                  </p>
                  <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <a href="https://www.linkedin.com/in/mohammed-roshan-056b2bb4/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a href="mailto:info@accurates.com.sa" className="text-gray-600 hover:text-primary">
                      <Mail className="w-4 h-4" />
                    </a>
                    <a href="https://wa.me/966536326303" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.6 6.31999C16.8669 5.58141 15.9943 4.99596 15.033 4.60351C14.0716 4.21106 13.0406 4.02053 12 4.03999C10.6089 4.03999 9.24248 4.38559 8.03279 5.04064C6.82311 5.69568 5.8086 6.63781 5.09912 7.77919C4.38965 8.92058 4.00843 10.2184 3.99232 11.5479C3.97621 12.8774 4.32582 14.1848 5.00001 15.34L4.00001 19.96L8.64001 19C9.73923 19.6408 10.9745 20.0133 12.24 20.0C14.0743 20.0289 15.8492 19.3418 17.2 18.08C18.5508 16.8181 19.3878 15.0768 19.5621 13.2243C19.7364 11.3718 19.2355 9.52079 18.1568 8.00192C17.0781 6.48304 15.4925 5.40958 13.7 5.00999" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M14.5 14.05C14.17 14.15 13.79 14.22 13.36 14.27C12.93 14.32 12.5 14.34 12.06 14.34C11.3827 14.332 10.7092 14.2496 10.06 14.09C9.40243 13.9561 8.75759 13.7576 8.14001 13.5C7.59252 13.2677 7.0765 12.9621 6.60001 12.59C5.81124 11.9574 5.14845 11.1645 4.65001 10.26C4.36055 9.7868 4.16166 9.26251 4.06001 8.71C3.97304 8.21985 3.97304 7.72015 4.06001 7.23C4.1437 6.76081 4.31907 6.31145 4.57553 5.90625C4.83198 5.50105 5.16564 5.14883 5.56001 4.87C5.77404 4.7313 6.01253 4.63317 6.26001 4.58C6.36127 4.56226 6.46512 4.56561 6.56444 4.58986C6.66376 4.61411 6.75611 4.65865 6.83569 4.72021C6.91527 4.78177 6.98026 4.85877 7.02656 4.94593C7.07287 5.0331 7.09946 5.12844 7.10439 5.22686C7.10933 5.32527 7.09252 5.42339 7.05501 5.51412C7.0175 5.60486 6.96021 5.68624 6.88657 5.75331C6.81293 5.82038 6.72474 5.87162 6.62739 5.90405C6.53004 5.93648 6.42546 5.94935 6.32001 5.94C6.00001 5.94 5.85001 6.05 5.85001 6.3C5.85001 6.55 6.00001 7.14 7.33001 8.9C8.66001 10.66 9.89001 11.16 10.23 11.16C10.57 11.16 10.65 10.98 10.66 10.61C10.6681 10.4427 10.6214 10.2784 10.53 10.14C10.4344 10.0045 10.3171 9.88519 10.18 9.79C10.0222 9.68583 9.84557 9.61823 9.66001 9.59C9.54079 9.57475 9.42871 9.52711 9.33755 9.45369C9.24639 9.38027 9.18037 9.28415 9.14802 9.17682C9.11566 9.06949 9.11837 8.9555 9.15576 8.84968C9.19315 8.74387 9.26351 8.65054 9.35791 8.58077C9.4523 8.51099 9.5661 8.46786 9.68655 8.45659C9.80699 8.44533 9.92806 8.46642 10.0369 8.51745C10.1458 8.56847 10.2381 8.6477 10.304 8.74728C10.3699 8.84685 10.4068 8.96245 10.41 9.08C10.41 9.61 10.78 10.06 11.31 10.06C11.84 10.06 12.59 9.7 13.15 9.19C13.71 8.68 13.87 8.15 13.67 7.95C13.47 7.75 13.26 7.91 13.1 8.02C12.94 8.13 12.83 8.21 12.76 8.16C12.6876 8.11321 12.6319 8.04981 12.5992 7.9759C12.5664 7.90198 12.5579 7.82076 12.5746 7.74192C12.5913 7.66308 12.6327 7.5901 12.6933 7.5305C12.7539 7.4709 12.8307 7.42727 12.91 7.4C13.37 7.4 13.97 7.52 14.25 7.93C14.53 8.34 14.57 9.23 14.25 10.03C13.93 10.83 13.06 11.7 12.06 12.07C11.06 12.44 10.26 12.07 9.95001 11.67C9.64001 11.27 9.55001 10.08 9.89001 8.95V8.94C9.89001 8.83 9.77001 8.77 9.66001 8.83C9.55001 8.89 7.99001 9.92 7.95001 12.08C7.93202 12.6172 8.0359 13.1518 8.25665 13.6408C8.47739 14.1298 8.80896 14.5599 9.22541 14.9002C9.64186 15.2404 10.1323 15.483 10.6606 15.6102C11.189 15.7374 11.7414 15.7462 12.2733 15.6358C12.8052 15.5254 13.3024 15.2986 13.729 14.9721C14.1556 14.6455 14.5002 14.2271 14.7356 13.7466C14.971 13.2661 15.1013 12.7366 15.1165 12.1978C15.1317 11.6591 15.0313 11.1236 14.82 10.63C14.5 10.63 14.25 10.27 14.25 9.83C14.25 9.39 14.64 9.02 15.12 9.02C15.6 9.02 15.75 9.44 15.82 9.84C15.89 10.24 16.27 11.6 14.5 14.05Z" fill="currentColor"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              
              <div className={`flex mb-4 ${language === 'ar' ? 'justify-end' : 'justify-start'}`}>
                <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-4 py-2 rounded-lg inline-flex items-center">
                  <span className={`font-black ${language === 'ar' ? 'ml-1' : 'mr-1'}`}>
                    {language === 'ar' ? 'معتمد' : 'Certified'}
                  </span>
                  <span className="font-black text-xl mx-1">Odoo</span>
                  <span className={`font-black ${language === 'ar' ? 'mr-1' : 'ml-1'}`}>
                    {language === 'ar' ? 'شريك فضي' : 'Silver Partner'}
                  </span>
                </div>
              </div>
              
              {/* Table of Contents */}
              <Card className="mb-8">
                <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className="font-black text-lg mb-4">
                    {language === 'ar' ? 'جدول المحتويات' : 'Table of Contents'}
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#certified-partner-meaning" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'ما معنى "شريك أودو معتمد" حقاً' : 'What "certified Odoo partner" really means'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#checklist-ksa" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'قائمة مراجعة شركاء أودو في المملكة' : 'Checklist for Odoo partners in KSA'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#strong-proposal" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'ما يجب أن يتضمنه الاقتراح القوي (وما يجب تجنبه)' : 'What a strong proposal includes (and what to avoid)'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#about-us" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'حولنا: شريكك في أودو في المملكة' : 'About us: your Odoo partner in Saudi'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#decision-path" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'مسار اتخاذ القرار (سريع)' : 'Decision path (fast)'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#faqs" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'الأسئلة الشائعة' : 'FAQs'}
                      </a>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
        
        {/* Blog Content */}
        <section className="py-8 bg-white">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className="max-w-4xl mx-auto">
              <div className={`prose prose-lg prose-teal max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                {/* Sticky CTA Button */}
                <div className="fixed bottom-6 right-6 z-50">
                  <Link href="/services/odoo-implementation">
                    <Button className="rounded-full shadow-lg bg-primary hover:bg-primary/90 text-white px-6 py-3">
                      {language === 'ar' ? 'عرض تقديمي مخصص للمملكة' : 'Book a KSA-specific Odoo demo'}
                    </Button>
                  </Link>
                </div>

                <h2 id="certified-partner-meaning" className={`scroll-mt-20 font-black text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'ما معنى "شريك أودو معتمد" حقاً' : 'What "certified Odoo partner" really means'}
                </h2>
                <p>
                  {language === 'ar'
                    ? 'الاعتماد ليس مجرد شهادة—إنه يعني خبرة مثبتة، تدريب مستمر، ودعم مباشر من أودو. شريك فضي أو ذهبي أتم مشاريع مؤهلة، اجتاز اختبارات صارمة، وحافظ على معايير الأداء. تحقق دائماً من الحالة في '
                    : 'Certification isn\'t just a badge—it means proven expertise, ongoing training, and direct Odoo support. A Silver or Gold partner has completed qualifying projects, passed rigorous testing, and maintains performance standards. Always verify status in the '
                  }
                  <a href="https://www.odoo.com/partners/country/saudi-arabia-185" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    {language === 'ar' ? 'دليل شركاء أودو الرسمي للمملكة العربية السعودية' : 'official Odoo partner directory for Saudi Arabia'}
                  </a>
                  {language === 'ar'
                    ? ' ولاحظ مرتبة الشريك (مثل Silver/Gold) والصناعات والمشاريع الحديثة. اطلب مرجعين يمكن التواصل معهما في المملكة في قطاعك.'
                    : ' and note partner grade (e.g., Silver/Gold), industries, and recent projects. Ask for two contactable KSA references in your sector.'
                  }
                </p>
                
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 my-6">
                  <h3 className={`font-black text-base mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'مستويات الشراكة وما تعنيه:' : 'Partnership levels and what they mean:'}
                  </h3>
                  <ul className="space-y-2 text-sm">
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <Check className={`h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <div>
                        <strong>{language === 'ar' ? 'فضي:' : 'Silver:'}</strong> {language === 'ar'
                          ? '10+ مشاريع ناجحة، استشاريون معتمدون، تدريب سنوي'
                          : '10+ successful projects, certified consultants, annual training'
                        }
                      </div>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <Check className={`h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <div>
                        <strong>{language === 'ar' ? 'ذهبي:' : 'Gold:'}</strong> {language === 'ar'
                          ? '30+ مشاريع، خبراء متخصصون، شراكة استراتيجية'
                          : '30+ projects, specialized experts, strategic partnership'
                        }
                      </div>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <Check className={`h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <div>
                        <strong>{language === 'ar' ? 'الجاهز:' : 'Ready:'}</strong> {language === 'ar'
                          ? 'شركاء جدد بتدريب أساسي—مناسب للمشاريع البسيطة فقط'
                          : 'New partners with basic training—suitable for simple projects only'
                        }
                      </div>
                    </li>
                  </ul>
                </div>
                
                <p>
                  {language === 'ar'
                    ? 'في المملكة العربية السعودية، تأكد من أن الشريك لديه خبرة محلية في اللوائح (زاتكا، ضريبة القيمة المضافة) وقام بتطبيقات حية. الشركاء المعتمدون يحصلون على دعم فني مباشر من أودو ومعرفة مبكرة بالتحديثات.'
                    : 'In Saudi Arabia, ensure the partner has local regulatory experience (ZATCA, VAT) and live rollouts. Certified partners get direct technical support from Odoo and early access to updates.'
                  }
                </p>
                
                <h2 id="checklist-ksa" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'قائمة مراجعة شركاء أودو في المملكة' : 'Checklist for Odoo partners in KSA'}
                </h2>
                
                {/* Keep existing Odoo Partner Evaluation image with updated alt text */}
                <div className="my-8 text-center">
                  <img 
                    src="/attached_assets/Odoo Partner Evaluation_1752231174001.png" 
                    alt="Odoo partner evaluation checklist for Saudi Arabia (KSA): industry expertise, certification, local presence, customization, support, testimonials, project management, training, and cost transparency."
                    className="mx-auto max-w-full h-auto rounded-lg shadow-sm"
                    width="800"
                    height="600"
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    {language === 'ar' ? 'الشكل: شريك أودو في المملكة – قائمة تقييم عملية.' : 'Figure: Odoo partner in KSA – practical evaluation checklist.'}
                  </p>
                </div>

                {/* Table mirroring the checklist image */}
                <div className="overflow-x-auto">
                  <table className="w-full border border-gray-300 rounded-lg overflow-hidden">
                    <thead className="bg-primary text-white">
                      <tr>
                        <th className={`p-3 border-b ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                          {language === 'ar' ? 'المعيار' : 'Criteria'}
                        </th>
                        <th className={`p-3 border-b ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                          {language === 'ar' ? 'التفاصيل المطلوبة للمملكة' : 'KSA-Specific Requirements'}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="p-3 border-b bg-gray-50 font-semibold">
                          {language === 'ar' ? 'خبرة الصناعة' : 'Industry Expertise'}
                        </td>
                        <td className="p-3 border-b">
                          {language === 'ar' ? 'تجربة في قطاعك، مشاريع مماثلة في المملكة' : 'Experience in your sector, similar projects in KSA'}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 border-b bg-gray-50 font-semibold">
                          {language === 'ar' ? 'شريك أودو معتمد' : 'Certified Odoo Partner'}
                        </td>
                        <td className="p-3 border-b">
                          {language === 'ar' ? 'تحقق من الدليل الرسمي، مرتبة Silver/Gold، سنوات الشراكة' : 'Verify in official directory, Silver/Gold grade, years of partnership'}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 border-b bg-gray-50 font-semibold">
                          {language === 'ar' ? 'التواجد المحلي' : 'Local Presence'}
                        </td>
                        <td className="p-3 border-b">
                          {language === 'ar' ? 'مكتب في الرياض/الدمام، دعم منطقة زمنية المملكة، تفهم ثقافي' : 'Office in Riyadh/Dammam, KSA timezone support, cultural understanding'}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 border-b bg-gray-50 font-semibold">
                          {language === 'ar' ? 'قدرات التخصيص' : 'Customization Capabilities'}
                        </td>
                        <td className="p-3 border-b">
                          {language === 'ar' ? 'زاتكا، ضريبة القيمة المضافة، تكامل مع الأنظمة المحلية، التقويم الهجري' : 'ZATCA, VAT compliance, local system integrations, Hijri calendar'}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 border-b bg-gray-50 font-semibold">
                          {language === 'ar' ? 'الدعم والصيانة' : 'Support & Maintenance'}
                        </td>
                        <td className="p-3 border-b">
                          {language === 'ar' ? 'اتفاقيات مستوى الخدمة، نسخ احتياطية، خطة الترقيات، دعم طوارئ' : 'SLAs, backup plans, upgrade roadmap, emergency support'}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 border-b bg-gray-50 font-semibold">
                          {language === 'ar' ? 'شهادات العملاء' : 'Client Testimonials'}
                        </td>
                        <td className="p-3 border-b">
                          {language === 'ar' ? 'مراجع محلية قابلة للتواصل، دراسات حالة من المملكة، تقييمات مؤكدة' : 'Contactable local references, KSA case studies, verified reviews'}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 border-b bg-gray-50 font-semibold">
                          {language === 'ar' ? 'إدارة المشاريع' : 'Project Management'}
                        </td>
                        <td className="p-3 border-b">
                          {language === 'ar' ? 'منهجية واضحة، أدوار ومسؤوليات، معالم محددة، خطط طوارئ' : 'Clear methodology, RACI matrix, defined milestones, contingency plans'}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 border-b bg-gray-50 font-semibold">
                          {language === 'ar' ? 'قدرات التدريب' : 'Training Capabilities'}
                        </td>
                        <td className="p-3 border-b">
                          {language === 'ar' ? 'تدريب عربي/إنجليزي، مواد محلية، برامج مستمرة' : 'Arabic/English training, localized materials, ongoing programs'}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 bg-gray-50 font-semibold">
                          {language === 'ar' ? 'شفافية التكلفة' : 'Cost Transparency'}
                        </td>
                        <td className="p-3">
                          {language === 'ar' ? 'تكلفة شاملة للملكية، بدون رسوم مخفية، خطط دفع مرنة' : 'Total cost of ownership, no hidden fees, flexible payment plans'}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                
                <h2 id="strong-proposal" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'ما يجب أن يتضمنه الاقتراح القوي (وما يجب تجنبه)' : 'What a strong proposal includes (and what to avoid)'}
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                    <h3 className={`font-bold text-green-800 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'يجب أن يتضمن:' : 'Must include:'}
                    </h3>
                    <ul className="space-y-2 text-sm">
                      <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Check className={`h-4 w-4 text-green-600 mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        <span>{language === 'ar' ? 'النطاق + مؤشرات الأداء الرئيسية' : 'scope + KPIs'}</span>
                      </li>
                      <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Check className={`h-4 w-4 text-green-600 mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        <span>{language === 'ar' ? 'اكتشاف ← تجريبي ← تطبيق ← دعم فائق' : 'discovery → pilot → rollout → hypercare'}</span>
                      </li>
                      <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Check className={`h-4 w-4 text-green-600 mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        <span>{language === 'ar' ? 'نقل البيانات ونصوص اختبار القبول' : 'data migration & UAT scripts'}</span>
                      </li>
                      <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Check className={`h-4 w-4 text-green-600 mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        <span>{language === 'ar' ? 'RACI والموارد البشرية' : 'RACI & manpower'}</span>
                      </li>
                      <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Check className={`h-4 w-4 text-green-600 mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        <span>{language === 'ar' ? 'خارطة طريق الترقية/التحديث' : 'upgrade/patch roadmap'}</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="bg-red-50 p-6 rounded-lg border border-red-200">
                    <h3 className={`font-bold text-red-800 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'إشارات تحذيرية:' : 'Red flags:'}
                    </h3>
                    <ul className="space-y-2 text-sm">
                      <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <X className={`h-4 w-4 text-red-600 mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        <span>{language === 'ar' ? '"المرحلة 2" غامضة' : 'vague "phase 2"'}</span>
                      </li>
                      <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <X className={`h-4 w-4 text-red-600 mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        <span>{language === 'ar' ? 'لا توجد نصوص اختبار/معايير قبول' : 'no test scripts/acceptance criteria'}</span>
                      </li>
                      <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <X className={`h-4 w-4 text-red-600 mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        <span>{language === 'ar' ? 'استشاري واحد فقط للتطبيقات المعقدة' : 'only one consultant for complex rollouts'}</span>
                      </li>
                      <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <X className={`h-4 w-4 text-red-600 mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        <span>{language === 'ar' ? 'لا توجد خطة استرداد' : 'no rollback plan'}</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <h2 id="about-us" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'حولنا: شريكك في أودو في المملكة' : 'About us: your Odoo partner in Saudi'}
                </h2>
                <p>
                  {language === 'ar'
                    ? 'كـ'
                    : 'As a '
                  }
                  <a href="https://www.odoo.com/partners/accurate-management-system-14430467" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    {language === 'ar' ? 'شريك أودو الفضي المعتمد' : 'certified Odoo Silver Partner'}
                  </a>
                  {language === 'ar'
                    ? '، نحن نقدم تطبيق أودو، والفوترة الإلكترونية لزاتكا، والواجهة العربية، والتكاملات، والترقيات، والدعم المستمر في جميع أنحاء المملكة. خبرتنا تمتد عبر صناعات متنوعة بما في ذلك التصنيع والتوزيع والخدمات والرعاية الصحية.'
                    : ', we deliver Odoo implementation, ZATCA e-invoicing, Arabic UI, integrations, upgrades, and ongoing support across KSA. Our expertise spans diverse industries including manufacturing, distribution, services, and healthcare.'
                  }
                  {' '}
                  <Link href="/services/odoo-implementation" className="text-primary hover:underline">
                    {language === 'ar' ? 'مركز خدمات أودو' : 'Odoo Services hub'}
                  </Link>
                  {', '}
                  <Link href="/clients" className="text-primary hover:underline">
                    {language === 'ar' ? 'عملاؤنا' : 'Clients'}
                  </Link>
                  {', '}
                  <Link href="/locations/riyadh" className="text-primary hover:underline">
                    {language === 'ar' ? 'الرياض' : 'Riyadh'}
                  </Link>
                  {', '}
                  <Link href="/locations/dammam" className="text-primary hover:underline">
                    {language === 'ar' ? 'الدمام' : 'Dammam'}
                  </Link>
                  {language === 'ar' ? ' الصفحات.' : ' pages.'}
                </p>
                
                <div className="bg-gray-50 p-6 rounded-lg mt-6">
                  <h3 className={`font-black text-base mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'خبرتنا المحلية تشمل:' : 'Our local expertise includes:'}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className={`space-y-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Check className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        <span>{language === 'ar' ? 'اعتماد زاتكا المباشر وتكامل الفوترة الإلكترونية' : 'Direct ZATCA certification and e-invoicing integration'}</span>
                      </div>
                      <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Check className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        <span>{language === 'ar' ? 'واجهة أودو عربية كاملة مع دعم RTL' : 'Full Arabic Odoo interface with RTL support'}</span>
                      </div>
                      <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Check className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        <span>{language === 'ar' ? 'حلول ضريبة القيمة المضافة للمملكة (15%)' : 'KSA VAT solutions (15%)'}</span>
                      </div>
                      <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Check className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        <span>{language === 'ar' ? 'تكامل مع البنوك والدفع المحلية' : 'Local banking and payment integrations'}</span>
                      </div>
                      <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Check className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        <span>{language === 'ar' ? 'امتثال قانون العمل والموارد البشرية السعودي' : 'Saudi labor law and HR compliance'}</span>
                      </div>
                    </div>
                    <div className={`space-y-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Check className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        <span>{language === 'ar' ? 'فرق ثنائية اللغة (عربي/إنجليزي)' : 'Bilingual teams (Arabic/English)'}</span>
                      </div>
                      <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Check className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        <span>{language === 'ar' ? 'مناطق زمنية محلية ودعم بدوام كامل' : 'Local time zones and full-time support'}</span>
                      </div>
                      <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Check className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        <span>{language === 'ar' ? 'خبرة بالمعايير المحلية والامتثال' : 'Experience with local standards and compliance'}</span>
                      </div>
                      <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Check className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        <span>{language === 'ar' ? 'شبكة محلية من العملاء والمراجع' : 'Local network of clients and references'}</span>
                      </div>
                      <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Check className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        <span>{language === 'ar' ? 'تدريب ودعم في الموقع عبر المملكة' : 'On-site training and support across KSA'}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <p className="mt-6">
                  {language === 'ar'
                    ? 'نحن نفهم التحديات الفريدة للشركات في المملكة العربية السعودية ونقدم حلولاً مصممة خصيصاً تتماشى مع رؤية المملكة 2030 والتحول الرقمي. فريقنا من الخبراء المعتمدين يضمن تطبيقاً سلساً مع الحد الأدنى من الاضطراب في العمليات التجارية.'
                    : 'We understand the unique challenges of businesses in Saudi Arabia and provide tailored solutions that align with Vision 2030 and digital transformation. Our team of certified experts ensures smooth implementation with minimal disruption to business operations.'
                  }
                </p>

                <h2 id="decision-path" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'مسار اتخاذ القرار (سريع)' : 'Decision path (fast)'}
                </h2>
                <div className="space-y-4">
                  <div className={`flex items-center gap-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">1</div>
                    <p>
                      {language === 'ar' ? 'احجز مكالمة اكتشاف ثنائية اللغة لمدة 30 دقيقة.' : 'Book a 30-minute bilingual discovery call.'}
                    </p>
                  </div>
                  <div className={`flex items-center gap-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">2</div>
                    <p>
                      {language === 'ar' ? 'احصل على نطاق مكتوب مع معالم ثابتة وخطة تجريبية.' : 'Receive a written scope with fixed milestones and pilot plan.'}
                    </p>
                  </div>
                  <div className={`flex items-center gap-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">3</div>
                    <p>
                      {language === 'ar' ? 'تشغيل تجريبي لمدة أسبوعين: تدفقات حرجة + اختبار زاتكا.' : 'Run a 2-week pilot: critical flows + ZATCA test.'}
                    </p>
                  </div>
                  <div className={`flex items-center gap-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">4</div>
                    <p>
                      {language === 'ar' ? 'البدء مع الدعم الفائق وخطة تحسين لمدة 90 يوماً.' : 'Go-live with hypercare and a 90-day optimization plan.'}
                    </p>
                  </div>
                </div>

                <h2 id="faqs" className={`scroll-mt-20 font-black text-[#000000] mt-12 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'الأسئلة الشائعة' : 'FAQs'}
                </h2>

                <div className="space-y-6">
                  <Card className="shadow-md">
                    <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h3 className="font-black text-lg mb-3">
                        {language === 'ar' ? 'هل هناك قائمة رسمية بشركاء أودو في المملكة؟' : 'Is there an official list of Odoo partners in KSA?'}
                      </h3>
                      <p className="text-gray-600">
                        {language === 'ar' 
                          ? 'نعم—استخدم '
                          : 'Yes—use the '
                        }
                        <a href="https://www.odoo.com/partners/country/saudi-arabia-185" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                          {language === 'ar' ? 'الدليل الرسمي' : 'official directory'}
                        </a>
                        {language === 'ar' 
                          ? '؛ تحقق من المرتبة والصناعات وعدد المشاريع.'
                          : '; check grade, industries, and project count.'
                        }
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="shadow-md">
                    <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h3 className="font-black text-lg mb-3">
                        {language === 'ar' ? 'كيف أتحقق من شريك أودو في المملكة العربية السعودية؟' : 'How do I verify an Odoo partner in Saudi Arabia?'}
                      </h3>
                      <p className="text-gray-600">
                        {language === 'ar'
                          ? 'ابحث عن الشركة، وأكد المرتبة، واطلب مراجع محلية يمكن التواصل معها.'
                          : 'Look up the company, confirm grade, and request contactable KSA references.'
                        }
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="shadow-md">
                    <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h3 className="font-black text-lg mb-3">
                        {language === 'ar' ? 'هل يتعامل شركاء أودو في المملكة مع الفوترة الإلكترونية ZATCA وضريبة القيمة المضافة؟' : 'Do Odoo partners in KSA handle ZATCA e-invoicing and VAT?'}
                      </h3>
                      <p className="text-gray-600">
                        {language === 'ar'
                          ? 'الشركاء المؤهلون يجب أن يظهروا تطبيقات حية في المملكة وعرضاً تقديمياً لتدفق الفواتير.'
                          : 'Qualified partners should show live KSA rollouts and a demo of invoice flows.'
                        }
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="shadow-md">
                    <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h3 className="font-black text-lg mb-3">
                        {language === 'ar' ? 'ما هي المدن التي تخدمونها؟' : 'Which cities do you serve?'}
                      </h3>
                      <p className="text-gray-600">
                        {language === 'ar'
                          ? 'الرياض، الدمام، وعن بعد في جميع أنحاء المملكة.'
                          : 'Riyadh, Dammam, and remote across the Kingdom.'
                        }
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="shadow-md">
                    <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h3 className="font-black text-lg mb-3">
                        {language === 'ar' ? 'أين يمكنني رؤية أمثلة العملاء؟' : 'Where can I see client examples?'}
                      </h3>
                      <p className="text-gray-600">
                        {language === 'ar'
                          ? 'راجع صفحة عملائنا للحصول على شعارات الصناعة ولمحات موجزة عن الحالات.'
                          : 'See our Clients page for industry logos and brief case snapshots.'
                        }
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card className="shadow-md">
                    <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h3 className="font-black text-lg mb-3">
                        {language === 'ar' ? 'ما هي مدة تطبيق أودو النموذجية؟' : 'What is a typical Odoo implementation timeline?'}
                      </h3>
                      <p className="text-gray-600">
                        {language === 'ar'
                          ? 'للشركات الصغيرة والمتوسطة: 8-12 أسبوع. للشركات الكبيرة مع التخصيصات المعقدة: 4-6 أشهر. نبدأ بتجريبي لمدة أسبوعين لإثبات القيمة.'
                          : 'For SMBs: 8-12 weeks. For larger companies with complex customizations: 4-6 months. We start with a 2-week pilot to prove value.'
                        }
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card className="shadow-md">
                    <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h3 className="font-black text-lg mb-3">
                        {language === 'ar' ? 'هل يمكن أودو العمل مع أنظمتي الحالية؟' : 'Can Odoo work with my existing systems?'}
                      </h3>
                      <p className="text-gray-600">
                        {language === 'ar'
                          ? 'نعم—لدينا خبرة في تكامل أودو مع أنظمة محاسبة محلية، أنظمة CRM، منصات التجارة الإلكترونية، وحلول الدفع. نقيم احتياجات التكامل في مكالمة الاكتشاف.'
                          : 'Yes—we have experience integrating Odoo with local accounting systems, CRMs, e-commerce platforms, and payment solutions. We assess integration needs during the discovery call.'
                        }
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card className="shadow-md">
                    <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h3 className="font-black text-lg mb-3">
                        {language === 'ar' ? 'ما هي تكلفة تطبيق أودو في المملكة؟' : 'What does Odoo implementation cost in KSA?'}
                      </h3>
                      <p className="text-gray-600">
                        {language === 'ar'
                          ? 'التكلفة تعتمد على عدد المستخدمين والتطبيقات والتخصيصات. نقدم تسعيراً شفافاً بناءً على نطاق محدد. احجز استشارة للحصول على تقدير دقيق مصمم لاحتياجاتك.'
                          : 'Cost depends on users, apps, and customizations. We provide transparent pricing based on defined scope. Book a consultation for an accurate estimate tailored to your needs.'
                        }
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card className="shadow-md">
                    <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h3 className="font-black text-lg mb-3">
                        {language === 'ar' ? 'هل تقدمون تدريباً للمستخدمين؟' : 'Do you provide user training?'}
                      </h3>
                      <p className="text-gray-600">
                        {language === 'ar'
                          ? 'نعم—تدريب شامل باللغتين العربية والإنجليزية، مواد مخصصة، جلسات عملية، ودعم مستمر لضمان اعتماد ناجح للمستخدمين عبر مؤسستك.'
                          : 'Yes—comprehensive training in both Arabic and English, customized materials, hands-on sessions, and ongoing support to ensure successful user adoption across your organization.'
                        }
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg mt-10">
                  <h3 className={`font-black text-lg text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'مستعد لبدء رحلة تطبيق أودو؟' : 'Ready to Start Your Odoo Implementation Journey?'}
                  </h3>
                  <p className={`mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'تواصل معنا اليوم لمناقشة احتياجات تطبيق أودو واكتشف كيف يمكننا مساعدة عملك في تحقيق أهداف التحول الرقمي.'
                      : 'Contact us today to discuss your Odoo implementation needs and discover how we can help your business achieve its digital transformation goals.'
                    }
                  </p>
                  <div className={`flex flex-wrap gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <Link href="/contact">
                      <Button className="rounded-full">
                        {language === 'ar' ? 'احصل على عرض تقديمي مصمم للمملكة' : 'Get a tailored KSA demo'}
                      </Button>
                    </Link>
                    <Link href="/services/odoo-implementation">
                      <Button variant="outline" className="rounded-full">
                        {language === 'ar' ? 'تعرف على خدمات أودو لدينا' : 'Learn About Our Odoo Services'}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
              
              {/* Related Articles */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className={`font-black text-2xl text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'مقالات ذات صلة' : 'Related Articles'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="shadow-md hover:shadow-xl transition-shadow duration-300">
                    <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h4 className="font-black text-lg text-[#000000] mb-2">
                        <Link href="/blog/odoo-implementation-guide" className="hover:text-primary">
                          {language === 'ar'
                            ? 'الدليل الشامل لتطبيق أودو ERP الناجح في المملكة العربية السعودية'
                            : 'Complete Guide to Successful Odoo ERP Implementation in Saudi Arabia'
                          }
                        </Link>
                      </h4>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {language === 'ar'
                          ? 'تطبيق أودو ERP يمكن أن يحول عمليات عملك. تعلم الخطوات الرئيسية لضمان عملية تطبيق سلسة وناجحة.'
                          : 'Implementing Odoo ERP can transform your business operations. Learn the key steps to ensure a smooth and successful implementation process.'
                        }
                      </p>
                      <div className={`flex items-center justify-between ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <span className="text-xs text-gray-500">
                          {language === 'ar' ? '15 مايو 2023' : 'May 15, 2023'}
                        </span>
                        <Link href="/blog/odoo-implementation-guide" className={`text-primary text-sm font-semibold flex items-center hover:underline ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                          {language === 'ar' ? 'اقرأ أكثر' : 'Read More'} 
                          <ArrowRight className={`h-3 w-3 ${language === 'ar' ? 'mr-1 rotate-180' : 'ml-1'}`} />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="shadow-md hover:shadow-xl transition-shadow duration-300">
                    <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h4 className="font-black text-lg text-[#000000] mb-2">
                        <Link href="/blog/odoo-implementation-services-saudi-arabia" className="hover:text-primary">
                          {language === 'ar'
                            ? 'خدمات تطبيق أودو ERP في المملكة العربية السعودية: تبسيط عملك'
                            : 'Odoo ERP Implementation Services in Saudi Arabia: Streamlining Your Business'
                          }
                        </Link>
                      </h4>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {language === 'ar'
                          ? 'اكتشف كيف يمكن لخدمات تطبيق أودو ERP تبسيط عمليات عملك في المملكة العربية السعودية مع حلول مصممة خصيصاً لمتطلبات الأعمال المحلية.'
                          : 'Discover how Odoo ERP implementation services can streamline your business operations in Saudi Arabia with tailored solutions for local business requirements.'
                        }
                      </p>
                      <div className={`flex items-center justify-between ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <span className="text-xs text-gray-500">
                          {language === 'ar' ? '20 يناير 2024' : 'January 20, 2024'}
                        </span>
                        <Link href="/blog/odoo-implementation-services-saudi-arabia" className={`text-primary text-sm font-semibold flex items-center hover:underline ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                          {language === 'ar' ? 'اقرأ أكثر' : 'Read More'} 
                          <ArrowRight className={`h-3 w-3 ${language === 'ar' ? 'mr-1 rotate-180' : 'ml-1'}`} />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Call to Action */}
        <section className="py-12 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className={`container mx-auto px-4 text-center max-w-3xl ${language === 'ar' ? 'rtl' : ''}`}>
            <h2 className="text-3xl font-black text-[#000000] mb-4">
              {language === 'ar'
                ? 'شراكة مع خبراء أودو الرائدين في المملكة العربية السعودية'
                : 'Partner with the Leading Odoo Experts in Saudi Arabia'
              }
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              {language === 'ar'
                ? 'كشريك أودو الفضي المعتمد، نجلب خبرة واسعة ومعرفة محلية لضمان نجاح تطبيق أودو.'
                : 'As a certified Odoo Silver Partner, we bring extensive expertise and local knowledge to ensure your Odoo implementation success.'
              }
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <Button className="rounded-full" size="lg">
                  {language === 'ar' ? 'حدد موعد استشارة' : 'Schedule a Consultation'}
                </Button>
              </Link>
              <Link href="/services/odoo-implementation">
                <Button variant="outline" className="rounded-full" size="lg">
                  {language === 'ar' ? 'استكشف خدمات أودو لدينا' : 'Explore Our Odoo Services'}
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
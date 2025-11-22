import { useState } from "react";
import { Link } from "wouter";
import { 
  ArrowLeft,
  Share2, 
  Copy, 
  Linkedin, 
  Twitter,
  Calendar,
  Clock,
  User,
  Mail,
  X
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet-async";
import { useHreflang } from "@/hooks/useHreflang";

// Import banner and infographics
import customizationBannerPath from "@assets/Odoo Customization Services in Saudi Arabia – Tailoring ERP to Your Business Needs_1763374349120.png";
import customizationOptionsPath from "@assets/Odoo Customization Options_1763374379329.png";
import reasonsToCustomizePath from "@assets/Reasons to Customize Odoo_1763374379330.png";

export default function OdooCustomizationBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "خدمات تخصيص Odoo في المملكة العربية السعودية - تحويل ERP حسب احتياجات عملك"
    : "Odoo Customization Services in Saudi Arabia – Tailoring ERP to Your Business Needs";
  const blogDescription = language === 'ar'
    ? "اكتشف كيف يمكن لخدمات تخصيص Odoo تحويل نظام ERP الخاص بك ليتناسب تمامًا مع عملياتك التجارية الفريدة والمتطلبات المحلية السعودية."
    : "Discover how Odoo customization services can transform your ERP system to perfectly fit your unique business operations and Saudi local requirements.";
  
  const { toast } = useToast();

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: language === 'ar' ? "تم نسخ الرابط" : "Link copied",
      description: language === 'ar' ? "تم نسخ رابط المدونة إلى الحافظة" : "Blog link copied to clipboard",
    });
  };

  const shareViaTwitter = () => {
    const text = encodeURIComponent(blogTitle);
    const url = encodeURIComponent(currentUrl);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
  };

  const shareViaLinkedIn = () => {
    const url = encodeURIComponent(currentUrl);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
  };

  const shareViaEmail = () => {
    const subject = encodeURIComponent(blogTitle);
    const body = encodeURIComponent(`${blogTitle}\n\n${currentUrl}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const shareViaWhatsApp = () => {
    const text = encodeURIComponent(`${blogTitle}\n\n${currentUrl}`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <>
      <Helmet>
        <title>{blogTitle} | Accurate Management Systems</title>
        <meta name="description" content={blogDescription} />
        <link rel="canonical" href={currentUrl} />
        {hreflangLinks.map((link) => (
          <link key={link.lang} rel="alternate" hrefLang={link.lang} href={link.url} />
        ))}
        
        <meta property="og:title" content={blogTitle} />
        <meta property="og:description" content={blogDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={currentUrl} />
        <meta property="og:image" content={customizationBannerPath} />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={blogTitle} />
        <meta name="twitter:description" content={blogDescription} />
        <meta name="twitter:image" content={customizationBannerPath} />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": blogTitle,
            "description": blogDescription,
            "image": customizationBannerPath,
            "datePublished": "2025-11-22T00:00:00+03:00",
            "dateModified": "2025-11-22T00:00:00+03:00",
            "author": {
              "@type": "Person",
              "name": "Muhammed Roshan",
              "jobTitle": "Odoo Functional Consultant"
            },
            "publisher": {
              "@type": "Organization",
              "name": "Accurate Management Systems",
              "logo": {
                "@type": "ImageObject",
                "url": "https://www.accurate.com.sa/logo.png"
              }
            }
          })}
        </script>
      </Helmet>
      <main className="pb-8">
        {/* Banner */}
        <section className="relative">
          <div className="w-full h-auto">
            <img 
              src={customizationBannerPath} 
              alt={language === 'ar'
                ? "خدمات تخصيص Odoo في المملكة العربية السعودية"
                : "Odoo Customization Services in Saudi Arabia"
              }
              className="w-full h-auto object-contain"
            />
          </div>
          <div className="container mx-auto px-4 absolute top-0 left-0 right-0 pt-4 z-10">
            <div className="max-w-6xl mx-auto">
              <Link href={language === 'ar' ? "/ar/blog" : "/blog"}>
                <Button variant="secondary" className="mb-4 rounded-full" size="sm" data-testid="button-back-to-blog">
                  <ArrowLeft className="h-4 w-4 mr-2" /> 
                  {language === 'ar' ? "العودة للمدونة" : "Back to Blog"}
                </Button>
              </Link>
            </div>
          </div>
        </section>
        
        {/* Blog Header */}
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="inline-block bg-primary/10 text-primary text-sm px-3 py-1 rounded-full font-black">
                  {language === 'ar' ? "تخصيص Odoo" : "Odoo Customization"}
                </span>
                <div className="flex items-center text-gray-500 text-sm">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>{language === 'ar' ? "٢٢ نوفمبر ٢٠٢٥" : "November 22, 2025"}</span>
                </div>
                <div className="flex items-center text-gray-500 text-sm">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{language === 'ar' ? "٨ دقائق قراءة" : "8 min read"}</span>
                </div>
                <div className="flex items-center ml-auto">
                  <Popover open={shareOpen} onOpenChange={setShareOpen}>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="rounded-full" size="sm" data-testid="button-share">
                        <Share2 className="h-4 w-4 mr-2" /> 
                        {language === 'ar' ? "مشاركة" : "Share"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-2" side="bottom" align="end">
                      <div className="grid gap-2">
                        <div className="flex items-center justify-between p-2">
                          <h4 className="font-semibold text-sm">{language === 'ar' ? "مشاركة المقال" : "Share this article"}</h4>
                          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setShareOpen(false)}>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex gap-2 p-2">
                          <Button onClick={shareViaTwitter} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-[#1DA1F2] hover:bg-[#1DA1F2]/90 text-white" data-testid="button-share-twitter">
                            <Twitter className="h-4 w-4" />
                          </Button>
                          <Button onClick={shareViaLinkedIn} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-[#0A66C2] hover:bg-[#0A66C2]/90 text-white" data-testid="button-share-linkedin">
                            <Linkedin className="h-4 w-4" />
                          </Button>
                          <Button onClick={shareViaEmail} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-gray-700 hover:bg-gray-700/90 text-white" data-testid="button-share-email">
                            <Mail className="h-4 w-4" />
                          </Button>
                          <Button onClick={shareViaWhatsApp} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-[#25D366] hover:bg-[#25D366]/90 text-white" data-testid="button-share-whatsapp">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M17.6 6.31999C16.8669 5.58141 15.9943 4.99596 15.033 4.60351C14.0716 4.21106 13.0406 4.02053 12 4.03999C10.6089 4.03999 9.24248 4.38559 8.03279 5.04064C6.82311 5.69568 5.8086 6.63781 5.09912 7.77919C4.38965 8.92058 4.00843 10.2184 3.99232 11.5479C3.97621 12.8774 4.32582 14.1848 5.00001 15.34L4.00001 19.96L8.64001 19C9.73923 19.6408 10.9745 20.0133 12.24 20.0C14.0743 20.0289 15.8492 19.3418 17.2 18.08C18.5508 16.8181 19.3878 15.0768 19.5621 13.2243C19.7364 11.3718 19.2355 9.52079 18.1568 8.00192C17.0781 6.48304 15.4925 5.40958 13.7 5.00999" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </Button>
                        </div>
                        <div className="flex items-center rounded-md border p-2">
                          <input
                            className="w-full flex-1 bg-transparent text-sm outline-none"
                            type="text"
                            value={currentUrl}
                            readOnly
                          />
                          <Button onClick={handleCopyLink} variant="ghost" size="icon" className="h-6 w-6" data-testid="button-copy-link">
                            {copied ? 
                              <span className="text-xs text-green-600">Copied!</span> 
                              : <Copy className="h-3 w-3" />
                            }
                          </Button>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-black text-[#000000] mb-4">
                {language === 'ar' 
                  ? "خدمات تخصيص Odoo في المملكة العربية السعودية - تحويل ERP حسب احتياجات عملك"
                  : "Odoo Customization Services in Saudi Arabia – Tailoring ERP to Your Business Needs"
                }
              </h1>
              
              <p className="text-xl text-gray-700 mb-6">
                {language === 'ar'
                  ? "في أكيوريتس، نعيد تعريف تخصيص Odoo بأدوات ذكية تراقب وتكتشف وتحسن عملياتك التجارية في الوقت الفعلي."
                  : "At Accurates, we redefine Odoo customization with intelligent tools that monitor, detect, and enhance your business operations in real time."
                }
              </p>
              
              {/* Author Info */}
              <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-gray-500" />
                </div>
                <div>
                  <h3 className="font-black text-lg">
                    {language === 'ar' ? "محمد روشان" : "Muhammed Roshan"}
                  </h3>
                  <p className="text-gray-600 text-sm mb-1">
                    {language === 'ar'
                      ? "مستشار Odoo الوظيفي | أنظمة الإدارة الدقيقة"
                      : "Odoo Functional Consultant | Accurate Management Systems"
                    }
                  </p>
                  <div className="flex items-center gap-3">
                    <a href="https://www.linkedin.com/company/accurate-management-systems/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a href="mailto:info@accurates.com.sa" className="text-gray-600 hover:text-primary">
                      <Mail className="w-4 h-4" />
                    </a>
                    <a href="https://wa.me/966536326303" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.6 6.31999C16.8669 5.58141 15.9943 4.99596 15.033 4.60351C14.0716 4.21106 13.0406 4.02053 12 4.03999C10.6089 4.03999 9.24248 4.38559 8.03279 5.04064C6.82311 5.69568 5.8086 6.63781 5.09912 7.77919C4.38965 8.92058 4.00843 10.2184 3.99232 11.5479C3.97621 12.8774 4.32582 14.1848 5.00001 15.34L4.00001 19.96L8.64001 19C9.73923 19.6408 10.9745 20.0133 12.24 20.0C14.0743 20.0289 15.8492 19.3418 17.2 18.08C18.5508 16.8181 19.3878 15.0768 19.5621 13.2243C19.7364 11.3718 19.2355 9.52079 18.1568 8.00192C17.0781 6.48304 15.4925 5.40958 13.7 5.00999" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-start mb-4">
                <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-4 py-2 rounded-lg inline-flex items-center">
                  {language === 'ar' ? (
                    <>
                      <span className="ml-1 font-black">شريك</span>
                      <span className="font-black text-xl mx-1">Odoo</span>
                      <span className="mr-1 font-black">فضي معتمد</span>
                    </>
                  ) : (
                    <>
                      <span className="mr-1 font-black">Certified</span>
                      <span className="font-black text-xl mx-1">Odoo</span>
                      <span className="ml-1 font-black">Silver Partner</span>
                    </>
                  )}
                </div>
              </div>
              
              {/* Table of Contents */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <h3 className="font-black text-lg mb-4">
                    {language === 'ar' ? "جدول المحتويات" : "Table of Contents"}
                  </h3>
                  <ul className="space-y-2">
                    <li><a href="#workflow-automation" className="text-primary hover:underline">{language === 'ar' ? "أتمتة سير العمل" : "Workflow Automation"}</a></li>
                    <li><a href="#financial-customization" className="text-primary hover:underline">{language === 'ar' ? "تخصيصات مالية محلية" : "Local Financial Customizations"}</a></li>
                    <li><a href="#module-extensions" className="text-primary hover:underline">{language === 'ar' ? "توسيعات الوحدات المتقدمة" : "Advanced Module Extensions"}</a></li>
                    <li><a href="#compliance-support" className="text-primary hover:underline">{language === 'ar' ? "دعم الامتثال المحلي" : "Local Compliance Support"}</a></li>
                    <li><a href="#integration-customization" className="text-primary hover:underline">{language === 'ar' ? "تخصيصات التكامل" : "Integration Customizations"}</a></li>
                    <li><a href="#before-after" className="text-primary hover:underline">{language === 'ar' ? "قبل وبعد التخصيص" : "Before & After Customization"}</a></li>
                    <li><a href="#cta" className="text-primary hover:underline">{language === 'ar' ? "ابدأ معنا اليوم" : "Start with Us Today"}</a></li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Blog Content */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="prose prose-lg max-w-none dark:prose-invert">
                
                <h2 id="workflow-automation" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? "أتمتة سير العمل" : "Workflow Automation"}
                </h2>
                <p>
                  {language === 'ar' ? (
                    <>إعادة تصميم عمليات الموافقة والمراجعة الخاصة بك باستخدام سير عمل مخصص متقدم. يتم أتمتة الخطوات المعقدة وتوجيه العمليات تلقائياً للأشخاص المناسبين في الوقت المناسب. نحن ننفذ سير عمل متعدد المستويات يتكيف مع احتياجات عملك الفريدة.</>
                  ) : (
                    <>Redesign your approval and review processes using advanced custom workflows. Complex steps are automated and processes are automatically routed to the right people at the right time. We implement multi-level workflows that adapt to your unique business needs.</>
                  )}
                </p>
                <ul className="list-disc pl-6">
                  <li>{language === 'ar' ? "سير عمل موافقة متعدد المستويات" : "Multi-level approval workflows"}</li>
                  <li>{language === 'ar' ? "توجيه مشروط ذكي" : "Intelligent conditional routing"}</li>
                  <li>{language === 'ar' ? "إشعارات تلقائية ومنبهات" : "Automated notifications and alerts"}</li>
                </ul>

                <h2 id="financial-customization" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? "تخصيصات مالية محلية" : "Local Financial Customizations"}
                </h2>
                <p>
                  {language === 'ar' ? (
                    <>ضمان الامتثال الكامل للمتطلبات المالية السعودية من خلال تخصيصات متقدمة. من حسابات الزكاة والضريبة إلى توليد الفواتير بصيغة خاصة وتقارير ضريبة القيمة المضافة. نحن نقوم بتخصيص Odoo للعمل بسلاسة مع الأنظمة المالية المحلية.</>
                  ) : (
                    <>Ensure full compliance with Saudi financial requirements through advanced customizations. From Zakat and tax calculations to custom invoice generation and VAT reports. We customize Odoo to work seamlessly with local financial systems.</>
                  )}
                </p>
                <ul className="list-disc pl-6">
                  <li>{language === 'ar' ? "حسابات الزكاة والضريبة التلقائية" : "Automated Zakat and tax calculations"}</li>
                  <li>{language === 'ar' ? "توليد الفواتير بصيغة عربية" : "Arabic invoice generation"}</li>
                  <li>{language === 'ar' ? "تقارير ضريبة القيمة المضافة المتقدمة" : "Advanced VAT reporting"}</li>
                </ul>

                <h2 id="module-extensions" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? "توسيعات الوحدات المتقدمة" : "Advanced Module Extensions"}
                </h2>
                <p>
                  {language === 'ar' ? (
                    <>توسيع وحدات Odoo الأساسية مع ميزات متقدمة تفي بمتطلباتك المحددة. سواء كان ذلك تحسينات إدارة المخزون، تحسينات البيع، أو وظائف الموارد البشرية الإضافية، نحن نقوم بأتمتة وتعزيز كل جانب من جوانب نظامك.</>
                  ) : (
                    <>Extend Odoo's core modules with advanced features that meet your specific requirements. Whether it's inventory management enhancements, sales improvements, or additional HR functionality, we automate and enhance every aspect of your system.</>
                  )}
                </p>
                <ul className="list-disc pl-6">
                  <li>{language === 'ar' ? "تحسينات إدارة المخزون المتقدمة" : "Advanced inventory management enhancements"}</li>
                  <li>{language === 'ar' ? "تحسينات عملية البيع المخصصة" : "Custom sales process improvements"}</li>
                  <li>{language === 'ar' ? "وظائف الموارد البشرية الممتدة" : "Extended HR functionality"}</li>
                </ul>

                <h2 id="compliance-support" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? "دعم الامتثال المحلي" : "Local Compliance Support"}
                </h2>
                <p>
                  {language === 'ar' ? (
                    <>البقاء متوافقاً مع جميع اللوائح السعودية المحلية بما في ذلك متطلبات هيئة الزكاة والضريبة والجمارك. نحن نخصص Odoo ليعكس جميع المتطلبات القانونية والتنظيمية الحالية والمستقبلية. سجلات كاملة وتقارير شاملة توضح الامتثال في جميع الأوقات.</>
                  ) : (
                    <>Stay compliant with all local Saudi regulations including ZATCA requirements. We customize Odoo to reflect all current and future legal and regulatory requirements. Complete records and comprehensive reports demonstrate compliance at all times.</>
                  )}
                </p>
                <ul className="list-disc pl-6">
                  <li>{language === 'ar' ? "دعم متطلبات هيئة الزكاة والضريبة والجمارك" : "ZATCA requirements support"}</li>
                  <li>{language === 'ar' ? "تقارير الامتثال الشاملة" : "Comprehensive compliance reporting"}</li>
                  <li>{language === 'ar' ? "التحديثات التنظيمية الآلية" : "Automatic regulatory updates"}</li>
                </ul>

                <h2 id="integration-customization" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? "تخصيصات التكامل" : "Integration Customizations"}
                </h2>
                <p>
                  {language === 'ar' ? (
                    <>ربط Odoo بسلاسة مع أنظمتك الموجودة والتطبيقات المتخصصة. سواء كان ذلك تكامل البنوك، أنظمة اللوجستيات، أو واجهات برمجة التطبيقات المخصصة. نحن نقوم بتطوير تكاملات قوية وآمنة تحافظ على سلامة البيانات.</>
                  ) : (
                    <>Connect Odoo seamlessly with your existing systems and specialized applications. Whether it's banking integration, logistics systems, or custom APIs. We develop robust and secure integrations that maintain data integrity.</>
                  )}
                </p>
                <ul className="list-disc pl-6">
                  <li>{language === 'ar' ? "تكاملات البنوك المحلية" : "Local bank integrations"}</li>
                  <li>{language === 'ar' ? "تكاملات أنظمة اللوجستيات" : "Logistics system integrations"}</li>
                  <li>{language === 'ar' ? "واجهات برمجة التطبيقات المخصصة" : "Custom API integrations"}</li>
                </ul>

                {/* Before/After Section */}
                <h2 id="before-after" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? "قبل وبعد التخصيص" : "See Customization in Action"}
                </h2>
                <p>
                  {language === 'ar'
                    ? "شاهد كيف تحول خدمات التخصيص نظام Odoo الخاص بك من نظام عام إلى حل متخصص يعكس عمليات عملك بالضبط."
                    : "See how customization services transform your Odoo system from a generic platform to a specialized solution that reflects your business processes exactly."
                  }
                </p>

                {/* CTA Section */}
                <h2 id="cta" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? "تحويل Odoo الخاص بك اليوم" : "Transform Your Odoo Today"}
                </h2>
                <p>
                  {language === 'ar'
                    ? "خدمات التخصيص الخاصة بنا يمكن نشرها بسرعة والتكامل بسلاسة مع الأنظمة الموجودة لديك. ابدأ في تحسين كفاءة عمليات Odoo الخاصة بك اليوم."
                    : "Our customization services can be deployed quickly and integrate seamlessly with your existing systems. Start improving your Odoo operational efficiency today."
                  }
                </p>

                <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-6 rounded-lg border border-primary/20 mt-8">
                  <h3 className="font-black text-lg mb-4">
                    {language === 'ar' ? "هل أنت مستعد للبدء؟" : "Ready to Get Started?"}
                  </h3>
                  <p className="mb-4">
                    {language === 'ar'
                      ? "تواصل معنا اليوم لمعرفة كيف يمكننا تخصيص Odoo ليعمل بكامل طاقته لعملك."
                      : "Contact us today to learn how we can customize Odoo to work at full capacity for your business."
                    }
                  </p>
                  <div className="flex gap-3 flex-wrap">
                    <a href="https://wa.me/966536326303" target="_blank" rel="noopener noreferrer">
                      <Button className="bg-primary hover:bg-primary/90">
                        {language === 'ar' ? "اتصل بنا عبر WhatsApp" : "Contact Us via WhatsApp"}
                      </Button>
                    </a>
                    <a href="mailto:info@accurates.com.sa">
                      <Button variant="outline">
                        {language === 'ar' ? "أرسل بريد إلكتروني" : "Send an Email"}
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

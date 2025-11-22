import { useState } from "react";
import { Link } from "wouter";
import { 
  ArrowLeft,
  ArrowRight, 
  Share2, 
  Copy, 
  Facebook, 
  Linkedin, 
  Twitter,
  Phone,
  Check,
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
    ? "خدمات تخصيص Odoo في المملكة العربية السعودية - تصميم نظام ERP لاحتياجات عملك"
    : "Odoo Customization Services in Saudi Arabia – Tailoring ERP to Your Business Needs";
  const blogDescription = language === 'ar'
    ? "اكتشف كيف يمكن لخدمات تخصيص Odoo في المملكة العربية السعودية تحويل نظام ERP الخاص بك ليتناسب تمامًا مع عملياتك التجارية الفريدة."
    : "Discover how Odoo customization services in Saudi Arabia can transform your ERP system to perfectly fit your unique business processes.";
  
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
            "datePublished": "2025-11-17T00:00:00+03:00",
            "dateModified": "2025-11-17T00:00:00+03:00",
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
        {/* Hero Section */}
        {/* Banner */}
        <section className="relative">
          <div className="w-full h-auto">
            <img 
              src={customizationBannerPath} 
              alt={language === 'ar'
                ? "خدمات تخصيص Odoo في المملكة العربية السعودية - تصميم نظام ERP لاحتياجات عملك"
                : "Odoo Customization Services in Saudi Arabia – Tailoring ERP to Your Business Needs"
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
                  <span>{language === 'ar' ? "١٧ نوفمبر ٢٠٢٥" : "November 17, 2025"}</span>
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
                  ? "خدمات تخصيص Odoo في المملكة العربية السعودية - تصميم نظام ERP لاحتياجات عملك"
                  : "Odoo Customization Services in Saudi Arabia – Tailoring ERP to Your Business Needs"
                }
              </h1>
              
              <p className="text-xl text-gray-700 mb-6">
                {language === 'ar'
                  ? "اكتشف كيف يمكن لخدمات تخصيص Odoo في المملكة العربية السعودية تحويل نظام ERP الخاص بك ليتناسب تمامًا مع عملياتك التجارية الفريدة واحتياجات الامتثال المحلية والمزايا التنافسية."
                  : "Discover how Odoo customization services in Saudi Arabia can transform your ERP system to perfectly fit your unique business processes, local compliance needs, and competitive advantages."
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
                    <li><a href="#introduction" className="text-primary hover:underline">{language === 'ar' ? "المقدمة" : "Introduction"}</a></li>
                    <li><a href="#why-customize" className="text-primary hover:underline">{language === 'ar' ? "لماذا تخصيص Odoo؟" : "Why Customize Odoo?"}</a></li>
                    <li><a href="#customization-options" className="text-primary hover:underline">{language === 'ar' ? "ما الذي يمكن تخصيصه في Odoo؟" : "What Can Be Customized in Odoo?"}</a></li>
                    <li><a href="#success-factors" className="text-primary hover:underline">{language === 'ar' ? "ضمان نجاح التخصيصات" : "Ensuring Customizations are Successful"}</a></li>
                    <li><a href="#accurates" className="text-primary hover:underline">{language === 'ar' ? "أكيوريتس: شريكك في تخصيص Odoo" : "Accurates: Your Partner for Odoo Customization"}</a></li>
                    <li><a href="#conclusion" className="text-primary hover:underline">{language === 'ar' ? "الخلاصة" : "Conclusion"}</a></li>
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
                <h2 id="introduction" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? "المقدمة" : "Introduction"}
                </h2>
                <p>
                  {language === 'ar' ? (
                    <>كل شركة في المملكة العربية السعودية فريدة من نوعها - من سير العمل والتقارير المحددة التي تحتاجها، إلى اللوائح المحلية التي يجب عليك الامتثال لها. لهذا السبب غالبًا ما تفشل البرامج الجاهزة. Odoo، منصة ERP رائدة، مشهورة بقدراتها الجاهزة، ولكن قوتها الحقيقية تكمن في مدى سهولة تخصيصها.</>
                  ) : (
                    <>Every business in Saudi Arabia is unique – from the specific workflows and reports you need, to the local regulations you must comply with. This is why one-size-fits-all software often falls short. Odoo, a leading ERP platform, is celebrated for its out-of-the-box capabilities, but its real power lies in how easily it can be customized.</>
                  )}
                </p>
                <p>
                  {language === 'ar' ? (
                    <>بالنسبة للشركات السعودية، يمكن أن يعني الاستفادة من <Link href={language === 'ar' ? "/ar/blog/odoo-implementation-services-saudi-arabia" : "/blog/odoo-implementation-services-saudi-arabia"} className="text-primary hover:underline">خدمات تخصيص Odoo</Link> الفرق بين نظام لائق ونظام مثالي. يكيف التخصيص وحدات Odoo لتتناسب مع متطلباتك الدقيقة - سواء كان ذلك إضافة دعم التاريخ الهجري في الفواتير، أو التكامل مع واجهة برمجة تطبيقات اللوجستيات المحلية، أو إنشاء سير عمل مخصص لموافقة المبيعات.</>
                  ) : (
                    <>For Saudi companies, leveraging <Link href="/blog/odoo-implementation-services-saudi-arabia" className="text-primary hover:underline">Odoo customization services</Link> can mean the difference between a decent system and a perfect fit. Customization adapts Odoo's modules to match your exact requirements – whether it's adding support for the Hijri date in invoices, integrating with a local logistics API, or creating a custom sales approval workflow.</>
                  )}
                </p>
                <p className="bg-primary/5 p-4 rounded-lg border-l-4 border-primary">
                  {language === 'ar'
                    ? "تخصص ما يقرب من 90٪ من المؤسسات أنظمة ERP الخاصة بها بطريقة ما لتلبية احتياجاتها بشكل أفضل."
                    : "Nearly 90% of organizations customize their ERP systems in some way to better meet their needs."
                  }
                </p>
                <p>
                  {language === 'ar' ? (
                    <>يستكشف هذا المقال سبب أهمية تخصيص Odoo، ومجالات التخصيص الشائعة في المملكة العربية السعودية، وكيف تضمن أكيوريتس أن تكون التخصيصات ناجحة وقابلة للتطوير ومستدامة.</>
                  ) : (
                    <>This blog explores why Odoo customization matters, common customization areas in Saudi Arabia, and how Accurates ensures customizations are successful, scalable, and sustainable.</>
                  )}
                </p>

                <h2 id="why-customize" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? "لماذا تخصيص Odoo؟" : "Why Customize Odoo?"}
                </h2>

                {/* Infographic 1: Reasons to Customize */}
                <figure className="my-8">
                  <img 
                    src={reasonsToCustomizePath} 
                    alt={language === 'ar' ? "أسباب تخصيص Odoo للأعمال السعودية" : "Reasons to Customize Odoo for Saudi Business"}
                    className="w-full rounded-lg shadow-lg"
                  />
                  <figcaption className="text-center text-sm text-gray-600 mt-2">
                    {language === 'ar'
                      ? "أسباب رئيسية لتخصيص Odoo للأعمال السعودية"
                      : "Key Reasons to Customize Odoo for Saudi Business"
                    }
                  </figcaption>
                </figure>

                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "ملائمة عملياتك الفريدة" : "Fit Your Unique Processes"}
                </h3>
                <p>
                  {language === 'ar' ? (
                    <>كل شركة لديها عمليات أو قواعد معينة تحدد كيفية عملها. قد تجبرك البرامج الجاهزة على تغيير هذه العمليات. مع Odoo، يمكنك تكييف البرنامج ليتناسب مع سير عملك. على سبيل المثال، إذا كانت عملية المبيعات الخاصة بك تحتاج إلى موافقة من 3 خطوات، يمكن بناء <Link href={language === 'ar' ? "/ar/blog/odoo-crm-complete-guide" : "/blog/odoo-crm-complete-guide"} className="text-primary hover:underline">سير عمل مخصص</Link> بسهولة.</>
                  ) : (
                    <>Every company has certain processes or rules that define how they operate. Off-the-shelf software might force you to change these processes. With Odoo, you can adapt the software to match your workflows. For example, if your sales process needs a 3-step approval, a <Link href="/blog/odoo-crm-complete-guide" className="text-primary hover:underline">custom workflow</Link> can be built easily.</>
                  )}
                </p>

                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "معالجة المتطلبات المحلية السعودية" : "Address Local Saudi Requirements"}
                </h3>
                <p>
                  {language === 'ar' ? (
                    <>يجب على الشركات السعودية اتباع اللوائح والممارسات الصناعية المحلية - من حسابات ضريبة القيمة المضافة والزكاة إلى توليد المستندات العربية وتقارير التأمينات الاجتماعية. يمكن تخصيص Odoo لضمان الامتثال والعمليات السلسة. تعرف على المزيد حول <Link href={language === 'ar' ? "/ar/blog/zatca-e-invoicing-fatoorah-guide-2025" : "/blog/zatca-e-invoicing-fatoorah-guide-2025"} className="text-primary hover:underline">الامتثال لهيئة الزكاة والضريبة والجمارك</Link>.</>
                  ) : (
                    <>Saudi businesses must follow local regulations and industry practices – from VAT and Zakat calculations to Arabic document generation and GOSI reporting. Odoo can be customized to ensure compliance and seamless operations. Learn more about <Link href="/blog/zatca-e-invoicing-fatoorah-guide-2025" className="text-primary hover:underline">ZATCA compliance</Link>.</>
                  )}
                </p>

                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "تحسين تبني المستخدمين" : "Improve User Adoption"}
                </h3>
                <p>
                  {language === 'ar'
                    ? "إذا كان Odoo يعكس منطق عملك، سيجد فريقك أنه أسهل في الاستخدام. يمكن تخصيص الشاشات والنماذج والحقول بمصطلحات وسير عمل مألوفة لتقليل الارتباك وزيادة الإنتاجية."
                    : "If Odoo mirrors your business logic, your team will find it easier to use. Screens, forms, and fields can be customized with familiar terms and workflows to reduce confusion and increase productivity."
                  }
                </p>

                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "القضاء على الحلول اليدوية" : "Eliminate Manual Workarounds"}
                </h3>
                <p>
                  {language === 'ar' ? (
                    <>تضيع العمليات اليدوية والحلول البديلة في Excel الوقت وتزيد من الأخطاء. يمكن لنسخة Odoo المخصصة التعامل مع هذه الاحتياجات الفريدة مباشرة، وجلب كل العمل في نظام واحد لتحكم وكفاءة أفضل. اكتشف كيف تساعد <Link href={language === 'ar' ? "/ar/blog/odoo-accounting-complete-guide" : "/blog/odoo-accounting-complete-guide"} className="text-primary hover:underline">وحدة المحاسبة</Link> في أتمتة العمليات المالية.</>
                  ) : (
                    <>Manual processes and Excel workarounds waste time and increase errors. A customized Odoo instance can handle these unique needs directly, bringing all work into one system for better control and efficiency. Discover how the <Link href="/blog/odoo-accounting-complete-guide" className="text-primary hover:underline">Accounting module</Link> helps automate financial processes.</>
                  )}
                </p>

                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "اكتساب ميزة تنافسية" : "Gain Competitive Advantage"}
                </h3>
                <p>
                  {language === 'ar'
                    ? "يساعدك التخصيص على تطبيق أفضل الممارسات التي تميزك. سواء كان ذلك التقارير الآلية، أو التحليلات المتخصصة، أو سير عمل الخدمة الفريد، يمكن أن يدعم تخصيص Odoo ميزتك في السوق السعودي."
                    : "Customization helps you implement best practices that set you apart. Whether it's automated reporting, specialized analytics, or unique service workflows, Odoo customization can support your edge in the Saudi market."
                  }
                </p>

                <h2 id="customization-options" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? "ما الذي يمكن تخصيصه في Odoo؟" : "What Can Be Customized in Odoo?"}
                </h2>

                {/* Infographic 2: Customization Options */}
                <figure className="my-8">
                  <img 
                    src={customizationOptionsPath} 
                    alt={language === 'ar' ? "خيارات تخصيص Odoo" : "Odoo Customization Options"}
                    className="w-full rounded-lg shadow-lg"
                  />
                  <figcaption className="text-center text-sm text-gray-600 mt-2">
                    {language === 'ar'
                      ? "خيارات التخصيص المتاحة في Odoo"
                      : "Customization Options Available in Odoo"
                    }
                  </figcaption>
                </figure>

                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "الوحدات والتطبيقات" : "Modules and Apps"}
                </h3>
                <p>
                  {language === 'ar' ? (
                    <>بناء وحدات جديدة أو تعديل الوحدات الموجودة.</>
                  ) : (
                    <>Build new or modify existing modules.</>
                  )}
                </p>
                <ul>
                  <li>
                    {language === 'ar' ? (
                      <>أمثلة: تتبع تاريخ الانتهاء في صناعة الأغذية، تطبيقات الممتلكات العقارية، سجلات المرضى للرعاية الصحية، أو إدارة التعلم للتعليم. استكشف <Link href={language === 'ar' ? "/ar/blog/odoo-manufacturing-complete-guide" : "/blog/odoo-manufacturing-complete-guide"} className="text-primary hover:underline">حلول التصنيع</Link>.</>
                    ) : (
                      <>Examples: expiry tracking in food industry, real estate property apps, patient records for healthcare, or learning management for education. Explore <Link href="/blog/odoo-manufacturing-complete-guide" className="text-primary hover:underline">manufacturing solutions</Link>.</>
                    )}
                  </li>
                </ul>

                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "الحقول والنماذج" : "Fields and Forms"}
                </h3>
                <p>
                  {language === 'ar'
                    ? "إضافة حقول مخصصة إلى النماذج (مثل أرقام الترخيص، مراجع المشروع)."
                    : "Add custom fields to forms (e.g., license numbers, project references)."
                  }
                </p>
                <ul>
                  <li>
                    {language === 'ar'
                      ? "تعديل التخطيطات أو تضمين منطق شرطي مثل التحذيرات أو البيانات المملوءة تلقائيًا."
                      : "Modify layouts or include conditional logic like warnings or auto-filled data."
                    }
                  </li>
                </ul>

                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "التقارير ولوحات المعلومات" : "Reports and Dashboards"}
                </h3>
                <p>
                  {language === 'ar'
                    ? "إنشاء لوحات معلومات مالية ومبيعات وعمليات."
                    : "Create financial, sales, or operations dashboards."
                  }
                </p>
                <ul>
                  <li>
                    {language === 'ar' ? (
                      <>مثال: لوحة معلومات KPI تعرض المبيعات اليومية والتدفق النقدي ودوران المخزون. تعرف على <Link href={language === 'ar' ? "/ar/blog/inventory-valuation-odoo-14" : "/blog/inventory-valuation-odoo-14"} className="text-primary hover:underline">إدارة المخزون</Link>.</>
                    ) : (
                      <>Example: KPI dashboard showing daily sales, cash flow, and stock turnover. Learn about <Link href="/blog/inventory-valuation-odoo-14" className="text-primary hover:underline">inventory management</Link>.</>
                    )}
                  </li>
                </ul>

                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "سير العمل والأتمتة" : "Workflows and Automations"}
                </h3>
                <p>
                  {language === 'ar'
                    ? "تنفيذ رسائل البريد الإلكتروني التلقائية والموافقات متعددة المستويات والتنبيهات أو قواعد التصعيد."
                    : "Implement automatic emails, multi-level approvals, alerts, or escalation rules."
                  }
                </p>
                <ul>
                  <li>
                    {language === 'ar'
                      ? "مثال: بريد إلكتروني تلقائي إلى المشتريات عندما ينخفض المخزون عن العتبة."
                      : "Example: automated email to procurement when inventory drops below a threshold."
                    }
                  </li>
                </ul>

                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "التكاملات" : "Integrations"}
                </h3>
                <p>
                  {language === 'ar' ? (
                    <>ربط Odoo بمنصات مثل سداد وفاتورة (ZATCA) ومدى ومواقع التجارة الإلكترونية وواجهات برمجة تطبيقات البنوك. اكتشف كيف تساعد <Link href={language === 'ar' ? "/ar/blog/odoo-integrations-accurates" : "/blog/odoo-integrations-accurates"} className="text-primary hover:underline">تكاملات Odoo</Link> في توحيد عملياتك.</>
                  ) : (
                    <>Connect Odoo to platforms like SADAD, Fatoora (ZATCA), Mada, e-commerce websites, and bank APIs. Discover how <Link href="/blog/odoo-integrations-accurates" className="text-primary hover:underline">Odoo integrations</Link> help unify your operations.</>
                  )}
                </p>
                <ul>
                  <li>
                    {language === 'ar'
                      ? "هذا يقلل من الإدخال اليدوي ويضمن الاتساق عبر المنصات."
                      : "This reduces manual entry and ensures consistency across platforms."
                    }
                  </li>
                </ul>

                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "تخصيص واجهة المستخدم واللغة" : "UI and Language Customization"}
                </h3>
                <p>
                  {language === 'ar'
                    ? "تخصيص الواجهة بناءً على أدوار المستخدمين."
                    : "Tailor the interface based on user roles."
                  }
                </p>
                <ul>
                  <li>
                    {language === 'ar' ? (
                      <>ترجمة النماذج والقوائم والتقارير إلى العربية. يدعم Odoo اللغة العربية بشكل أصلي، ولكن يمكن أيضًا ترجمة الحقول والوحدات المخصصة. تحقق من <Link href={language === 'ar' ? "/ar/blog/odoo-hrms-complete-guide" : "/blog/odoo-hrms-complete-guide"} className="text-primary hover:underline">نظام إدارة الموارد البشرية</Link> المحلي.</>
                    ) : (
                      <>Translate forms, menus, and reports into Arabic. Odoo supports Arabic natively, but custom fields and modules can be localized as well. Check out the localized <Link href="/blog/odoo-hrms-complete-guide" className="text-primary hover:underline">HR management system</Link>.</>
                    )}
                  </li>
                </ul>

                <h2 id="success-factors" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? "ضمان نجاح التخصيصات (والحفاظ عليها للمستقبل)" : "Ensuring Customizations are Successful (and Future-Proof)"}
                </h2>

                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "تحليل شامل للمتطلبات" : "Thorough Requirements Analysis"}
                </h3>
                <p>
                  {language === 'ar' ? (
                    <>نبدأ بورش عمل لتحديد احتياجاتك المحددة. يساعد تحديد النطاق في تجنب زحف النطاق المكلف. يتم تقييم كل تخصيص لتأثيره وعائد الاستثمار. تعرف على <Link href={language === 'ar' ? "/ar/blog/erp-implementation-approaches" : "/blog/erp-implementation-approaches"} className="text-primary hover:underline">أفضل نهج للتنفيذ</Link>.</>
                  ) : (
                    <>We start with workshops to identify your specific needs. Defining the scope helps avoid costly scope creep. Each customization is evaluated for its impact and ROI. Learn about the <Link href="/blog/erp-implementation-approaches" className="text-primary hover:underline">best implementation approach</Link>.</>
                  )}
                </p>

                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "الالتزام بأفضل الممارسات" : "Adherence to Best Practices"}
                </h3>
                <p>
                  {language === 'ar'
                    ? "يتبع مطورونا إرشادات Odoo الرسمية. نستخدم كودًا معياريًا متحكمًا بالإصدار لضمان عدم تداخل التخصيصات مع النظام الأساسي - مما يبسط الترقيات."
                    : "Our developers follow official Odoo guidelines. We use version-controlled, modular code to ensure customizations don't interfere with the core system – which simplifies upgrades."
                  }
                </p>

                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "الاختبار وقبول المستخدم" : "Testing and User Acceptance"}
                </h3>
                <p>
                  {language === 'ar'
                    ? "قبل النشر، نقوم بتشغيل سيناريوهات واقعية في بيئة اختبار. يختبر فريقك الميزات ويؤكد أنها تعمل كما هو متوقع. يتم حل أي مشاكل قبل الإطلاق."
                    : "Before deployment, we run realistic scenarios in a test environment. Your team tests the features and confirms they work as expected. Any issues are resolved before go-live."
                  }
                </p>

                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "التوثيق" : "Documentation"}
                </h3>
                <p>
                  {language === 'ar'
                    ? "نوثق كل تغيير - ما تم فعله ولماذا وكيفية استخدامه. هذا يضمن القابلية للصيانة على المدى الطويل، حتى لو تغير فريقك."
                    : "We document every change – what was done, why, and how to use it. This ensures long-term maintainability, even if your team changes."
                  }
                </p>

                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "التوافق مع الترقيات" : "Upgrade Compatibility"}
                </h3>
                <p>
                  {language === 'ar'
                    ? "يتم عزل الكود المخصص بحيث لا تؤدي الترقيات إلى إصدارات Odoo الجديدة (مثل من 15 إلى 16) إلى كسر النظام. نساعد في التخطيط واختبار الترقيات حتى يظل نظامك حديثًا وآمنًا."
                    : "Custom code is isolated so upgrades to new Odoo versions (e.g., from 15 to 16) don't break the system. We help plan and test upgrades so your system stays modern and secure."
                  }
                </p>

                <h2 id="accurates" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? "أكيوريتس: شريكك في تخصيص Odoo في المملكة" : "Accurates: Your Partner for Odoo Customization in KSA"}
                </h2>
                <p>
                  {language === 'ar' ? (
                    <>مع أكثر من 12 عامًا من الخبرة وأكثر من 120 مشروع Odoo ناجح، تعد أكيوريتس خبيرًا موثوقًا في التخصيص في المملكة العربية السعودية. تعرف على <Link href={language === 'ar' ? "/ar/blog/choosing-odoo-partner-saudi-arabia" : "/blog/choosing-odoo-partner-saudi-arabia"} className="text-primary hover:underline">كيفية اختيار الشريك المناسب</Link>.</>
                  ) : (
                    <>With 12+ years of experience and over 120 successful Odoo projects, Accurates is a trusted customization expert in Saudi Arabia. Learn <Link href="/blog/choosing-odoo-partner-saudi-arabia" className="text-primary hover:underline">how to choose the right partner</Link>.</>
                  )}
                </p>

                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "لماذا يختار العملاء أكيوريتس" : "Why Clients Choose Accurates"}
                </h3>
                <ul>
                  <li>
                    <strong>{language === 'ar' ? "الخبرة عبر الصناعات:" : "Expertise Across Industries:"}</strong> {language === 'ar' ? "لقد قمنا ببناء حلول للبيع بالتجزئة والتصنيع والرعاية الصحية والمالية وغيرها." : "We've built solutions for retail, manufacturing, healthcare, finance, and more."}
                  </li>
                  <li>
                    <strong>{language === 'ar' ? "الفهم المحلي:" : "Local Understanding:"}</strong> {language === 'ar' ? "نعرف كيفية تنفيذ الامتثال مع الأنظمة والمتطلبات الخاصة بالمملكة العربية السعودية." : "We know how to implement compliance with Saudi-specific systems and requirements."}
                  </li>
                  <li>
                    <strong>{language === 'ar' ? "نهج تعاوني:" : "Collaborative Approach:"}</strong> {language === 'ar' ? "نعمل بشكل وثيق مع فريقك للتأكد من أن النظام يدعم أهداف عملك الحقيقية." : "We work closely with your team to make sure the system supports your real business goals."}
                  </li>
                  <li>
                    <strong>{language === 'ar' ? "عملاء راضون:" : "Satisfied Clients:"}</strong> {language === 'ar' ? (
                      <>أكثر من 130 عميلًا يعتمدون علينا للحصول على الدعم طويل الأجل والتحسين المستمر. اقرأ عن <Link href={language === 'ar' ? "/ar/blog/benefits-odoo-implementation-saudi-arabia" : "/blog/benefits-odoo-implementation-saudi-arabia"} className="text-primary hover:underline">فوائد التنفيذ</Link>.</>
                    ) : (
                      <>130+ clients rely on us for long-term support and continuous improvement. Read about the <Link href="/blog/benefits-odoo-implementation-saudi-arabia" className="text-primary hover:underline">implementation benefits</Link>.</>
                    )}
                  </li>
                  <li>
                    <strong>{language === 'ar' ? "الدعم بعد الإطلاق:" : "Support Beyond Go-Live:"}</strong> {language === 'ar' ? "تضمن خطط الدعم والتحسين المستمرة لدينا تطور نظامك مع عملك." : "Our ongoing support and enhancement plans ensure your system evolves with your business."}
                  </li>
                </ul>

                <h2 id="conclusion" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? "الخلاصة" : "Conclusion"}
                </h2>
                <p>
                  {language === 'ar' ? (
                    <>يمنح تخصيص Odoo الشركات السعودية فرصة فريدة لبناء نظام ERP يتطابق تمامًا مع احتياجاتها. من الامتثال إلى الكفاءة واتخاذ القرارات، يمكن أن يكون التأثير تحويليًا. قارن مع <Link href={language === 'ar' ? "/ar/blog/odoo-vs-sap-comparison-2025" : "/blog/odoo-vs-sap-comparison-2025"} className="text-primary hover:underline">SAP</Link> أو <Link href={language === 'ar' ? "/ar/blog/odoo-vs-oracle-netsuite" : "/blog/odoo-vs-oracle-netsuite"} className="text-primary hover:underline">Oracle NetSuite</Link> لفهم لماذا يكون Odoo أكثر مرونة.</>
                  ) : (
                    <>Odoo customization gives Saudi businesses a unique opportunity to build an ERP system that matches their needs exactly. From compliance to efficiency and decision-making, the impact can be transformative. Compare with <Link href="/blog/odoo-vs-sap-comparison-2025" className="text-primary hover:underline">SAP</Link> or <Link href="/blog/odoo-vs-oracle-netsuite" className="text-primary hover:underline">Oracle NetSuite</Link> to understand why Odoo is more flexible.</>
                  )}
                </p>
                <p>
                  {language === 'ar' ? (
                    <>تضمن أكيوريتس أن تخصيصاتك تتم بشكل صحيح، وموثقة، وجاهزة للنمو المستقبلي. إذا كنت تريد أن يعمل نظام ERP الخاص بك بالطريقة التي تقوم بها بعملك بالضبط، نحن هنا للمساعدة. اكتشف <Link href={language === 'ar' ? "/ar/blog/odoo-erp-implementation-costs" : "/blog/odoo-erp-implementation-costs"} className="text-primary hover:underline">تكاليف التنفيذ</Link> واتخذ قرارًا مستنيرًا.</>
                  ) : (
                    <>Accurates ensures that your customizations are done right, documented, and ready for future growth. If you want your ERP to work exactly how you do business, we're here to help. Discover <Link href="/blog/odoo-erp-implementation-costs" className="text-primary hover:underline">implementation costs</Link> and make an informed decision.</>
                  )}
                </p>
                <p className="font-bold">
                  {language === 'ar' ? (
                    <>دعنا نتحدث عن كيف يمكننا بناء حل Odoo المثالي الخاص بك. <Link href={language === 'ar' ? "/ar/contact" : "/contact"} className="text-primary hover:underline">اتصل بأكيوريتس</Link> اليوم.</>
                  ) : (
                    <>Let's talk about how we can build your ideal Odoo solution. <Link href="/contact" className="text-primary hover:underline">Contact Accurates</Link> today.</>
                  )}
                </p>
              </div>
            </div>
          </div>
        </section>
        
        {/* Call to Action */}
        <section className="py-12 bg-gradient-to-br from-primary to-primary/80">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                {language === 'ar'
                  ? "هل أنت مستعد لتخصيص Odoo لعملك؟"
                  : "Ready to Customize Odoo for Your Business?"}
              </h2>
              <p className="text-lg text-white/90 mb-8">
                {language === 'ar'
                  ? "تواصل مع خبراء تخصيص Odoo لدينا اليوم واكتشف كيف يمكننا تصميم نظام ERP المثالي لك."
                  : "Get in touch with our Odoo customization experts today and discover how we can build the perfect ERP system for you."
                }
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href={language === 'ar' ? "/ar/contact" : "/contact"}>
                  <Button size="lg" variant="secondary" className="rounded-full font-bold" data-testid="button-get-started">
                    {language === 'ar' ? "ابدأ الآن" : "Get Started"}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <a href="tel:+966114624979">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="rounded-full font-bold bg-white text-primary hover:bg-white/90"
                    data-testid="button-call-now"
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    {language === 'ar' ? "اتصل الآن" : "Call Now"}
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>
        
        {/* Related Articles */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-black mb-8">
                {language === 'ar' ? "مقالات ذات صلة" : "Related Articles"}
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <Link href={language === 'ar' ? "/ar/blog/odoo-implementation-driving-digital-transformation" : "/blog/odoo-implementation-driving-digital-transformation"}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <CardContent className="p-6">
                      <h3 className="font-bold text-lg mb-2">
                        {language === 'ar' ? "خدمات تنفيذ Odoo - قيادة التحول الرقمي" : "Odoo Implementation Services – Driving Digital Transformation"}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4">
                        {language === 'ar'
                          ? "تعرف على كيفية تنفيذ Odoo بنجاح في المملكة العربية السعودية."
                          : "Learn how to successfully implement Odoo in Saudi Arabia."
                        }
                      </p>
                      <div className="flex items-center text-primary font-semibold text-sm">
                        {language === 'ar' ? "اقرأ المزيد" : "Read More"} <ArrowRight className="ml-1 h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
                
                <Link href={language === 'ar' ? "/ar/blog/odoo-integrations-accurates" : "/blog/odoo-integrations-accurates"}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <CardContent className="p-6">
                      <h3 className="font-bold text-lg mb-2">
                        {language === 'ar' ? "تكاملات Odoo" : "Odoo Integrations"}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4">
                        {language === 'ar'
                          ? "اكتشف كيفية دمج Odoo مع الأنظمة الأخرى."
                          : "Discover how to integrate Odoo with other systems."
                        }
                      </p>
                      <div className="flex items-center text-primary font-semibold text-sm">
                        {language === 'ar' ? "اقرأ المزيد" : "Read More"} <ArrowRight className="ml-1 h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
                
                <Link href={language === 'ar' ? "/ar/blog/choosing-odoo-partner-saudi-arabia" : "/blog/choosing-odoo-partner-saudi-arabia"}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <CardContent className="p-6">
                      <h3 className="font-bold text-lg mb-2">
                        {language === 'ar' ? "اختيار شريك Odoo المناسب" : "Choosing the Right Odoo Partner"}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4">
                        {language === 'ar'
                          ? "تعرف على ما تبحث عنه عند اختيار شريك Odoo."
                          : "Learn what to look for when selecting an Odoo partner."
                        }
                      </p>
                      <div className="flex items-center text-primary font-semibold text-sm">
                        {language === 'ar' ? "اقرأ المزيد" : "Read More"} <ArrowRight className="ml-1 h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

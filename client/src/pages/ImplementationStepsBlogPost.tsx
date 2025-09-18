import { useState } from "react";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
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
  Check
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import PatternBackground from "@/assets/svg/PatternBackground";
import implementationStepsBannerPath from "@assets/Streamlined Odoo ERP Implementation Your Complete Guide_1751452127560.png";
import odooAdvantagesImagePath from "@assets/Advantages of Odoo ERP_1753814706233.png";

export default function ImplementationStepsBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  const currentUrl = typeof window !== 'undefined' ? `https://accurates.com.sa${window.location.pathname}` : 'https://accurates.com.sa/blog/odoo-implementation-steps-guide';
  const blogTitle = language === 'ar' 
    ? "خطوات تطبيق أودو: دليلك الشامل (النسخة السعودية)" 
    : "Odoo Implementation Steps: Your Complete Guide (Saudi Edition)";
  
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy link:', error);
      // Fallback: try to select text if clipboard fails
      try {
        const textArea = document.createElement('textarea');
        textArea.value = currentUrl;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (fallbackError) {
        console.error('Fallback copy also failed:', fallbackError);
        // Show user-friendly message
        alert('Unable to copy link. Please copy manually from the address bar.');
      }
    }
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
  
  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "خطوات تطبيق أودو: دليلك الشامل (النسخة السعودية)"
          : "Odoo Implementation Steps: Your Complete Guide (Saudi Edition)"
        }
        description={language === 'ar'
          ? "تعرف على الخطوات الرئيسية وأفضل الممارسات لتطبيق ناجح لنظام تخطيط موارد المؤسسات أودو من خلال دليلنا الشامل. من مرحلة التحضير إلى دعم ما بعد التطبيق."
          : "Learn the key steps and best practices for creating a successful Odoo implementation plan with our comprehensive guide. From preparation to post-implementation support."
        }
        keywords={language === 'ar'
          ? [
              "خطوات تطبيق أودو",
              "دليل تطبيق تخطيط موارد المؤسسات",
              "عملية تطبيق أودو",
              "النشر الناجح لأودو",
              "خطوات تخطيط موارد المؤسسات أودو",
              "تخطيط مشروع أودو",
              "تحليل الفجوة لتخطيط موارد المؤسسات",
              "تطبيق أودو المملكة العربية السعودية",
              "خطوات الإطلاق الحي لأودو"
            ]
          : [
              "Odoo implementation steps", 
              "ERP implementation guide", 
              "Odoo implementation process", 
              "Successful Odoo deployment", 
              "Odoo ERP steps", 
              "Odoo project planning", 
              "ERP GAP analysis", 
              "Odoo implementation Saudi Arabia",
              "Odoo go-live steps"
            ]
        }
        ogType="article"
        alternateLanguages={[
          {
            hrefLang: "en",
            href: "https://accurates.com.sa/blog/odoo-implementation-steps-guide"
          },
          {
            hrefLang: "ar",
            href: "https://accurates.com.sa/ar/blog/odoo-implementation-steps-guide"
          },
          {
            hrefLang: "x-default",
            href: "https://accurates.com.sa/blog/odoo-implementation-steps-guide"
          }
        ]}
      />
      
      {/* Article Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": language === 'ar' 
              ? "خطوات تطبيق أودو: دليلك الشامل (النسخة السعودية)"
              : "Odoo Implementation Steps: Your Complete Guide (Saudi Edition)",
            "description": language === 'ar'
              ? "تعرف على الخطوات الرئيسية وأفضل الممارسات لتطبيق ناجح لنظام تخطيط موارد المؤسسات أودو من خلال دليلنا الشامل. من مرحلة التحضير إلى دعم ما بعد التطبيق."
              : "Learn the key steps and best practices for creating a successful Odoo implementation plan with our comprehensive guide. From preparation to post-implementation support.",
            "image": implementationStepsBannerPath,
            "author": {
              "@type": "Person",
              "name": language === 'ar' ? "محمد روشان" : "Mohammed Roshan",
              "jobTitle": language === 'ar' 
                ? "مستشار أودو الوظيفي" 
                : "Odoo Functional Consultant",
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
            "datePublished": "2024-03-10",
            "dateModified": "2024-03-10",
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://accurates.com.sa/blog/odoo-implementation-steps-guide"
            },
            "articleSection": language === 'ar' ? "تطبيق أودو" : "Odoo Implementation",
            "keywords": language === 'ar'
              ? "خطوات تطبيق أودو, دليل تطبيق تخطيط موارد المؤسسات, عملية تطبيق أودو, النشر الناجح لأودو"
              : "Odoo implementation plan, Odoo implementation steps, ERP implementation guide, Odoo implementation process, Successful Odoo deployment"
          })
        }}
      />
      
      <main className="pb-8">
        {/* Hero Section */}
        {/* Banner */}
        <section className="relative">
          <div className="w-full h-auto">
            <img 
              src={implementationStepsBannerPath} 
              alt={language === 'ar' ? 'خطوات تطبيق أودو: دليلك الشامل (النسخة السعودية)' : 'Odoo Implementation Steps: Your Complete Guide (Saudi Edition)'}
              title=""
              className="w-full h-auto object-contain"
            />
          </div>
          <div className="container mx-auto px-4 absolute top-0 left-0 right-0 pt-4 z-10">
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
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className={`flex flex-wrap items-center gap-3 mb-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <span className="inline-block bg-primary/10 text-primary text-sm px-3 py-1 rounded-full font-black">
                  {language === 'ar' ? 'تطبيق أودو' : 'Odoo Implementation'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '10 مارس 2024' : 'March 10, 2024'}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '9 دقائق قراءة' : '9 min read'}</span>
                </div>
                <div className={`flex items-center ${language === 'ar' ? 'mr-auto' : 'ml-auto'}`}>
                  <Popover open={shareOpen} onOpenChange={setShareOpen}>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="rounded-full" size="sm">
                        <Share2 className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} /> 
                        {language === 'ar' ? 'شارك' : 'Share'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-2" side="bottom" align="end">
                      <div className="grid gap-2">
                        <div className="flex items-center justify-between p-2">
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
                  ? 'خطوات تطبيق أودو: دليلك الشامل (النسخة السعودية)'
                  : 'Odoo Implementation Steps: Your Complete Guide (Saudi Edition)'
                }
              </h1>
              
              <p className={`text-xl text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "دليل شامل خطوة بخطوة لتطبيق أودو ERP بنجاح في مؤسستك. من التحضير إلى البدء الفعلي وما بعده، تعلم الخطوات الحاسمة لنشر أودو السلس."
                  : "A step-by-step guide to implementing Odoo ERP successfully in your organization. From preparation to go-live and beyond, learn the critical steps for a smooth Odoo deployment."
                }
              </p>
              
              {/* Author Info */}
              <div className={`flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-gray-500" />
                </div>
                <div className={language === 'ar' ? 'text-right' : ''}>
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
                    {language === 'ar' ? 'شريك' : 'Certified'}
                  </span>
                  <span className="font-black text-xl mx-1">
                    {language === 'ar' ? 'أودو' : 'Odoo'}
                  </span>
                  <span className={`font-black ${language === 'ar' ? 'mr-1' : 'ml-1'}`}>
                    {language === 'ar' ? 'فضي معتمد' : 'Silver Partner'}
                  </span>
                </div>
              </div>
              
              {/* Table of Contents */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <h3 className={`font-black text-lg mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'جدول المحتويات' : 'Table of Contents'}
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#what-is-erp" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'ما هو تطبيق تخطيط موارد المؤسسات؟' : 'What is ERP Implementation?'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#key-steps" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'خطوات تطبيق أودو الأساسية' : 'Key Steps for Your Odoo Implementation Plan'}
                      </a>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary mt-1 ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <div className="flex flex-col">
                        <a href="#preparation" className="hover:text-primary transition-colors">
                          {language === 'ar' ? '1. التحضير قبل التطبيق' : '1. Pre-Implementation Preparation'}
                        </a>
                        <a href="#gap-analysis" className={`hover:text-primary transition-colors text-sm ${language === 'ar' ? 'mr-5' : 'ml-5'}`}>
                          {language === 'ar' ? '2. تحليل الفجوة' : '2. GAP Analysis'}
                        </a>
                        <a href="#project-kickoff" className={`hover:text-primary transition-colors text-sm ${language === 'ar' ? 'mr-5' : 'ml-5'}`}>
                          {language === 'ar' ? '3. انطلاق المشروع' : '3. Project Kick-off'}
                        </a>
                        <a href="#implementation" className={`hover:text-primary transition-colors text-sm ${language === 'ar' ? 'mr-5' : 'ml-5'}`}>
                          {language === 'ar' ? '4. التطبيق' : '4. Implementation'}
                        </a>
                        <a href="#go-live" className={`hover:text-primary transition-colors text-sm ${language === 'ar' ? 'mr-5' : 'ml-5'}`}>
                          {language === 'ar' ? '5. البدء المباشر' : '5. Go Live'}
                        </a>
                        <a href="#support" className={`hover:text-primary transition-colors text-sm ${language === 'ar' ? 'mr-5' : 'ml-5'}`}>
                          {language === 'ar' ? '6. دعم ما بعد التطبيق' : '6. Post-Implementation Support'}
                        </a>
                      </div>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#best-practices" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'أفضل الممارسات لتطبيق أودو ERP الناجح' : 'Best Practices for Your Odoo Implementation Plan'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#why-choose" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'لماذا اختيار أودو لتطبيق تخطيط موارد المؤسسات؟' : 'Why Choose Odoo for ERP Implementation?'}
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
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="prose prose-lg prose-teal max-w-none">
                <h2 id="what-is-erp" className={`scroll-mt-20 font-black text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'ما هو تطبيق تخطيط موارد المؤسسات؟' : 'What is ERP Implementation?'}
                </h2>
                <p>
                  {language === 'ar'
                    ? "تطبيق تخطيط موارد المؤسسات (ERP) هو عملية التخطيط والتكوين ونشر نظام إدارة أعمال متكامل لتبسيط العمليات وتحسين الكفاءة وتعزيز رؤية البيانات عبر المؤسسة. بالنسبة لأودو ERP، تتضمن هذه العملية عدة مراحل أساسية، من التخطيط الأولي إلى دعم ما بعد النشر."
                    : "ERP (Enterprise Resource Planning) implementation is the process of planning, configuring, and deploying an integrated business management system to streamline operations, improve efficiency, and enhance data visibility across an organization. For Odoo ERP, this process involves several key stages, from initial planning to post-deployment support."
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? "تطبيق أودو الفعال يتطلب تخطيطاً دقيقاً وتخصيص موارد مناسب ونهجاً منظماً لضمان أن النظام يلبي متطلبات الأعمال ويحقق الفوائد المتوقعة. في هذا الدليل الشامل، سنتناول الخطوات الأساسية لتطبيق أودو ERP الناجح."
                    : "An effective Odoo implementation requires careful planning, proper resource allocation, and a structured approach to ensure that the system meets business requirements and delivers the expected benefits. In this comprehensive guide, we'll walk through the essential steps for a successful Odoo ERP implementation."
                  }
                </p>
                
                <h2 id="key-steps" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'خطوات تطبيق أودو الأساسية' : 'Key Steps for Your Odoo Implementation Plan'}
                </h2>
                <p>
                  {language === 'ar'
                    ? "تطبيق أودو الناجح يتبع عادة هذه المراحل الستة الحاسمة. كل مرحلة تبني على المرحلة السابقة، مما يخلق نهجاً منظماً يزيد من النجاح ويقلل من الاضطراب في عمليات أعمالك."
                    : "A successful Odoo implementation plan typically follows these six critical phases. Each phase builds upon the previous one, creating a structured approach that maximizes success and minimizes disruption to your business operations."
                  }
                </p>
                
                <h3 id="preparation" className={`scroll-mt-20 font-bold text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? '1. التحضير قبل التطبيق' : '1. Pre-Implementation Preparation'}
                </h3>
                <p>
                  {language === 'ar'
                    ? "قبل الغوص في الجوانب التقنية لتطبيق أودو، التحضير الشامل ضروري لإعداد مشروعك للنجاح:"
                    : "Before diving into the technical aspects of Odoo implementation, thorough preparation is essential to set your project up for success:"
                  }
                </p>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'توثيق العمليات التجارية:' : 'Business Process Documentation:'}
                      </strong> {language === 'ar'
                        ? 'وثق عمليات أعمالك الحالية وتدفقات العمل ونقاط الألم لتحديد المجالات التي تحتاج تحسين. هذا التوثيق يعمل كخط أساس لتكوين أودو.'
                        : 'Document your current business processes, workflows, and pain points to identify areas that need improvement. This documentation serves as a baseline for configuring Odoo.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'تشكيل فريق المشروع:' : 'Project Team Formation:'}
                      </strong> {language === 'ar'
                        ? 'اجمع فريق تطبيق متعدد الوظائف مع ممثلين من الأقسام الرئيسية. عيّن أدواراً ومسؤوليات واضحة، بما في ذلك مديري المشاريع والقادة الوظيفيين والموارد التقنية.'
                        : 'Assemble a cross-functional implementation team with representatives from key departments. Assign clear roles and responsibilities, including project managers, functional leads, and technical resources.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'تحديد نطاق المشروع:' : 'Project Scope Definition:'}
                      </strong> {language === 'ar'
                        ? 'حدد بوضوح نطاق تطبيق أودو، بما في ذلك الوحدات التي ستطبقها والتخصيصات المطلوبة ومتطلبات التكامل. ضع حدود مشروع واقعية لتجنب زحف النطاق.'
                        : 'Clearly define the scope of your Odoo implementation, including which modules you\'ll implement, customizations needed, and integration requirements. Set realistic project boundaries to avoid scope creep.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'تخصيص الموارد:' : 'Resource Allocation:'}
                      </strong> {language === 'ar'
                        ? 'حدد وخصص الموارد الضرورية، بما في ذلك الميزانية والموظفين والوقت. تأكد من أن أعضاء الفريق لديهم قدرة كافية للمساهمة في التطبيق إلى جانب واجباتهم العادية.'
                        : 'Identify and allocate the necessary resources, including budget, personnel, and time. Ensure that team members have sufficient bandwidth to contribute to the implementation alongside their regular duties.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'موافقة أصحاب المصلحة:' : 'Stakeholder Buy-in:'}
                      </strong> {language === 'ar'
                        ? 'احصل على التزام من أصحاب المصلحة الرئيسيين، بما في ذلك الرعاة التنفيذيين ورؤساء الأقسام والمستخدمين النهائيين. التواصل الواضح حول فوائد المشروع والجدول الزمني والتغييرات المتوقعة أمر بالغ الأهمية.'
                        : 'Secure commitment from key stakeholders, including executive sponsors, department heads, and end users. Clear communication about the project\'s benefits, timeline, and expected changes is critical.'
                      }
                    </div>
                  </li>
                </ul>
                
                <h3 id="gap-analysis" className={`scroll-mt-20 font-bold text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? '2. تحليل الفجوة' : '2. GAP Analysis'}
                </h3>
                <p>
                  {language === 'ar'
                    ? "تحليل الفجوة خطوة حاسمة تساعد في تحديد الاختلافات بين عمليات أعمالك الحالية ووظائف أودو القياسية:"
                    : (
                      <>
                        <Link href="/services/odoo-gap-analysis" className="text-primary hover:underline">GAP analysis</Link> is a critical step that helps identify the differences between your current business processes and Odoo's standard functionality:
                      </>
                    )
                  }
                </p>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'تحليل العمليات الحالية:' : 'As-Is Process Analysis:'}
                      </strong> {language === 'ar'
                        ? 'وثق عمليات أعمالك "الحالية" بالتفصيل، محدداً نقاط القوة والضعف. هذا يوفر صورة واضحة لعملياتك الموجودة.'
                        : 'Document your current "as-is" business processes in detail, identifying strengths and weaknesses. This provides a clear picture of your existing operations.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'تصميم العمليات المرغوبة:' : 'To-Be Process Design:'}
                      </strong> {language === 'ar'
                        ? 'حدد عملياتك "المرغوبة" المطلوبة، مركزاً على التحسينات والتحسينات التي تتماشى مع إمكانيات أودو. هذا يساعد في تصور الحالة المستقبلية لعملياتك.'
                        : 'Define your desired "to-be" processes, focusing on improvements and optimizations that align with Odoo\'s capabilities. This helps in visualizing the future state of your operations.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'تحديد الفجوات:' : 'Gap Identification:'}
                      </strong> {language === 'ar'
                        ? 'حدد الفجوات بين عملياتك الحالية ووظائف أودو القياسية. حدد أي الفجوات يمكن معالجتها من خلال التكوين، وأيها تتطلب تخصيص، وأيها قد تحتاج تكيف العمليات.'
                        : 'Identify gaps between your current processes and Odoo\'s standard functionality. Determine which gaps can be addressed through configuration, which require customization, and which may need process adaptation.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'تصميم الحلول:' : 'Solution Design:'}
                      </strong> {language === 'ar'
                        ? 'طور حلول لكل فجوة محددة، مراعياً عوامل مثل التكلفة والوقت والتعقيد والتأثير على الترقيات المستقبلية. رتب أولويات التخصيصات بناءً على القيمة التجارية.'
                        : 'Develop solutions for each identified gap, considering factors like cost, time, complexity, and impact on future upgrades. Prioritize customizations based on business value.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'وثيقة تحليل الفجوة:' : 'GAP Analysis Document:'}
                      </strong> {language === 'ar'
                        ? 'أنشئ وثيقة تحليل فجوة شاملة تعمل كمرجع طوال عملية التطبيق. هذه الوثيقة يجب مراجعتها وإقرارها من قبل أصحاب المصلحة الرئيسيين.'
                        : 'Create a comprehensive GAP analysis document that serves as a reference throughout the implementation process. This document should be reviewed and approved by key stakeholders.'
                      }
                    </div>
                  </li>
                </ul>
                
                {/* GAP Analysis Radar Chart Image */}
                <div className="my-8 text-center">
                  <img 
                    src="/attached_assets/GAP Analysis Radar Chart_1752231093520.png" 
                    alt={language === 'ar' ? 'تحليل الفجوة - نتائج العمليات الحالية مقابل عمليات أودو المحسّنة' : 'GAP analysis outcomes – current vs optimized Odoo processes'} 
                    title=""
                    className="mx-auto max-w-full h-auto rounded-lg shadow-sm"
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    {language === 'ar' 
                      ? 'مخطط تحليل الفجوة الراداري - تحليل الأداء العالي والمنحرف، تحقيق الأهداف الاستراتيجية، منخفض الأداء ومنحرف، متماشي لكن منخفض الأداء'
                      : 'GAP Analysis Radar Chart - High-performing but misaligned, Achieving strategic goals, Low-performing and misaligned, Aligned but underperforming'
                    }
                  </p>
                </div>
                
                <h3 id="project-kickoff" className={`scroll-mt-20 font-bold text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? '3. انطلاق المشروع' : '3. Project Kick-off'}
                </h3>
                <p>
                  {language === 'ar'
                    ? "انطلاق المشروع يمثل البداية الرسمية لتطبيق أودو ويضع النبرة للمشروع بأكمله:"
                    : "The project kick-off marks the official start of your Odoo implementation and sets the tone for the entire project:"
                  }
                </p>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'منهجية التطبيق:' : 'Implementation Methodology:'}
                      </strong> {language === 'ar'
                        ? 'وضع منهجية التطبيق، مثل Agile أو Waterfall، بناءً على احتياجات مؤسستك وتعقيد المشروع. حدد دورات السباقات أو مخرجات المراحل وفقاً لذلك.'
                        : 'Establish the implementation methodology, such as Agile or Waterfall, based on your organization\'s needs and project complexity. Define sprint cycles or phase deliverables accordingly.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'خطة المشروع التفصيلية:' : 'Detailed Project Plan:'}
                      </strong> {language === 'ar'
                        ? 'طور خطة مشروع شاملة مع معالم واضحة ومخرجات وجداول زمنية وتبعيات. تأكد من أن الخطة واقعية وتأخذ في الاعتبار التحديات المحتملة.'
                        : 'Develop a comprehensive Odoo implementation plan with clear milestones, deliverables, timelines, and dependencies. Ensure that the plan is realistic and accounts for potential challenges.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'اجتماع الانطلاق:' : 'Kickoff Meeting:'}
                      </strong> {language === 'ar'
                        ? 'أجر اجتماع انطلاق رسمي مع جميع أصحاب المصلحة لإيصال أهداف المشروع والنطاق والجدول الزمني والأدوار والتوقعات. تعامل مع الأسئلة والمخاوف لبناء التوافق.'
                        : 'Conduct a formal kickoff meeting with all stakeholders to communicate project objectives, scope, timeline, roles, and expectations. Address questions and concerns to build alignment.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'خطة التواصل:' : 'Communication Plan:'}
                      </strong> {language === 'ar'
                        ? 'وضع خطة تواصل واضحة تحدد كيف سيتم إيصال حالة المشروع، وكيف سيتم تصعيد القضايا، وكيف سيتم جمع التغذية الراجعة طوال التطبيق.'
                        : 'Establish a clear communication plan that outlines how project status will be communicated, how issues will be escalated, and how feedback will be collected throughout the implementation.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'إدارة المخاطر:' : 'Risk Management:'}
                      </strong> {language === 'ar'
                        ? 'حدد المخاطر المحتملة وطور استراتيجيات التخفيف. أنشئ سجل مخاطر لتتبع وإدارة المخاطر طوال دورة حياة المشروع.'
                        : 'Identify potential risks and develop mitigation strategies. Create a risk register to track and manage risks throughout the project lifecycle.'
                      }
                    </div>
                  </li>
                </ul>
                
                <h3 id="implementation" className={`scroll-mt-20 font-bold text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? '4. التطبيق' : '4. Implementation'}
                </h3>
                <p>
                  {language === 'ar'
                    ? "مرحلة التطبيق هي حيث يحدث التكوين الفعلي والتخصيص ونشر أودو:"
                    : "The implementation phase is where the actual configuration, customization, and deployment of Odoo take place:"
                  }
                </p>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'التثبيت:' : 'Installation:'}
                      </strong> {language === 'ar'
                        ? 'إعداد بيئة أودو، إما في المقر أو في السحابة، بناءً على متطلبات مؤسستك. تكوين معاملات النظام، بما في ذلك إعدادات قاعدة البيانات وبروتوكولات الأمان وإجراءات النسخ الاحتياطي.'
                        : 'Set up the Odoo environment, either on-premises or in the cloud, based on your organization\'s requirements. Configure system parameters, including database settings, security protocols, and backup procedures.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'التكوين:' : 'Configuration:'}
                      </strong> {language === 'ar'
                        ? 'تكوين وحدات أودو وفقاً لمتطلبات أعمالك. يشمل ذلك إعداد معلومات الشركة ودليل الحسابات وكتالوج المنتجات وقواعد التسعير وتدفقات الموافقة والإعدادات القياسية الأخرى.'
                        : 'Configure Odoo modules according to your business requirements. This includes setting up company information, chart of accounts, product catalog, pricing rules, approval workflows, and other standard settings.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'التخصيص:' : 'Customization:'}
                      </strong> {language === 'ar'
                        ? 'تطوير التخصيصات المحددة في تحليل الفجوة، مثل الوحدات المخصصة والتقارير والنماذج وتدفقات العمل. اتبع معايير تطوير أودو لضمان التوافق مع التحديثات المستقبلية.'
                        : 'Develop customizations identified in the GAP analysis, such as custom modules, reports, forms, and workflows. Follow Odoo\'s development standards to ensure compatibility with future updates.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'ترحيل البيانات:' : 'Data Migration:'}
                      </strong> {language === 'ar'
                        ? 'تطوير وتنفيذ استراتيجية ترحيل البيانات، بما في ذلك تنظيف البيانات والخرائط والتحويل والتحقق. أجر ترحيلات تجريبية قبل الترحيل النهائي لتحديد المشاكل وحلها.'
                        : 'Develop and execute a data migration strategy, including data cleansing, mapping, transformation, and validation. Conduct test migrations before the final migration to identify and resolve issues.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'التكامل:' : 'Integration:'}
                      </strong> {language === 'ar'
                        ? 'تطبيق التكاملات مع الأنظمة الأخرى، مثل منصات التجارة الإلكترونية وبوابات الدفع وشركات الشحن والتطبيقات الأخرى من الطرف الثالث. اختبر التكاملات بدقة لضمان تبادل البيانات السلس.'
                        : 'Implement integrations with other systems, such as e-commerce platforms, payment gateways, shipping carriers, and other third-party applications. Test integrations thoroughly to ensure seamless data exchange.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'الاختبار:' : 'Testing:'}
                      </strong> {language === 'ar'
                        ? 'أجر اختبار شامل، بما في ذلك اختبار الوحدة واختبار التكامل واختبار قبول المستخدم (UAT) واختبار الأداء. اشرك المستخدمين النهائيين في UAT لضمان أن النظام يلبي احتياجاتهم.'
                        : 'Conduct comprehensive testing, including unit testing, integration testing, user acceptance testing (UAT), and performance testing. Involve end users in UAT to ensure that the system meets their needs.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'تدريب المستخدمين:' : 'User Training:'}
                      </strong> {language === 'ar'
                        ? 'تطوير وتقديم برامج تدريب لمجموعات مستخدمين مختلفة، بما في ذلك المدراء والمستخدمين المتقدمين والمستخدمين النهائيين. وفر تدريب نظري وعملي لضمان راحة المستخدمين مع النظام الجديد.'
                        : 'Develop and deliver training programs for different user groups as part of your Odoo implementation plan, including administrators, power users, and end users. Provide both theoretical and hands-on training to ensure users are comfortable with the new system.'
                      }
                    </div>
                  </li>
                </ul>
                
                <h3 id="go-live" className={`scroll-mt-20 font-bold text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? '5. البدء المباشر' : '5. Go Live'}
                </h3>
                <p>
                  {language === 'ar'
                    ? "مرحلة البدء المباشر تمثل الانتقال من مشروع التطبيق إلى استخدام أودو في عملياتك اليومية:"
                    : "The go-live phase marks the transition from the implementation project to using Odoo in your daily operations:"
                  }
                </p>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'قائمة مراجعة ما قبل البدء المباشر:' : 'Pre-Go-Live Checklist:'}
                      </strong> {language === 'ar'
                        ? 'طور وأكمل قائمة مراجعة شاملة للبدء المباشر تغطي جميع الجوانب الحاسمة، بما في ذلك جاهزية النظام واكتمال ترحيل البيانات وحالة تدريب المستخدمين وإجراءات النسخ الاحتياطي.'
                        : 'Develop and complete a comprehensive go-live checklist that covers all critical aspects, including system readiness, data migration completion, user training status, and backup procedures.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'تخطيط الانتقال:' : 'Cutover Planning:'}
                      </strong> {language === 'ar'
                        ? 'أنشئ خطة انتقال مفصلة تحدد الخطوات والتوقيت والمسؤوليات للانتقال من النظام القديم إلى أودو. يشمل ذلك فترات تجميد البيانات وترحيل البيانات النهائي وخطوات التحقق.'
                        : 'Create a detailed cutover plan that outlines the steps, timing, and responsibilities for transitioning from the old system to Odoo. This includes data freeze periods, final data migration, and verification steps.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'قرار البدء المباشر:' : 'Go-Live Decision:'}
                      </strong> {language === 'ar'
                        ? 'أجر اجتماع قرار رسمي للمضي قدماً/عدم المضي مع أصحاب المصلحة الرئيسيين لمراجعة الجاهزية واتخاذ القرار النهائي للمضي قدماً في البدء المباشر أو التأجيل إذا لزم الأمر.'
                        : 'Conduct a formal go/no-go decision meeting with key stakeholders to review readiness and make the final decision to proceed with the go-live or postpone if necessary.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'تفعيل النظام:' : 'System Activation:'}
                      </strong> {language === 'ar'
                        ? 'نفذ خطة الانتقال، بما في ذلك تفعيل بيئة الإنتاج وأداء ترحيل البيانات النهائي وتمكين وصول المستخدمين. راقب العملية عن كثب لمعالجة أي مشاكل فوراً.'
                        : 'Execute the cutover plan, including activating the production environment, performing final data migration, and enabling user access. Monitor the process closely to address any issues immediately.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'دعم العناية المكثفة:' : 'Hypercare Support:'}
                      </strong> {language === 'ar'
                        ? 'وفر دعم مكثف خلال الفترة الأولى بعد البدء المباشر، مع موارد مخصصة متاحة لمعالجة أسئلة المستخدمين والمشاكل التقنية بسرعة. هذا يساعد في بناء ثقة المستخدمين والتبني.'
                        : 'Provide intensive support during the initial period after go-live, with dedicated resources available to quickly address user questions and technical issues. This helps build user confidence and adoption.'
                      }
                    </div>
                  </li>
                </ul>
                
                <h3 id="support" className={`scroll-mt-20 font-bold text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? '6. دعم ما بعد التطبيق' : '6. Post-Implementation Support'}
                </h3>
                <p>
                  {language === 'ar'
                    ? "بعد البدء المباشر، الدعم المستمر ضروري لضمان النجاح المستمر مع أودو:"
                    : "After going live, ongoing support is essential to ensure continued success with Odoo:"
                  }
                </p>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'الانتقال إلى نمط الدعم:' : 'Transition to Support Mode:'}
                      </strong> {language === 'ar'
                        ? 'انتقل من نمط المشروع إلى نمط الدعم المستمر، مع عمليات واضحة للإبلاغ عن المشاكل والحل وطلبات التحسين. حدد اتفاقيات مستوى الخدمة (SLAs) لأنواع مختلفة من حالات الدعم.'
                        : 'Transition from project mode to ongoing support mode, with clear processes for issue reporting, resolution, and enhancement requests. Define service level agreements (SLAs) for different types of support cases.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'نقل المعرفة:' : 'Knowledge Transfer:'}
                      </strong> {language === 'ar'
                        ? 'تأكد من نقل المعرفة الشامل من فريق التطبيق إلى فريق الدعم والمستخدمين الداخليين. وثق تكوينات النظام والتخصيصات والإجراءات التشغيلية للرجوع إليها مستقبلاً.'
                        : 'Ensure thorough knowledge transfer from the implementation team to the support team and internal users. Document system configurations, customizations, and operational procedures for future reference.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'التحسين المستمر:' : 'Continuous Improvement:'}
                      </strong> {language === 'ar'
                        ? 'وضع عملية لجمع تغذية راجعة من المستخدمين وتحديد التحسينات المحتملة. رتب أولويات التحسينات بناءً على القيمة التجارية وطبقها بطريقة محكومة.'
                        : 'Establish a process for collecting user feedback and identifying potential improvements. Prioritize enhancements based on business value and implement them in a controlled manner.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'الصيانة المنتظمة:' : 'Regular Maintenance:'}
                      </strong> {language === 'ar'
                        ? 'أجر صيانة نظام منتظمة، بما في ذلك تحسين الأداء وتحديثات الأمان وصيانة قاعدة البيانات. جدول الصيانة خلال ساعات غير الذروة لتقليل الاضطراب.'
                        : 'Conduct regular system maintenance, including performance optimization, security updates, and database maintenance. Schedule maintenance during off-peak hours to minimize disruption.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'ترقيات الإصدار:' : 'Version Upgrades:'}
                      </strong> {language === 'ar'
                        ? 'خطط لترقيات إصدار أودو المستقبلية للاستفادة من الميزات والتحسينات الجديدة. قيّم الفوائد والتأثيرات المحتملة لكل ترقية قبل المضي قدماً.'
                        : 'Plan for future Odoo version upgrades to benefit from new features and improvements. Evaluate each upgrade\'s potential benefits and impacts before proceeding.'
                      }
                    </div>
                  </li>
                </ul>
                
                <h2 id="best-practices" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'أفضل الممارسات لتطبيق أودو ERP الناجح' : 'Best Practices for Your Odoo Implementation Plan'}
                </h2>
                <p>
                  {language === 'ar'
                    ? "لتحقيق أقصى نجاح لتطبيق أودو، اعتبر هذه الممارسات المُثبتة:"
                    : "To maximize the success of your Odoo implementation, consider these proven best practices:"
                  }
                </p>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'ابدأ بالبساطة:' : 'Start Simple:'}
                      </strong> {language === 'ar'
                        ? 'ابدأ بالوحدات الأساسية والوظائف القياسية، ثم أضف التعقيد تدريجياً. هذا النهج يقلل المخاطر ويسمح للمستخدمين بالتكيف بسهولة أكبر مع النظام الجديد.'
                        : 'Begin with core modules and standard functionality, then gradually add complexity. This approach reduces risk and allows users to adapt more easily to the new system.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'ركز على إدارة التغيير:' : 'Focus on Change Management:'}
                      </strong> {language === 'ar'
                        ? 'استثمر في إدارة تغيير شاملة لمعالجة المقاومة وبناء موافقة المستخدمين وضمان التبني. اوصل فوائد أودو للمستخدمين واشركهم في عملية التطبيق.'
                        : 'Invest in comprehensive change management to address resistance, build user buy-in, and ensure adoption. Communicate the benefits of Odoo to users and involve them in the implementation process.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'جودة البيانات أولاً:' : 'Data Quality First:'}
                      </strong> {language === 'ar'
                        ? 'أعط أولوية لتنظيف البيانات والتحقق قبل الترحيل. البيانات النظيفة والدقيقة ضرورية للتطبيق الناجح وتمنع المشاكل مع التقارير والعمليات واتخاذ القرارات.'
                        : 'Prioritize data cleansing and validation before migration. Clean, accurate data is essential for a successful implementation and prevents issues with reporting, operations, and decision-making.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'قلل التخصيصات:' : 'Minimize Customizations:'}
                      </strong> {language === 'ar'
                        ? 'تكيّف مع عمليات الأعمال لوظائف أودو القياسية حيثما أمكن، بدلاً من تخصيص النظام بشكل واسع. هذا النهج يقلل وقت التطبيق والتكلفة وتعقيد الترقيات المستقبلية.'
                        : 'Adapt business processes to Odoo\'s standard functionality where possible in your implementation plan, rather than customizing the system extensively. This approach reduces implementation time, cost, and complexity of future upgrades.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'اختبار شامل:' : 'Thorough Testing:'}
                      </strong> {language === 'ar'
                        ? 'استثمر وقت في اختبار شامل، بما في ذلك الحالات الحدية وسيناريوهات التكامل. اشرك المستخدمين النهائيين الفعليين في الاختبار لضمان أن النظام يلبي احتياجاتهم العملية ومتطلبات تدفق العمل.'
                        : 'Invest time in comprehensive testing, including edge cases and integration scenarios. Involve actual end users in testing to ensure the system meets their practical needs and workflow requirements.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'شراكة مع الخبراء:' : 'Partner with Experts:'}
                      </strong> {language === 'ar'
                        ? 'اعمل مع شركاء أودو المعتمدين الذين لديهم خبرة خاصة بالصناعة ومنهجية تطبيق مُثبتة. خبرتهم يمكن أن تقلل المخاطر بشكل كبير وتسرع التطبيق.'
                        : (
                          <>
                            Work with <Link href="/blog/choosing-odoo-partner-saudi-arabia" className="text-primary hover:underline">certified Odoo partners</Link> who have industry-specific experience and a proven implementation methodology. Their expertise can significantly reduce risk and accelerate implementation.
                          </>
                        )
                      }
                    </div>
                  </li>
                </ul>
                
                <h2 id="why-choose" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'لماذا اختيار أودو لتطبيق تخطيط موارد المؤسسات؟' : 'Why Choose Odoo for ERP Implementation?'}
                </h2>
                <p>
                  {language === 'ar'
                    ? "أودو يقدم مزايا عديدة تجعله خياراً ممتازاً للشركات من جميع الأحجام:"
                    : "Odoo offers numerous advantages that make it an excellent choice for businesses of all sizes:"
                  }
                </p>
                
                {/* Advantages of Odoo ERP Image */}
                <div className="flex justify-center my-8">
                  <img 
                    src={odooAdvantagesImagePath} 
                    alt={language === 'ar' ? 'مزايا أودو ERP' : 'Advantages of Odoo ERP'}
                    title=""
                    className="max-w-full h-auto rounded-lg shadow-lg"
                  />
                </div>
                
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'النهج المتكامل:' : 'Integrated Approach:'}
                      </strong> {language === 'ar'
                        ? 'أودو يوفر مجموعة شاملة من تطبيقات الأعمال التي تعمل بسلاسة معاً، مما يزيل صوامع البيانات ويوفر رؤية موحدة للعمليات.'
                        : 'Odoo provides a comprehensive suite of business applications that work seamlessly together, eliminating data silos and providing a unified view of operations.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'البنية المعيارية:' : 'Modular Architecture:'}
                      </strong> {language === 'ar'
                        ? 'التصميم المعياري لأودو يسمح لك بتطبيق الوظائف التي تحتاجها فقط وإضافة وحدات أكثر مع نمو عملك، مما يوفر مرونة وقابلية للتطوير.'
                        : 'Odoo\'s modular design allows you to implement only the functionality you need and add more modules as your business grows, providing flexibility and scalability.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'واجهة سهلة الاستخدام:' : 'User-Friendly Interface:'}
                      </strong> {language === 'ar'
                        ? 'واجهة أودو البديهية تتطلب تدريب أدنى، مما يؤدي إلى تبني أسرع من المستخدمين وإنتاجية أعلى. التصميم المتسق عبر الوحدات يجعل من السهل للمستخدمين التنقل في النظام.'
                        : 'Odoo\'s intuitive interface requires minimal training, leading to faster user adoption and higher productivity. The consistent design across modules makes it easy for users to navigate the system.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'فعال من حيث التكلفة:' : 'Cost-Effective:'}
                      </strong> {language === 'ar'
                        ? 'مقارنة بحلول ERP المؤسسية الأخرى، أودو يقدم قيمة ممتازة مع تكاليف تطبيق وصيانة أقل. إصدار المجتمع يوفر الوظائف الأساسية مجاناً.'
                        : (
                          <>
                            Compared to other enterprise ERP solutions, Odoo offers excellent value with lower <Link href="/blog/odoo-erp-implementation-costs" className="text-primary hover:underline">Odoo ERP implementation costs in KSA</Link>. The community edition provides core functionality for free.
                          </>
                        )
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'قدرات التخصيص:' : 'Customization Capabilities:'}
                      </strong> {language === 'ar'
                        ? 'أودو يقدم خيارات تخصيص واسعة لتلبية متطلبات الأعمال المحددة دون التنازل عن سلامة النظام أو مسارات الترقية.'
                        : 'Odoo offers extensive customization options to meet specific business requirements without compromising system integrity or upgrade paths.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'مجتمع ونظام بيئي نشط:' : 'Active Community and Ecosystem:'}
                      </strong> {language === 'ar'
                        ? 'أودو لديه مجتمع كبير ونشط وشبكة شركاء، توفر ابتكار مستمر ودعم وآلاف التطبيقات من الطرف الثالث لتوسيع الوظائف.'
                        : 'Odoo has a large, active community and partner network, providing ongoing innovation, support, and thousands of third-party apps to extend functionality.'
                      }
                    </div>
                  </li>
                </ul>
                
                <p className="mt-6">
                  {language === 'ar'
                    ? "تطبيق أودو ERP رحلة تحويلية تتطلب تخطيط دقيق وتنفيذ ودعم مستمر. باتباع الخطوات وأفضل الممارسات الموضحة في هذا الدليل، يمكنك تحقيق أقصى فرص النجاح للتطبيق الذي يحقق فوائد تجارية ملموسة."
                    : "Implementing Odoo ERP is a transformative journey that requires a well-structured Odoo implementation plan, careful execution, and ongoing support. By following the steps and best practices outlined in this guide, you can maximize the chances of a successful implementation that delivers tangible business benefits."
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? "كشركاء أودو الفضيين المعتمدين، أنظمة الإدارة الدقيقة لديها خبرة واسعة في تطبيق أودو للشركات عبر صناعات مختلفة في المملكة العربية السعودية. نهجنا المنظم، مقترن بخبرة أودو العميقة ومعرفة الصناعة، يضمن أن تطبيقك سلس وفي الوقت المحدد ويحقق النتائج التجارية المتوقعة."
                    : "As certified Odoo Silver Partners, Accurate Management Systems has extensive experience implementing Odoo for businesses across various industries in Saudi Arabia. Our structured approach, combined with deep Odoo expertise and industry knowledge, ensures that your implementation is smooth, on time, and delivers the expected business outcomes."
                  }
                </p>
                
                <div className="bg-gray-50 p-6 rounded-lg mt-10">
                  <h3 className={`font-black text-lg text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'مستعد لبدء رحلة تطبيق أودو؟' : 'Ready to Start Your Odoo Implementation Journey?'}
                  </h3>
                  <p className={`mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "تواصل مع فريق الخبراء لدينا اليوم لمناقشة احتياجات تطبيق أودو واكتشف كيف يمكننا مساعدتك في تحقيق نشر ERP ناجح."
                      : "Contact our expert team today to discuss your Odoo implementation needs and discover how we can help you achieve a successful ERP deployment."
                    }
                  </p>
                  <div className={`flex flex-wrap gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <Link href="/contact">
                      <Button className="rounded-full">
                        {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                      </Button>
                    </Link>
                    <Link href="/services/odoo-implementation">
                      <Button variant="outline" className="rounded-full">
                        {language === 'ar' ? 'تعرف على خدمات التطبيق لدينا' : 'Learn About Our Implementation Services'}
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
                        <Link href="/blog/choosing-odoo-partner-saudi-arabia" className="hover:text-primary">
                          {language === 'ar' 
                            ? 'اختيار شريك أودو المناسب في المملكة العربية السعودية'
                            : 'Choosing the Right Odoo Partner in Saudi Arabia'
                          }
                        </Link>
                      </h4>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {language === 'ar'
                          ? 'اختيار شريك تطبيق أودو المناسب أمر بالغ الأهمية لنجاح ERP. تعلم العوامل الرئيسية التي يجب مراعاتها عند اختيار شريك أودو معتمد في المملكة العربية السعودية.'
                          : 'Selecting the right Odoo implementation partner is crucial for ERP success. Learn the key factors to consider when choosing a certified Odoo partner in Saudi Arabia.'
                        }
                      </p>
                      <div className={`flex items-center justify-between ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <span className="text-xs text-gray-500">
                          {language === 'ar' ? '15 فبراير 2024' : 'February 15, 2024'}
                        </span>
                        <Link href="/blog/choosing-odoo-partner-saudi-arabia" className={`text-primary text-sm font-semibold flex items-center hover:underline ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                          {language === 'ar' ? 'اقرأ أكثر' : 'Read More'} 
                          <ArrowRight className={`h-3 w-3 ${language === 'ar' ? 'mr-1 rotate-180' : 'ml-1'}`} />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="shadow-md hover:shadow-xl transition-shadow duration-300">
                    <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h4 className="font-black text-lg text-[#000000] mb-2">
                        <Link href="/blog/benefits-odoo-implementation-saudi-arabia" className="hover:text-primary">
                          {language === 'ar'
                            ? 'فوائد خدمات تطبيق أودو ERP في المملكة العربية السعودية'
                            : 'Benefits of Odoo ERP Implementation Services in Saudi Arabia'
                          }
                        </Link>
                      </h4>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {language === 'ar'
                          ? 'اكتشف كيف يمكن لتطبيق أودو ERP تحسين الكفاءة وتبسيط العمليات ودفع النمو للشركات في المملكة العربية السعودية مع الحلول المحلية والدعم الخبير.'
                          : 'Discover how Odoo ERP implementation can improve efficiency, streamline operations, and drive growth for businesses in Saudi Arabia with localized solutions and expert support.'
                        }
                      </p>
                      <div className={`flex items-center justify-between ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <span className="text-xs text-gray-500">
                          {language === 'ar' ? '15 نوفمبر 2023' : 'November 15, 2023'}
                        </span>
                        <Link href="/blog/benefits-odoo-implementation-saudi-arabia" className={`text-primary text-sm font-semibold flex items-center hover:underline ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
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
                ? 'ابدأ رحلة تطبيق أودو ERP اليوم'
                : 'Start Your Odoo ERP Implementation Journey Today'
              }
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              {language === 'ar'
                ? 'فريقنا ذو الخبرة من متخصصي أودو سيرشدك خلال كل خطوة من عملية التطبيق، مما يضمن انتقال سلس وأقصى عائد على الاستثمار.'
                : 'Our experienced team of Odoo specialists will guide you through each step of the implementation process, ensuring a smooth transition and maximum ROI.'
              }
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <Button className="rounded-full" size="lg">
                  {language === 'ar' ? 'احصل على استشارة مجانية' : 'Get a Free Consultation'}
                </Button>
              </Link>
              <Link href="/services/odoo-implementation">
                <Button variant="outline" className="rounded-full" size="lg">
                  {language === 'ar' ? 'اطلع على خدمات التطبيق لدينا' : 'View Our Implementation Services'}
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
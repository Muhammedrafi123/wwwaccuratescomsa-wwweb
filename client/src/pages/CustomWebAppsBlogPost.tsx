import { useState } from "react";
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
  X, 
  Phone, 
  Twitter,
  CheckCircle2,
  Shield,
  Truck,
  MessageSquare,
  Headphones,
  FileCheck,
  Wrench,
  Package,
  Settings,
  BarChart3
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useHreflang } from "@/hooks/useHreflang";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import bannerPath from "@assets/7 Custom Web Applications Transforming Saudi Businesses banner_1762732199843.png";
import thumbnailPath from "@assets/7 Custom Web Applications Transforming Saudi Businesses Thumbnail_1762732208290.png";
import whyCustomPath from "@assets/Why Custom Softwares Matter in Saudi Arabia_1762732227145.png";
import whatTiesPath from "@assets/What ties all Seven Apps Together_1762732230666.png";

export default function CustomWebAppsBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "7 تطبيقات ويب مخصصة تحول الشركات السعودية"
    : "7 Custom Web Applications Transforming Saudi Businesses";
  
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

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": blogTitle,
    "description": language === 'ar'
      ? "اكتشف 7 تطبيقات ويب مخصصة متكاملة مع Odoo تحول العمليات التجارية السعودية. من السلامة في مكان العمل إلى الخدمات اللوجستية، حلول مصممة خصيصاً للمملكة."
      : "Discover 7 Odoo-integrated custom web applications transforming Saudi business operations. From workplace safety to logistics, solutions designed specifically for KSA.",
    "image": bannerPath,
    "author": {
      "@type": "Person",
      "name": language === 'ar' ? "أبين سي آي" : "Abin C I",
      "jobTitle": language === 'ar'
        ? "خبير أودو التقني والوظيفي"
        : "Odoo Techno-Functional Expert",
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
    "datePublished": "2025-11-09",
    "dateModified": "2025-11-09"
  };

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "7 تطبيقات ويب مخصصة تحول الشركات السعودية | Accurates"
          : "7 Custom Web Applications Transforming Saudi Businesses | Accurates"
        }
        description={language === 'ar'
          ? "اكتشف 7 تطبيقات ويب مخصصة متكاملة مع Odoo تحول العمليات التجارية السعودية. حلول للسلامة، النقل، دعم العملاء، والخدمات اللوجستية مصممة للمملكة."
          : "Discover 7 Odoo-integrated custom web applications transforming Saudi business operations. Solutions for safety, transportation, customer support, and logistics designed for KSA."
        }
        structuredData={structuredData}
        ogType="article"
      />

      <main className="pb-8" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        {/* Banner */}
        <section className="relative">
          <div className="w-full h-auto">
            <img 
              src={bannerPath} 
              alt={blogTitle}
              className="w-full h-auto object-contain"
            />
          </div>
        </section>
        
        {/* Blog Header */}
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className={`flex flex-wrap items-center gap-3 mb-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <span className="inline-block bg-primary/10 text-primary text-sm px-3 py-1 rounded-full font-black">
                  {language === 'ar' ? "تطبيقات مخصصة" : "Custom Apps"}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? "٩ نوفمبر ٢٠٢٥" : "November 9, 2025"}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? "١٢ دقيقة قراءة" : "12 min read"}</span>
                </div>
                <div className={`flex items-center ${language === 'ar' ? 'mr-auto' : 'ml-auto'}`}>
                  <Popover open={shareOpen} onOpenChange={setShareOpen}>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="rounded-full" size="sm">
                        <Share2 className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} /> 
                        {language === 'ar' ? "شارك" : "Share"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-2" side="bottom" align="end">
                      <div className="grid gap-2">
                        <div className={`flex items-center justify-between p-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                          <h4 className="font-semibold text-sm">
                            {language === 'ar' ? "شارك هذا المقال" : "Share this article"}
                          </h4>
                          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setShareOpen(false)}>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className={`flex gap-2 p-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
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
                        <div className={`flex items-center rounded-md border p-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                          <input
                            className={`w-full flex-1 bg-transparent text-sm outline-none ${language === 'ar' ? 'text-right' : ''}`}
                            type="text"
                            value={currentUrl}
                            readOnly
                          />
                          <Button onClick={handleCopyLink} variant="ghost" size="icon" className="h-6 w-6">
                            {copied ? <span className="text-xs text-green-600">{language === 'ar' ? 'تم النسخ!' : 'Copied!'}</span> : <Copy className="h-3 w-3" />}
                          </Button>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            
            <h1 className={`text-4xl lg:text-5xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
              {blogTitle}
            </h1>
            
            <p className={`text-xl text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar'
                ? 'تُنشئ Accurates تطبيقات ويب مخصصة متكاملة مع Odoo ومركزة على السوق السعودي لحل تحديات العمليات الحقيقية. كل تطبيق مصمم ليتوافق مع اللوائح المحلية ورؤية 2030.'
                : 'Accurates creates Saudi-focused, Odoo-integrated web applications that solve real-world operational challenges. Each product is designed to match local regulations, bilingual needs, and Vision 2030 goals.'
              }
            </p>
            
            {/* Author Info */}
            <div className={`flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-gray-500" />
              </div>
              <div>
                <h3 className="font-black text-lg">
                  {language === 'ar' ? 'أبين سي آي' : 'Abin C I'}
                </h3>
                <p className="text-gray-600 text-sm mb-1">
                  {language === 'ar' 
                    ? 'خبير أودو التقني والوظيفي | أنظمة الإدارة الدقيقة'
                    : 'Odoo Techno-Functional Expert | Accurate Management Systems'
                  }
                </p>
                <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <a href="https://www.linkedin.com/in/abinc/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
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
            
            <div className={`flex mb-4 ${language === 'ar' ? 'justify-end' : 'justify-start'}`}>
              <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-4 py-2 rounded-lg inline-flex items-center">
                <span className={`font-black ${language === 'ar' ? 'ml-1' : 'mr-1'}`}>
                  {language === 'ar' ? "معتمد" : "Certified"}
                </span>
                <span className="font-black text-xl mx-1">Odoo</span>
                <span className={`font-black ${language === 'ar' ? 'mr-1' : 'ml-1'}`}>
                  {language === 'ar' ? "شريك فضي" : "Silver Partner"}
                </span>
              </div>
            </div>
            
            {/* Table of Contents */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <h2 className={`font-black text-lg mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "جدول المحتويات" : "Table of Contents"}
                </h2>
                <ul className={`space-y-2 text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <a href="#introduction" className="hover:text-primary transition-colors">
                      {language === 'ar' ? "المقدمة" : "Introduction"}
                    </a>
                  </li>
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <a href="#seven-apps" className="hover:text-primary transition-colors">
                      {language === 'ar' ? "التطبيقات السبعة" : "The Seven Applications"}
                    </a>
                  </li>
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <a href="#what-ties-together" className="hover:text-primary transition-colors">
                      {language === 'ar' ? "ما يربط التطبيقات" : "What Ties Them Together"}
                    </a>
                  </li>
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <a href="#why-accurates" className="hover:text-primary transition-colors">
                      {language === 'ar' ? "لماذا Accurates" : "Why Choose Accurates"}
                    </a>
                  </li>
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <a href="#conclusion" className="hover:text-primary transition-colors">
                      {language === 'ar' ? "الخلاصة" : "Conclusion"}
                    </a>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
          </div>
        </section>
      
      {/* Blog Content */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className={`max-w-4xl mx-auto prose prose-lg ${language === 'ar' ? 'prose-rtl' : ''}`}>
            
            {/* Introduction */}
            <div id="introduction" className="mb-12">
              <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'تواجه الشركات السعودية تحديات تشغيلية فريدة - من متطلبات الامتثال المحلية إلى الاحتياجات ثنائية اللغة والتحول الرقمي السريع الذي تتطلبه رؤية 2030.'
                  : 'Saudi businesses face unique operational challenges - from local compliance requirements to bilingual needs and the rapid digital transformation demanded by Vision 2030.'
                }
              </p>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'بدلاً من الاعتماد على حلول برمجية عامة وجاهزة لا تتناسب تماماً مع احتياجاتك، تبني Accurates تطبيقات ويب مخصصة متكاملة مع Odoo ERP تعالج نقاط الألم الحقيقية للعمليات.'
                  : "Instead of relying on generic, off-the-shelf software that never quite fits, Accurates builds custom web applications integrated with Odoo ERP that address real operational pain points."
                }
              </p>

              <div className="mb-8">
                <img 
                  src={whyCustomPath} 
                  alt={language === 'ar' ? 'لماذا يهم "المخصص" في المملكة العربية السعودية' : 'Why "Custom" matters in Saudi Arabia'} 
                  className="w-full h-auto rounded-lg shadow-md"
                />
              </div>

              <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'فيما يلي سبعة تطبيقات مخصصة تعيد تعريف الكفاءة للشركات السعودية.'
                  : 'Here are seven custom apps redefining efficiency for Saudi companies.'
                }
              </p>
            </div>

            {/* Section: The Seven Applications */}
            <h2 id="seven-apps" className={`font-black text-3xl text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? 'التطبيقات السبعة المخصصة' : 'The Seven Custom Applications'}
            </h2>

            {/* App 1: Workplace Safety */}
            <Card className="mb-6 border-l-4 border-l-primary">
              <CardContent className="p-6">
                <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-black text-2xl ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? '1. نظام إدارة السلامة في مكان العمل' : '1. Workplace Safety Management System'}
                    </h3>
                    <Link href={language === 'ar' ? '/ar/custom-web-apps/workplace-safety' : '/custom-web-apps/workplace-safety'} className="text-primary hover:text-primary/80 text-sm font-semibold underline">
                      {language === 'ar' ? 'عرض التطبيق →' : 'View Application →'}
                    </Link>
                  </div>
                </div>

                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يقوم هذا النظام برقمنة ومركزية جميع عمليات الصحة والسلامة والبيئة (HSE).'
                    : 'This system digitizes and centralizes all your Health, Safety, and Environment (HSE) processes.'
                  }
                </p>

                <div className={`mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="font-black mb-2">{language === 'ar' ? 'الأنسب لـ:' : 'Best for:'}</p>
                  <p className="text-gray-600">{language === 'ar' ? 'المصانع الصناعية، المستودعات، البناء، الخدمات اللوجستية، والنفط والغاز.' : 'Industrial plants, warehouses, construction, logistics, & oil & gas.'}</p>
                </div>

                <div className={`mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="font-black mb-2">{language === 'ar' ? 'الميزات الرئيسية:' : 'Key features:'}</p>
                  <ul className={`list-disc ${language === 'ar' ? 'list-inside' : 'ml-6'} text-gray-700 space-y-1`}>
                    <li>{language === 'ar' ? 'الإبلاغ عن الحوادث وتتبعها' : 'Incident reporting and tracking'}</li>
                    <li>{language === 'ar' ? 'مراقبة الامتثال للسلامة' : 'Safety compliance monitoring'}</li>
                    <li>{language === 'ar' ? 'إدارة تقييم المخاطر' : 'Risk assessment management'}</li>
                  </ul>
                </div>

                <div className={`p-4 bg-green-50 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="font-black text-green-800">
                    {language === 'ar' ? '✅ التأثير:' : '✅ Impact:'}
                  </p>
                  <p className="text-gray-700">
                    {language === 'ar'
                      ? 'يبسط الامتثال لـ HSE والإبلاغ، يقلل الأعمال الورقية، ويمنح الإدارة لوحات معلومات في الوقت الفعلي للجاهزية للتدقيق.'
                      : 'Simplifies HSE compliance and reporting, reduces paperwork, and gives management real-time dashboards for audit readiness.'
                    }
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* App 2: Transportation Management */}
            <Card className="mb-6 border-l-4 border-l-blue-500">
              <CardContent className="p-6">
                <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Truck className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-black text-2xl ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? '2. نظام إدارة النقل (TMS)' : '2. Transportation Management System (TMS)'}
                    </h3>
                    <Link href={language === 'ar' ? '/ar/custom-web-apps/transportation-management' : '/custom-web-apps/transportation-management'} className="text-primary hover:text-primary/80 text-sm font-semibold underline">
                      {language === 'ar' ? 'عرض التطبيق →' : 'View Application →'}
                    </Link>
                  </div>
                </div>

                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'حل شامل لإدارة أسطولك وتحسين المسارات ومراقبة أداء السائقين من لوحة معلومات واحدة.'
                    : 'A complete solution to manage your fleet, optimize routes, and monitor driver performance from a single dashboard.'
                  }
                </p>

                <div className={`mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="font-black mb-2">{language === 'ar' ? 'الأنسب لـ:' : 'Best for:'}</p>
                  <p className="text-gray-600">{language === 'ar' ? 'مشغلو الأساطيل، شركات الخدمات اللوجستية، وفرق سلسلة التوريد.' : 'Fleet operators, logistics companies, and supply-chain teams.'}</p>
                </div>

                <div className={`mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="font-black mb-2">{language === 'ar' ? 'الميزات الرئيسية:' : 'Key features:'}</p>
                  <ul className={`list-disc ${language === 'ar' ? 'list-inside' : 'ml-6'} text-gray-700 space-y-1`}>
                    <li>{language === 'ar' ? 'تتبع ومراقبة الأسطول' : 'Fleet tracking and monitoring'}</li>
                    <li>{language === 'ar' ? 'تحسين المسارات' : 'Route optimization'}</li>
                    <li>{language === 'ar' ? 'تحليلات أداء السائقين' : 'Driver performance analytics'}</li>
                  </ul>
                </div>

                <div className={`p-4 bg-green-50 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="font-black text-green-800">
                    {language === 'ar' ? '✅ التأثير:' : '✅ Impact:'}
                  </p>
                  <p className="text-gray-700">
                    {language === 'ar'
                      ? 'يقلل تكاليف الوقود والصيانة مع تعزيز أداء التسليم في الوقت المحدد ورؤية المسار.'
                      : 'Cuts fuel and maintenance costs while boosting on-time delivery performance and route visibility.'
                    }
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* App 3: WhatsApp Ticket Management */}
            <Card className="mb-6 border-l-4 border-l-green-500">
              <CardContent className="p-6">
                <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-black text-2xl ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? '3. نظام إدارة تذاكر WhatsApp' : '3. WhatsApp Ticket Management System'}
                    </h3>
                    <Link href={language === 'ar' ? '/ar/custom-web-apps/whatsapp-ticket-system' : '/custom-web-apps/whatsapp-ticket-system'} className="text-primary hover:text-primary/80 text-sm font-semibold underline">
                      {language === 'ar' ? 'عرض التطبيق →' : 'View Application →'}
                    </Link>
                  </div>
                </div>

                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تحول هذه الأداة فوضى رسائل عملاء WhatsApp إلى نظام دعم منظم وقابل للتتبع.'
                    : 'This tool turns the chaos of customer WhatsApp messages into an organized, trackable support system.'
                  }
                </p>

                <div className={`mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="font-black mb-2">{language === 'ar' ? 'الأنسب لـ:' : 'Best for:'}</p>
                  <p className="text-gray-600">{language === 'ar' ? 'خدمة العملاء، مراكز الدعم، مكاتب المساعدة لتكنولوجيا المعلومات، وإدارة المرافق.' : 'Customer service, support centers, IT helpdesks, and facility management.'}</p>
                </div>

                <div className={`mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="font-black mb-2">{language === 'ar' ? 'الميزات الرئيسية:' : 'Key features:'}</p>
                  <ul className={`list-disc ${language === 'ar' ? 'list-inside' : 'ml-6'} text-gray-700 space-y-1`}>
                    <li>{language === 'ar' ? 'إنشاء تذاكر تلقائي من WhatsApp' : 'Automated ticket creation from WhatsApp'}</li>
                    <li>{language === 'ar' ? 'دعم متعدد القنوات (WhatsApp، البريد الإلكتروني، الويب)' : 'Multi-channel support (WhatsApp, email, web)'}</li>
                    <li>{language === 'ar' ? 'إشعارات في الوقت الفعلي' : 'Real-time notifications'}</li>
                  </ul>
                </div>

                <div className={`p-4 bg-green-50 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="font-black text-green-800">
                    {language === 'ar' ? '✅ التأثير:' : '✅ Impact:'}
                  </p>
                  <p className="text-gray-700">
                    {language === 'ar'
                      ? 'يضمن عدم فقدان أي استفسارات، يقلل وقت الاستجابة، ويوفر تتبعاً واضحاً لجميع تفاعلات العملاء.'
                      : 'Ensures no queries are lost, reduces response time, and provides clear tracking for all customer interactions.'
                    }
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* App 4: Enterprise Service Desk */}
            <Card className="mb-6 border-l-4 border-l-purple-500">
              <CardContent className="p-6">
                <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Headphones className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-black text-2xl ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? '4. منصة مكتب خدمة المؤسسات' : '4. Enterprise Service Desk Platform'}
                    </h3>
                    <Link href={language === 'ar' ? '/ar/custom-web-apps/enterprise-service-desk' : '/custom-web-apps/enterprise-service-desk'} className="text-primary hover:text-primary/80 text-sm font-semibold underline">
                      {language === 'ar' ? 'عرض التطبيق →' : 'View Application →'}
                    </Link>
                  </div>
                </div>

                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يركز طلبات الدعم الداخلية لتكنولوجيا المعلومات والموارد البشرية والعمليات، منهياً فوضى البريد الإلكتروني والمتابعات اليدوية.'
                    : 'Centralizes internal support requests for IT, HR, and operations, ending the confusion of email and manual follow-ups.'
                  }
                </p>

                <div className={`mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="font-black mb-2">{language === 'ar' ? 'الأنسب لـ:' : 'Best for:'}</p>
                  <p className="text-gray-600">{language === 'ar' ? 'فرق تكنولوجيا المعلومات الداخلية، الموارد البشرية، وأقسام العمليات.' : 'Internal IT teams, HR, and operations departments.'}</p>
                </div>

                <div className={`mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="font-black mb-2">{language === 'ar' ? 'الميزات الرئيسية:' : 'Key features:'}</p>
                  <ul className={`list-disc ${language === 'ar' ? 'list-inside' : 'ml-6'} text-gray-700 space-y-1`}>
                    <li>{language === 'ar' ? 'إدارة خدمات تكنولوجيا المعلومات (الحوادث والطلبات)' : 'IT service management (incidents & requests)'}</li>
                    <li>{language === 'ar' ? 'تتبع الأصول' : 'Asset tracking'}</li>
                    <li>{language === 'ar' ? 'قاعدة معرفية للخدمة الذاتية' : 'Knowledge base for self-service'}</li>
                  </ul>
                </div>

                <div className={`p-4 bg-green-50 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="font-black text-green-800">
                    {language === 'ar' ? '✅ التأثير:' : '✅ Impact:'}
                  </p>
                  <p className="text-gray-700">
                    {language === 'ar'
                      ? 'يوفر مصدراً واحداً للحقيقة لجميع الطلبات الداخلية، يحسن أوقات الاستجابة، ويمنح الرؤية عبر الأقسام.'
                      : 'Provides a single source of truth for all internal requests, improves response times, and gives visibility across departments.'
                    }
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* App 5: Calibration Certificate Management */}
            <Card className="mb-6 border-l-4 border-l-orange-500">
              <CardContent className="p-6">
                <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <FileCheck className="w-6 h-6 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-black text-2xl ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? '5. نظام إدارة شهادات المعايرة' : '5. Calibration Certificate Management System'}
                    </h3>
                    <Link href={language === 'ar' ? '/ar/custom-web-apps/calibration-certificate-system' : '/custom-web-apps/calibration-certificate-system'} className="text-primary hover:text-primary/80 text-sm font-semibold underline">
                      {language === 'ar' ? 'عرض التطبيق →' : 'View Application →'}
                    </Link>
                  </div>
                </div>

                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'نظام آلي لتتبع وإدارة وجدولة معايرات المعدات، مما يضمن امتثالك دائماً وجاهزيتك للتدقيق.'
                    : 'An automated system to track, manage, and schedule equipment calibrations, ensuring you are always compliant and audit-ready.'
                  }
                </p>

                <div className={`mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="font-black mb-2">{language === 'ar' ? 'الأنسب لـ:' : 'Best for:'}</p>
                  <p className="text-gray-600">{language === 'ar' ? 'المختبرات، أقسام ضمان الجودة/مراقبة الجودة، خدمات النفط والغاز، والتصنيع.' : 'Labs, QA/QC departments, oil & gas services, and manufacturing.'}</p>
                </div>

                <div className={`mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="font-black mb-2">{language === 'ar' ? 'الميزات الرئيسية:' : 'Key features:'}</p>
                  <ul className={`list-disc ${language === 'ar' ? 'list-inside' : 'ml-6'} text-gray-700 space-y-1`}>
                    <li>{language === 'ar' ? 'تتبع الشهادات' : 'Certificate tracking'}</li>
                    <li>{language === 'ar' ? 'جدولة وتنبيهات المعايرة التلقائية' : 'Automated calibration scheduling and alerts'}</li>
                    <li>{language === 'ar' ? 'تقارير الامتثال للتدقيقات' : 'Compliance reporting for audits'}</li>
                  </ul>
                </div>

                <div className={`p-4 bg-green-50 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="font-black text-green-800">
                    {language === 'ar' ? '✅ التأثير:' : '✅ Impact:'}
                  </p>
                  <p className="text-gray-700">
                    {language === 'ar'
                      ? 'يضمن عدم تفويت مواعيد المعايرة، يبسط تدقيقات ISO و ZATCA، ويحافظ على تاريخ شهادات قابل للتتبع بالكامل.'
                      : 'Ensures no missed calibration deadlines, simplifies ISO and ZATCA audits, and maintains a fully traceable certificate history.'
                    }
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* App 6: Rig Management */}
            <Card className="mb-6 border-l-4 border-l-red-500">
              <CardContent className="p-6">
                <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <Wrench className="w-6 h-6 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-black text-2xl ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? '6. نظام إدارة المنصات' : '6. Rig Management System'}
                    </h3>
                    <Link href={language === 'ar' ? '/ar/custom-web-apps/rig-management-system' : '/custom-web-apps/rig-management-system'} className="text-primary hover:text-primary/80 text-sm font-semibold underline">
                      {language === 'ar' ? 'عرض التطبيق →' : 'View Application →'}
                    </Link>
                  </div>
                </div>

                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'منصة متخصصة لصناعة النفط والغاز لمراقبة الأصول وإدارة الصيانة وتتبع الأداء في الوقت الفعلي.'
                    : 'A specialized platform for the oil and gas industry to monitor assets, manage maintenance, and track performance in real-time.'
                  }
                </p>

                <div className={`mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="font-black mb-2">{language === 'ar' ? 'الأنسب لـ:' : 'Best for:'}</p>
                  <p className="text-gray-600">{language === 'ar' ? 'مقاولو الحفر وشركات خدمات حقول النفط.' : 'Drilling contractors and oilfield service companies.'}</p>
                </div>

                <div className={`mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="font-black mb-2">{language === 'ar' ? 'الميزات الرئيسية:' : 'Key features:'}</p>
                  <ul className={`list-disc ${language === 'ar' ? 'list-inside' : 'ml-6'} text-gray-700 space-y-1`}>
                    <li>{language === 'ar' ? 'مراقبة المعدات وسجلات الحالة' : 'Equipment monitoring and status logs'}</li>
                    <li>{language === 'ar' ? 'جدولة الصيانة الوقائية والتصحيحية' : 'Preventive & corrective maintenance scheduling'}</li>
                    <li>{language === 'ar' ? 'تحليلات الأداء (بما في ذلك تتبع NPT)' : 'Performance analytics (including NPT tracking)'}</li>
                  </ul>
                </div>

                <div className={`p-4 bg-green-50 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="font-black text-green-800">
                    {language === 'ar' ? '✅ التأثير:' : '✅ Impact:'}
                  </p>
                  <p className="text-gray-700">
                    {language === 'ar'
                      ? 'يحسن وقت تشغيل الأصول والامتثال للسلامة مع تقليل وقت التوقف عن الصيانة والمخاطر التشغيلية.'
                      : 'Improves asset uptime and safety compliance while reducing maintenance downtime and operational risk.'
                    }
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* App 7: Freight Forwarding */}
            <Card className="mb-6 border-l-4 border-l-teal-500">
              <CardContent className="p-6">
                <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                    <Package className="w-6 h-6 text-teal-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-black text-2xl ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? '7. نظام الشحن الجوي والخدمات اللوجستية' : '7. Freight Forwarding & Logistics System'}
                    </h3>
                    <Link href={language === 'ar' ? '/ar/custom-web-apps/freight-forwarding' : '/custom-web-apps/freight-forwarding'} className="text-primary hover:text-primary/80 text-sm font-semibold underline">
                      {language === 'ar' ? 'عرض التطبيق →' : 'View Application →'}
                    </Link>
                  </div>
                </div>

                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يدمج هذا التطبيق الشحن متعدد الوسائط ووثائق الجمارك والفواتير المتوافقة مع ZATCA في نظام واحد متكامل.'
                    : 'This app consolidates multimodal shipping, customs documentation, and ZATCA-compliant billing into one integrated system.'
                  }
                </p>

                <div className={`mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="font-black mb-2">{language === 'ar' ? 'الأنسب لـ:' : 'Best for:'}</p>
                  <p className="text-gray-600">{language === 'ar' ? 'وكلاء الشحن، وسطاء الجمارك، وشركات الشحن.' : 'Freight forwarders, customs brokers, and shipping companies.'}</p>
                </div>

                <div className={`mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="font-black mb-2">{language === 'ar' ? 'الميزات الرئيسية:' : 'Key features:'}</p>
                  <ul className={`list-disc ${language === 'ar' ? 'list-inside' : 'ml-6'} text-gray-700 space-y-1`}>
                    <li>{language === 'ar' ? 'تتبع متعدد الوسائط (جوي، بحري، بري)' : 'Multimodal tracking (air, sea, land)'}</li>
                    <li>{language === 'ar' ? 'الفواتير والوثائق المتوافقة مع ZATCA' : 'ZATCA-compliant billing and documentation'}</li>
                    <li>{language === 'ar' ? 'إدارة الحاويات/الوظائف' : 'Container/job management'}</li>
                  </ul>
                </div>

                <div className={`p-4 bg-green-50 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="font-black text-green-800">
                    {language === 'ar' ? '✅ التأثير:' : '✅ Impact:'}
                  </p>
                  <p className="text-gray-700">
                    {language === 'ar'
                      ? 'يقلل أخطاء إدخال البيانات، يدمج جميع معلومات الوظائف، ويحسن هوامش الربح من خلال تتبع جميع التكاليف والإيرادات في مكان واحد.'
                      : 'Cuts data entry errors, consolidates all job information, and improves profit margins by tracking all costs and revenues in one place.'
                    }
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* What Ties All Seven Apps Together */}
            <h2 id="what-ties-together" className={`font-black text-3xl text-[#000000] mt-12 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? 'ما الذي يربط التطبيقات السبعة معاً؟' : 'What Ties All Seven Apps Together'}
            </h2>

            <div className="mb-8">
              <img 
                src={whatTiesPath} 
                alt={language === 'ar' ? 'ما يربط التطبيقات السبعة معاً' : 'What ties all Seven Apps Together'} 
                className="w-full h-auto rounded-lg shadow-md"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <Card>
                <CardContent className="p-6">
                  <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <Settings className="w-8 h-8 text-primary" />
                    <h3 className={`font-black text-xl ${language === 'ar' ? 'text-right flex-1' : ''}`}>
                      {language === 'ar' ? 'تصميم يركز على السعودية أولاً' : 'Saudi-first design'}
                    </h3>
                  </div>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'مبني ليكون ثنائي اللغة (عربي/إنجليزي) وللامتثال للوائح المحلية مثل ZATCA.'
                      : 'Built to be bilingual (Arabic/English) and to comply with local regulations like ZATCA.'
                    }
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className="w-8 h-8 text-blue-600" />
                    <h3 className={`font-black text-xl ${language === 'ar' ? 'text-right flex-1' : ''}`}>
                      {language === 'ar' ? 'تكامل عميق مع Odoo' : 'Deep Odoo integration'}
                    </h3>
                  </div>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'يعمل كل تطبيق بسلاسة مع Odoo ERP أو يمكن دمجه مع أنظمة عملك الحالية.'
                      : 'Each app works seamlessly with Odoo ERP or can be integrated with your existing business systems.'
                    }
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <Settings className="w-8 h-8 text-green-600" />
                    <h3 className={`font-black text-xl ${language === 'ar' ? 'text-right flex-1' : ''}`}>
                      {language === 'ar' ? 'قابل للتكوين، وليس جامداً' : 'Configurable, not rigid'}
                    </h3>
                  </div>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'هذه التطبيقات هي أساسات يمكن تخصيصها لسير عملك الفريد.'
                      : 'These apps are foundations that can be customized to your unique workflow.'
                    }
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <BarChart3 className="w-8 h-8 text-orange-600" />
                    <h3 className={`font-black text-xl ${language === 'ar' ? 'text-right flex-1' : ''}`}>
                      {language === 'ar' ? 'وضوح تشغيلي' : 'Operational clarity'}
                    </h3>
                  </div>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'تستبدل جداول البيانات والسجلات اليدوية بلوحات معلومات وتذكيرات وتحليلات.'
                      : 'They replace spreadsheets and manual logs with dashboards, reminders, and analytics.'
                    }
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Why Choose Accurates */}
            <h2 id="why-accurates" className={`font-black text-3xl text-[#000000] mt-12 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? 'لماذا تختار Accurates؟' : 'Why Choose Accurates?'}
            </h2>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className={`p-4 bg-blue-50 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                <p className="font-black mb-2">{language === 'ar' ? '🇸🇦 خبرة محلية' : '🇸🇦 Local Expertise'}</p>
                <p className="text-gray-700">{language === 'ar' ? 'فريق مقره في السعودية يفهم تحديات المجال المحلي.' : 'A Saudi-based team that understands local domain challenges.'}</p>
              </div>

              <div className={`p-4 bg-purple-50 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                <p className="font-black mb-2">{language === 'ar' ? '✅ شريك معتمد' : '✅ Certified Partner'}</p>
                <p className="text-gray-700">{language === 'ar' ? 'شريك Odoo الفضي الرسمي.' : 'An official Odoo Silver Partner.'}</p>
              </div>

              <div className={`p-4 bg-green-50 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                <p className="font-black mb-2">{language === 'ar' ? '🏛️ مسجل حكومياً' : '🏛️ Government Registered'}</p>
                <p className="text-gray-700">{language === 'ar' ? 'مزود خدمة مسجل في Industry.sa.' : 'A registered service provider on Industry.sa.'}</p>
              </div>

              <div className={`p-4 bg-orange-50 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                <p className="font-black mb-2">{language === 'ar' ? '📚 خبرة مثبتة' : '📚 Proven Experience'}</p>
                <p className="text-gray-700">{language === 'ar' ? 'خبرة عميقة عبر التصنيع والخدمات اللوجستية والنفط والغاز والشركات الصغيرة والمتوسطة.' : 'Deep experience across manufacturing, logistics, oil & gas, and SMEs.'}</p>
              </div>
            </div>

            {/* Conclusion */}
            <h2 id="conclusion" className={`font-black text-3xl text-[#000000] mt-12 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? 'الخلاصة' : 'Conclusion'}
            </h2>

            <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar'
                ? 'هذه التطبيقات السبعة المخصصة ليست قوالب عامة - بل هي حلول مجربة ومصممة للشركات السعودية.'
                : 'These seven custom web applications are not generic templates—they are battle-tested solutions designed for Saudi businesses.'
              }
            </p>

            <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar'
                ? 'سواء كنت تقوم بتحسين الخدمات اللوجستية أو ضمان الامتثال للسلامة أو تبسيط الخدمات الداخلية، توفر Accurates حلولاً جاهزة للتكيف مع سير عملك الفريد والمساعدة في تحقيق كفاءة رؤية 2030.'
                : "Whether you're optimizing logistics, ensuring safety compliance, or streamlining internal services, Accurates provides solutions ready to adapt to your unique workflow and help achieve Vision 2030 efficiency."
              }
            </p>

            {/* CTA Section */}
            <div className="my-12 p-8 bg-gradient-to-r from-primary to-primary/80 rounded-lg text-white">
              <h3 className={`text-2xl font-black mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'هل أنت مستعد لتحويل عملياتك؟' : 'Ready to Transform Your Operations?'}
              </h3>
              <p className={`text-lg mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'استكشف مجموعة التطبيقات المخصصة الكاملة واكتشف كيف يمكن لـ Accurates بناء الحل المثالي لعملك.'
                  : 'Explore our full range of custom applications and discover how Accurates can build the perfect solution for your business.'
                }
              </p>
              <div className={`flex gap-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <Link href={language === 'ar' ? "/ar/custom-web-apps" : "/custom-web-apps"}>
                  <Button variant="secondary" size="lg" className="font-bold">
                    {language === 'ar' ? 'عرض جميع التطبيقات المخصصة' : 'View All Custom Apps'}
                  </Button>
                </Link>
                <Link href={language === 'ar' ? "/ar/contact" : "/contact"}>
                  <Button variant="outline" size="lg" className="font-bold bg-white text-primary hover:bg-gray-100">
                    {language === 'ar' ? 'اتصل بنا' : 'Contact Us'}
                  </Button>
                </Link>
              </div>
            </div>
            
          </div>
        </div>
      </section>
      </main>
    </>
  );
}

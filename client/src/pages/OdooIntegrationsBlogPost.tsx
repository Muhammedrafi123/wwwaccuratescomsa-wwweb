import { useState } from "react";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  Check,
  ShoppingCart,
  Truck,
  BarChart3,
  MapPin,
  FileText,
  Zap,
  Package
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// Import new images
import odooIntegrationCyclePath from "@assets/Odoo Integration Cycle_1758489950339.png";
import coreSystemFoundationsPath from "@assets/Odoo Integrations - Core System Foundations_1758489950340.png";
import odooIntegrationsListPath from "@assets/Odoo Integrations List_1758489990381.png";
import odooIntegrationsBannerPath from "@assets/14 Real-World Odoo Integrations That Make Business Smoother_1758490519341.png";

export default function OdooIntegrationsBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  const currentUrl = typeof window !== 'undefined' ? `https://accurates.com.sa${window.location.pathname}` : 'https://accurates.com.sa/blog/odoo-integrations-accurates';
  const blogTitle = language === 'ar' 
    ? "14 تكاملات أودو حقيقية تجعل الأعمال أكثر سلاسة" 
    : "14 Real-World Odoo Integrations That Make Business Smoother";
  
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy link:', error);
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
          ? "14 تكاملات أودو حقيقية تجعل الأعمال أكثر سلاسة"
          : "14 Real-World Odoo Integrations That Make Business Smoother"
        }
        description={language === 'ar'
          ? "شاهد 14 تكامل أودو عملي تم تنفيذه بواسطة Accurates، شريك أودو الرسمي. من WooCommerce وAriba إلى GLS وTookan وGPS وEDI وPrintNode والمزيد."
          : "See 14 practical Odoo integrations delivered by Accurates, an Official Odoo Partner. From WooCommerce and Aramco Ariba to GLS, Tookan, GPS, EDI, PrintNode, and more."
        }
        keywords={language === 'ar'
          ? [
              "تكاملات أودو",
              "شريك أودو الرسمي",
              "تكامل WooCommerce أودو",
              "تكامل Ariba أودو",
              "تكامل GLS أودو",
              "تكامل GPS أودو",
              "تكامل EDI أودو",
              "PrintNode أودو",
              "Google Drive أودو",
              "Tookan أودو",
              "أنظمة الإدارة الدقيقة"
            ]
          : [
              "Odoo integrations", 
              "Official Odoo Partner", 
              "WooCommerce Odoo integration", 
              "Ariba Odoo integration", 
              "GLS Odoo integration", 
              "GPS Odoo integration", 
              "EDI Odoo integration", 
              "PrintNode Odoo",
              "Google Drive Odoo",
              "Tookan Odoo",
              "Accurate Management Systems"
            ]
        }
        ogType="article"
        alternateLanguages={[
          {
            hrefLang: "en",
            href: "https://accurates.com.sa/blog/odoo-integrations-accurates"
          },
          {
            hrefLang: "ar",
            href: "https://accurates.com.sa/ar/blog/odoo-integrations-accurates"
          },
          {
            hrefLang: "x-default",
            href: "https://accurates.com.sa/blog/odoo-integrations-accurates"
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
              ? "14 تكاملات أودو حقيقية تجعل الأعمال أكثر سلاسة (من Accurates، شريك أودو الرسمي)"
              : "14 Real-World Odoo Integrations That Make Business Smoother (By Accurates, Official Odoo Partner)",
            "description": language === 'ar'
              ? "شاهد 14 تكامل أودو عملي تم تنفيذه بواسطة Accurates، شريك أودو الرسمي. من WooCommerce وAriba إلى GLS وTookan وGPS وEDI وPrintNode والمزيد."
              : "See 14 practical Odoo integrations delivered by Accurates, an Official Odoo Partner. From WooCommerce and Aramco Ariba to GLS, Tookan, GPS, EDI, PrintNode, and more.",
            "image": "/attached_assets/odoo-integrations-accurates.jpg",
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
            "datePublished": "2025-09-21",
            "dateModified": "2025-09-21",
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://accurates.com.sa/blog/odoo-integrations-accurates"
            },
            "articleSection": language === 'ar' ? "تكاملات أودو" : "Odoo Integrations",
            "keywords": language === 'ar'
              ? "تكاملات أودو, شريك أودو الرسمي, تكامل WooCommerce أودو, تكامل Ariba أودو"
              : "Odoo integrations, Official Odoo Partner, WooCommerce Odoo integration, Ariba Odoo integration"
          })
        }}
      />
      
      <main className="pb-8" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        {/* Hero Section */}
        {/* Banner */}
        <section className="relative bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white py-20">
          <div className="absolute inset-0 z-0">
            <img 
              src={odooIntegrationsBannerPath} 
              alt={language === 'ar' ? '14 تكاملات أودو حقيقية' : '14 Real-World Odoo Integrations'}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/30 to-black/10"></div>
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-6xl mx-auto">
              <Link href={language === 'ar' ? "/ar/blog" : "/blog"}>
                <Button variant="secondary" className="mb-4 rounded-full" size="sm">
                  {language === 'ar' ? (
                    <>العودة إلى المدونة <ArrowLeft className="h-4 w-4 ml-2 rotate-180" /></>
                  ) : (
                    <><ArrowLeft className="h-4 w-4 mr-2" /> Back to Blog</>
                  )}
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
                  {language === 'ar' ? 'تكاملات أودو' : 'Odoo Integrations'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '21 سبتمبر 2025' : 'September 21, 2025'}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '15 دقيقة قراءة' : '15 min read'}</span>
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
                  ? '14 تكاملات أودو حقيقية تجعل الأعمال أكثر سلاسة'
                  : '14 Real-World Odoo Integrations That Make Business Smoother'
                }
              </h1>
              
              <p className={`text-xl text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "شاهد 14 تكامل أودو عملي تم تنفيذه بواسطة Accurates، شريك أودو الرسمي. من WooCommerce وAriba إلى GLS وTookan وGPS وEDI وPrintNode والمزيد."
                  : "See 14 practical Odoo integrations delivered by Accurates, an Official Odoo Partner. From WooCommerce and Aramco Ariba to GLS, Tookan, GPS, EDI, PrintNode, and more."
                }
              </p>
              
              {/* Author Info */}
              <div className={`flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-gray-500" />
                </div>
                <div className={language === 'ar' ? 'text-right' : ''}>
                  <h3 className="font-black text-lg">
                    {language === 'ar' ? 'شيهاس سوباير كوتي' : 'Shihas Subairkutty'}
                  </h3>
                  <p className="text-gray-600 text-sm mb-1">
                    {language === 'ar' 
                      ? 'خبير أودو التقني والوظيفي'
                      : 'Odoo Techno-Functional Expert'
                    }
                  </p>
                  <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <a href="https://www.linkedin.com/in/shihas-subairkutty-a86b2a7b/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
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
              
              <div className={`flex mb-6 ${language === 'ar' ? 'justify-end' : 'justify-start'}`}>
                <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-4 py-2 rounded-lg inline-flex items-center">
                  <span className={`font-black ${language === 'ar' ? 'ml-1' : 'mr-1'}`}>
                    {language === 'ar' ? 'شريك أودو' : 'Official Odoo'}
                  </span>
                  <span className="font-black text-xl mx-1">
                    {language === 'ar' ? 'رسمي' : 'Partner'}
                  </span>
                </div>
              </div>

              {/* TL;DR Section */}
              <Alert className="mb-8 border-primary/20 bg-primary/5">
                <AlertDescription className={`text-base ${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className="font-black text-lg mb-4 text-primary">
                    {language === 'ar' ? 'الملخص السريع' : 'TL;DR'}
                  </h3>
                  <ul className={`space-y-2 mb-4 ${language === 'ar' ? 'text-right mr-4' : 'ml-4'}`}>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>
                        {language === 'ar' 
                          ? 'أنظمة متعددة (WooCommerce، GPS، EDI، GLS) تتزامن تلقائياً مع أودو'
                          : 'Multiple systems (WooCommerce, GPS, EDI, GLS) automatically sync with Odoo'
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>
                        {language === 'ar' 
                          ? 'انتقال البيانات المباشر يقضي على النسخ واللصق اليدوي'
                          : 'Real-time data flow eliminates manual copy-paste work'
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>
                        {language === 'ar' 
                          ? 'الطلبات والمخزون والشحن والفوترة تبقى متزامنة عبر جميع المنصات'
                          : 'Orders, inventory, shipping, and invoicing stay synchronized across all platforms'
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>
                        {language === 'ar' 
                          ? 'تتبع مباشر وإعداد تقارير شاملة من مكان واحد'
                          : 'Live tracking and comprehensive reporting from one central location'
                        }
                      </span>
                    </li>
                  </ul>
                  
                  {/* Benefits Badges */}
                  <div className={`flex flex-wrap gap-2 mb-4 ${language === 'ar' ? 'justify-end' : ''}`}>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      {language === 'ar' ? 'عمل يدوي أقل' : 'Less Manual Work'}
                    </Badge>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                      {language === 'ar' ? 'دورة طلبات أسرع' : 'Faster Order Cycle'}
                    </Badge>
                    <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                      {language === 'ar' ? 'أخطاء أقل' : 'Fewer Errors'}
                    </Badge>
                    <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                      {language === 'ar' ? 'رؤية مباشرة' : 'Real-time Visibility'}
                    </Badge>
                  </div>

                  {/* Who is this for? */}
                  <div className={`${language === 'ar' ? 'text-right' : ''}`}>
                    <p className="font-semibold text-sm mb-2 text-gray-700">
                      {language === 'ar' ? 'لمن هذا؟' : 'Who is this for?'}
                    </p>
                    <div className={`flex flex-wrap gap-2 ${language === 'ar' ? 'justify-end' : ''}`}>
                      <Badge variant="secondary" className="bg-gray-100 text-gray-700">
                        {language === 'ar' ? 'العمليات' : 'Operations'}
                      </Badge>
                      <Badge variant="secondary" className="bg-gray-100 text-gray-700">
                        {language === 'ar' ? 'المالية' : 'Finance'}
                      </Badge>
                      <Badge variant="secondary" className="bg-gray-100 text-gray-700">
                        {language === 'ar' ? 'المستودعات' : 'Warehouse'}
                      </Badge>
                      <Badge variant="secondary" className="bg-gray-100 text-gray-700">
                        {language === 'ar' ? 'تكنولوجيا المعلومات' : 'IT Teams'}
                      </Badge>
                    </div>
                  </div>
                </AlertDescription>
              </Alert>
              
              {/* Table of Contents */}
              <Card className="mb-8">
                <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className="font-black text-lg mb-4">
                    {language === 'ar' ? 'جدول المحتويات' : 'Table of Contents'}
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#what-good-integration-looks-like" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'كيف يبدو التكامل الجيد' : 'What Good Integration Looks Like'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#integrations" className="hover:text-primary transition-colors">
                        {language === 'ar' ? '14 تكامل أودو حقيقي' : '14 Real-World Integrations'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#security-reliability" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'الأمان والموثوقية والنمو' : 'Security, Reliability, and Growth'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#kpis" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'مؤشرات الأداء الرئيسية' : 'The KPIs Our Clients Track'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#ready-to-connect" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'جاهز لربط نظامك بأودو' : 'Ready To Connect Your Stack To Odoo'}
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
            <div className={`max-w-5xl mx-auto prose prose-lg prose-h2:mt-8 prose-h2:mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
              
              <div className="mb-8">
                <p className="text-lg text-gray-700 leading-relaxed">
                  {language === 'ar'
                    ? "العمليات الحديثة تعتمد على أدوات متعددة. التجارة الإلكترونية والبريد السريع وGPS وبوابات الموردين والملفات السحابية جميعها تحتاج للعمل بتناغم. القيمة الحقيقية تأتي عندما تتبادل هذه الأنظمة البيانات بصمت، حتى لا يحتاج فريقك للنسخ واللصق أو البحث عن تحديثات الحالة."
                    : "Modern operations run on many tools. E-commerce, couriers, GPS, vendor portals, and cloud files all need to work in sync. The real value arrives when these systems quietly share data, so your team does not copy and paste or chase status updates."
                  }
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {language === 'ar'
                    ? "كشريك أودو رسمي، تربط Accurates أودو بالبرامج التي تستخدمها بالفعل. أدناه دليل عملي للتكاملات التي نقدمها، وسبب أهميتها، وما يختبره فريقك بمجرد تشغيلها."
                    : "As an Official Odoo Partner, Accurates connects Odoo to the software you already use. Below is a practical guide to the integrations we deliver, why they matter, and what your team experiences once they are live."
                  }
                </p>
              </div>

              <h2 id="what-good-integration-looks-like" className="font-black text-[#000000]">
                {language === 'ar' ? 'كيف يبدو التكامل الجيد' : 'What Good Integration Looks Like'}
              </h2>
              
              <div className="mb-8">
                <p className="mb-4">
                  {language === 'ar'
                    ? "نقرات أقل وأخطاء أقل. الطلبات والفواتير والتسليم والجداول الزمنية تتدفق تلقائياً."
                    : "Fewer clicks and fewer errors. Orders, invoices, deliveries, and timesheets flow automatically."
                  }
                </p>
                <p className="mb-4">
                  {language === 'ar'
                    ? "حالة مباشرة في مكان واحد. الفرق ترى الحقيقة في أودو دون الحاجة للاتصال أو إرسال رسائل للحصول على التحديثات."
                    : "Live status in one place. Teams see the truth in Odoo without calling or messaging for updates."
                  }
                </p>
                <p className="mb-4">
                  {language === 'ar'
                    ? "عمليتك أولاً. نحن نخطط ما يحدث في عملك، ثم نربط الأنظمة لتناسب هذا التدفق."
                    : "Your process first. We map what happens in your business, then we connect systems to fit that flow."
                  }
                </p>
                <p className="mb-4">
                  {language === 'ar'
                    ? "استرداد واضح. السجلات وإعادة المحاولة تساعد العمليات على الاستمرار إذا تعطل API."
                    : "Clear recovery. Logs and retries help operations keep moving if an API blips."
                  }
                </p>
                <p className="font-semibold">
                  {language === 'ar'
                    ? "كيف نقدم الخدمة: رسم العمليات، رسم المجالات، إعداد الموصل والاختبار، تجربة مع بيانات حقيقية، التدريب، والدعم المستمر."
                    : "How we deliver: Process mapping, field mapping, connector setup and testing, pilot with real data, training, and ongoing support."
                  }
                </p>
                
                {/* Odoo Integration Cycle Image */}
                <div className="my-8">
                  <img 
                    src={odooIntegrationCyclePath} 
                    alt={language === 'ar' ? 'دورة تكامل أودو' : 'Odoo Integration Cycle'}
                    className="w-full h-auto rounded-lg shadow-md"
                  />
                </div>
              </div>

              <h2 id="integrations" className="font-black text-[#000000]">
                {language === 'ar' ? '14 تكامل أودو حقيقي' : '14 Real-World Odoo Integrations'}
              </h2>

              {/* Integration Overview */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <h3 className={`font-black text-lg mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'نظرة عامة على الفئات' : 'Categories Overview'}
                  </h3>
                  <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    <div className="flex items-center gap-2">
                      <ShoppingCart className="w-5 h-5 text-blue-600" />
                      <div>
                        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 mb-1">
                          {language === 'ar' ? 'التجارة الإلكترونية' : 'E-commerce'}
                        </Badge>
                        <p className="text-sm text-gray-600">
                          {language === 'ar' ? '3 تكاملات' : '3 integrations'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Truck className="w-5 h-5 text-green-600" />
                      <div>
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 mb-1">
                          {language === 'ar' ? 'اللوجستيات' : 'Logistics'}
                        </Badge>
                        <p className="text-sm text-gray-600">
                          {language === 'ar' ? '4 تكاملات' : '4 integrations'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-orange-600" />
                      <div>
                        <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200 mb-1">
                          {language === 'ar' ? 'التتبع' : 'Tracking'}
                        </Badge>
                        <p className="text-sm text-gray-600">
                          {language === 'ar' ? '2 تكاملات' : '2 integrations'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-purple-600" />
                      <div>
                        <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200 mb-1">
                          {language === 'ar' ? 'المستندات' : 'Documents'}
                        </Badge>
                        <p className="text-sm text-gray-600">
                          {language === 'ar' ? '5 تكاملات' : '5 integrations'}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 1. Aramco Ariba Integration */}
              <div className="mb-8 p-6 bg-gray-50 rounded-lg border">
                <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className={`flex items-center gap-2 mb-1 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <h3 id="aramco-ariba" className="font-black text-[#000000] text-xl">
                        {language === 'ar' ? '1. تكامل Aramco Ariba' : '1. Aramco Ariba Integration'}
                      </h3>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {language === 'ar' ? 'مؤسسي' : 'Enterprise'}
                      </Badge>
                    </div>
                    <div className={`flex gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'اتجاهين' : 'Two-way'}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'فوري' : 'Real-time'}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <p className="font-semibold text-primary mb-2">
                  {language === 'ar' ? 'الفائدة الرئيسية: شراء وفوترة أسرع مع أخطاء أقل.' : 'Headline benefit: Faster procurement and invoicing with fewer mismatches.'}
                </p>
                <p className="mb-2">
                  {language === 'ar' ? 'ما يفعله:' : 'What it does:'}
                </p>
                <ul className="mb-4">
                  <li>{language === 'ar' ? 'يسحب أوامر الشراء من Ariba إلى أودو مع البنود والأسعار والضرائب.' : 'Pulls purchase orders from Ariba into Odoo with lines, prices, and tax.'}</li>
                  <li>{language === 'ar' ? 'يرسل تأكيدات الطلبات وإشعارات الشحن والفواتير إلى Ariba.' : 'Sends order confirmations, ship notices, and invoices back to Ariba.'}</li>
                  <li>{language === 'ar' ? 'يحافظ على مزامنة المستندات للمراجعة وحل النزاعات.' : 'Keeps documents synchronized for audit and dispute resolution.'}</li>
                </ul>
                <p>
                  <strong>{language === 'ar' ? 'يومياً: ' : 'Day to day: '}</strong>
                  {language === 'ar' 
                    ? 'المشتريات ترى أوامر الشراء الجديدة في أودو بالفعل. المالية تنشر الفواتير في أودو، وAriba يستقبلها تلقائياً.'
                    : 'Procurement sees new POs already in Odoo. Finance posts invoices in Odoo, Ariba receives them automatically.'
                  }
                </p>
              </div>

              {/* 2. WooCommerce Integration */}
              <div className="mb-8 p-6 bg-gray-50 rounded-lg border">
                <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <ShoppingCart className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className={`flex items-center gap-2 mb-1 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <h3 id="woocommerce" className="font-black text-[#000000] text-xl">
                        {language === 'ar' ? '2. تكامل WooCommerce' : '2. WooCommerce Integration'}
                      </h3>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {language === 'ar' ? 'التجارة الإلكترونية' : 'E-commerce'}
                      </Badge>
                    </div>
                    <div className={`flex gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'اتجاهين' : 'Two-way'}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'تلقائي' : 'Automated'}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <p className="font-semibold text-primary mb-2">
                  {language === 'ar' ? 'الفائدة الرئيسية: الطلبات الإلكترونية تصل إلى أودو فوراً، والمخزون يبقى صحيحاً في كل مكان.' : 'Headline benefit: Online orders arrive in Odoo instantly, and stock stays correct everywhere.'}
                </p>
                <p className="mb-2">
                  {language === 'ar' ? 'ما يفعله:' : 'What it does:'}
                </p>
                <ul className="mb-4">
                  <li>{language === 'ar' ? 'يزامن المنتجات والمخزون، اتجاه واحد أو اتجاهين حسب تفضيلك.' : 'Syncs products and inventory, one way or two way as you prefer.'}</li>
                  <li>{language === 'ar' ? 'يستورد الطلبات مع الضرائب والكوبونات والشحن وبيانات العملاء.' : 'Imports orders with taxes, coupons, shipping, and customer data.'}</li>
                  <li>{language === 'ar' ? 'يدفع حالة التنفيذ والتتبع إلى العملاء.' : 'Pushes fulfillment status and tracking back to customers.'}</li>
                </ul>
                <p>
                  <strong>{language === 'ar' ? 'يومياً: ' : 'Day to day: '}</strong>
                  {language === 'ar' 
                    ? 'عميل يشتري منتجين على موقعك. يظهر أمر مبيعات أودو. عندما تشحن، WooCommerce يظهر "تم الشحن" مع التتبع.'
                    : 'A customer buys two SKUs on your site. An Odoo Sales Order appears. When you ship, WooCommerce shows "Shipped" with tracking.'
                  }
                </p>
              </div>
              

              {/* 3. Custom E-commerce Platforms */}
              <div className="mb-8 p-6 bg-gray-50 rounded-lg border">
                <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Zap className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <div className={`flex items-center gap-2 mb-1 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <h3 id="custom-ecommerce" className="font-black text-[#000000] text-xl">
                        {language === 'ar' ? '3. منصات التجارة الإلكترونية المخصصة' : '3. Custom E-commerce Platforms'}
                      </h3>
                      <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                        {language === 'ar' ? 'مخصص' : 'Custom'}
                      </Badge>
                    </div>
                    <div className={`flex gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'API' : 'API'}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'مرن' : 'Flexible'}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <p className="font-semibold text-primary mb-2">
                  {language === 'ar' ? 'الفائدة الرئيسية: احتفظ بواجهة متجرك الفريدة وأضف أودو كمكتب خلفي قوي.' : 'Headline benefit: Keep your unique storefront and add Odoo as a strong back office.'}
                </p>
                <p className="mb-2">
                  {language === 'ar' ? 'ما يفعله:' : 'What it does:'}
                </p>
                <ul className="mb-4">
                  <li>{language === 'ar' ? 'نقاط نهاية مخصصة للمنتجات والتسعير والتوفر والطلبات والإلغاءات والإرجاع.' : 'Tailored endpoints for products, pricing, availability, orders, cancellations, and returns.'}</li>
                  <li>{language === 'ar' ? 'مصادقة قوية وتحكم في السرعة وسجلات الأخطاء للموثوقية.' : 'Robust authentication, throttling, and error logs for reliability.'}</li>
                </ul>
                <p>
                  <strong>{language === 'ar' ? 'يومياً: ' : 'Day to day: '}</strong>
                  {language === 'ar' 
                    ? 'موقعك المخصص يبقى دون تغيير. أودو يصبح مصدر الحقيقة للمخزون والطلبات والفوترة.'
                    : 'Your custom site stays unchanged. Odoo becomes the source of truth for stock, orders, and invoicing.'
                  }
                </p>
              </div>
              

              {/* 4. Custom Mobile Apps */}
              <div className="mb-8 p-6 bg-gray-50 rounded-lg border">
                <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Package className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className={`flex items-center gap-2 mb-1 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <h3 id="custom-mobile-apps" className="font-black text-[#000000] text-xl">
                        {language === 'ar' ? '4. تطبيقات الجوال المخصصة' : '4. Custom Mobile Apps'}
                      </h3>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        {language === 'ar' ? 'ميداني' : 'Field'}
                      </Badge>
                    </div>
                    <div className={`flex gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'فوري' : 'Real-time'}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'أوفلاين' : 'Offline'}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <p className="font-semibold text-primary mb-2">
                  {language === 'ar' ? 'الفائدة الرئيسية: عمليات ميدانية في الوقت الفعلي مع بيانات نظيفة في أودو.' : 'Headline benefit: Real-time field operations with clean data in Odoo.'}
                </p>
                <p className="mb-2">
                  {language === 'ar' ? 'ما يفعله:' : 'What it does:'}
                </p>
                <ul className="mb-4">
                  <li>{language === 'ar' ? 'واجهات برمجة تطبيقات آمنة للعملاء والعروض والمهام والموافقات والمخزون.' : 'Secure APIs for customers, quotations, tasks, approvals, and inventory.'}</li>
                  <li>{language === 'ar' ? 'مزامنة أونلاين وأوفلاين مع معالجة التعارضات للشبكات الضعيفة.' : 'Online and offline sync with conflict handling for weak networks.'}</li>
                </ul>
                <p>
                  <strong>{language === 'ar' ? 'يومياً: ' : 'Day to day: '}</strong>
                  {language === 'ar' 
                    ? 'مهندس ميداني ينهي مهمة في التطبيق. أودو يسجل الجداول الزمنية والقطع المستخدمة ويطلق الفوترة تلقائياً.'
                    : 'A field engineer closes a job in the app. Odoo records timesheets, parts used, and triggers invoicing automatically.'
                  }
                </p>
              </div>
              

              {/* 5. Timesheet Apps */}
              <div className="mb-8 p-6 bg-gray-50 rounded-lg border">
                <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className={`flex items-center gap-2 mb-1 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <h3 id="timesheet-apps" className="font-black text-[#000000] text-xl">
                        {language === 'ar' ? '5. تطبيقات الجداول الزمنية' : '5. Timesheet Apps'}
                      </h3>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {language === 'ar' ? 'الوقت' : 'Time'}
                      </Badge>
                    </div>
                    <div className={`flex gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'تتبع' : 'Tracking'}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'فوترة' : 'Billing'}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <p className="font-semibold text-primary mb-2">
                  {language === 'ar' ? 'الفائدة الرئيسية: تكلفة مشروع دقيقة وفوترة أسرع.' : 'Headline benefit: Accurate project costing and faster billing.'}
                </p>
                <p className="mb-2">
                  {language === 'ar' ? 'ما يفعله:' : 'What it does:'}
                </p>
                <ul className="mb-4">
                  <li>{language === 'ar' ? 'يستورد إدخالات الوقت المعتمدة إلى جداول أودو الزمنية والمشاريع.' : 'Imports approved time entries into Odoo Timesheets and Projects.'}</li>
                  <li>{language === 'ar' ? 'يربط بحسابات التحليل لتتبع الهامش ودعم كشوف المرتبات.' : 'Links to Analytic Accounts for margin tracking and payroll support.'}</li>
                </ul>
                <p>
                  <strong>{language === 'ar' ? 'يومياً: ' : 'Day to day: '}</strong>
                  {language === 'ar' 
                    ? 'الفرق تسجل الوقت في متتبع مألوف، مديرو المشاريع يرون الميزانيات والربحية في أودو.'
                    : 'Teams log time in a familiar tracker, project managers see budgets and profitability in Odoo.'
                  }
                </p>
              </div>
              

              {/* 6. Custom GPS Integration */}
              <div className="mb-8 p-6 bg-gray-50 rounded-lg border">
                <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <div className={`flex items-center gap-2 mb-1 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <h3 id="custom-gps" className="font-black text-[#000000] text-xl">
                        {language === 'ar' ? '6. تكامل GPS مخصص' : '6. Custom GPS Integration'}
                      </h3>
                      <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                        {language === 'ar' ? 'تتبع' : 'Tracking'}
                      </Badge>
                    </div>
                    <div className={`flex gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'فوري' : 'Real-time'}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'أسطول' : 'Fleet'}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <p className="font-semibold text-primary mb-2">
                  {language === 'ar' ? 'الفائدة الرئيسية: إرسال أفضل ومكالمات أقل "أين طلبي".' : 'Headline benefit: Better dispatching and fewer "where is my order" calls.'}
                </p>
                <p className="mb-2">
                  {language === 'ar' ? 'ما يفعله:' : 'What it does:'}
                </p>
                <ul className="mb-4">
                  <li>{language === 'ar' ? 'يبتلع إشارات GPS وأحداث الأجهزة من مزودك المفضل.' : 'Ingests GPS pings and device events from your provider of choice.'}</li>
                  <li>{language === 'ar' ? 'يحدث أسطول أودو وأوامر التسليم بالمواقع والتوقيتات المتوقعة وحالة المسار.' : 'Updates Odoo Fleet and Delivery Orders with positions, ETAs, and route status.'}</li>
                </ul>
                <p>
                  <strong>{language === 'ar' ? 'يومياً: ' : 'Day to day: '}</strong>
                  {language === 'ar' 
                    ? 'الإرسال يراقب المركبات تتحرك على خريطة في أودو. العملاء يحصلون على توقيتات موثوقة.'
                    : 'Dispatch watches vehicles move on a map in Odoo. Customers get reliable ETAs.'
                  }
                </p>
              </div>
              

              {/* 7. Afaqi GPS Integration */}
              <div className="mb-8 p-6 bg-gray-50 rounded-lg border">
                <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className={`flex items-center gap-2 mb-1 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <h3 id="afaqi-gps" className="font-black text-[#000000] text-xl">
                        {language === 'ar' ? '7. تكامل Afaqi GPS' : '7. Afaqi GPS Integration'}
                      </h3>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        {language === 'ar' ? 'Afaqi' : 'Afaqi'}
                      </Badge>
                    </div>
                    <div className={`flex gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'مركبات' : 'Vehicles'}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'تنبيهات' : 'Alerts'}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <p className="font-semibold text-primary mb-2">
                  {language === 'ar' ? 'الفائدة الرئيسية: رؤية أسطول تربط فعلاً بالطلبات ومستويات الخدمة.' : 'Headline benefit: Fleet visibility that actually ties to orders and SLAs.'}
                </p>
                <p className="mb-2">
                  {language === 'ar' ? 'ما يفعله:' : 'What it does:'}
                </p>
                <ul className="mb-4">
                  <li>{language === 'ar' ? 'يسحب موقع المركبة والإشعال والسرعة والتنبيهات من Afaqi.' : 'Pulls vehicle location, ignition, speed, and alerts from Afaqi.'}</li>
                  <li>{language === 'ar' ? 'يربط الرحلات بأوامر التسليم أو مهام الخدمة في أودو للتتبع الكامل.' : 'Links trips to Odoo Delivery Orders or Service Tasks for full traceability.'}</li>
                </ul>
                <p>
                  <strong>{language === 'ar' ? 'يومياً: ' : 'Day to day: '}</strong>
                  {language === 'ar' 
                    ? 'سائق يبدأ مساراً. أودو يظهر "خارج للتسليم" والتقدم يظهر دون مكالمات أو تحديثات يدوية.'
                    : 'A driver starts a route. Odoo shows "Out for delivery" and progress appears without calls or manual updates.'
                  }
                </p>
              </div>
              

              {/* 8. Babelway EDI Integration */}
              <div className="mb-8 p-6 bg-gray-50 rounded-lg border">
                <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <div className={`flex items-center gap-2 mb-1 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <h3 id="babelway-edi" className="font-black text-[#000000] text-xl">
                        {language === 'ar' ? '8. تكامل Babelway EDI' : '8. Babelway EDI Integration'}
                      </h3>
                      <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                        {language === 'ar' ? 'EDI' : 'EDI'}
                      </Badge>
                    </div>
                    <div className={`flex gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'مؤسسية' : 'Enterprise'}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'تلقائي' : 'Automated'}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <p className="font-semibold text-primary mb-2">
                  {language === 'ar' ? 'الفائدة الرئيسية: تلبية متطلبات EDI المؤسسية دون ملفات يدوية.' : 'Headline benefit: Meet enterprise EDI requirements without manual files.'}
                </p>
                <p className="mb-2">
                  {language === 'ar' ? 'ما يفعله:' : 'What it does:'}
                </p>
                <ul className="mb-4">
                  <li>{language === 'ar' ? 'يترجم بين أودو وصيغ EDI مثل EDIFACT أو X12.' : 'Translates between Odoo and EDI formats like EDIFACT or X12.'}</li>
                  <li>{language === 'ar' ? 'يدير الإقرارات وإعادة المحاولة وتنبيهات الأخطاء للاستقرار.' : 'Manages acknowledgments, retries, and error alerts for stability.'}</li>
                </ul>
                <p>
                  <strong>{language === 'ar' ? 'يومياً: ' : 'Day to day: '}</strong>
                  {language === 'ar' 
                    ? 'أمر شراء EDI للعميل يصبح أمر مبيعات أودو. لاحقاً، ASN والفاتورة تتدفق إلى Babelway تلقائياً.'
                    : 'A customer EDI PO becomes an Odoo Sales Order. Later, ASN and Invoice flow back through Babelway automatically.'
                  }
                </p>
              </div>
              

              {/* 9. GLS Courier Integration */}
              <div className="mb-8 p-6 bg-gray-50 rounded-lg border">
                <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Truck className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <div className={`flex items-center gap-2 mb-1 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <h3 id="gls-courier" className="font-black text-[#000000] text-xl">
                        {language === 'ar' ? '9. تكامل GLS Courier' : '9. GLS Courier Integration'}
                      </h3>
                      <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                        {language === 'ar' ? 'شحن' : 'Shipping'}
                      </Badge>
                    </div>
                    <div className={`flex gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'ملصقات' : 'Labels'}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'تتبع' : 'Tracking'}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <p className="font-semibold text-primary mb-2">
                  {language === 'ar' ? 'الفائدة الرئيسية: تعبئة أسرع وأخطاء عناوين أقل وعملاء أسعد.' : 'Headline benefit: Faster packing, fewer address errors, happier customers.'}
                </p>
                <p className="mb-2">
                  {language === 'ar' ? 'ما يفعله:' : 'What it does:'}
                </p>
                <ul className="mb-4">
                  <li>{language === 'ar' ? 'ينشئ شحنات GLS من انتقاءات أودو وينتج الملصقات.' : 'Creates GLS shipments from Odoo pickings and generates labels.'}</li>
                  <li>{language === 'ar' ? 'يكتب أرقام التتبع إلى الطلب ويسترجع حالة التسليم.' : 'Writes tracking numbers back to the order and retrieves delivery status.'}</li>
                </ul>
                <p>
                  <strong>{language === 'ar' ? 'يومياً: ' : 'Day to day: '}</strong>
                  {language === 'ar' 
                    ? 'المستودع يتحقق من انتقاء. ملصق يطبع. التتبع يشارك مع العميل وفريق الدعم.'
                    : 'Warehouse validates a picking. A label prints. Tracking is shared with the customer and support team.'
                  }
                </p>
              </div>
              

              {/* 10. Dynamic ZPL Label Generation */}
              <div className="mb-8 p-6 bg-gray-50 rounded-lg border">
                <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <Package className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div className="flex-1">
                    <div className={`flex items-center gap-2 mb-1 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <h3 id="zpl-labels" className="font-black text-[#000000] text-xl">
                        {language === 'ar' ? '10. إنتاج ملصقات ZPL الديناميكية' : '10. Dynamic ZPL Label Generation'}
                      </h3>
                      <Badge variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-200">
                        {language === 'ar' ? 'ZPL' : 'ZPL'}
                      </Badge>
                    </div>
                    <div className={`flex gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'ملصقات' : 'Labels'}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'باركود' : 'Barcode'}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <p className="font-semibold text-primary mb-2">
                  {language === 'ar' ? 'الفائدة الرئيسية: ملصقات عالية السرعة غنية بالباركود للخطوط المزدحمة والمسح الدقيق.' : 'Headline benefit: High-speed, barcode-rich labels for busy lines and accurate scans.'}
                </p>
                <p className="mb-2">
                  {language === 'ar' ? 'ما يفعله:' : 'What it does:'}
                </p>
                <ul className="mb-4">
                  <li>{language === 'ar' ? 'يبني ملصقات ZPL ببيانات أودو المباشرة مثل SKU والدفعة وSSCC والتواريخ.' : 'Builds ZPL labels with live Odoo data such as SKU, batch, SSCC, and dates.'}</li>
                  <li>{language === 'ar' ? 'يدعم معايير GS1 والتخطيطات المخصصة لكل محطة عمل.' : 'Supports GS1 standards and custom layouts per workstation.'}</li>
                </ul>
                <p>
                  <strong>{language === 'ar' ? 'يومياً: ' : 'Day to day: '}</strong>
                  {language === 'ar' 
                    ? 'الفرق تمسح وتتحقق وتطبع في تدفق واحد. لا تصدير أو تعديلات يدوية.'
                    : 'Teams scan, validate, and print in one flow. No exports or manual edits.'
                  }
                </p>
              </div>
              

              {/* 11. PrintNode Integration */}
              <div className="mb-8 p-6 bg-gray-50 rounded-lg border">
                <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <div className={`flex items-center gap-2 mb-1 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <h3 id="printnode" className="font-black text-[#000000] text-xl">
                        {language === 'ar' ? '11. تكامل PrintNode' : '11. PrintNode Integration'}
                      </h3>
                      <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">
                        {language === 'ar' ? 'طباعة' : 'Printing'}
                      </Badge>
                    </div>
                    <div className={`flex gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'مستندات' : 'Documents'}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'تلقائي' : 'Automatic'}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <p className="font-semibold text-primary mb-2">
                  {language === 'ar' ? 'الفائدة الرئيسية: المستندات تطبع في المكان الصحيح، في اللحظة الصحيحة.' : 'Headline benefit: Documents print at the right place, at the right moment.'}
                </p>
                <p className="mb-2">
                  {language === 'ar' ? 'ما يفعله:' : 'What it does:'}
                </p>
                <ul className="mb-4">
                  <li>{language === 'ar' ? 'يوجه قسائم الانتقاء والملصقات والفواتير إلى طابعات محددة بالقاعدة.' : 'Routes picking slips, labels, and invoices to specific printers by rule.'}</li>
                  <li>{language === 'ar' ? 'يعمل عبر الفروع والمتاجر المظلمة والفرق البعيدة.' : 'Works across branches, dark stores, and remote teams.'}</li>
                </ul>
                <p>
                  <strong>{language === 'ar' ? 'يومياً: ' : 'Day to day: '}</strong>
                  {language === 'ar' 
                    ? 'تأكيد تسليم في أودو. قسيمة التعبئة تظهر على طابعة طاولة التعبئة تلقائياً.'
                    : 'Confirm a delivery in Odoo. The pack slip appears on the packing table printer automatically.'
                  }
                </p>
              </div>
              

              {/* 12. Google Drive Integration */}
              <div className="mb-8 p-6 bg-gray-50 rounded-lg border">
                <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className={`flex items-center gap-2 mb-1 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <h3 id="google-drive" className="font-black text-[#000000] text-xl">
                        {language === 'ar' ? '12. تكامل Google Drive' : '12. Google Drive Integration'}
                      </h3>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {language === 'ar' ? 'تخزين' : 'Storage'}
                      </Badge>
                    </div>
                    <div className={`flex gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'مشاركة' : 'Sharing'}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'مزامنة' : 'Sync'}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <p className="font-semibold text-primary mb-2">
                  {language === 'ar' ? 'الفائدة الرئيسية: مشاركة سهلة مع مستخدمين غير أودو وتخزين أكثر أماناً.' : 'Headline benefit: Easy sharing with non-Odoo users and safer storage.'}
                </p>
                <p className="mb-2">
                  {language === 'ar' ? 'ما يفعله:' : 'What it does:'}
                </p>
                <ul className="mb-4">
                  <li>{language === 'ar' ? 'يزامن مرفقات أودو إلى مجلدات Drive منظمة مع أذونات.' : 'Syncs Odoo attachments to structured Drive folders with permissions.'}</li>
                  <li>{language === 'ar' ? 'يحتفظ بالروابط داخل أودو للوصول بنقرة واحدة.' : 'Keeps links inside Odoo for one-click access.'}</li>
                </ul>
                <p>
                  <strong>{language === 'ar' ? 'يومياً: ' : 'Day to day: '}</strong>
                  {language === 'ar' 
                    ? 'عرض أسعار موقع في أودو متاح بالفعل في مجلد Drive الصحيح للمبيعات والإدارة.'
                    : 'A signed quotation in Odoo is already available in the correct Drive folder for sales and management.'
                  }
                </p>
              </div>
              

              {/* 13. Dachser Freight Integration */}
              <div className="mb-8 p-6 bg-gray-50 rounded-lg border">
                <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <Truck className="w-5 h-5 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <div className={`flex items-center gap-2 mb-1 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <h3 id="dachser-freight" className="font-black text-[#000000] text-xl">
                        {language === 'ar' ? '13. تكامل Dachser Freight' : '13. Dachser Freight Integration'}
                      </h3>
                      <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                        {language === 'ar' ? 'شحن' : 'Freight'}
                      </Badge>
                    </div>
                    <div className={`flex gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'تصدير' : 'Export'}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'AWB' : 'AWB'}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <p className="font-semibold text-primary mb-2">
                  {language === 'ar' ? 'الفائدة الرئيسية: تدفقات تصدير سلسة مع تسليمات أقل.' : 'Headline benefit: Smooth export workflows with fewer handoffs.'}
                </p>
                <p className="mb-2">
                  {language === 'ar' ? 'ما يفعله:' : 'What it does:'}
                </p>
                <ul className="mb-4">
                  <li>{language === 'ar' ? 'يحجز شحنات Dachser من أودو ويعيد أرقام AWB أو PRO.' : 'Books Dachser shipments from Odoo and returns AWB or PRO numbers.'}</li>
                  <li>{language === 'ar' ? 'يدفع الأوزان والأبعاد ورموز HS ويسترجع تحديثات التتبع.' : 'Pushes weights, dimensions, HS codes, and retrieves tracking updates.'}</li>
                </ul>
                <p>
                  <strong>{language === 'ar' ? 'يومياً: ' : 'Day to day: '}</strong>
                  {language === 'ar' 
                    ? 'التصدير يؤكد تسليماً في أودو. حجز Dachser ينشأ والحالة تتدفق للتواصل مع العملاء.'
                    : 'Export confirms a delivery in Odoo. Dachser booking is created and status flows back for customer communication.'
                  }
                </p>
              </div>
              

              {/* 14. Tookan Last-Mile Integration */}
              <div className="mb-8 p-6 bg-gray-50 rounded-lg border">
                <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-teal-600" />
                  </div>
                  <div className="flex-1">
                    <div className={`flex items-center gap-2 mb-1 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <h3 id="tookan" className="font-black text-[#000000] text-xl">
                        {language === 'ar' ? '14. تكامل Tookan Last-Mile' : '14. Tookan Last-Mile Integration'}
                      </h3>
                      <Badge variant="outline" className="bg-teal-50 text-teal-700 border-teal-200">
                        {language === 'ar' ? 'ميل أخير' : 'Last-Mile'}
                      </Badge>
                    </div>
                    <div className={`flex gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'تسليم' : 'Delivery'}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {language === 'ar' ? 'تتبع' : 'Tracking'}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <p className="font-semibold text-primary mb-2">
                  {language === 'ar' ? 'الفائدة الرئيسية: رؤية واضحة من الإرسال إلى العتبة.' : 'Headline benefit: Clear visibility from dispatch to doorstep.'}
                </p>
                <p className="mb-2">
                  {language === 'ar' ? 'ما يفعله:' : 'What it does:'}
                </p>
                <ul className="mb-4">
                  <li>{language === 'ar' ? 'يرسل وظائف التسليم والخدمة من أودو إلى Tookan تلقائياً.' : 'Sends Odoo delivery and service jobs to Tookan automatically.'}</li>
                  <li>{language === 'ar' ? 'يستقبل الحالة وصور إثبات التسليم والتوقيعات والطوابع الزمنية إلى أودو.' : 'Receives status, proof of delivery photos, signatures, and timestamps back into Odoo.'}</li>
                </ul>
                <p>
                  <strong>{language === 'ar' ? 'يومياً: ' : 'Day to day: '}</strong>
                  {language === 'ar' 
                    ? 'الإرسال ينشئ تسليماً في أودو. راكب يستقبل المهمة في Tookan. العملاء وفرق الخدمة ترى التقدم المباشر.'
                    : 'Dispatch creates a delivery in Odoo. A rider receives the job in Tookan. Customers and service teams see live progress.'
                  }
                </p>
              </div>
              
              {/* Odoo Integrations List Image */}
              <div className="my-8">
                <img 
                  src={odooIntegrationsListPath} 
                  alt={language === 'ar' ? 'قائمة تكاملات أودو' : 'Odoo Integrations List'}
                  className="w-full h-auto rounded-lg shadow-md"
                />
              </div>

              <h2 id="security-reliability" className="font-black text-[#000000]">
                {language === 'ar' ? 'الأمان والموثوقية والنمو' : 'Security, Reliability, and Growth'}
              </h2>
              
              <div className="mb-8">
                <p className="mb-4">
                  <strong>{language === 'ar' ? 'الأمان: ' : 'Security: '}</strong>
                  {language === 'ar'
                    ? "بيانات اعتماد قائمة على الأدوار، HTTPS، وصول أقل امتياز، وأسرار مدققة."
                    : "Role-based credentials, HTTPS, least-privilege access, and audited secrets."
                  }
                </p>
                <p className="mb-4">
                  <strong>{language === 'ar' ? 'معالجة الأخطاء: ' : 'Error handling: '}</strong>
                  {language === 'ar'
                    ? "إعادة محاولة، تراجع، سجلات قابلة للقراءة، وتنبيهات حتى يتم إصلاح المشاكل بسرعة."
                    : "Retries, backoff, readable logs, and alerts so issues are fixed quickly."
                  }
                </p>
                <p className="mb-4">
                  <strong>{language === 'ar' ? 'قابلية التوسع: ' : 'Scalability: '}</strong>
                  {language === 'ar'
                    ? "طوابير، تجميع، وتحليل الأداء لأحمال الذروة."
                    : "Queues, batching, and profiling for peak loads."
                  }
                </p>
                <p className="mb-4">
                  <strong>{language === 'ar' ? 'توافق المملكة العربية السعودية: ' : 'KSA alignment: '}</strong>
                  {language === 'ar'
                    ? "أسماء وعناوين عربية، وحدات محلية، وتدفقات عمل خاصة بالمنطقة حيث مطلوب."
                    : "Arabic names and addresses, local units, and region-specific workflows where required."
                  }
                </p>
              </div>
              
              {/* Core System Foundations Image */}
              <div className="my-8">
                <img 
                  src={coreSystemFoundationsPath} 
                  alt={language === 'ar' ? 'أسس النظام الأساسية' : 'Core System Foundations'}
                  className="w-full h-auto rounded-lg shadow-md"
                />
              </div>

              <h2 id="kpis" className="font-black text-[#000000]">
                {language === 'ar' ? 'مؤشرات الأداء الرئيسية التي يتتبعها عملاؤنا' : 'The KPIs Our Clients Track'}
              </h2>
              
              <div className="mb-8">
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <Check className="w-5 h-5 text-green-600 mr-3" />
                    {language === 'ar' 
                      ? 'وقت الطلب إلى الفاتورة ينتقل من أيام إلى ساعات.'
                      : 'Order to invoice time goes from days to hours.'
                    }
                  </li>
                  <li className="flex items-center">
                    <Check className="w-5 h-5 text-green-600 mr-3" />
                    {language === 'ar' 
                      ? 'معدل الانتقاء والتعبئة لكل مستخدم يزيد.'
                      : 'Pick and pack rate per user increases.'
                    }
                  </li>
                  <li className="flex items-center">
                    <Check className="w-5 h-5 text-green-600 mr-3" />
                    {language === 'ar' 
                      ? 'أخطاء إدخال البيانات واستثناءات الطلبات تقل.'
                      : 'Data entry errors and order exceptions decrease.'
                    }
                  </li>
                  <li className="flex items-center">
                    <Check className="w-5 h-5 text-green-600 mr-3" />
                    {language === 'ar' 
                      ? 'التسليم في الوقت المحدد ونجاح المحاولة الأولى يزيد.'
                      : 'On-time delivery and first-attempt success increase.'
                    }
                  </li>
                  <li className="flex items-center">
                    <Check className="w-5 h-5 text-green-600 mr-3" />
                    {language === 'ar' 
                      ? 'تذاكر "أين طلبي" تقل.'
                      : '"Where is my order" tickets decrease.'
                    }
                  </li>
                </ul>
              </div>

              <h2 id="ready-to-connect" className="font-black text-[#000000]">
                {language === 'ar' ? 'جاهز لربط مجموعتك بأودو' : 'Ready To Connect Your Stack To Odoo'}
              </h2>
              
              <div className="mb-8">
                <p className="mb-4">
                  {language === 'ar'
                    ? "أخبرنا أي أنظمة تستخدم، وأي تسليمات تريد أتمتتها. سنقترح خطة واضحة، جدول زمني واقعي، وتجربة يمكنك اختبارها قبل الالتزام."
                    : "Tell us which systems you use, and which handoffs you want to automate. We will propose a clear plan, a realistic timeline, and a pilot you can test before you commit."
                  }
                </p>
                <div className="bg-gradient-to-br from-primary to-primary/80 p-8 rounded-2xl text-white shadow-2xl">
                  <div className={`text-center ${language === 'ar' ? 'text-right' : ''}`}>
                    <div className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                      {language === 'ar' ? 'شريك أودو الرسمي' : 'OFFICIAL ODOO PARTNER'}
                    </div>
                    <h3 className="font-black text-2xl mb-3">
                      {language === 'ar' ? 'Accurates' : 'Accurates'}
                    </h3>
                    <p className="font-semibold text-lg mb-4 opacity-90">
                      {language === 'ar' ? 'شريك أودو الرسمي في المملكة العربية السعودية' : 'Official Odoo Partner in Saudi Arabia'}
                    </p>
                    <p className="text-white/90 mb-6 max-w-lg mx-auto">
                      {language === 'ar' ? 'تكاملات طرف ثالث تجعل العمل أسهل بصمت. ابدأ رحلتك نحو أتمتة أفضل اليوم.' : 'Third-party integrations that quietly make work easier. Start your journey to better automation today.'}
                    </p>
                    <div className={`flex flex-wrap justify-center gap-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Button asChild size="lg" className="rounded-full bg-white text-primary hover:bg-gray-100 shadow-lg">
                        <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                          <ArrowRight className="w-5 h-5 mr-2" />
                          {language === 'ar' ? 'احصل على استشارة مجانية' : 'Get Free Consultation'}
                        </Link>
                      </Button>
                      <Button asChild size="lg" variant="outline" className="rounded-full border-white text-white hover:bg-white/10 border-2">
                        <Link href={language === 'ar' ? '/ar/services' : '/services'}>
                          {language === 'ar' ? 'استكشف خدماتنا' : 'Explore Our Services'}
                        </Link>
                      </Button>
                    </div>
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
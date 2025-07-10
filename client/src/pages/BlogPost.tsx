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
  X
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import PatternBackground from "@/assets/svg/PatternBackground";
import benefitsImagePath from "@assets/Benefits of Odoo 17_1750759386738.jpg";
import odooModulesSaudiPath from "@assets/odoo-modules-saudi-businesses.png";
import completeGuidebannerPath from "@assets/Complete Guide to Successful Odoo ERP Implementation in Saudi Arabia_1751454359494.png";
import implementationChallengesPath from "@assets/odoo-implementation-challenges-new.png";

export default function BlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  
  const getPageTitle = () => {
    return language === 'ar' 
      ? 'دليل شامل لتطبيق نظام أودو لتخطيط موارد المؤسسات بنجاح في المملكة العربية السعودية'
      : 'Complete Guide to Successful Odoo ERP Implementation in Saudi Arabia';
  };
  
  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  
  const shareViaEmail = () => {
    const subject = encodeURIComponent(getPageTitle());
    const body = encodeURIComponent(`${language === 'ar' ? 'اطلع على هذا المقال:' : 'Check out this article:'} ${currentUrl}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };
  
  const shareViaTwitter = () => {
    const text = encodeURIComponent(getPageTitle());
    window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${text}`, '_blank');
  };
  
  const shareViaLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`, '_blank');
  };
  
  const shareViaWhatsApp = () => {
    const text = encodeURIComponent(`${getPageTitle()}: ${currentUrl}`);
    window.open(`https://wa.me/966536263303?text=${text}`, '_blank');
  };
  
  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "دليل شامل لتطبيق نظام أودو لتخطيط موارد المؤسسات بنجاح في المملكة العربية السعودية"
          : "Complete Guide to Successful Odoo ERP Implementation in Saudi Arabia"
        }
        description={language === 'ar'
          ? "يمكن لتطبيق نظام أودو لتخطيط موارد المؤسسات أن يحول عمليات أعمالك. تعرف على الخطوات الرئيسية لضمان عملية تطبيق سلسة وناجحة من شركاء أودو الفضيين المعتمدين."
          : "Implementing Odoo ERP can transform your business operations. Learn the key steps to ensure a smooth and successful implementation process from certified Odoo Silver Partners."
        }
        keywords={language === 'ar'
          ? [
              "تطبيق أودو المملكة العربية السعودية",
              "دليل تخطيط موارد المؤسسات أودو",
              "شريك أودو الفضي",
              "الشركات السعودية أودو",
              "خطوات نشر أودو",
              "تخصيص أودو السعودية",
              "تطبيق أودو العربي",
              "امتثال هيئة الزكاة والضريبة والجمارك أودو",
              "أودو الدمام الرياض جدة"
            ]
          : [
              "Odoo implementation Saudi Arabia", 
              "Odoo ERP guide", 
              "Odoo Silver Partner", 
              "Saudi businesses Odoo", 
              "Odoo deployment steps", 
              "Odoo customization Saudi", 
              "Arabic Odoo implementation", 
              "ZATCA compliance Odoo", 
              "Odoo Dammam Riyadh Jeddah"
            ]
        }
        ogType="article"
      />
      <main className="pb-8" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        {/* Hero Section */}
        {/* Banner */}
        <section className="relative">
          <div className="w-full h-auto">
            <img 
              src={completeGuidebannerPath} 
              alt={language === 'ar' 
                ? 'دليل شامل لتطبيق نظام أودو لتخطيط موارد المؤسسات بنجاح في المملكة العربية السعودية'
                : 'Complete Guide to Successful Odoo ERP Implementation in Saudi Arabia'
              }
              className="w-full h-auto object-contain"
            />
          </div>
          <div className="container mx-auto px-4 absolute top-0 left-0 right-0 pt-4 z-10">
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
                  {language === 'ar' ? 'تطبيق أودو' : 'Odoo Implementation'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '15 مايو 2023' : 'May 15, 2023'}</span>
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
                            {copied ? (
                              <span className="text-xs text-green-600">
                                {language === 'ar' ? 'تم النسخ!' : 'Copied!'}
                              </span>
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                          </Button>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              
              <h1 className={`text-4xl lg:text-5xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'دليل شامل لتطبيق نظام أودو لتخطيط موارد المؤسسات بنجاح في المملكة العربية السعودية'
                  : 'Complete Guide to Successful Odoo ERP Implementation in Saudi Arabia'
                }
              </h1>
              
              <p className={`text-xl text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'يمكن لتطبيق نظام أودو لتخطيط موارد المؤسسات أن يحول عمليات أعمالك. تعرف على الخطوات الرئيسية لضمان عملية تطبيق سلسة وناجحة من شركاء أودو الفضيين المعتمدين.'
                  : 'Implementing Odoo ERP can transform your business operations. Learn the key steps to ensure a smooth and successful implementation process from certified Odoo Silver Partners.'
                }
              </p>
              
              {/* Author Info */}
              <div className={`flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-gray-500" />
                </div>
                <div>
                  <h3 className="font-black text-lg">
                    {language === 'ar' ? 'محمد روشن' : 'Mohammed Roshan'}
                  </h3>
                  <p className="text-gray-600 text-sm mb-1">
                    {language === 'ar'
                      ? 'مستشار أودو الوظيفي | أنظمة الإدارة الدقيقة'
                      : 'Odoo Functional Consultant | Accurate Management Systems'
                    }
                  </p>
                  <div className="flex items-center gap-3">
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
                      <a href="#introduction" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'مقدمة لتطبيق نظام أودو لتخطيط موارد المؤسسات' : 'Introduction to Odoo ERP Implementation'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#planning" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'التخطيط قبل التطبيق' : 'Pre-Implementation Planning'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#modules" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'اختيار وحدات أودو المناسبة' : 'Selecting the Right Odoo Modules'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#implementation" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'عملية التطبيق' : 'Implementation Process'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#benefits" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'الفوائد الرئيسية لتطبيق نظام أودو لتخطيط موارد المؤسسات' : 'Key Benefits of Odoo ERP Implementation'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#challenges" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'التحديات الشائعة والحلول' : 'Common Challenges and Solutions'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#best-practices" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'أفضل الممارسات لتطبيق أودو' : 'Best Practices for Odoo Implementation'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#conclusion" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'الخاتمة' : 'Conclusion'}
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
              <h2 id="introduction" className="font-black text-[#000000]">
                {language === 'ar' ? 'مقدمة لتطبيق نظام أودو لتخطيط موارد المؤسسات' : 'Introduction to Odoo ERP Implementation'}
              </h2>
              <p>
                {language === 'ar'
                  ? 'بالنسبة للشركات في المملكة العربية السعودية التي تسعى لتبسيط العمليات وتحسين الكفاءة وضمان الامتثال للوائح المحلية مثل الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك، فإن تطبيق نظام أودو لتخطيط موارد المؤسسات يقدم حلاً شاملاً. كشركاء أودو الفضيين المعتمدين مع خبرة واسعة في خدمة الشركات عبر الدمام والرياض وجدة، طورنا هذا الدليل لمساعدتك في التنقل بنجاح خلال عملية التطبيق.'
                  : 'For businesses in Saudi Arabia looking to streamline operations, improve efficiency, and ensure compliance with local regulations like ZATCA e-invoicing, implementing an Odoo ERP system offers a comprehensive solution. As certified Odoo Silver Partners with extensive experience serving businesses across Dammam, Riyadh, and Jeddah, we\'ve developed this guide to help you navigate the implementation process successfully.'
                }
              </p>
              
              <h2 id="planning" className="font-black text-[#000000]">
                {language === 'ar' ? 'التخطيط قبل التطبيق' : 'Pre-Implementation Planning'}
              </h2>
              <p>
                {language === 'ar'
                  ? 'قبل بداية رحلة تطبيق أودو، من المهم تحديد أهداف وتوقعات واضحة. يشمل ذلك:'
                  : 'Before beginning your Odoo implementation journey, it\'s crucial to establish clear objectives and expectations. This includes:'
                }
              </p>
              <ul>
                <li>
                  {language === 'ar'
                    ? 'تحديد أهداف الأعمال المحددة والنتائج المرغوبة'
                    : 'Defining specific business goals and desired outcomes'
                  }
                </li>
                <li>
                  {language === 'ar'
                    ? 'تحديد أصحاب المصلحة الرئيسيين وتشكيل فريق التطبيق'
                    : 'Identifying key stakeholders and forming an implementation team'
                  }
                </li>
                <li>
                  {language === 'ar'
                    ? 'إجراء تحليل شامل لعمليات الأعمال الحالية'
                    : 'Conducting a thorough analysis of current business processes'
                  }
                </li>
                <li>
                  {language === 'ar'
                    ? 'وضع جداول زمنية وميزانيات واقعية'
                    : 'Establishing realistic timelines and budgets'
                  }
                </li>
                <li>
                  {language === 'ar'
                    ? 'إنشاء خطة إدارة المخاطر لمعالجة التحديات المحتملة'
                    : 'Creating a risk management plan to address potential challenges'
                  }
                </li>
              </ul>
              
              <h2 id="modules" className="font-black text-[#000000]">
                {language === 'ar' ? 'اختيار وحدات أودو المناسبة للشركات السعودية' : 'Selecting the Right Odoo Modules for Saudi Businesses'}
              </h2>
              <p>
                {language === 'ar'
                  ? 'تسمح البنية المعيارية لأودو بالتخصيص بناءً على احتياجات عملك. الوحدات الرئيسية للشركات السعودية تشمل عادة:'
                  : 'Odoo\'s modular architecture allows for customization based on your business needs. Key modules for Saudi businesses typically include:'
                }
              </p>
              <ul>
                <li>
                  <strong>
                    {language === 'ar' ? 'المبيعات وإدارة علاقات العملاء:' : 'Sales & CRM:'}
                  </strong>
                  {language === 'ar'
                    ? ' إدارة عملية المبيعات بأكملها، من توليد العملاء المحتملين إلى خدمة ما بعد البيع'
                    : ' Manage the entire sales process, from lead generation to after-sales service'
                  }
                </li>
                <li>
                  <strong>
                    {language === 'ar' ? 'إدارة المخزون:' : 'Inventory Management:'}
                  </strong>
                  {language === 'ar'
                    ? ' تتبع مستويات المخزون وإدارة المستودعات وتحسين عمليات سلسلة التوريد'
                    : ' Track stock levels, manage warehouses, and optimize supply chain operations'
                  }
                </li>
                <li>
                  <strong>
                    {language === 'ar' ? 'المحاسبة والمالية:' : 'Accounting & Finance:'}
                  </strong>
                  {language === 'ar'
                    ? ' التعامل مع المعاملات المالية وإنتاج التقارير وضمان الامتثال للوائح المالية السعودية'
                    : ' Handle financial transactions, generate reports, and ensure compliance with Saudi financial regulations'
                  }
                </li>
                <li>
                  <strong>
                    {language === 'ar' ? 'الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك:' : 'ZATCA E-Invoicing:'}
                  </strong>
                  {language === 'ar'
                    ? ' ضمان الامتثال لمتطلبات الفوترة الإلكترونية في المملكة العربية السعودية'
                    : ' Ensure compliance with Saudi Arabia\'s electronic invoicing requirements'
                  }
                </li>
                <li>
                  <strong>
                    {language === 'ar' ? 'الموارد البشرية والرواتب:' : 'HR & Payroll:'}
                  </strong>
                  {language === 'ar'
                    ? ' إدارة معلومات الموظفين والحضور والرواتب مع دعم قوانين العمل السعودية'
                    : ' Manage employee information, attendance, and payroll with support for Saudi labor laws'
                  }
                </li>
                <li>
                  <strong>
                    {language === 'ar' ? 'التصنيع:' : 'Manufacturing:'}
                  </strong>
                  {language === 'ar'
                    ? ' تخطيط الإنتاج وإدارة الموارد وتتبع عمليات التصنيع'
                    : ' Plan production, manage resources, and track manufacturing processes'
                  }
                </li>
                <li>
                  <strong>
                    {language === 'ar' ? 'إدارة المشاريع:' : 'Project Management:'}
                  </strong>
                  {language === 'ar'
                    ? ' تخطيط وتتبع وتحليل أداء المشاريع'
                    : ' Plan, track, and analyze project performance'
                  }
                </li>
              </ul>
              
              <figure className="my-8">
                <img 
                  src={odooModulesSaudiPath} 
                  alt={language === 'ar' 
                    ? 'وحدات أودو للشركات السعودية - النواة الأساسية لتخطيط موارد المؤسسات'
                    : 'Odoo Modules for Saudi Businesses - Core ERP Components'
                  }
                  className="w-full h-auto rounded-lg shadow-md"
                />
                <figcaption className="text-center text-sm text-gray-500 mt-2">
                  {language === 'ar'
                    ? 'الشكل 1: وحدات أودو الأساسية للشركات السعودية - إدارة المشاريع، المبيعات وإدارة علاقات العملاء، إدارة المخزون، المحاسبة والتمويل، الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك، الموارد البشرية والرواتب، والتصنيع'
                    : 'Figure 1: Core Odoo Modules for Saudi Businesses - Project Management, Sales & CRM, Inventory Management, Accounting & Finance, ZATCA E-Invoicing, HR & Payroll, and Manufacturing'
                  }
                </figcaption>
              </figure>
              
              <h2 id="implementation" className="font-black text-[#000000]">
                {language === 'ar' ? 'عملية التطبيق: دليل شامل من 11 خطوة' : 'Implementation Process: Comprehensive 11-Step Guide'}
              </h2>
              <p>
                {language === 'ar'
                  ? 'تطبيق أودو بنجاح يتطلب نهجاً منهجياً يضمن تقليل الاضطراب في العمليات إلى الحد الأدنى. إليك دليلنا الشامل خطوة بخطوة:'
                  : 'Successfully implementing Odoo requires a systematic approach that ensures minimal disruption to operations. Here\'s our comprehensive step-by-step guide:'
                }
              </p>
              
              <div className="space-y-6 my-8">
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-lg border-l-4 border-blue-500">
                  <h3 className="font-black text-lg mb-3 text-blue-900">
                    {language === 'ar' ? '1. تقييم الاحتياجات والتحليل الشامل' : '1. Comprehensive Needs Assessment'}
                  </h3>
                  <p className="text-blue-800">
                    {language === 'ar'
                      ? 'تحليل شامل لعملياتك الحالية وتحديد الثغرات والفرص التي يمكن لأودو معالجتها.'
                      : 'Thorough analysis of your current operations and identification of gaps and opportunities that Odoo can address.'
                    }
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-6 rounded-lg border-l-4 border-purple-500">
                  <h3 className="font-black text-lg mb-3 text-purple-900">
                    {language === 'ar' ? '2. تحليل الفجوة وتحديد المتطلبات' : '2. Gap Analysis and Requirements Definition'}
                  </h3>
                  <p className="text-purple-800">
                    {language === 'ar'
                      ? 'تحديد دقيق للفجوات بين الوضع الحالي والحالة المرغوبة، وتوثيق جميع المتطلبات الوظيفية والتقنية.'
                      : 'Precise identification of gaps between current state and desired state, documenting all functional and technical requirements.'
                    }
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-lg border-l-4 border-green-500">
                  <h3 className="font-black text-lg mb-3 text-green-900">
                    {language === 'ar' ? '3. تصميم الحل والهندسة المعمارية' : '3. Solution Design and Architecture'}
                  </h3>
                  <p className="text-green-800">
                    {language === 'ar'
                      ? 'تطوير تصميم شامل للحل يشمل هيكل النظام والتكاملات والتخصيصات المطلوبة.'
                      : 'Develop a comprehensive solution design including system architecture, integrations, and required customizations.'
                    }
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-6 rounded-lg border-l-4 border-orange-500">
                  <h3 className="font-black text-lg mb-3 text-orange-900">
                    {language === 'ar' ? '4. إعداد البيئة وتكوين النظام' : '4. Environment Setup and System Configuration'}
                  </h3>
                  <p className="text-orange-800">
                    {language === 'ar'
                      ? 'إنشاء بيئات التطوير والاختبار والإنتاج، وتكوين النظام الأساسي وفقاً للمتطلبات.'
                      : 'Create development, testing, and production environments, configure the base system according to requirements.'
                    }
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-red-50 to-red-100 p-6 rounded-lg border-l-4 border-red-500">
                  <h3 className="font-black text-lg mb-3 text-red-900">
                    {language === 'ar' ? '5. تطوير التخصيصات والتكاملات' : '5. Customization and Integration Development'}
                  </h3>
                  <p className="text-red-800">
                    {language === 'ar'
                      ? 'تطوير التخصيصات المطلوبة وإنشاء التكاملات مع الأنظمة الخارجية.'
                      : 'Develop required customizations and create integrations with external systems.'
                    }
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 p-6 rounded-lg border-l-4 border-indigo-500">
                  <h3 className="font-black text-lg mb-3 text-indigo-900">
                    {language === 'ar' ? '6. تطوير استراتيجية ترحيل البيانات' : '6. Data Migration Strategy Development'}
                  </h3>
                  <p className="text-indigo-800">
                    {language === 'ar'
                      ? 'تطوير خطة شاملة لترحيل البيانات مع ضمان سلامة ودقة البيانات.'
                      : 'Develop comprehensive data migration plan ensuring data integrity and accuracy.'
                    }
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-teal-50 to-teal-100 p-6 rounded-lg border-l-4 border-teal-500">
                  <h3 className="font-black text-lg mb-3 text-teal-900">
                    {language === 'ar' ? '7. تنفيذ ترحيل البيانات' : '7. Data Migration Execution'}
                  </h3>
                  <p className="text-teal-800">
                    {language === 'ar'
                      ? 'تنفيذ ترحيل البيانات الفعلي مع التحقق من سلامة البيانات والتحقق من الدقة.'
                      : 'Execute actual data migration with validation checks for data integrity and accuracy verification.'
                    }
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-pink-50 to-pink-100 p-6 rounded-lg border-l-4 border-pink-500">
                  <h3 className="font-black text-lg mb-3 text-pink-900">
                    {language === 'ar' ? '8. اختبار النظام والتحقق من الجودة' : '8. System Testing and Quality Assurance'}
                  </h3>
                  <p className="text-pink-800">
                    {language === 'ar'
                      ? 'إجراء اختبارات شاملة تشمل اختبارات الوحدة والتكامل وقبول المستخدم.'
                      : 'Conduct comprehensive testing including unit, integration, and user acceptance testing.'
                    }
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-6 rounded-lg border-l-4 border-yellow-500">
                  <h3 className="font-black text-lg mb-3 text-yellow-900">
                    {language === 'ar' ? '9. التدريب الشامل للمستخدمين' : '9. Comprehensive User Training'}
                  </h3>
                  <p className="text-yellow-800">
                    {language === 'ar'
                      ? 'تدريب شامل لجميع المستخدمين على وحدات أودو ذات الصلة وأفضل الممارسات.'
                      : 'Comprehensive training for all users on relevant Odoo modules and best practices.'
                    }
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-cyan-50 to-cyan-100 p-6 rounded-lg border-l-4 border-cyan-500">
                  <h3 className="font-black text-lg mb-3 text-cyan-900">
                    {language === 'ar' ? '10. التشغيل التجريبي والتحسين' : '10. Pilot Run and Optimization'}
                  </h3>
                  <p className="text-cyan-800">
                    {language === 'ar'
                      ? 'إجراء تشغيل تجريبي محدود لتحديد المشاكل وتحسين الأداء قبل الإطلاق الكامل.'
                      : 'Conduct limited pilot run to identify issues and optimize performance before full launch.'
                    }
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-lg border-l-4 border-gray-500">
                  <h3 className="font-black text-lg mb-3 text-gray-900">
                    {language === 'ar' ? '11. الإطلاق الكامل والدعم المستمر' : '11. Full Go-Live and Ongoing Support'}
                  </h3>
                  <p className="text-gray-800">
                    {language === 'ar'
                      ? 'إطلاق النظام بالكامل مع تقديم الدعم المستمر والصيانة وخدمات التحسين.'
                      : 'Launch the full system with ongoing support, maintenance, and optimization services.'
                    }
                  </p>
                </div>
              </div>
              
              <h2 id="benefits" className="font-black text-[#000000]">
                {language === 'ar' ? 'الفوائد الرئيسية لتطبيق نظام أودو لتخطيط موارد المؤسسات' : 'Key Benefits of Odoo ERP Implementation'}
              </h2>
              <p>
                {language === 'ar'
                  ? 'يوفر تطبيق نظام أودو لتخطيط موارد المؤسسات فوائد عديدة للشركات السعودية:'
                  : 'Implementing Odoo ERP offers numerous benefits for Saudi businesses:'
                }
              </p>
              
              <figure className="my-8">
                <img 
                  src={benefitsImagePath} 
                  alt={language === 'ar' ? 'فوائد تطبيق أودو 17' : 'Benefits of Odoo 17 Implementation'}
                  className="w-full h-auto rounded-lg shadow-md"
                />
                <figcaption className={`text-center text-sm text-gray-500 mt-2 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'الشكل 2: الفوائد الرئيسية لتطبيق نظام أودو لتخطيط موارد المؤسسات للشركات السعودية'
                    : 'Figure 2: Key Benefits of Odoo ERP Implementation for Saudi Businesses'
                  }
                </figcaption>
              </figure>
              
              <div className="grid md:grid-cols-2 gap-6 my-8">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
                  <h3 className={`font-black text-lg mb-3 text-blue-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? '🔄 تبسيط العمليات' : '🔄 Streamlined Operations'}
                  </h3>
                  <p className={`text-blue-800 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'دمج جميع العمليات التجارية في منصة واحدة، مما يقلل التعقيد ويحسن الكفاءة'
                      : 'Integrate all business operations into a single platform, reducing complexity and improving efficiency'
                    }
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg">
                  <h3 className={`font-black text-lg mb-3 text-green-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? '💰 توفير التكاليف' : '💰 Cost Savings'}
                  </h3>
                  <p className={`text-green-800 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'تقليل تكاليف التشغيل من خلال الأتمتة وإلغاء الحاجة لأنظمة متعددة'
                      : 'Reduce operational costs through automation and eliminating the need for multiple systems'
                    }
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg">
                  <h3 className={`font-black text-lg mb-3 text-purple-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? '📊 تحسين عملية اتخاذ القرارات' : '📊 Improved Decision Making'}
                  </h3>
                  <p className={`text-purple-800 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'الوصول إلى بيانات في الوقت الفعلي ولوحات معلومات شاملة لاتخاذ قرارات مدروسة'
                      : 'Access real-time data and comprehensive dashboards for informed decision-making'
                    }
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-lg">
                  <h3 className={`font-black text-lg mb-3 text-orange-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? '⚖️ امتثال ZATCA' : '⚖️ ZATCA Compliance'}
                  </h3>
                  <p className={`text-orange-800 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'ضمان الامتثال الكامل لمتطلبات الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك'
                      : 'Ensure full compliance with ZATCA e-invoicing requirements and regulations'
                    }
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-6 rounded-lg">
                  <h3 className={`font-black text-lg mb-3 text-teal-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? '📈 قابلية التوسع' : '📈 Scalability'}
                  </h3>
                  <p className={`text-teal-800 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'نمو مع عملك من خلال البنية المعيارية التي تسمح بإضافة وحدات جديدة حسب الحاجة'
                      : 'Grow with your business through modular architecture that allows adding new modules as needed'
                    }
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-lg">
                  <h3 className={`font-black text-lg mb-3 text-red-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? '🌐 دعم متعدد اللغات' : '🌐 Multi-language Support'}
                  </h3>
                  <p className={`text-red-800 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'دعم كامل للغة العربية مع واجهة من اليمين إلى اليسار والامتثال للممارسات التجارية السعودية'
                      : 'Full Arabic language support with right-to-left interface and compliance with Saudi business practices'
                    }
                  </p>
                </div>
              </div>
              
              <h2 id="challenges" className="font-black text-[#000000]">
                {language === 'ar' ? 'التحديات الشائعة والحلول' : 'Common Challenges and Solutions'}
              </h2>
              <p>
                {language === 'ar'
                  ? 'أثناء تطبيق نظام أودو لتخطيط موارد المؤسسات، قد تواجه الشركات عدة تحديات:'
                  : 'While implementing Odoo ERP, businesses may encounter several challenges:'
                }
              </p>
              
              <table className={`${language === 'ar' ? 'text-right' : ''}`}>
                <thead>
                  <tr>
                    <th>{language === 'ar' ? 'التحدي' : 'Challenge'}</th>
                    <th>{language === 'ar' ? 'الحل' : 'Solution'}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      {language === 'ar'
                        ? 'مقاومة التغيير من الموظفين'
                        : 'Resistance to change from employees'
                      }
                    </td>
                    <td>
                      {language === 'ar'
                        ? 'إشراك أصحاب المصلحة مبكراً وتقديم تدريب شامل وتوضيح الفوائد بوضوح'
                        : 'Involve stakeholders early, provide comprehensive training, and communicate benefits clearly'
                      }
                    </td>
                  </tr>
                  <tr>
                    <td>
                      {language === 'ar'
                        ? 'نقل البيانات المعقد من الأنظمة القديمة'
                        : 'Complex data migration from legacy systems'
                      }
                    </td>
                    <td>
                      {language === 'ar'
                        ? 'تطوير خطة نقل مفصلة وإجراء اختبار شامل والتحقق من دقة البيانات'
                        : 'Develop a detailed migration plan, conduct thorough testing, and validate data accuracy'
                      }
                    </td>
                  </tr>
                  <tr>
                    <td>
                      {language === 'ar'
                        ? 'تطبيق اللغة العربية وواجهة اليمين إلى اليسار'
                        : 'Arabic language and RTL interface implementation'
                      }
                    </td>
                    <td>
                      {language === 'ar'
                        ? 'العمل مع شركاء أودو ذوي الخبرة في التوطين العربي'
                        : 'Work with experienced Odoo partners with expertise in Arabic localization'
                      }
                    </td>
                  </tr>
                  <tr>
                    <td>
                      {language === 'ar'
                        ? 'الامتثال للفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك'
                        : 'ZATCA e-invoicing compliance'
                      }
                    </td>
                    <td>
                      {language === 'ar'
                        ? 'تطبيق وحدات أودو المتخصصة المصممة لمتطلبات الفوترة الإلكترونية السعودية'
                        : 'Implement specialized Odoo modules designed for Saudi e-invoicing requirements'
                      }
                    </td>
                  </tr>
                  <tr>
                    <td>
                      {language === 'ar'
                        ? 'التكامل مع الأنظمة الموجودة'
                        : 'Integration with existing systems'
                      }
                    </td>
                    <td>
                      {language === 'ar'
                        ? 'تطوير واجهات برمجة تطبيقات مخصصة وروابط لضمان تدفق البيانات السلس'
                        : 'Develop custom APIs and connectors to ensure seamless data flow'
                      }
                    </td>
                  </tr>
                </tbody>
              </table>
              
              {/* Odoo Implementation Common Challenges and Solutions Image */}
              <div className="my-8 text-center">
                <img 
                  src={implementationChallengesPath} 
                  alt={language === 'ar' ? "التحديات الشائعة والحلول في تنفيذ أودو ERP" : "Odoo ERP Implementation Common Challenges and Solutions"}
                  className="mx-auto max-w-full h-auto rounded-lg shadow-md"
                />
                <p className="text-sm text-gray-500 mt-2">
                  {language === 'ar' ? "التحديات الشائعة والحلول في تنفيذ أودو ERP" : "Odoo ERP Implementation Common Challenges and Solutions"}
                </p>
              </div>
              
              <h2 id="best-practices" className="font-black text-[#000000]">
                {language === 'ar' ? 'أفضل الممارسات لتطبيق أودو في المملكة العربية السعودية' : 'Best Practices for Odoo Implementation in Saudi Arabia'}
              </h2>
              <p>
                {language === 'ar'
                  ? 'بناءً على خبرتنا في تطبيق أودو للشركات السعودية، نوصي بأفضل الممارسات التالية:'
                  : 'Based on our experience implementing Odoo for Saudi businesses, we recommend the following best practices:'
                }
              </p>
              <ul>
                <li>
                  {language === 'ar'
                    ? 'الشراكة مع خبراء أودو المعتمدين الذين يفهمون متطلبات الأعمال السعودية'
                    : 'Partner with certified Odoo experts who understand Saudi business requirements'
                  }
                </li>
                <li>
                  {language === 'ar'
                    ? 'استثمار الوقت في التخطيط السليم وتحليل عمليات الأعمال'
                    : 'Invest time in proper planning and business process analysis'
                  }
                </li>
                <li>
                  {language === 'ar'
                    ? 'إعطاء الأولوية لامتثال هيئة الزكاة والضريبة والجمارك والتوطين العربي من البداية'
                    : 'Prioritize ZATCA compliance and Arabic localization from the start'
                  }
                </li>
                <li>
                  {language === 'ar'
                    ? 'التطبيق على مراحل بدلاً من محاولة إجراء إصلاح شامل دفعة واحدة'
                    : 'Implement in phases rather than attempting a complete overhaul at once'
                  }
                </li>
                <li>
                  {language === 'ar'
                    ? 'تقديم تدريب شامل لضمان معدلات اعتماد عالية من المستخدمين'
                    : 'Provide comprehensive training to ensure high user adoption rates'
                  }
                </li>
                <li>
                  {language === 'ar'
                    ? 'إنشاء قنوات اتصال واضحة بين فريقك وشركاء التطبيق'
                    : 'Establish clear communication channels between your team and implementation partners'
                  }
                </li>
                <li>
                  {language === 'ar'
                    ? 'مراجعة وتحسين تطبيق أودو بانتظام للتكيف مع احتياجات الأعمال المتغيرة'
                    : 'Regularly review and refine your Odoo implementation to adapt to changing business needs'
                  }
                </li>
              </ul>
              
              <h2 id="conclusion" className="font-black text-[#000000]">
                {language === 'ar' ? 'الخاتمة' : 'Conclusion'}
              </h2>
              <p>
                {language === 'ar'
                  ? 'يمكن لتطبيق نظام أودو لتخطيط موارد المؤسسات أن يحول عمليات الأعمال بشكل كبير للشركات السعودية، مما يوفر حلولاً متكاملة لإدارة كل شيء من المبيعات والمخزون إلى المحاسبة والتصنيع. من خلال اتباع الخطوات المذكورة في هذا الدليل والشراكة مع متخصصي أودو ذوي الخبرة، يمكن للشركات ضمان عملية تطبيق سلسة وتعظيم فوائد نظام تخطيط موارد المؤسسات.'
                  : 'Implementing Odoo ERP can significantly transform business operations for Saudi companies, providing integrated solutions for managing everything from sales and inventory to accounting and manufacturing. By following the steps outlined in this guide and partnering with experienced Odoo specialists, businesses can ensure a smooth implementation process and maximize the benefits of their ERP system.'
                }
              </p>
              <p>
                {language === 'ar'
                  ? 'كشركاء أودو الفضيين المعتمدين مع خبرة واسعة في خدمة الشركات في الدمام والرياض وجدة، نقدم خدمات تطبيق شاملة مصممة خصيصاً للمتطلبات الفريدة للشركات السعودية. اتصل بنا اليوم لمناقشة كيف يمكننا مساعدتك في تبسيط عملياتك باستخدام نظام أودو لتخطيط موارد المؤسسات.'
                  : 'As certified Odoo Silver Partners with extensive experience serving businesses in Dammam, Riyadh, and Jeddah, we provide comprehensive implementation services tailored to the unique requirements of Saudi businesses. Contact us today to discuss how we can help streamline your operations with Odoo ERP.'
                }
              </p>
              
              <div className="flex justify-center my-8">
                <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-6 py-3 rounded-lg inline-flex items-center">
                  <span className={`font-black ${language === 'ar' ? 'ml-1' : 'mr-1'}`}>
                    {language === 'ar' ? 'معتمد' : 'Certified'}
                  </span>
                  <span className="font-black text-xl mx-1">Odoo</span>
                  <span className={`font-black ${language === 'ar' ? 'mr-1' : 'ml-1'}`}>
                    {language === 'ar' ? 'شريك فضي' : 'Silver Partner'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Related Posts */}
        <section className="py-10 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl font-black text-[#000000] mb-6 text-center">
                {language === 'ar' ? 'مقالات ذات صلة' : 'Related Articles'}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className={`bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow ${language === 'ar' ? 'text-right' : ''}`}>
                  <span className="inline-block bg-primary/10 text-primary text-xs px-2 py-1 rounded-full mb-3">
                    {language === 'ar' ? 'امتثال هيئة الزكاة والضريبة والجمارك' : 'ZATCA Compliance'}
                  </span>
                  <h3 className="text-xl font-black text-[#000000] mb-2">
                    {language === 'ar'
                      ? 'الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك في أودو: ما تحتاج الشركات السعودية معرفته'
                      : 'ZATCA E-Invoicing in Odoo: What Saudi Businesses Need to Know'
                    }
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {language === 'ar'
                      ? 'فهم متطلبات الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك أمر ضروري للشركات في المملكة العربية السعودية.'
                      : 'Understanding ZATCA e-invoicing requirements is essential for businesses in Saudi Arabia.'
                    }
                  </p>
                  <Button variant="link" className="p-0 text-primary">
                    {language === 'ar' ? 'اقرأ المزيد ←' : 'Read More →'}
                  </Button>
                </div>
                
                <div className={`bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow ${language === 'ar' ? 'text-right' : ''}`}>
                  <span className="inline-block bg-primary/10 text-primary text-xs px-2 py-1 rounded-full mb-3">
                    {language === 'ar' ? 'تخصيص أودو' : 'Odoo Customization'}
                  </span>
                  <h3 className="text-xl font-black text-[#000000] mb-2">
                    {language === 'ar'
                      ? 'تخصيص أودو لمتطلبات الأعمال السعودية'
                      : 'Customizing Odoo for Saudi Arabian Business Requirements'
                    }
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {language === 'ar'
                      ? 'تعلم كيفية تخصيص أودو لتلبية احتياجات الأعمال المحددة في المملكة العربية السعودية.'
                      : 'Learn how to tailor Odoo to meet specific business needs in Saudi Arabia.'
                    }
                  </p>
                  <Button variant="link" className="p-0 text-primary">
                    {language === 'ar' ? 'اقرأ المزيد ←' : 'Read More →'}
                  </Button>
                </div>
                
                <div className={`bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow ${language === 'ar' ? 'text-right' : ''}`}>
                  <span className="inline-block bg-primary/10 text-primary text-xs px-2 py-1 rounded-full mb-3">
                    {language === 'ar' ? 'وحدات أودو' : 'Odoo Modules'}
                  </span>
                  <h3 className="text-xl font-black text-[#000000] mb-2">
                    {language === 'ar'
                      ? 'الوحدات الأساسية لأودو للشركات السعودية'
                      : 'Essential Odoo Modules for Saudi Businesses'
                    }
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {language === 'ar'
                      ? 'اختيار الوحدات المناسبة أمر بالغ الأهمية لنجاح الأعمال في المملكة العربية السعودية.'
                      : 'Selecting the right modules is critical for business success in Saudi Arabia.'
                    }
                  </p>
                  <Button variant="link" className="p-0 text-primary">
                    {language === 'ar' ? 'اقرأ المزيد ←' : 'Read More →'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-12 bg-primary text-white">
          <div className="container mx-auto px-4">
            <div className={`max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 ${language === 'ar' ? 'md:flex-row-reverse text-right' : ''}`}>
              <div className="md:w-2/3">
                <h2 className="text-3xl font-black mb-4">
                  {language === 'ar' ? 'هل أنت مستعد لتطبيق أودو لأعمالك؟' : 'Ready to Implement Odoo for Your Business?'}
                </h2>
                <p className="text-xl">
                  {language === 'ar'
                    ? 'اتصل بفريقنا من خبراء أودو المعتمدين في المملكة العربية السعودية لمناقشة متطلباتك المحددة وكيف يمكننا مساعدتك في تبسيط عملياتك بحلول تخطيط موارد المؤسسات المصممة خصيصاً.'
                    : 'Contact our team of certified Odoo experts in Saudi Arabia to discuss your specific requirements and how we can help streamline your operations with tailored ERP solutions.'
                  }
                </p>
              </div>
              <div className={`md:w-1/3 flex justify-center ${language === 'ar' ? 'md:justify-start' : 'md:justify-end'}`}>
                <Button variant="secondary" size="lg" className="rounded-full font-black px-8 py-6 text-lg hover:bg-white hover:text-primary transition-colors">
                  {language === 'ar' ? 'احجز استشارة' : 'Schedule a Consultation'}
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
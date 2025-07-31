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
  CheckCircle2,
  ListChecks,
  BarChart2,
  MessageCircle,
  ShoppingBag,
  Settings
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import projectGuideBannerPath from "@assets/Odoo Project Example A Step-by-Step Guide with Odoo 17_1751451260468.png";
import projectManagementWorkflowPath from "@assets/Odoo 17 Project Management Workflow_1752170570124.png";
import challengesSolutionsPath from "@assets/odoo-challenges-solutions.png";
import benefitsImagePath from "@assets/Benefits of Odoo 17_1750759386738.jpg";

export default function OdooProjectGuideBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = "Odoo Project Example: A Step-by-Step Guide with Odoo 17";
  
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
  
  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "مثال على مشروع أودو: دليل خطوة بخطوة مع أودو 17"
          : "Odoo Project Example: A Step-by-Step Guide with Odoo 17"
        }
        description={language === 'ar'
          ? "تعلم كيفية تنفيذ مشروع أودو 17 مع هذا الدليل العملي خطوة بخطوة، بما في ذلك مثال على تنفيذ أعمال البيع بالتجزئة وأفضل ممارسات إدارة المشاريع."
          : "Learn how to implement an Odoo 17 project with this practical step-by-step guide, including a retail business implementation example and project management best practices."
        }
        keywords={language === 'ar'
          ? [
              "مثال مشروع أودو 17",
              "خطوات تنفيذ أودو",
              "إعداد أعمال البيع بالتجزئة أودو",
              "إدارة مشاريع أودو",
              "دروس أودو 17",
              "تنفيذ تخطيط موارد المؤسسات أودو",
              "دراسة حالة مشروع أودو",
              "دليل أودو خطوة بخطوة",
              "فوائد مشروع أودو",
              "تنفيذ أودو المملكة العربية السعودية"
            ]
          : [
              "Odoo 17 project example", 
              "Odoo implementation steps", 
              "Odoo retail business setup", 
              "Odoo project management", 
              "Odoo 17 tutorial", 
              "Implementing Odoo ERP", 
              "Odoo project case study", 
              "Odoo step-by-step guide", 
              "Odoo project benefits",
              "Odoo implementation Saudi Arabia"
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
              src={projectGuideBannerPath} 
              alt={language === 'ar' ? 'مثال على مشروع أودو: دليل خطوة بخطوة مع أودو 17' : 'Odoo Project Example: A Step-by-Step Guide with Odoo 17'}
              className="w-full h-auto object-contain"
            />
          </div>
          <div className="container mx-auto px-4 absolute top-0 left-0 right-0 pt-4 z-10">
            <div className="max-w-6xl mx-auto">
              <Link href={language === 'ar' ? "/ar/blog" : "/blog"}>
                <Button variant="secondary" className="mb-4 rounded-full shadow-lg bg-white/90 hover:bg-white/95 backdrop-blur-sm hidden sm:inline-flex" size="sm">
                  {language === 'ar' ? (
                    <>العودة إلى المدونة <ArrowRight className="h-4 w-4 ml-2" /></>
                  ) : (
                    <><ArrowLeft className="h-4 w-4 mr-2" /> Back to Blog</>
                  )}
                </Button>
              </Link>
            </div>
          </div>
        </section>
        
        {/* Mobile Back Button */}
        <section className="py-4 bg-white sm:hidden">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <Link href={language === 'ar' ? "/ar/blog" : "/blog"}>
                <Button variant="secondary" className="rounded-full" size="sm">
                  {language === 'ar' ? (
                    <>العودة إلى المدونة <ArrowRight className="h-4 w-4 ml-2" /></>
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
                  {language === 'ar' ? "تطبيق أودو" : "Odoo Implementation"}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? "12 أبريل 2024" : "April 12, 2024"}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? "8 دقائق قراءة" : "8 min read"}</span>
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
                {language === 'ar' 
                  ? "مثال على مشروع أودو: دليل خطوة بخطوة مع أودو 17"
                  : "Odoo Project Example: A Step-by-Step Guide with Odoo 17"
                }
              </h1>
              
              <p className={`text-xl text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "جولة عملية لتنفيذ مشروع أودو 17، تتضمن دراسة حالة لأعمال البيع بالتجزئة وخطوات التنفيذ التفصيلية لمساعدتك على فهم قدرات إدارة المشاريع في أودو."
                  : "A practical walkthrough of implementing an Odoo 17 project, featuring a retail business case study and detailed implementation steps to help you understand Odoo's project management capabilities."
                }
              </p>
              
              {/* Author Info */}
              <div className={`flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-gray-500" />
                </div>
                <div>
                  <h3 className="font-black text-lg">
                    {language === 'ar' ? "محمد روشان" : "Mohammed Roshan"}
                  </h3>
                  <p className="text-gray-600 text-sm mb-1">
                    {language === 'ar' 
                      ? "استشاري أودو الوظيفي | أنظمة الإدارة الدقيقة" 
                      : "Odoo Functional Consultant | Accurate Management Systems"
                    }
                  </p>
                  <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <a href="https://www.linkedin.com/in/mohammed-roshan-056b2bb4/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a 
                      href="mailto:roshan@accurates.com.sa" 
                      className="text-gray-600 hover:text-primary"
                      onClick={(e) => {
                        console.log('Email link clicked');
                        // Fallback: copy email to clipboard if mailto fails
                        navigator.clipboard.writeText('roshan@accurates.com.sa').then(() => {
                          console.log('Email copied to clipboard as fallback');
                        }).catch(() => {
                          console.log('Could not copy to clipboard');
                        });
                      }}
                    >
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
                  <h3 className={`font-black text-lg mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "جدول المحتويات" : "Table of Contents"}
                  </h3>
                  <ul className={`space-y-2 text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#introduction" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "المقدمة" : "Introduction"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#understanding-odoo-projects" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "فهم مشاريع أودو" : "Understanding Odoo Projects"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#retail-example" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "مثال مشروع أودو: تنفيذ أعمال التجزئة" : "Odoo Project Example: A Retail Business Implementation"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#step1" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "الخطوة 1: تخطيط المشروع" : "Step 1: Project Planning"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#step2" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "الخطوة 2: إعداد النظام" : "Step 2: System Setup"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#step3" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "الخطوة 3: التكوين والتخصيص" : "Step 3: Configuration & Customization"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#step4" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "الخطوة 4: ترحيل البيانات" : "Step 4: Data Migration"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#odoo-project-management" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "إدارة مشاريع أودو" : "Odoo Project Management"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#benefits" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "الفوائد المحققة مع أودو 17" : "Benefits Achieved with Odoo 17"}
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
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className={`prose prose-lg prose-teal max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 id="introduction" className={`scroll-mt-20 font-black text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "المقدمة" : "Introduction"}
                </h2>
                <p>
                  {language === 'ar'
                    ? "يقدم أودو 17، الإصدار الأحدث من منصة تخطيط موارد المؤسسات مفتوحة المصدر الشهيرة، ميزات وتحسينات قوية تجعل تنفيذ المشروع أكثر كفاءة وفعالية من أي وقت مضى. سواء كنت تخطط لتنفيذ أودو لأول مرة أو الترقية من إصدار سابق، فإن فهم الخطوات العملية المتضمنة في مشروع أودو أمر أساسي للنجاح."
                    : "Odoo 17, the latest version of the popular open-source ERP platform, introduces powerful features and enhancements that make project implementation more efficient and effective than ever before. Whether you're planning to implement Odoo for the first time or upgrading from a previous version, understanding the practical steps involved in an Odoo project is essential for success."
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? "سيأخذك هذا الدليل الشامل عبر مشروع تنفيذ أودو حقيقي باستخدام الإصدار 17، مع التركيز على سيناريو أعمال التجزئة. سنستكشف المراحل الرئيسية لدورة حياة المشروع، ونوضح كيفية استخدام قدرات إدارة المشاريع في أودو، ونسلط الضوء على الفوائد المحققة من خلال التنفيذ الناجح."
                    : "This comprehensive guide will walk you through a real-world Odoo implementation project using version 17, focusing on a retail business scenario. We'll explore the key phases of the project lifecycle, demonstrate how to utilize Odoo's project management capabilities, and highlight the benefits achieved through successful implementation."
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? "بنهاية هذا الدليل، ستكون لديك فهم واضح لكيفية التعامل مع مشروع تنفيذ أودو 17، والخطوات الحاسمة المتضمنة، والتحسينات التجارية المحتملة التي يمكنك توقع تحقيقها."
                    : "By the end of this guide, you'll have a clear understanding of how to approach an Odoo 17 implementation project, the critical steps involved, and the potential business improvements you can expect to achieve."
                  }
                </p>
                
                <h2 id="understanding-odoo-projects" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "فهم مشاريع أودو" : "Understanding Odoo Projects"}
                </h2>
                <p>
                  {language === 'ar'
                    ? "قبل الغوص في مثال التنفيذ الخاص بنا، دعنا نوضح ما يشكل مشروع أودو والمكونات الرئيسية المتضمنة:"
                    : "Before diving into our example implementation, let's clarify what constitutes an Odoo project and the key components involved:"
                  }
                </p>
                
                {/* Project Components Image */}
                <div className="my-8 bg-gray-50 p-6 rounded-lg">
                  <h3 className={`font-bold text-center text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "المكونات الرئيسية لمشاريع أودو" : "Key Components of Odoo Projects"}
                  </h3>
                  <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 ${language === 'ar' ? 'text-right' : ''}`}>
                    <div className="flex flex-col items-center text-center">
                      <div className="p-4 bg-primary/10 rounded-full mb-3">
                        <Settings className="h-8 w-8 text-primary" />
                      </div>
                      <h4 className="font-semibold text-lg">
                        {language === 'ar' ? "تحليل المتطلبات" : "Requirements Analysis"}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {language === 'ar'
                          ? "تحديد احتياجات الأعمال والعمليات وتعريف نطاق المشروع والأهداف"
                          : "Identifying business needs, processes, and defining project scope and objectives"
                        }
                      </p>
                    </div>
                    <div className="flex flex-col items-center text-center">
                      <div className="p-4 bg-primary/10 rounded-full mb-3">
                        <ListChecks className="h-8 w-8 text-primary" />
                      </div>
                      <h4 className="font-semibold text-lg">
                        {language === 'ar' ? "تخطيط المشروع" : "Project Planning"}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {language === 'ar'
                          ? "إنشاء الجداول الزمنية وتخصيص الموارد وتحديد المخرجات والمعالم"
                          : "Creating timelines, allocating resources, and establishing deliverables and milestones"
                        }
                      </p>
                    </div>
                    <div className="flex flex-col items-center text-center">
                      <div className="p-4 bg-primary/10 rounded-full mb-3">
                        <BarChart2 className="h-8 w-8 text-primary" />
                      </div>
                      <h4 className="font-semibold text-lg">
                        {language === 'ar' ? "التنفيذ" : "Implementation"}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {language === 'ar'
                          ? "تكوين النظام والتخصيص وترحيل البيانات والاختبار والنشر"
                          : "System configuration, customization, data migration, testing, and deployment"
                        }
                      </p>
                    </div>
                  </div>
                </div>
                
                <p>
                  {language === 'ar'
                    ? "عادة ما تتضمن مشاريع أودو عدة مراحل، بما في ذلك جمع المتطلبات وإعداد النظام والتكوين والتخصيص وترحيل البيانات والاختبار وتدريب المستخدمين ودعم البدء المباشر. قد يختلف النهج المحدد بناءً على منهجية التنفيذ المختارة (مثل الرشيق أو الشلال أو المختلط)، ولكن المكونات الأساسية تبقى متسقة."
                    : "Odoo projects typically involve several phases, including requirements gathering, system setup, configuration, customization, data migration, testing, user training, and go-live support. The specific approach may vary based on the implementation methodology chosen (such as agile, waterfall, or hybrid), but the core components remain consistent."
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? "في أودو 17، تم تحسين قدرات إدارة المشاريع لتوفير رؤية وتتبع وتعاون أفضل طوال عملية التنفيذ. تمكن هذه التحسينات الفرق من إدارة التبعيات وتتبع التقدم ومعالجة المشاكل بشكل أكثر فعالية."
                    : "In Odoo 17, the project management capabilities have been enhanced to provide better visibility, tracking, and collaboration throughout the implementation process. These improvements enable teams to manage dependencies, track progress, and address issues more effectively."
                  }
                </p>
                
                <h2 id="retail-example" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "مثال مشروع أودو: تنفيذ أعمال التجزئة" : "Odoo Project Example: A Retail Business Implementation"}
                </h2>
                <p>
                  {language === 'ar'
                    ? "لدراسة الحالة الخاصة بنا، سنركز على تنفيذ أودو 17 لأعمال التجزئة متوسطة الحجم مع الخصائص التالية:"
                    : "For our case study, we'll focus on implementing Odoo 17 for a mid-sized retail business with the following characteristics:"
                  }
                </p>
                
                <div className={`bg-gray-50 p-6 rounded-lg my-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className="font-bold text-[#000000]">
                    {language === 'ar' ? "نظرة عامة على المشروع:" : "Project Overview:"}
                  </h3>
                  <ul className="space-y-2 mt-3">
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ShoppingBag className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <div>
                        <strong className="text-black">
                          {language === 'ar' ? "نوع الأعمال:" : "Business Type:"}
                        </strong>{" "}
                        {language === 'ar'
                          ? "عملية تجزئة متعددة المواقع مع وجود متاجر فعلية ووجود تجارة إلكترونية"
                          : "Multi-location retail operation with both physical stores and e-commerce presence"
                        }
                      </div>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ShoppingBag className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <div>
                        <strong className="text-black">
                          {language === 'ar' ? "حجم الشركة:" : "Company Size:"}
                        </strong>{" "}
                        {language === 'ar'
                          ? "50-100 موظف عبر المتاجر والمستودعات والمكتب المركزي"
                          : "50-100 employees across stores, warehouses, and central office"
                        }
                      </div>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ShoppingBag className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <div>
                        <strong className="text-black">
                          {language === 'ar' ? "نطاق المشروع:" : "Project Scope:"}
                        </strong>{" "}
                        {language === 'ar'
                          ? "تنفيذ وحدات المخزون والمبيعات ونقاط البيع والتجارة الإلكترونية والمحاسبة وإدارة علاقات العملاء"
                          : "Implementation of Inventory, Sales, POS, E-commerce, Accounting, and CRM modules"
                        }
                      </div>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ShoppingBag className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <div>
                        <strong className="text-black">
                          {language === 'ar' ? "الجدول الزمني:" : "Timeline:"}
                        </strong>{" "}
                        {language === 'ar'
                          ? "تنفيذ لمدة 4 أشهر مع بدء تشغيل متدرج لوحدات مختلفة"
                          : "4-month implementation with phased go-live for different modules"
                        }
                      </div>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ShoppingBag className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <div>
                        <strong className="text-black">
                          {language === 'ar' ? "التحديات الرئيسية:" : "Key Challenges:"}
                        </strong>{" "}
                        {language === 'ar'
                          ? "ترحيل البيانات من الأنظمة القديمة وإدارة المخزون المعقدة وعمليات متعددة المتاجر وتدريب الموظفين"
                          : "Data migration from legacy systems, complex inventory management, multi-store operations, and staff training"
                        }
                      </div>
                    </li>
                  </ul>
                </div>
                
                <p>
                  {language === 'ar'
                    ? "الآن، دعنا نقسم عملية التنفيذ إلى مراحل خطوة بخطوة:"
                    : "Now, let's break down the implementation process into step-by-step phases:"
                  }
                </p>
                
                <h2 id="step1" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "الخطوة 1: تخطيط المشروع" : "Step 1: Project Planning"}
                </h2>
                <p>
                  {language === 'ar'
                    ? "تركز المرحلة الأولى من تنفيذ أودو 17 على التخطيط الشامل لضمان نجاح المشروع:"
                    : "The first phase of our Odoo 17 implementation focuses on comprehensive planning to ensure project success:"
                  }
                </p>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "جمع وتحليل المتطلبات" : "Requirements Gathering and Analysis"}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "توثيق العمليات التجارية:" : "Business Process Documentation:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "توثيق سير العمل الحالي في المبيعات وإدارة المخزون والمشتريات والمحاسبة وخدمة العملاء."
                        : "Documented current workflows in sales, inventory management, purchasing, accounting, and customer service."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "تحليل الفجوات:" : "Gap Analysis:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تحديد الفجوات بين العمليات الحالية ووظائف أودو القياسية، وتحديد المجالات التي تحتاج إلى تخصيص."
                        : "Identified gaps between current processes and Odoo's standard functionality, determining where customization would be needed."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "اختيار الوحدات:" : "Module Selection:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "اختيار أودو 17 Enterprise مع الوحدات التالية:"
                        : "Selected Odoo 17 Enterprise with the following modules:"
                      }
                      <ul className={`mt-2 space-y-1 ${language === 'ar' ? 'mr-6' : 'ml-6'}`}>
                        <li>• {language === 'ar' ? "إدارة المخزون" : "Inventory Management"}</li>
                        <li>• {language === 'ar' ? "المبيعات" : "Sales"}</li>
                        <li>• {language === 'ar' ? "نقطة البيع" : "Point of Sale (POS)"}</li>
                        <li>• {language === 'ar' ? "التجارة الإلكترونية" : "E-commerce"}</li>
                        <li>• {language === 'ar' ? "المحاسبة" : "Accounting"}</li>
                        <li>• {language === 'ar' ? "إدارة علاقات العملاء" : "CRM"}</li>
                        <li>• {language === 'ar' ? "المشتريات" : "Purchase"}</li>
                        <li>• {language === 'ar' ? "التقارير والتحليلات" : "Reporting & Analytics"}</li>
                      </ul>
                    </div>
                  </li>
                </ul>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "فريق المشروع والحوكمة" : "Project Team and Governance"}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "تشكيل الفريق:" : "Team Formation:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تأسيس فريق تنفيذ متعدد الوظائف يتكون من:"
                        : "Established a cross-functional implementation team consisting of:"
                      }
                      <ul className={`mt-2 space-y-1 ${language === 'ar' ? 'mr-6' : 'ml-6'}`}>
                        <li>• {language === 'ar' ? "مدير المشروع (معتمد أودو)" : "Project Manager (Odoo Certified)"}</li>
                        <li>• {language === 'ar' ? "محلل أعمال" : "Business Analyst"}</li>
                        <li>• {language === 'ar' ? "استشاري تقني (مطور)" : "Technical Consultant (Developer)"}</li>
                        <li>• {language === 'ar' ? "ممثلو الأقسام (المبيعات، المالية، العمليات)" : "Department Representatives (Sales, Finance, Operations)"}</li>
                        <li>• {language === 'ar' ? "ممثلو المستخدمين النهائيين" : "End User Representatives"}</li>
                      </ul>
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "هيكل الحوكمة:" : "Governance Structure:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "إنشاء لجنة توجيهية للمشروع مع أصحاب المصلحة الرئيسيين للإشراف على التنفيذ واعتماد التغييرات وحل المشاكل."
                        : "Created a project steering committee with key stakeholders to oversee the implementation, approve changes, and resolve issues."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "خطة التواصل:" : "Communication Plan:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تأسيس اجتماعات حالة منتظمة وقوالب تقارير وقنوات تواصل لفريق المشروع وأصحاب المصلحة."
                        : "Established regular status meetings, reporting templates, and communication channels for the project team and stakeholders."
                      }
                    </div>
                  </li>
                </ul>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "نهج التنفيذ" : "Implementation Approach"}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "النهج المتدرج:" : "Phased Approach:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "قرار باتباع نهج تنفيذ متدرج بالتسلسل التالي:"
                        : "Decided on a phased implementation approach with the following sequence:"
                      }
                      <ol className={`mt-2 space-y-1 list-decimal ${language === 'ar' ? 'mr-6' : 'ml-6'}`}>
                        <li>{language === 'ar' ? "المخزون، المشتريات، المبيعات (المرحلة 1)" : "Inventory, Purchase, Sales (Phase 1)"}</li>
                        <li>{language === 'ar' ? "المحاسبة وإدارة علاقات العملاء (المرحلة 2)" : "Accounting and CRM (Phase 2)"}</li>
                        <li>{language === 'ar' ? "نقطة البيع والتجارة الإلكترونية (المرحلة 3)" : "POS and E-commerce (Phase 3)"}</li>
                      </ol>
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "استراتيجية النشر:" : "Deployment Strategy:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "اختيار نشر أودو السحابي للسهولة في الإدارة وقابلية التوسع وتقليل متطلبات البنية التحتية لتكنولوجيا المعلومات."
                        : "Opted for Odoo.sh cloud deployment for ease of management, scalability, and reduced IT infrastructure requirements."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "تطوير الجدول الزمني:" : "Timeline Development:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "إنشاء جدول زمني مفصل للمشروع مع المعالم والتبعيات وتخصيص الموارد باستخدام وحدة إدارة المشاريع في أودو."
                        : "Created a detailed project timeline with milestones, dependencies, and resource allocations using Odoo's Project Management module."
                      }
                    </div>
                  </li>
                </ul>
                
                <h2 id="step2" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "الخطوة 2: إعداد النظام" : "Step 2: System Setup"}
                </h2>
                <p>
                  {language === 'ar'
                    ? "مع اكتمال التخطيط، شرعنا في إعداد بيئة أودو 17 والتكوين الأساسي:"
                    : "With planning complete, we proceeded to set up the Odoo 17 environment and baseline configuration:"
                  }
                </p>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "إعداد البنية التحتية" : "Infrastructure Setup"}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "إنشاء مشروع Odoo.sh:" : "Odoo.sh Project Creation:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تأسيس مشروع الإنتاج على منصة Odoo.sh، بما في ذلك فروع التطوير والاختبار والإنتاج لسير عمل التطوير المناسب."
                        : "Established the production project on Odoo.sh platform, including development, staging, and production branches for proper development workflow."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "تكوين البيئة:" : "Environment Configuration:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تكوين بيئات التطوير لفريق التنفيذ مع حقوق الوصول المناسبة والتحكم في الإصدارات."
                        : "Configured development environments for the implementation team with appropriate access rights and version control."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "تثبيت الوحدات:" : "Module Installation:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تثبيت جميع الوحدات المطلوبة من متجر تطبيقات أودو وتكوين التكامل الأولي بينها."
                        : "Installed all required modules from the Odoo App Store and configured preliminary integration between them."
                      }
                    </div>
                  </li>
                </ul>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "التكوين الأساسي" : "Base Configuration"}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "معلومات الشركة:" : "Company Information:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "إعداد ملف الشركة، بما في ذلك المعلومات القانونية والشعار وتفاصيل العنوان."
                        : "Set up the company profile, including legal information, logo, and address details."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "وصول المستخدمين:" : "User Access:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "إنشاء حسابات مستخدمين لفريق التنفيذ مع حقوق الوصول المناسبة بناءً على الأدوار."
                        : "Created user accounts for the implementation team with appropriate access rights based on roles."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "البيانات الرئيسية:" : "Master Data:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تأسيس عناصر البيانات الرئيسية الأساسية:"
                        : "Established core master data elements:"
                      }
                      <ul className={`mt-2 space-y-1 ${language === 'ar' ? 'mr-6' : 'ml-6'}`}>
                        <li>• {language === 'ar' ? "دليل الحسابات" : "Chart of Accounts"}</li>
                        <li>• {language === 'ar' ? "فئات المنتجات" : "Product Categories"}</li>
                        <li>• {language === 'ar' ? "وحدات القياس" : "Units of Measure"}</li>
                        <li>• {language === 'ar' ? "شروط الدفع" : "Payment Terms"}</li>
                        <li>• {language === 'ar' ? "هيكل المستودع" : "Warehouse Structure"}</li>
                      </ul>
                    </div>
                  </li>
                </ul>
                
                <h2 id="step3" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "الخطوة 3: التكوين والتخصيص" : "Step 3: Configuration & Customization"}
                </h2>
                <p>
                  {language === 'ar'
                    ? "مع وضع النظام الأساسي في مكانه، شرعنا في التكوين التفصيلي والتخصيصات الضرورية:"
                    : "With the base system in place, we proceeded to detailed configuration and necessary customizations:"
                  }
                </p>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "تكوين الوحدات" : "Module Configuration"}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "المخزون والمستودع:" : "Inventory & Warehouse:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تكوين مواقع مستودعات متعددة وقواعد التوجيه وقواعد إعادة الطلب وطرق تقييم المخزون (FIFO لعميل التجزئة هذا)."
                        : "Configured multiple warehouse locations, routing rules, reordering rules, and inventory valuation methods (FIFO for this retail client)."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "المبيعات وإدارة علاقات العملاء:" : "Sales & CRM:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "إعداد فرق المبيعات وقنوات المبيعات ومراحل الفرص والتسجيل الآلي للعملاء المحتملين بناءً على عملية مبيعات العميل."
                        : "Set up sales teams, sales channels, opportunity stages, and automated lead scoring based on client's sales process."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "نقطة البيع:" : "Point of Sale:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تكوين محطات نقاط البيع وطرق الدفع وتخطيطات الإيصالات ودمج الأجهزة (ماسحات الباركود وطابعات الإيصالات)."
                        : "Configured POS terminals, payment methods, receipt layouts, and integrated hardware (barcode scanners, receipt printers)."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "التجارة الإلكترونية:" : "E-commerce:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "إعداد المتجر الإلكتروني مع كتالوج المنتجات ومقدمي الدفع وطرق الشحن وموضوع الموقع المخصص المطابق لعلامة الشركة التجارية."
                        : "Set up the online store with product catalog, payment providers, shipping methods, and customized website theme matching the company's brand."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "المحاسبة:" : "Accounting:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تكوين السنوات المالية ومعدلات الضرائب وطرق الدفع وعمليات تسوية البنك الآلية."
                        : "Configured fiscal years, tax rates, payment methods, and automated bank reconciliation processes."
                      }
                    </div>
                  </li>
                </ul>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "تطوير التخصيص" : "Customization Development"}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "التقارير المخصصة:" : "Custom Reports:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تطوير تقارير تحليلات مبيعات متخصصة ولوحات معلومات دوران المخزون لتلبية متطلبات الإدارة المحددة."
                        : "Developed specialized sales analytics reports and inventory turnover dashboards to meet specific management requirements."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "تكاملات API:" : "API Integrations:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "إنشاء تكاملات مخصصة مع:"
                        : "Created custom integrations with:"
                      }
                      <ul className={`mt-2 space-y-1 ${language === 'ar' ? 'mr-6' : 'ml-6'}`}>
                        <li>• {language === 'ar' ? "واجهات برمجة تطبيقات شركات الشحن لحسابات الشحن في الوقت الفعلي" : "Shipping carrier APIs for real-time shipping calculations"}</li>
                        <li>• {language === 'ar' ? "بوابة الدفع للمعالجة المتخصصة" : "Payment gateway for specialized processing"}</li>
                        <li>• {language === 'ar' ? "نظام برنامج الولاء للطرف الثالث" : "Third-party loyalty program system"}</li>
                      </ul>
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "سير العمل المخصص:" : "Custom Workflows:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تنفيذ عملية موافقة مخصصة لأوامر الشراء أعلى من عتبات معينة وموافقات خصم خاصة للمبيعات."
                        : "Implemented a custom approval process for purchase orders above certain thresholds and special discount approvals for sales."
                      }
                    </div>
                  </li>
                </ul>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "الاختبار" : "Testing"}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "اختبار الوحدة:" : "Unit Testing:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "اختبار التكوينات والتخصيصات الفردية لضمان الأداء السليم."
                        : "Tested individual configurations and customizations to ensure proper functioning."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "اختبار التكامل:" : "Integration Testing:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "اختبار التفاعل بين الوحدات المختلفة لضمان تدفق البيانات بسلاسة."
                        : "Tested the interaction between different modules to ensure seamless data flow."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "اختبار قبول المستخدم (UAT):" : "User Acceptance Testing (UAT):"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "إجراء اختبار قبول المستخدم مع المستخدمين الرئيسيين من كل قسم للتحقق من أن النظام يلبي متطلبات الأعمال."
                        : "Conducted UAT with key users from each department to validate that the system met business requirements."
                      }
                    </div>
                  </li>
                </ul>
                
                <h2 id="step4" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "الخطوة 4: ترحيل البيانات" : "Step 4: Data Migration"}
                </h2>
                <p>
                  {language === 'ar'
                    ? "مرحلة حاسمة في أي تنفيذ هي نقل بيانات الأعمال الموجودة إلى النظام الجديد:"
                    : "A critical phase in any implementation is the transfer of existing business data to the new system:"
                  }
                </p>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "إعداد البيانات" : "Data Preparation"}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "تنظيف البيانات:" : "Data Cleansing:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تنظيف وتوحيد البيانات من الأنظمة القديمة، وإزالة التكرارات وحل التناقضات."
                        : "Cleaned and standardized data from legacy systems, removing duplicates and resolving inconsistencies."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "تخطيط البيانات:" : "Data Mapping:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "إنشاء تخطيطات حقول مفصلة بين الأنظمة القديمة وأودو، وتحديد التحويلات المطلوبة أثناء الترحيل."
                        : "Created detailed field mappings between legacy systems and Odoo, identifying transformations needed during migration."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "استراتيجية الترحيل:" : "Migration Strategy:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تطوير نهج ترحيل بيانات متدرج متماشٍ مع تسلسل تنفيذ الوحدات."
                        : "Developed a phased data migration approach aligned with the module implementation sequence."
                      }
                    </div>
                  </li>
                </ul>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "تنفيذ الترحيل" : "Migration Execution"}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "سكريبتات الترحيل:" : "Migration Scripts:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "إنشاء واختبار سكريبتات ETL (استخراج، تحويل، تحميل) لكل نوع بيانات يتم ترحيله."
                        : "Created and tested ETL (Extract, Transform, Load) scripts for each data type to be migrated."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "ترحيلات الاختبار:" : "Test Migrations:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تنفيذ ترحيلات اختبار متعددة إلى بيئة التدريج لتحديد وحل المشاكل."
                        : "Performed multiple test migrations to the staging environment to identify and resolve issues."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "التحقق من صحة البيانات:" : "Data Validation:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تأسيس عملية تحقق شاملة لضمان سلامة البيانات بعد الترحيل، بما في ذلك الفحوصات الآلية والتحقق اليدوي من قبل مستخدمي الأعمال."
                        : "Established a comprehensive validation process to ensure data integrity after migration, including automated checks and manual verification by business users."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "الترحيل النهائي:" : "Final Migration:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تنفيذ ترحيل البيانات النهائي خلال نافزة التشغيل المباشر لكل مرحلة، مع اتباع خطة انتقال مفصلة."
                        : "Executed the final data migration during the go-live window for each phase, following a detailed cutover plan."
                      }
                    </div>
                  </li>
                </ul>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "التدريب ودعم البدء المباشر" : "Training and Go-Live Support"}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "برنامج التدريب:" : "Training Program:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تطوير مواد تدريب قائمة على الأدوار وإجراء جلسات تدريب لمجموعات مستخدمين مختلفة."
                        : "Developed role-based training materials and conducted training sessions for different user groups."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "قائمة مراجعة البدء المباشر:" : "Go-Live Checklist:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "إنشاء والتحقق من قائمة مراجعة شاملة للبدء المباشر لكل مرحلة لضمان تلبية جميع المتطلبات المسبقة."
                        : "Created and verified a comprehensive go-live checklist for each phase to ensure all prerequisites were met."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "فريق الدعم:" : "Support Team:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تأسيس فريق دعم مخصص لأول بضعة أسابيع بعد البدء المباشر لكل مرحلة لمعالجة المشاكل بسرعة."
                        : "Established a dedicated support team for the first few weeks after each phase go-live to quickly address issues."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "التوثيق:" : "Documentation:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "توفير أدلة مستخدم شاملة وإجراءات تشغيل قياسية وتوثيق النظام."
                        : "Provided comprehensive user guides, SOPs (Standard Operating Procedures), and system documentation."
                      }
                    </div>
                  </li>
                </ul>
                
                <h2 id="odoo-project-management" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "إدارة مشاريع أودو" : "Odoo Project Management"}
                </h2>
                <p>
                  {language === 'ar'
                    ? "ميزة رئيسية لاستخدام أودو 17 لمشاريع التنفيذ هي الاستفادة من قدرات إدارة المشاريع الخاصة به للتخطيط وتتبع التنفيذ:"
                    : "A key advantage of using Odoo 17 for implementation projects is leveraging its own project management capabilities to plan and track the implementation:"
                  }
                </p>
                
                {/* Project Management Chart */}
                <div className="my-8 text-center">
                  <img 
                    src={projectManagementWorkflowPath} 
                    alt={language === 'ar' ? "سير عمل إدارة مشاريع أودو 17" : "Odoo 17 Project Management Workflow"}
                    className="mx-auto max-w-full h-auto rounded-lg shadow-md"
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    {language === 'ar' ? "سير عمل إدارة مشاريع أودو 17" : "Odoo 17 Project Management Workflow"}
                  </p>
                </div>
                
                <h3 className={`font-bold text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "كيف أدرنا المشروع في أودو 17" : "How We Managed the Project in Odoo 17"}
                </h3>
                <p>
                  {language === 'ar'
                    ? "لتنفيذ أعمال التجزئة الخاص بنا، استخدمنا وحدة إدارة المشاريع في أودو بالطرق التالية:"
                    : "For our retail business implementation, we utilized Odoo's Project Management module in the following ways:"
                  }
                </p>
                
                <h4 className={`font-semibold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "هيكل المشروع" : "Project Structure"}
                </h4>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "المشروع الرئيسي:" : "Master Project:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "إنشاء مشروع تنفيذ شامل مع المراحل كمشاريع فرعية."
                        : "Created an overall implementation project with phases as sub-projects."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "تسلسل المهام:" : "Task Hierarchy:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تأسيس هيكل مهام هرمي مع تقسيم المخرجات الرئيسية إلى مهام فرعية."
                        : "Established a hierarchical task structure with main deliverables broken down into sub-tasks."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "تبعيات المهام:" : "Task Dependencies:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تكوين التبعيات بين المهام لإدارة المسار الحرج وضمان التسلسل المناسب."
                        : "Configured dependencies between tasks to manage the critical path and ensure proper sequencing."
                      }
                    </div>
                  </li>
                </ul>
                
                <h4 className={`font-semibold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "تتبع التقدم" : "Progress Tracking"}
                </h4>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "مخططات الإنجاز:" : "Burndown Charts:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "استخدام مخططات الإنجاز لتتبع التقدم مقابل الجداول الزمنية المخططة لكل مرحلة."
                        : "Used burndown charts to track progress against planned timelines for each phase."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "تقارير الحالة:" : "Status Reporting:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "إنتاج تقارير حالة أسبوعية آلية للتواصل مع أصحاب المصلحة."
                        : "Generated automated weekly status reports for stakeholder communication."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "تخصيص الموارد:" : "Resource Allocation:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تتبع أعباء عمل أعضاء الفريق وتعديل تخصيصات الموارد لمعالجة الاختناقات."
                        : "Tracked team member workloads and adjusted resource allocations to address bottlenecks."
                      }
                    </div>
                  </li>
                </ul>
                
                <h4 className={`font-semibold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "ميزات التعاون" : "Collaboration Features"}
                </h4>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "مناقشات المهام:" : "Task Discussions:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "استخدام ميزة المناقشة المدمجة لكل مهمة للحفاظ على تاريخ التواصل والقرارات."
                        : "Used the integrated discussion feature for each task to maintain communication history and decisions."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "مشاركة المستندات:" : "Document Sharing:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "إرفاق المستندات والمواصفات ونتائج الاختبار ذات الصلة مباشرة بالمهام للمراجعة السهلة."
                        : "Attached relevant documents, specifications, and test results directly to tasks for easy reference."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "سير عمل الموافقات:" : "Approval Workflows:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تنفيذ عمليات موافقة للمخرجات والمعالم الرئيسية."
                        : "Implemented approval processes for key deliverables and milestones."
                      }
                    </div>
                  </li>
                </ul>
                
                <h4 className={`font-semibold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "إدارة المشاكل" : "Issue Management"}
                </h4>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "تتبع المشاكل:" : "Issue Tracking:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "إنشاء مشروع مخصص لتتبع المشاكل المحددة أثناء الاختبار والتنفيذ."
                        : "Created a dedicated project for tracking issues identified during testing and implementation."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "نظام الأولويات:" : "Priority System:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "استخدام تصنيف الأولويات لضمان معالجة المشاكل الحرجة أولاً."
                        : "Used priority tagging to ensure critical issues were addressed first."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "تتبع الحلول:" : "Resolution Tracking:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "الحفاظ على مقاييس وقت حل المشاكل وتصنيف المشاكل لتحديد الأنماط."
                        : "Maintained metrics on issue resolution time and categorized issues to identify patterns."
                      }
                    </div>
                  </li>
                </ul>
                
                {/* Common Challenges and Solutions Image */}
                <div className="my-8 text-center">
                  <img 
                    src={challengesSolutionsPath} 
                    alt={language === 'ar' ? "التحديات الشائعة والحلول في تنفيذ أودو ERP" : "Odoo ERP Implementation Common Challenges and Solutions"}
                    className="mx-auto max-w-full h-auto rounded-lg shadow-md"
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    {language === 'ar' ? "التحديات الشائعة والحلول في تنفيذ أودو ERP" : "Odoo ERP Implementation Common Challenges and Solutions"}
                  </p>
                </div>
                
                <h2 id="benefits" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "الفوائد المحققة مع أودو 17" : "Benefits Achieved with Odoo 17"}
                </h2>
                <p>
                  {language === 'ar'
                    ? "بعد التنفيذ الناجح، شهد عميل التجزئة لدينا تحسينات كبيرة عبر مجالات أعمال متعددة:"
                    : "Following the successful implementation, our retail client experienced significant improvements across multiple business areas:"
                  }
                </p>
                
                {/* Benefits Flowchart */}
                <div className="my-8 text-center">
                  <img 
                    src={benefitsImagePath} 
                    alt={language === 'ar' ? 'فوائد تطبيق أودو 17' : 'Benefits of Odoo 17 Implementation'}
                    className="mx-auto max-w-full h-auto rounded-lg shadow-md"
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    {language === 'ar' ? "الفوائد المحققة مع تنفيذ أودو 17" : "Benefits Achieved with Odoo 17 Implementation"}
                  </p>
                </div>
                
                <h3 className={`font-bold text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "التحسينات التشغيلية" : "Operational Improvements"}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "دقة المخزون:" : "Inventory Accuracy:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تحسن من 82% إلى 97% من خلال التتبع في الوقت الفعلي وإدارة المخزون الآلية."
                        : "Improved from 82% to 97% through real-time tracking and automated inventory management."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "وقت معالجة الطلبات:" : "Order Processing Time:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "انخفض بنسبة 65% مع سير العمل المبسط والموافقات الآلية."
                        : "Reduced by 65% with streamlined workflows and automated approvals."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "كفاءة التقارير:" : "Reporting Efficiency:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "انخفض وقت التقارير المالية والتشغيلية من أيام إلى دقائق مع لوحات المعلومات في الوقت الفعلي."
                        : "Financial and operational reporting time decreased from days to minutes with real-time dashboards."
                      }
                    </div>
                  </li>
                </ul>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "الفوائد المالية" : "Financial Benefits"}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "تقليل التكاليف:" : "Cost Reduction:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "انخفاض شامل بنسبة 12% في التكاليف التشغيلية من خلال تحسين العمليات وتقليل العمل اليدوي."
                        : "12% overall decrease in operational costs through optimized processes and reduced manual work."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "تكاليف حمل المخزون:" : "Inventory Carrying Costs:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "انخفضت بنسبة 18% من خلال تحسين التنبؤ وتحسين المخزون."
                        : "Reduced by 18% through improved forecasting and inventory optimization."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "زيادة الإيرادات:" : "Revenue Increase:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "نمو بنسبة 15% في المبيعات عبر الإنترنت خلال ثلاثة أشهر من نشر وحدة التجارة الإلكترونية."
                        : "15% growth in online sales within three months of e-commerce module deployment."
                      }
                    </div>
                  </li>
                </ul>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "تجربة العملاء" : "Customer Experience"}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "دقة الطلبات:" : "Order Accuracy:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تحسنت إلى 99.5% مع الأنظمة المتكاملة وتقليل إدخال البيانات اليدوي."
                        : "Improved to 99.5% with integrated systems and reduced manual data entry."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "وقت الاستجابة لخدمة العملاء:" : "Customer Service Response Time:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "انخفض من ساعات إلى دقائق مع الوصول المركزي لمعلومات العملاء."
                        : "Decreased from hours to minutes with centralized customer information access."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "تجربة القنوات المتعددة:" : "Omnichannel Experience:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تجربة تسوق سلسة عبر المتاجر الفعلية والمنصات الإلكترونية أدت إلى زيادة 25% في درجات رضا العملاء."
                        : "Seamless shopping experience across physical stores and online platforms led to a 25% increase in customer satisfaction scores."
                      }
                    </div>
                  </li>
                </ul>
                
                <h2 id="conclusion" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "الخلاصة" : "Conclusion"}
                </h2>
                <p>
                  {language === 'ar'
                    ? "يوضح مثال مشروع أودو 17 هذا الإمكانات التحويلية للتنفيذ المخطط جيداً والمنفذ بشكل صحيح لأعمال التجزئة. تشمل عوامل النجاح الرئيسية في هذا التنفيذ:"
                    : "This Odoo 17 project example demonstrates the transformative potential of a well-planned and executed implementation for retail businesses. The key success factors in this implementation included:"
                  }
                </p>
                <ul className={`space-y-2 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li>• {language === 'ar' ? "التخطيط الشامل وتحليل المتطلبات" : "Thorough planning and requirements analysis"}</li>
                  <li>• {language === 'ar' ? "نهج تنفيذ متدرج يدير المخاطر مع تقديم فوائد مبكرة" : "A phased implementation approach that managed risk while delivering early benefits"}</li>
                  <li>• {language === 'ar' ? "حوكمة مشروع قوية ومشاركة أصحاب المصلحة" : "Strong project governance and stakeholder engagement"}</li>
                  <li>• {language === 'ar' ? "الاستخدام الفعال لقدرات إدارة المشاريع في أودو لإدارة التنفيذ" : "Effective use of Odoo's project management capabilities to manage the implementation"}</li>
                  <li>• {language === 'ar' ? "الاختبار الشامل والتحقق من صحة البيانات" : "Comprehensive testing and data validation"}</li>
                  <li>• {language === 'ar' ? "تدريب المستخدمين المركز وإدارة التغيير" : "Focused user training and change management"}</li>
                </ul>
                <p className="mt-4">
                  {language === 'ar'
                    ? "من خلال اتباع نهج منظم مماثل لدراسة الحالة هذه، يمكن للشركات تعظيم فرص تنفيذ أودو الناجح وتحقيق تحسينات كبيرة في التشغيل والمالية وتجربة العملاء."
                    : "By following a structured approach similar to this case study, businesses can maximize the chances of a successful Odoo implementation and achieve significant operational, financial, and customer experience improvements."
                  }
                </p>
                <p className="mt-4">
                  {language === 'ar'
                    ? "كشريك فضي معتمد لأودو، تختص أنظمة الإدارة الدقيقة في تنفيذ حلول أودو للشركات عبر المملكة العربية السعودية والشرق الأوسط. يجلب فريقنا خبرة واسعة في التجزئة والصناعات الأخرى، مما يضمن أن تنفيذ أودو الخاص بك مصمم لاحتياجات عملك المحددة ويحقق أقصى قيمة."
                    : "As a certified Odoo Silver Partner, Accurate Management Systems specializes in implementing Odoo solutions for businesses across Saudi Arabia and the Middle East. Our team brings extensive experience in retail and other industries, ensuring that your Odoo implementation is tailored to your specific business needs and delivers maximum value."
                  }
                </p>
                
                <div className={`bg-gray-50 p-6 rounded-lg mt-10 ${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className="font-black text-lg text-[#000000] mb-4">
                    {language === 'ar' ? "هل أنت مستعد لبدء رحلة تنفيذ أودو 17؟" : "Ready to Start Your Odoo 17 Implementation Journey?"}
                  </h3>
                  <p className="mb-4">
                    {language === 'ar'
                      ? "تواصل مع فريق خبراء أودو لدينا اليوم لمناقشة كيف يمكننا مساعدتك في تخطيط وتنفيذ تنفيذ ناجح لأودو 17 لعملك."
                      : "Contact our team of Odoo experts today to discuss how we can help you plan and execute a successful Odoo 17 implementation for your business."
                    }
                  </p>
                  <div className={`flex flex-wrap gap-3 ${language === 'ar' ? 'justify-end' : ''}`}>
                    <Link href="/contact">
                      <Button className="rounded-full">
                        {language === 'ar' ? "اطلب استشارة مجانية" : "Request a Free Consultation"}
                      </Button>
                    </Link>
                    <Link href="/services/odoo-implementation">
                      <Button variant="outline" className="rounded-full">
                        {language === 'ar' ? "تعرف على خدمات التنفيذ لدينا" : "Learn About Our Implementation Services"}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
              
              {/* Related Articles */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className={`font-black text-2xl text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "مقالات ذات صلة" : "Related Articles"}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="shadow-md hover:shadow-xl transition-shadow duration-300">
                    <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h4 className="font-black text-lg text-[#000000] mb-2">
                        <Link href="/blog/erp-implementation-approaches" className="hover:text-primary">
                          {language === 'ar'
                            ? "مناهج تنفيذ تخطيط موارد المؤسسات: اختيار أفضل استراتيجية"
                            : "ERP Implementation Approaches: Choosing the Best Strategy"
                          }
                        </Link>
                      </h4>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {language === 'ar'
                          ? "استكشف استراتيجيات ومنهجيات تنفيذ تخطيط موارد المؤسسات المختلفة لتحديد النهج الذي يتماشى بشكل أفضل مع أهداف مؤسستك."
                          : "Explore different ERP implementation strategies and methodologies to determine which approach aligns best with your organization's goals."
                        }
                      </p>
                      <div className={`flex items-center justify-between ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <span className="text-xs text-gray-500">
                          {language === 'ar' ? "22 مارس 2024" : "March 22, 2024"}
                        </span>
                        <Link href="/blog/erp-implementation-approaches" className={`text-primary text-sm font-semibold flex items-center hover:underline ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                          {language === 'ar' ? "اقرأ المزيد" : "Read More"} 
                          <ArrowRight className={`h-3 w-3 ${language === 'ar' ? 'mr-1 rotate-180' : 'ml-1'}`} />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="shadow-md hover:shadow-xl transition-shadow duration-300">
                    <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h4 className="font-black text-lg text-[#000000] mb-2">
                        <Link href="/blog/odoo-erp-implementation-costs" className="hover:text-primary">
                          {language === 'ar'
                            ? "تفصيل شامل لتكاليف تنفيذ أودو ERP"
                            : "Comprehensive Breakdown of Odoo ERP Implementation Costs"
                          }
                        </Link>
                      </h4>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {language === 'ar'
                          ? "فهم العوامل التي تؤثر على تكاليف تنفيذ أودو ERP وكيفية وضع الميزانية بفعالية لمشروعك."
                          : "Understanding the factors that influence Odoo ERP implementation costs and how to budget effectively for your project."
                        }
                      </p>
                      <div className={`flex items-center justify-between ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <span className="text-xs text-gray-500">
                          {language === 'ar' ? "15 يناير 2024" : "January 15, 2024"}
                        </span>
                        <Link href="/blog/odoo-erp-implementation-costs" className={`text-primary text-sm font-semibold flex items-center hover:underline ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                          {language === 'ar' ? "اقرأ المزيد" : "Read More"}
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
          <div className={`container mx-auto px-4 text-center max-w-3xl ${language === 'ar' ? 'text-right' : ''}`}>
            <h2 className="text-3xl font-black text-[#000000] mb-4">
              {language === 'ar' ? "حول أعمالك مع أودو 17" : "Transform Your Business with Odoo 17"}
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              {language === 'ar'
                ? "دع فريقنا من استشاريي أودو ذوي الخبرة يرشدك عبر تنفيذ ناجح يحقق قيمة تجارية حقيقية وعائد على الاستثمار."
                : "Let our team of experienced Odoo consultants guide you through a successful implementation that delivers real business value and ROI."
              }
            </p>
            <div className={`flex flex-wrap gap-4 ${language === 'ar' ? 'justify-center' : 'justify-center'}`}>
              <Link href="/contact">
                <Button className="rounded-full" size="lg">
                  {language === 'ar' ? "ابدأ رحلة أودو اليوم" : "Start Your Odoo Journey Today"}
                </Button>
              </Link>
              <Link href="/services/odoo-implementation">
                <Button variant="outline" className="rounded-full" size="lg">
                  {language === 'ar' ? "استكشف عملية التنفيذ لدينا" : "Explore Our Implementation Process"}
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
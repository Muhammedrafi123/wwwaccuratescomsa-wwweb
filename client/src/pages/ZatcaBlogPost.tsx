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
  ArrowRight
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import PatternBackground from "@/assets/svg/PatternBackground";
import ZatcaComplianceChart from "@/assets/svg/ZatcaComplianceChart";
import ZatcaBlogBanner from "@/assets/svg/ZatcaBlogBanner";

export default function ZatcaBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  
  const getPageTitle = () => {
    return language === 'ar' 
      ? 'الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك في أودو: ما تحتاج الشركات السعودية معرفته'
      : 'ZATCA E-Invoicing in Odoo: What Saudi Businesses Need to Know';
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
          ? "الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك في أودو: ما تحتاج الشركات السعودية معرفته"
          : "ZATCA E-Invoicing in Odoo: What Saudi Businesses Need to Know"
        }
        description={language === 'ar'
          ? "فهم متطلبات الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك أمر ضروري للشركات في المملكة العربية السعودية. يغطي هذا الدليل كل ما تحتاج معرفته حول تحقيق الامتثال باستخدام أودو."
          : "Understanding ZATCA e-invoicing requirements is essential for businesses in Saudi Arabia. This guide covers everything you need to know about achieving compliance with Odoo."
        }
        keywords={language === 'ar'
          ? [
              "الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك",
              "امتثال أودو لهيئة الزكاة والضريبة والجمارك",
              "الفاتورة الإلكترونية السعودية",
              "الفوترة الإلكترونية المملكة العربية السعودية",
              "أودو المملكة العربية السعودية",
              "متطلبات هيئة الزكاة والضريبة والجمارك",
              "تنفيذ الفاتورة الإلكترونية",
              "امتثال ضريبي أودو",
              "هيئة الضرائب السعودية أودو"
            ]
          : [
              "ZATCA e-invoicing", 
              "Odoo ZATCA compliance", 
              "Saudi e-invoice", 
              "Electronic invoicing KSA", 
              "Odoo Saudi Arabia", 
              "ZATCA requirements", 
              "E-invoice implementation", 
              "Odoo tax compliance", 
              "Saudi tax authority Odoo"
            ]
        }
        ogType="article"
        alternateLanguages={hreflangLinks}
      />
      <main className="pb-8" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        {/* Hero Section */}
        {/* Banner */}
        <section className="relative">
          <div className="w-full h-auto">
            <ZatcaBlogBanner className="w-full" />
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
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="inline-block bg-primary/10 text-primary text-sm px-3 py-1 rounded-full font-black">
                  {language === 'ar' ? 'امتثال هيئة الزكاة والضريبة والجمارك' : 'ZATCA Compliance'}
                </span>
                <div className="flex items-center text-gray-500 text-sm">
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '٢٢ يونيو ٢٠٢٣' : 'June 22, 2023'}</span>
                </div>
                <div className="flex items-center text-gray-500 text-sm">
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '٦ دقائق للقراءة' : '6 min read'}</span>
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
                            {language === 'ar' ? 'مشاركة هذا المقال' : 'Share this article'}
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
                            {copied ? 
                              <span className="text-xs text-green-600">
                                {language === 'ar' ? 'تم النسخ!' : 'Copied!'}
                              </span> 
                              : <Copy className="h-3 w-3" />
                            }
                          </Button>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              
              <h1 className={`text-4xl lg:text-5xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك في أودو: ما تحتاج الشركات السعودية معرفته'
                  : 'ZATCA E-Invoicing in Odoo: What Saudi Businesses Need to Know'
                }
              </h1>
              
              <p className={`text-xl text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'فهم متطلبات الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك أمر ضروري للشركات في المملكة العربية السعودية. يغطي هذا الدليل كل ما تحتاج إلى معرفته حول تحقيق الامتثال باستخدام أودو.'
                  : 'Understanding ZATCA e-invoicing requirements is essential for businesses in Saudi Arabia. This guide covers everything you need to know about achieving compliance with Odoo.'
                }
              </p>
              
              {/* Author Info */}
              <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-gray-500" />
                </div>
                <div className={language === 'ar' ? 'text-right' : ''}>
                  <h3 className="font-black text-lg">Mohammed Roshan</h3>
                  <p className="text-gray-600 text-sm mb-1">
                    {language === 'ar' 
                      ? 'مستشار وظيفي أودو | أنظمة إدارة أكيوريت'
                      : 'Odoo Functional Consultant | Accurate Management Systems'
                    }
                  </p>
                  <div className={`flex items-center gap-3 ${language === 'ar' ? 'justify-end' : ''}`}>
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
              
              <div className={`flex ${language === 'ar' ? 'justify-end' : 'justify-start'} mb-4`}>
                <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-4 py-2 rounded-lg inline-flex items-center">
                  {language === 'ar' ? (
                    <>
                      <span className="ml-1 font-black">شريك فضي</span>
                      <span className="font-black text-xl mx-1">أودو</span>
                      <span className="mr-1 font-black">معتمد</span>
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
                  <h3 className={`font-black text-lg mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'جدول المحتويات' : 'Table of Contents'}
                  </h3>
                  <ul className={`space-y-2 text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'} text-primary`} />
                      <a href="#introduction" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'ما هي الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك؟' : 'What is ZATCA E-Invoicing?'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'} text-primary`} />
                      <a href="#requirements" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'متطلبات الامتثال لهيئة الزكاة والضريبة والجمارك' : 'ZATCA Compliance Requirements'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'} text-primary`} />
                      <a href="#phases" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'مراحل تنفيذ الفوترة الإلكترونية' : 'E-Invoicing Implementation Phases'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'} text-primary`} />
                      <a href="#odoo-implementation" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'تنفيذ الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك في أودو' : 'Implementing ZATCA E-Invoicing in Odoo'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'} text-primary`} />
                      <a href="#challenges" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'التحديات الشائعة والحلول' : 'Common Challenges and Solutions'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'} text-primary`} />
                      <a href="#benefits" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'فوائد الامتثال للفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك' : 'Benefits of ZATCA E-Invoicing Compliance'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'} text-primary`} />
                      <a href="#conclusion" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'الخلاصة' : 'Conclusion'}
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
                <h2 id="introduction" className="scroll-mt-20 font-black text-[#000000]">
                  {language === 'ar' ? 'ما هي الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك؟' : 'What is ZATCA E-Invoicing?'}
                </h2>
                <p>
                  {language === 'ar'
                    ? 'الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك، المعروفة أيضاً باسم "فاتورة" في المملكة العربية السعودية، هي نظام إلكتروني يتطلب من الشركات إنشاء وإدارة وتخزين الفواتير بتنسيق إلكتروني وفقاً لمعايير ومتطلبات محددة وضعتها السلطات الضريبية السعودية.'
                    : 'ZATCA (Zakat, Tax and Customs Authority) e-invoicing, also known as "Fatoora" in Saudi Arabia, is an electronic system that requires businesses to generate, manage, and store invoices in electronic format according to specific standards and requirements set by the Saudi tax authorities.'
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? 'تم تنفيذها كجزء من مبادرات رؤية المملكة العربية السعودية 2030 لتحسين شفافية الأعمال وتقليل التهرب الضريبي وتبسيط العمليات التجارية، أصبحت الفوترة الإلكترونية إلزامية لجميع الشركات العاملة في المملكة العربية السعودية اعتباراً من 4 ديسمبر 2021 (المرحلة الأولى)، مع متطلبات تكامل أكثر صرامة في المرحلة الثانية (التكامل مع منصة هيئة الزكاة والضريبة والجمارك) أصبحت إلزامية في يناير 2023.'
                    : 'Implemented as part of Saudi Arabia\'s Vision 2030 initiatives to improve business transparency, reduce tax evasion, and streamline business operations, e-invoicing became mandatory for all businesses operating in Saudi Arabia effective December 4, 2021 (Phase 1), with more stringent integration requirements in Phase 2 (integrating with the ZATCA platform) becoming mandatory in January 2023.'
                  }
                </p>
                
                <h2 id="requirements" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? 'متطلبات الامتثال لهيئة الزكاة والضريبة والجمارك' : 'ZATCA Compliance Requirements'}
                </h2>
                <p>
                  {language === 'ar'
                    ? 'للامتثال لأنظمة الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك، يجب على الشركات الوفاء بعدة متطلبات رئيسية:'
                    : 'To comply with ZATCA e-invoicing regulations, businesses must meet several key requirements:'
                  }
                </p>
                <ul>
                  <li>
                    <strong>
                      {language === 'ar' ? 'التنسيق الإلكتروني:' : 'Electronic Format:'}
                    </strong>
                    {language === 'ar'
                      ? ' يجب إنشاء وتخزين جميع الفواتير بتنسيق إلكتروني.'
                      : ' All invoices must be generated and stored in electronic format.'
                    }
                  </li>
                  <li>
                    <strong>
                      {language === 'ar' ? 'رموز الاستجابة السريعة:' : 'QR Codes:'}
                    </strong>
                    {language === 'ar'
                      ? ' يجب أن تتضمن الفواتير الضريبية رموز استجابة سريعة تحتوي على تفاصيل الفاتورة المحددة.'
                      : ' Tax invoices must include QR codes containing specific invoice details.'
                    }
                  </li>
                  <li>
                    <strong>
                      {language === 'ar' ? 'التوقيعات الإلكترونية:' : 'Electronic Signatures:'}
                    </strong>
                    {language === 'ar'
                      ? ' يجب أن تتضمن الفواتير توقيعات إلكترونية للمصادقة.'
                      : ' Invoices must include electronic signatures for authentication.'
                    }
                  </li>
                  <li>
                    <strong>
                      {language === 'ar' ? 'التكامل في الوقت الفعلي:' : 'Real-time Integration:'}
                    </strong>
                    {language === 'ar'
                      ? ' في المرحلة الثانية، يجب دمج الفواتير في الوقت الفعلي مع منصة هيئة الزكاة والضريبة والجمارك.'
                      : ' In Phase 2, invoices must be integrated in real-time with the ZATCA platform.'
                    }
                  </li>
                  <li>
                    <strong>
                      {language === 'ar' ? 'حقول البيانات المحددة:' : 'Specified Data Fields:'}
                    </strong>
                    {language === 'ar'
                      ? ' يجب أن تتضمن الفواتير حقول البيانات المحددة المطلوبة من هيئة الزكاة والضريبة والجمارك.'
                      : ' Invoices must include specific data fields required by ZATCA.'
                    }
                  </li>
                  <li>
                    <strong>
                      {language === 'ar' ? 'اللغة العربية:' : 'Arabic Language:'}
                    </strong>
                    {language === 'ar'
                      ? ' يجب أن تكون معلومات الفاتورة متاحة باللغة العربية بالإضافة إلى أي لغة أخرى.'
                      : ' Invoice information must be available in Arabic in addition to any other language.'
                    }
                  </li>
                  <li>
                    <strong>
                      {language === 'ar' ? 'حفظ السجلات:' : 'Record Keeping:'}
                    </strong>
                    {language === 'ar'
                      ? ' يجب تخزين الفواتير الإلكترونية لمدة 6 سنوات على الأقل.'
                      : ' E-invoices must be stored for at least 6 years.'
                    }
                  </li>
                </ul>
                
                <h2 id="phases" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? 'مراحل تنفيذ الفوترة الإلكترونية' : 'E-Invoicing Implementation Phases'}
                </h2>
                <p>
                  {language === 'ar'
                    ? 'نفذت هيئة الزكاة والضريبة والجمارك الفوترة الإلكترونية في مرحلتين رئيسيتين:'
                    : 'ZATCA has implemented e-invoicing in two main phases:'
                  }
                </p>
                
                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? 'المرحلة الأولى: الإنشاء والتخزين' : 'Phase 1: Generation and Storage'}
                </h3>
                <p>
                  {language === 'ar'
                    ? 'اعتباراً من 4 ديسمبر 2021، كان مطلوباً من الشركات:'
                    : 'Effective from December 4, 2021, businesses were required to:'
                  }
                </p>
                <ul>
                  <li>
                    {language === 'ar'
                      ? 'إنشاء وتخزين الفواتير الضريبية إلكترونياً'
                      : 'Generate and store tax invoices electronically'
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? 'تضمين رموز الاستجابة السريعة على الفواتير الضريبية'
                      : 'Include QR codes on tax invoices'
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? 'تضمين جميع الحقول المطلوبة في الفواتير'
                      : 'Include all required fields on invoices'
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? 'ضمان ميزات مكافحة التلاعب'
                      : 'Ensure anti-tampering features'
                    }
                  </li>
                </ul>
                
                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? 'المرحلة الثانية: التكامل والتصديق' : 'Phase 2: Integration and Clearance'}
                </h3>
                <p>
                  {language === 'ar'
                    ? 'اعتباراً من 1 يناير 2023، يجب على الشركات إضافياً:'
                    : 'Effective from January 1, 2023, businesses must additionally:'
                  }
                </p>
                <ul>
                  <li>
                    {language === 'ar'
                      ? 'دمج أنظمة الفوترة الإلكترونية الخاصة بهم مع منصة هيئة الزكاة والضريبة والجمارك'
                      : 'Integrate their e-invoicing systems with the ZATCA platform'
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? 'تقديم فواتير ضريبية من الشركات إلى الشركات للتصديق قبل إصدارها للعملاء'
                      : 'Submit B2B tax invoices for clearance before issuing them to customers'
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? 'الإبلاغ عن الفواتير الضريبية المبسطة من الشركات إلى المستهلكين لهيئة الزكاة والضريبة والجمارك خلال 24 ساعة من الإصدار'
                      : 'Report B2C simplified tax invoices to ZATCA within 24 hours of issuance'
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? 'تنفيذ الميزات التشفيرية (التوقيعات الإلكترونية، إلخ)'
                      : 'Implement cryptographic features (electronic signatures, etc.)'
                    }
                  </li>
                </ul>
                
                <figure className="my-8">
                  <ZatcaComplianceChart className="w-full h-auto" />
                  <figcaption className="text-center text-sm text-gray-500 mt-2">
                    {language === 'ar'
                      ? 'الشكل 1: مراحل تنفيذ الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك وتدفق العملية'
                      : 'Figure 1: ZATCA E-Invoicing Implementation Phases and Process Flow'
                    }
                  </figcaption>
                </figure>
                
                <h2 id="odoo-implementation" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? 'تنفيذ الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك في أودو' : 'Implementing ZATCA E-Invoicing in Odoo'}
                </h2>
                <p>
                  {language === 'ar'
                    ? 'أودو، كنظام تخطيط موارد المؤسسات شامل، يقدم حلولاً لتنفيذ الامتثال للفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك للشركات السعودية. إليك كيفية تنفيذ الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك في أودو:'
                    : 'Odoo, as a comprehensive ERP system, offers solutions to implement ZATCA e-invoicing compliance for Saudi businesses. Here\'s how to implement ZATCA e-invoicing in Odoo:'
                  }
                </p>
                
                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? '1. تثبيت وحدة الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك' : '1. Install the ZATCA E-Invoicing Module'}
                </h3>
                <p>
                  {language === 'ar'
                    ? 'يوفر أودو وحدة متخصصة للامتثال للفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك. يمكن تثبيت هذه الوحدة من سوق تطبيقات أودو أو من خلال تنفيذ مخصص بواسطة شركاء أودو المعتمدين مثل أنظمة إدارة أكيوريت.'
                    : 'Odoo provides a specialized module for ZATCA e-invoicing compliance. This module can be installed from the Odoo Apps marketplace or through a custom implementation by certified Odoo partners like Accurate Management Systems.'
                  }
                </p>
                
                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? '2. تكوين معلومات الشركة' : '2. Configure Company Information'}
                </h3>
                <p>
                  {language === 'ar'
                    ? 'تأكد من أن معلومات شركتك في أودو مكتملة ودقيقة، بما في ذلك:'
                    : 'Ensure your company information in Odoo is complete and accurate, including:'
                  }
                </p>
                <ul>
                  <li>
                    {language === 'ar'
                      ? 'اسم الشركة باللغتين العربية والإنجليزية'
                      : 'Company name in both English and Arabic'
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? 'رقم تسجيل ضريبة القيمة المضافة'
                      : 'VAT registration number'
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? 'تفاصيل العنوان الكاملة'
                      : 'Complete address details'
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? 'معلومات الاتصال'
                      : 'Contact information'
                    }
                  </li>
                </ul>
                
                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? '3. إعداد الشهادات الرقمية' : '3. Set Up Digital Certificates'}
                </h3>
                <p>
                  {language === 'ar'
                    ? 'للامتثال للمرحلة الثانية، ستحتاج إلى الحصول على الشهادات الرقمية من هيئة الزكاة والضريبة والجمارك وتكوينها في أودو:'
                    : 'For Phase 2 compliance, you\'ll need to obtain digital certificates from ZATCA and configure them in Odoo:'
                  }
                </p>
                <ul>
                  <li>
                    {language === 'ar'
                      ? 'شهادة الامتثال (CSID)'
                      : 'Compliance certificate (CSID)'
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? 'شهادة الإنتاج'
                      : 'Production certificate'
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? 'المفتاح الخاص'
                      : 'Private key'
                    }
                  </li>
                </ul>
                
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 my-6">
                  <h4 className="font-bold text-blue-700">
                    {language === 'ar' ? 'ملاحظة مهمة' : 'Important Note'}
                  </h4>
                  <p className="text-blue-700">
                    {language === 'ar'
                      ? 'تحتاج الشهادات الرقمية إلى التجديد بشكل دوري. تأكد من تتبع تواريخ انتهاء الصلاحية وتجديدها قبل انتهاء صلاحيتها للحفاظ على الامتثال المستمر.'
                      : 'The digital certificates need to be renewed periodically. Make sure to track expiration dates and renew them before they expire to maintain continuous compliance.'
                    }
                  </p>
                </div>
                
                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? '4. تكوين قوالب الفواتير' : '4. Configure Invoice Templates'}
                </h3>
                <p>
                  {language === 'ar'
                    ? 'قم بتعديل قوالب الفواتير في أودو لتتضمن جميع العناصر المطلوبة من هيئة الزكاة والضريبة والجمارك:'
                    : 'Modify your invoice templates in Odoo to include all required ZATCA elements:'
                  }
                </p>
                <ul>
                  <li>
                    {language === 'ar'
                      ? 'إنشاء رمز الاستجابة السريعة'
                      : 'QR code generation'
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? 'ترجمة حقول الفاتورة إلى العربية'
                      : 'Arabic translation of invoice fields'
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? 'جميع الحقول الإلزامية المطلوبة من هيئة الزكاة والضريبة والجمارك'
                      : 'All mandatory fields required by ZATCA'
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? 'التنسيق المناسب وفقاً لإرشادات هيئة الزكاة والضريبة والجمارك'
                      : 'Proper formatting according to ZATCA guidelines'
                    }
                  </li>
                </ul>
                
                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? '5. إعداد تكامل واجهة برمجة التطبيقات لهيئة الزكاة والضريبة والجمارك' : '5. Set Up ZATCA API Integration'}
                </h3>
                <p>
                  {language === 'ar'
                    ? 'للامتثال للمرحلة الثانية، قم بتكوين الاتصال بين أودو وواجهة برمجة التطبيقات لهيئة الزكاة والضريبة والجمارك:'
                    : 'For Phase 2 compliance, configure the connection between Odoo and ZATCA\'s API:'
                  }
                </p>
                <ul>
                  <li>
                    {language === 'ar'
                      ? 'تكوين نقطة نهاية واجهة برمجة التطبيقات'
                      : 'API endpoint configuration'
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? 'آليات التصديق والإبلاغ'
                      : 'Clearance and reporting mechanisms'
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? 'معالجة الأخطاء والاستجابات'
                      : 'Error handling and responses'
                    }
                  </li>
                </ul>
                
                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? '6. الاختبار والتحقق' : '6. Testing and Validation'}
                </h3>
                <p>
                  {language === 'ar'
                    ? 'قبل البدء، اختبر تنفيذ الفوترة الإلكترونية بدقة:'
                    : 'Before going live, thoroughly test your e-invoicing implementation:'
                  }
                </p>
                <ul>
                  <li>
                    {language === 'ar'
                      ? 'إنشاء فواتير تجريبية والتحقق من الامتثال'
                      : 'Generate test invoices and verify compliance'
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? 'اختبار اتصالات واجهة برمجة التطبيقات مع بيئة الاختبار لهيئة الزكاة والضريبة والجمارك'
                      : 'Test API connections with ZATCA\'s sandbox environment'
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? 'التحقق من رموز الاستجابة السريعة والتوقيعات الإلكترونية'
                      : 'Validate QR codes and electronic signatures'
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? 'التحقق من آليات التخزين والاسترجاع'
                      : 'Verify storage and retrieval mechanisms'
                    }
                  </li>
                </ul>
                
                <h2 id="challenges" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? 'التحديات الشائعة والحلول' : 'Common Challenges and Solutions'}
                </h2>
                <p>
                  {language === 'ar'
                    ? 'قد يواجه تنفيذ الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك في أودو عدة تحديات. إليك المشاكل الشائعة وحلولها:'
                    : 'Implementing ZATCA e-invoicing in Odoo can present several challenges. Here are common issues and their solutions:'
                  }
                </p>
                
                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? '1. دعم اللغة العربية' : '1. Arabic Language Support'}
                </h3>
                <p>
                  <strong>
                    {language === 'ar' ? 'التحدي:' : 'Challenge:'}
                  </strong>
                  {language === 'ar'
                    ? ' العرض الصحيح للنص العربي في الفواتير.'
                    : ' Proper rendering of Arabic text in invoices.'
                  }
                </p>
                <p>
                  <strong>
                    {language === 'ar' ? 'الحل:' : 'Solution:'}
                  </strong>
                  {language === 'ar'
                    ? ' استخدم دعم الكتابة من اليمين إلى اليسار المدمج في أودو وتأكد من تكوين الخط المناسب. اختبر بدقة مع المحتوى العربي للتحقق من العرض الصحيح.'
                    : ' Use Odoo\'s built-in RTL support and ensure proper font configuration. Test thoroughly with Arabic content to verify correct display.'
                  }
                </p>
                
                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? '2. إنشاء رمز الاستجابة السريعة' : '2. QR Code Generation'}
                </h3>
                <p>
                  <strong>
                    {language === 'ar' ? 'التحدي:' : 'Challenge:'}
                  </strong>
                  {language === 'ar'
                    ? ' إنشاء رموز استجابة سريعة تلبي مواصفات هيئة الزكاة والضريبة والجمارك.'
                    : ' Generating QR codes that meet ZATCA specifications.'
                  }
                </p>
                <p>
                  <strong>
                    {language === 'ar' ? 'الحل:' : 'Solution:'}
                  </strong>
                  {language === 'ar'
                    ? ' تتعامل وحدة هيئة الزكاة والضريبة والجمارك لأودو مع هذا تلقائياً، لكن تحقق من أن رموز الاستجابة السريعة تحتوي على جميع المعلومات المطلوبة وقابلة للمسح.'
                    : ' The ZATCA module for Odoo handles this automatically, but verify that the QR codes contain all required information and are scannable.'
                  }
                </p>
                
                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? '3. مشاكل اتصال واجهة برمجة التطبيقات' : '3. API Connection Issues'}
                </h3>
                <p>
                  <strong>
                    {language === 'ar' ? 'التحدي:' : 'Challenge:'}
                  </strong>
                  {language === 'ar'
                    ? ' الحفاظ على اتصالات مستقرة مع واجهة برمجة التطبيقات لهيئة الزكاة والضريبة والجمارك.'
                    : ' Maintaining stable connections with ZATCA\'s API.'
                  }
                </p>
                <p>
                  <strong>
                    {language === 'ar' ? 'الحل:' : 'Solution:'}
                  </strong>
                  {language === 'ar'
                    ? ' تنفيذ معالجة الأخطاء المناسبة وآليات إعادة المحاولة والمراقبة لضمان الاتصال الموثوق.'
                    : ' Implement proper error handling, retry mechanisms, and monitoring to ensure reliable connectivity.'
                  }
                </p>
                
                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? '4. إدارة الشهادات' : '4. Certificate Management'}
                </h3>
                <p>
                  <strong>
                    {language === 'ar' ? 'التحدي:' : 'Challenge:'}
                  </strong>
                  {language === 'ar'
                    ? ' إدارة وتجديد الشهادات الرقمية.'
                    : ' Managing and renewing digital certificates.'
                  }
                </p>
                <p>
                  <strong>
                    {language === 'ar' ? 'الحل:' : 'Solution:'}
                  </strong>
                  {language === 'ar'
                    ? ' إعداد تذكيرات لتواريخ انتهاء صلاحية الشهادات والحفاظ على التخزين الآمن لمعلومات الشهادة.'
                    : ' Set up reminders for certificate expiration dates and maintain secure storage of certificate information.'
                  }
                </p>
                
                <h2 id="benefits" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? 'فوائد الامتثال للفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك' : 'Benefits of ZATCA E-Invoicing Compliance'}
                </h2>
                <p>
                  {language === 'ar'
                    ? 'بينما يتطلب الامتثال استثماراً أولياً، تقدم الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك فوائد عديدة للشركات السعودية:'
                    : 'While compliance requires initial investment, ZATCA e-invoicing offers numerous benefits for Saudi businesses:'
                  }
                </p>
                <ul>
                  <li>
                    <strong>
                      {language === 'ar' ? 'تقليل التهرب الضريبي:' : 'Reduced Tax Evasion:'}
                    </strong>
                    {language === 'ar'
                      ? ' يساعد في مكافحة التهرب الضريبي، مما يخلق ساحة لعب أكثر عدالة للشركات الشرعية.'
                      : ' Helps combat tax evasion, creating a more level playing field for legitimate businesses.'
                    }
                  </li>
                  <li>
                    <strong>
                      {language === 'ar' ? 'تبسيط العمليات:' : 'Streamlined Processes:'}
                    </strong>
                    {language === 'ar'
                      ? ' رقمنة عمليات الفوترة تقلل من الجهد اليدوي والأعمال الورقية.'
                      : ' Digitalization of invoicing processes reduces manual effort and paperwork.'
                    }
                  </li>
                  <li>
                    <strong>
                      {language === 'ar' ? 'تحسين حفظ السجلات:' : 'Improved Record Keeping:'}
                    </strong>
                    {language === 'ar'
                      ? ' التخزين الإلكتروني يسهل حفظ السجلات واسترجاعها بشكل أفضل.'
                      : ' Electronic storage facilitates better record keeping and retrieval.'
                    }
                  </li>
                  <li>
                    <strong>
                      {language === 'ar' ? 'معالجة أسرع:' : 'Faster Processing:'}
                    </strong>
                    {language === 'ar'
                      ? ' يمكن معالجة الفواتير الإلكترونية بسرعة أكبر من الفواتير الورقية.'
                      : ' Electronic invoices can be processed more quickly than paper invoices.'
                    }
                  </li>
                  <li>
                    <strong>
                      {language === 'ar' ? 'تقليل النزاعات:' : 'Reduced Disputes:'}
                    </strong>
                    {language === 'ar'
                      ? ' الفواتير الأوضح والمعيارية تساعد في تقليل نزاعات الفوترة.'
                      : ' Clearer, standardized invoices help reduce billing disputes.'
                    }
                  </li>
                  <li>
                    <strong>
                      {language === 'ar' ? 'الفوائد البيئية:' : 'Environmental Benefits:'}
                    </strong>
                    {language === 'ar'
                      ? ' تقلل من استخدام الورق والتأثيرات البيئية المرتبطة بها.'
                      : ' Reduces paper usage and associated environmental impacts.'
                    }
                  </li>
                  <li>
                    <strong>
                      {language === 'ar' ? 'رؤية مالية أفضل:' : 'Better Financial Visibility:'}
                    </strong>
                    {language === 'ar'
                      ? ' تحسين تتبع الفواتير يعزز الرؤية المالية والإبلاغ.'
                      : ' Improved tracking of invoices enhances financial visibility and reporting.'
                    }
                  </li>
                </ul>
                
                <h2 id="conclusion" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? 'الخلاصة' : 'Conclusion'}
                </h2>
                <p>
                  {language === 'ar'
                    ? 'الامتثال للفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك إلزامي لجميع الشركات العاملة في المملكة العربية السعودية. من خلال تنفيذ الفوترة الإلكترونية في أودو بمساعدة الشركاء المعتمدين مثل أنظمة إدارة أكيوريت، يمكن للشركات ضمان الامتثال بينما تستفيد أيضاً من تحسين الكفاءة والدقة في عمليات الفوترة الخاصة بها.'
                    : 'ZATCA e-invoicing compliance is mandatory for all businesses operating in Saudi Arabia. By implementing e-invoicing in Odoo with the help of certified partners like Accurate Management Systems, businesses can ensure compliance while also benefiting from improved efficiency and accuracy in their invoicing processes.'
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? 'مفتاح التنفيذ الناجح هو التحضير الشامل والتكوين المناسب والمراقبة المستمرة لضمان الامتثال المستمر مع تطور المتطلبات. مع النهج الصحيح والمساعدة المتخصصة، يمكن أن تكون الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك ليس فقط متطلباً تنظيمياً ولكن فرصة لتحسين عمليات عملك.'
                    : 'The key to successful implementation is thorough preparation, proper configuration, and ongoing monitoring to ensure continued compliance as requirements evolve. With the right approach and expert assistance, ZATCA e-invoicing can be not just a regulatory requirement but an opportunity to improve your business operations.'
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? 'في أنظمة إدارة أكيوريت، كشركاء أودو الفضيين المعتمدين، نقدم حلولاً شاملة لتنفيذ الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك في أودو. اتصل بنا للحصول على حل مخصص مصمم لمتطلبات عملك المحددة.'
                    : 'At Accurate Management Systems, as certified Odoo Silver Partners, we provide comprehensive solutions for ZATCA e-invoicing implementation in Odoo. Contact us for a customized solution tailored to your specific business requirements.'
                  }
                </p>
                
                <div className="bg-gray-50 p-6 rounded-lg mt-10">
                  <h3 className="font-black text-lg text-[#000000] mb-4">
                    {language === 'ar' ? 'تحتاج مساعدة في الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك في أودو؟' : 'Need Help With ZATCA E-Invoicing in Odoo?'}
                  </h3>
                  <p className="mb-4">
                    {language === 'ar'
                      ? 'فريقنا من خبراء أودو متخصص في الامتثال لهيئة الزكاة والضريبة والجمارك للشركات السعودية. اتصل بنا اليوم للاستشارة.'
                      : 'Our team of Odoo experts specializes in ZATCA compliance for Saudi businesses. Contact us today for a consultation.'
                    }
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link href={language === 'ar' ? "/ar/contact" : "/contact"}>
                      <Button className="rounded-full">
                        {language === 'ar' ? 'اتصل بنا' : 'Contact Us'}
                      </Button>
                    </Link>
                    <Link href="/services/odoo-implementation">
                      <Button variant="outline" className="rounded-full">
                        Learn About Our Odoo Services
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
              
              {/* Related Articles */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className="font-black text-2xl text-[#000000] mb-6">Related Articles</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="shadow-md hover:shadow-xl transition-shadow duration-300">
                    <CardContent className="p-6">
                      <h4 className="font-black text-lg text-[#000000] mb-2">
                        <Link href="/blog/odoo-implementation-guide" className="hover:text-primary">
                          Complete Guide to Successful Odoo ERP Implementation in Saudi Arabia
                        </Link>
                      </h4>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        Implementing Odoo ERP can transform your business operations. Learn the key steps to ensure a smooth and successful implementation process.
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">May 15, 2023</span>
                        <Link href="/blog/odoo-implementation-guide" className="text-primary text-sm font-semibold flex items-center hover:underline">
                          Read More <ArrowRight className="ml-1 h-3 w-3" />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="shadow-md hover:shadow-xl transition-shadow duration-300">
                    <CardContent className="p-6">
                      <h4 className="font-black text-lg text-[#000000] mb-2">
                        <Link href="/blog/odoo-customization" className="hover:text-primary">
                          Customizing Odoo for Saudi Arabian Business Requirements
                        </Link>
                      </h4>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        Learn how to tailor Odoo to meet specific business needs in Saudi Arabia, with insights into Arabic localization and compliance considerations.
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">July 10, 2023</span>
                        <Link href="/blog/odoo-customization" className="text-primary text-sm font-semibold flex items-center hover:underline">
                          Read More <ArrowRight className="ml-1 h-3 w-3" />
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
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="text-3xl font-black text-[#000000] mb-4">Ready to Implement ZATCA E-Invoicing in Odoo?</h2>
            <p className="text-lg text-gray-700 mb-6">
              Our certified Odoo experts can help you implement a compliant e-invoicing solution tailored to your business needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <Button className="rounded-full" size="lg">
                  Get a Free Consultation
                </Button>
              </Link>
              <Link href="/services/odoo-implementation">
                <Button variant="outline" className="rounded-full" size="lg">
                  Explore Our Odoo Services
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
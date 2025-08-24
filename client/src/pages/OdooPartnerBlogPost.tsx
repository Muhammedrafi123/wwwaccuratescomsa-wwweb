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
      <SEO
        title={language === 'ar' 
          ? "اختيار شريك أودو المناسب في المملكة العربية السعودية"
          : "Choosing the Right Odoo Partner in Saudi Arabia"
        }
        description={language === 'ar'
          ? "تعلم كيفية تقييم واختيار أفضل شريك أودو لعملك في المملكة العربية السعودية. المعايير الرئيسية التي يجب مراعاتها عند اختيار شريك أودو معتمد للتطبيق والتخصيص والدعم."
          : "Learn how to evaluate and select the best Odoo partner for your business in Saudi Arabia. Key criteria to consider when choosing a certified Odoo partner for implementation, customization, and support."
        }
        keywords={language === 'ar'
          ? [
              "شريك أودو المملكة العربية السعودية",
              "اختيار شريك أودو",
              "شريك أودو معتمد المملكة العربية السعودية",
              "شريك تطبيق أودو",
              "خبرة أودو السعودية",
              "شريك أودو الفضي",
              "اختيار شريك تخطيط موارد المؤسسات",
              "مستشار أودو السعودية",
              "دعم أودو المحلي"
            ]
          : [
              "Odoo partner Saudi Arabia", 
              "Choose Odoo partner", 
              "Certified Odoo partner KSA", 
              "Odoo implementation partner", 
              "Saudi Odoo expertise", 
              "Odoo Silver Partner", 
              "ERP partner selection", 
              "Odoo consultant Saudi",
              "Local Odoo support"
            ]
        }
        ogType="article"
        alternateLanguages={hreflangLinks}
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
                  <span>{language === 'ar' ? '15 فبراير 2024' : 'February 15, 2024'}</span>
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
                  ? 'اختيار شريك أودو المناسب في المملكة العربية السعودية'
                  : 'Choosing the Right Odoo Partner in Saudi Arabia'
                }
              </h1>
              
              <p className={`text-xl text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'اختيار شريك تطبيق أودو المناسب أمر بالغ الأهمية لنجاح ERP. تعلم العوامل الرئيسية التي يجب مراعاتها عند اختيار شريك أودو معتمد في المملكة العربية السعودية.'
                  : 'Selecting the right Odoo implementation partner is crucial for ERP success. Learn the key factors to consider when choosing a certified Odoo partner in Saudi Arabia.'
                }
              </p>
              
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
                      <a href="#intro" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'مقدمة' : 'Introduction'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#evaluation" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'تقييم شريك أودو' : 'Odoo Partner Evaluation'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#expertise" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'خبرة الصناعة' : 'Industry Expertise'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#certified" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'شريك أودو معتمد' : 'Certified Odoo Partner'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#local" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'التواجد المحلي والفهم' : 'Local Presence and Understanding'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#customization" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'قدرات التخصيص' : 'Customization Capabilities'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#support" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'خدمات الدعم والصيانة' : 'Support and Maintenance Services'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#references" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'المراجع وشهادات العملاء' : 'References and Client Testimonials'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#management" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'نهج إدارة المشاريع' : 'Project Management Approach'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#training" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'قدرات التدريب' : 'Training Capabilities'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#cost" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'شفافية التكلفة' : 'Cost Transparency'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#conclusion" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'خاتمة' : 'Conclusion'}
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
                <h2 id="intro" className="scroll-mt-20 font-black text-[#000000]">
                  {language === 'ar' ? 'مقدمة' : 'Introduction'}
                </h2>
                <p>
                  {language === 'ar'
                    ? 'اختيار شريك تطبيق أودو ERP المناسب قرار بالغ الأهمية يمكن أن يؤثر بشكل كبير على نجاح رحلة التحول الرقمي. للشركات في المملكة العربية السعودية التي تتطلع إلى تطبيق أودو، اختيار شريك بالخبرة المناسبة والمعرفة المحلية والقدرات التقنية أمر أساسي.'
                    : 'Choosing the right Odoo ERP implementation partner is a critical decision that can significantly impact the success of your digital transformation journey. For businesses in Saudi Arabia looking to implement Odoo, selecting a partner with the right expertise, local knowledge, and technical capabilities is essential.'
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? 'سيرشدك هذا الدليل عبر العوامل الرئيسية التي يجب مراعاتها عند تقييم واختيار شريك أودو في المملكة العربية السعودية، مما يساعدك على اتخاذ قرار مدروس يتماشى مع احتياجات وأهداف عملك.'
                    : 'This guide will walk you through the key factors to consider when evaluating and selecting an Odoo partner in Saudi Arabia, helping you make an informed decision that aligns with your business needs and objectives.'
                  }
                </p>
                
                <h2 id="evaluation" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? 'تقييم شريك أودو' : 'Odoo Partner Evaluation'}
                </h2>
                <p>
                  {language === 'ar'
                    ? 'عند تقييم شركاء أودو المحتملين في المملكة العربية السعودية، من المهم مراعاة عدة عوامل رئيسية لضمان اختيار شريك يمكنه تحقيق تطبيق ناجح. ابحث عن شريك يُظهر:'
                    : "When evaluating potential Odoo partners in Saudi Arabia, it's important to consider several key factors to ensure you select a partner that can deliver a successful implementation. Look for a partner that demonstrates:"
                  }
                </p>
                
                {/* Odoo Partner Evaluation image */}
                <div className="my-8 text-center">
                  <img 
                    src="/attached_assets/Odoo Partner Evaluation_1752231174001.png" 
                    alt={language === 'ar' ? 'تقييم شريك أودو - الخصائص والأوصاف للاختيار المناسب' : 'Odoo Partner Evaluation - Characteristics and Descriptions for Right Selection'}
                    className="mx-auto max-w-full h-auto rounded-lg shadow-sm"
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    {language === 'ar' ? 'معايير تقييم شريك أودو - دليل شامل لاختيار الشريك المناسب' : 'Odoo Partner Evaluation Criteria - Comprehensive Guide for Choosing the Right Partner'}
                  </p>
                </div>
                
                <h2 id="expertise" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? 'خبرة الصناعة' : 'Industry Expertise'}
                </h2>
                <p>
                  {language === 'ar'
                    ? 'أفضل شركاء أودو يجلبون المعرفة والخبرة الخاصة بالصناعة التي يمكن أن تعزز تطبيقك. ابحث عن شركاء لديهم:'
                    : 'The best Odoo partners bring industry-specific knowledge and experience that can enhance your implementation. Look for partners who have:'
                  }
                </p>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'خبرة سابقة في صناعتك:' : 'Previous experience in your industry:'}
                      </strong> {language === 'ar'
                        ? 'الشركاء الذين يفهمون العمليات والتحديات الخاصة بصناعتك يمكنهم تقديم رؤى وحلول أكثر قيمة.'
                        : "Partners who understand your industry's specific processes and challenges can provide more valuable insights and solutions."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'دراسات حالة ذات صلة:' : 'Relevant case studies:'}
                      </strong> {language === 'ar'
                        ? 'اطلب أمثلة على التطبيقات الناجحة في الشركات المشابهة لك في الحجم والصناعة.'
                        : 'Ask for examples of successful implementations in businesses similar to yours in size and industry.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'معرفة لوائح الصناعة:' : 'Knowledge of industry regulations:'}
                      </strong> {language === 'ar'
                        ? 'مهم بشكل خاص للصناعات ذات متطلبات الامتثال المحددة في المملكة العربية السعودية.'
                        : 'Especially important for industries with specific compliance requirements in Saudi Arabia.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'وحدات وتخصيصات خاصة بالصناعة:' : 'Industry-specific modules and customizations:'}
                      </strong> {language === 'ar'
                        ? 'خبرة في تطوير أو تطبيق حلول متخصصة لصناعتك.'
                        : 'Experience developing or implementing specialized solutions for your industry.'
                      }
                    </div>
                  </li>
                </ul>
                
                <h2 id="certified" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? 'شريك أودو معتمد' : 'Certified Odoo Partner'}
                </h2>
                <p>
                  {language === 'ar'
                    ? 'برنامج اعتماد شركاء أودو يحدد الشركاء ذوي الخبرة والتجربة المثبتة. عند اختيار شريك، اعتبر مستوى اعتمادهم:'
                    : "Odoo's partner certification program identifies partners with proven expertise and experience. When selecting a partner, consider their certification level:"
                  }
                </p>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'الاعتماد الرسمي:' : 'Official certification:'}
                      </strong> {language === 'ar'
                        ? 'تأكد من أن شريكك المحتمل شريك أودو معترف به رسمياً (Ready، Silver، Gold، أو Platinum).'
                        : 'Ensure your potential partner is an officially recognized Odoo partner (Ready, Silver, Gold, or Platinum).'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'مستوى الاعتماد:' : 'Certification level:'}
                      </strong> {language === 'ar'
                        ? 'مستويات الاعتماد الأعلى تشير إلى خبرة وتجربة أكبر مع تطبيقات أودو.'
                        : 'Higher certification levels indicate greater experience and expertise with Odoo implementations.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'مستشارون معتمدون:' : 'Certified consultants:'}
                      </strong> {language === 'ar'
                        ? 'تحقق من عدد مستشاري أودو المعتمدين لدى الشريك في فريقهم.'
                        : 'Check how many certified Odoo consultants the partner has on their team.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'سنوات كشريك أودو:' : 'Years as an Odoo partner:'}
                      </strong> {language === 'ar'
                        ? 'الشراكات الأطول تشير إلى الاستقرار والالتزام المستمر بخبرة أودو.'
                        : 'Longer partnerships indicate stability and continued commitment to Odoo expertise.'
                      }
                    </div>
                  </li>
                </ul>
                
                <h2 id="local" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? 'التواجد المحلي وفهم السوق السعودي' : 'Local Presence and Understanding of the Saudi Market'}
                </h2>
                <p>
                  {language === 'ar'
                    ? 'للشركات في المملكة العربية السعودية، الشريك الذي لديه تواجد محلي وفهم للسوق السعودي لا يقدر بثمن:'
                    : 'For businesses in Saudi Arabia, a partner with local presence and understanding of the Saudi market is invaluable:'
                  }
                </p>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'مكتب وفريق محلي:' : 'Local office and team:'}
                      </strong> {language === 'ar'
                        ? 'شريك له تواجد مادي في المملكة العربية السعودية يمكنه تقديم دعم شخصي أفضل وأوقات استجابة أسرع.'
                        : 'A partner with physical presence in Saudi Arabia can provide better in-person support and faster response times.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'دعم اللغة العربية:' : 'Arabic language support:'}
                      </strong> {language === 'ar'
                        ? 'القدرة على تقديم الخدمات والدعم باللغتين العربية والإنجليزية.'
                        : 'Ability to provide services and support in both Arabic and English.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'معرفة اللوائح المحلية:' : 'Knowledge of local regulations:'}
                      </strong> {language === 'ar'
                        ? 'فهم القوانين السعودية ولوائح الضرائب (بما في ذلك هيئة الزكاة والضريبة والجمارك) وقوانين العمل ومتطلبات تنظيمية أخرى.'
                        : 'Understanding of Saudi laws, tax regulations (including ZATCA), labor laws, and other regulatory requirements.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'الوعي الثقافي:' : 'Cultural awareness:'}
                      </strong> {language === 'ar'
                        ? 'فهم ثقافة الأعمال السعودية والممارسات، مما يمكن أن يسهل التواصل السلس وإدارة المشاريع.'
                        : 'Understanding of Saudi business culture and practices, which can facilitate smoother communication and project management.'
                      }
                    </div>
                  </li>
                </ul>
                
                <h2 id="customization" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? 'قدرات التخصيص' : 'Customization Capabilities'}
                </h2>
                <p>
                  {language === 'ar'
                    ? 'بينما يوفر أودو وظائف قوية جاهزة للاستخدام، معظم الشركات تتطلب مستوى معين من التخصيص لتلبية احتياجاتها المحددة:'
                    : 'While Odoo offers robust out-of-the-box functionality, most businesses require some level of customization to meet their specific needs:'
                  }
                </p>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'الخبرة التقنية:' : 'Technical expertise:'}
                      </strong> {language === 'ar'
                        ? 'تأكد من أن الشريك لديه فريق تقني قوي مع خبرة في تخصيص وتطوير أودو.'
                        : 'Ensure the partner has a strong technical team with experience in Odoo customization and development.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'تطوير وحدات مخصصة:' : 'Custom module development:'}
                      </strong> {language === 'ar'
                        ? 'القدرة على تطوير وحدات مخصصة لمعالجة متطلبات العمل المحددة غير المغطاة بوحدات أودو القياسية.'
                        : 'Ability to develop custom modules to address specific business requirements not covered by standard Odoo modules.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'خبرة التكامل:' : 'Integration expertise:'}
                      </strong> {language === 'ar'
                        ? 'خبرة في دمج أودو مع الأنظمة الأخرى المستخدمة بشكل شائع في المملكة العربية السعودية، مثل الأنظمة المصرفية أو البوابات الحكومية أو التطبيقات الخاصة بالصناعة.'
                        : 'Experience integrating Odoo with other systems commonly used in Saudi Arabia, such as banking systems, government portals, or industry-specific applications.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'نهج التخصيص:' : 'Customization approach:'}
                      </strong> {language === 'ar'
                        ? 'نهج متوازن يلبي احتياجات عملك مع الحفاظ على قابلية الترقية والأداء.'
                        : 'A balanced approach that meets your business needs while maintaining upgradeability and performance.'
                      }
                    </div>
                  </li>
                </ul>
                
                <h2 id="support" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? 'خدمات الدعم والصيانة' : 'Support and Maintenance Services'}
                </h2>
                <p>
                  {language === 'ar'
                    ? 'تطبيق ERP هو مجرد بداية رحلة أودو. الدعم والصيانة المستمرة أمران بالغا الأهمية للنجاح طويل الأمد:'
                    : 'ERP implementation is just the beginning of your Odoo journey. Ongoing support and maintenance are crucial for long-term success:'
                  }
                </p>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'حزم الدعم:' : 'Support packages:'}
                      </strong> {language === 'ar'
                        ? 'راجع حزم دعم الشريك، بما في ذلك أوقات الاستجابة وساعات التغطية وقنوات الدعم.'
                        : "Review the partner's support packages, including response times, coverage hours, and support channels."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'فريق دعم محلي:' : 'Local support team:'}
                      </strong> {language === 'ar'
                        ? 'الوصول إلى موظفي الدعم المحليين الذين يفهمون سياق عملك ويمكنهم تقديم المساعدة في الوقت المناسب.'
                        : 'Access to local support staff who understand your business context and can provide timely assistance.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'خدمات الترقية:' : 'Upgrade services:'}
                      </strong> {language === 'ar'
                        ? 'النهج والخبرة في إدارة ترقيات أودو إلى إصدارات أحدث.'
                        : 'Approach and experience with managing Odoo upgrades to newer versions.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'الصيانة الاستباقية:' : 'Proactive maintenance:'}
                      </strong> {language === 'ar'
                        ? 'خدمات تتجاوز دعم الإصلاح عند التعطل، مثل تحسين الأداء وتحديثات الأمان وفحوصات صحة النظام.'
                        : 'Services that go beyond break-fix support, such as performance optimization, security updates, and system health checks.'
                      }
                    </div>
                  </li>
                </ul>
                
                <h2 id="references" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? 'المراجع وشهادات العملاء' : 'References and Client Testimonials'}
                </h2>
                <p>
                  {language === 'ar'
                    ? 'تجارب العملاء السابقة يمكن أن تقدم رؤى قيمة حول قدرات الشريك وأسلوب العمل:'
                    : "Previous client experiences can provide valuable insights into a partner's capabilities and working style:"
                  }
                </p>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'مراجع العملاء:' : 'Client references:'}
                      </strong> {language === 'ar'
                        ? 'اطلب مراجع من العملاء في المملكة العربية السعودية، خاصة أولئك في الصناعات المشابهة لك.'
                        : 'Ask for references from clients in Saudi Arabia, particularly those in industries similar to yours.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'دراسات الحالة:' : 'Case studies:'}
                      </strong> {language === 'ar'
                        ? 'دراسات حالة مفصلة تُظهر نهج الشريك والنتائج المحققة.'
                        : "Detailed case studies that demonstrate the partner's approach and results achieved."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'الشهادات:' : 'Testimonials:'}
                      </strong> {language === 'ar'
                        ? 'مراجعات وشهادات من العملاء الحاليين أو السابقين.'
                        : 'Reviews and testimonials from current or former clients.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'زيارات الموقع:' : 'Site visits:'}
                      </strong> {language === 'ar'
                        ? 'فرص لزيارة أو التحدث مع العملاء الحاليين لفهم تجربتهم بشكل مباشر.'
                        : 'Opportunities to visit or speak with current clients to understand their experience firsthand.'
                      }
                    </div>
                  </li>
                </ul>
                
                <h2 id="management" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? 'نهج إدارة المشاريع' : 'Project Management Approach'}
                </h2>
                <p>
                  {language === 'ar'
                    ? 'إدارة المشاريع الفعالة عامل رئيسي في تطبيقات أودو الناجحة:'
                    : 'Effective project management is a key factor in successful Odoo implementations:'
                  }
                </p>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'المنهجية:' : 'Methodology:'}
                      </strong> {language === 'ar'
                        ? 'منهجية تطبيق منظمة تتضمن مراحل واضحة ومعالم ومخرجات.'
                        : 'A structured implementation methodology that includes clear phases, milestones, and deliverables.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'حوكمة المشروع:' : 'Project governance:'}
                      </strong> {language === 'ar'
                        ? 'إطار واضح لاتخاذ القرارات وحل المشكلات وإدارة التغيير.'
                        : 'Clear framework for decision-making, issue resolution, and change management.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'خطة التواصل:' : 'Communication plan:'}
                      </strong> {language === 'ar'
                        ? 'اجتماعات تحديث منتظمة وتقارير تقدم وقنوات للتواصل المستمر.'
                        : 'Regular update meetings, progress reports, and channels for ongoing communication.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'إدارة المخاطر:' : 'Risk management:'}
                      </strong> {language === 'ar'
                        ? 'تحديد وتخفيف استباقي للمخاطر المحتملة للتطبيق.'
                        : 'Proactive identification and mitigation of potential implementation risks.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'تخصيص الموارد:' : 'Resource allocation:'}
                      </strong> {language === 'ar'
                        ? 'فرق مشاريع مخصصة بأدوار ومسؤوليات محددة بوضوح.'
                        : 'Dedicated project teams with clearly defined roles and responsibilities.'
                      }
                    </div>
                  </li>
                </ul>
                
                <h2 id="training" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? 'قدرات التدريب' : 'Training Capabilities'}
                </h2>
                <p>
                  {language === 'ar'
                    ? 'التدريب الشامل أساسي لتبني المستخدمين وتحقيق أقصى قيمة من تطبيق أودو:'
                    : 'Comprehensive training is essential for user adoption and maximizing the value of your Odoo implementation:'
                  }
                </p>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'نهج التدريب:' : 'Training approach:'}
                      </strong> {language === 'ar'
                        ? 'برامج تدريب منظمة مصممة لأدوار المستخدمين المختلفة ومستويات المهارة.'
                        : 'Structured training programs tailored to different user roles and skill levels.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'مواد التدريب:' : 'Training materials:'}
                      </strong> {language === 'ar'
                        ? 'توفر مواد التدريب باللغتين الإنجليزية والعربية، بما في ذلك أدلة المستخدم والدروس المرئية وأدلة المرجع السريع.'
                        : 'Availability of training materials in both English and Arabic, including user manuals, video tutorials, and quick reference guides.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'نقل المعرفة:' : 'Knowledge transfer:'}
                      </strong> {language === 'ar'
                        ? 'استراتيجية لنقل المعرفة إلى فريقك الداخلي للاكتفاء الذاتي طويل الأمد.'
                        : 'Strategy for transferring knowledge to your internal team for long-term self-sufficiency.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'التعليم المستمر:' : 'Ongoing education:'}
                      </strong> {language === 'ar'
                        ? 'خيارات للتعلم المستمر والتدريب المتقدم مع نمو خبرة فريقك.'
                        : "Options for continued learning and advanced training as your team's expertise grows."
                      }
                    </div>
                  </li>
                </ul>
                
                <h2 id="cost" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? 'شفافية التكلفة' : 'Cost Transparency'}
                </h2>
                <p>
                  {language === 'ar'
                    ? 'فهم التكلفة الكاملة لتطبيق أودو والعمليات المستمرة أمر بالغ الأهمية للميزانية وتقييم القيمة:'
                    : 'Understanding the full cost of your Odoo implementation and ongoing operations is crucial for budgeting and evaluating value:'
                  }
                </p>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'التسعير المفصل:' : 'Detailed pricing:'}
                      </strong> {language === 'ar'
                        ? 'تفكيك واضح لتكاليف التطبيق، بما في ذلك الترخيص والتخصيص والتدريب والدعم.'
                        : 'Clear breakdown of implementation costs, including licensing, customization, training, and support.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'هيكل الدفع:' : 'Payment structure:'}
                      </strong> {language === 'ar'
                        ? 'شروط الدفع والمعالم التي تتماشى مع مخرجات المشروع.'
                        : 'Payment terms and milestones that align with project deliverables.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'التكاليف المخفية:' : 'Hidden costs:'}
                      </strong> {language === 'ar'
                        ? 'شفافية حول التكاليف الإضافية المحتملة أو العوامل التي قد تؤثر على إجمالي الاستثمار.'
                        : 'Transparency about potential additional costs or factors that might affect the total investment.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'التكاليف طويلة الأمد:' : 'Long-term costs:'}
                      </strong> {language === 'ar'
                        ? 'فهم واضح للتكاليف المستمرة للدعم والصيانة والتحسينات المستقبلية.'
                        : 'Clear understanding of ongoing costs for support, maintenance, and future enhancements.'
                      }
                    </div>
                  </li>
                </ul>
                
                <h2 id="conclusion" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? 'خاتمة' : 'Conclusion'}
                </h2>
                <p>
                  {language === 'ar'
                    ? 'اختيار شريك أودو المناسب في المملكة العربية السعودية قرار بالغ الأهمية سيؤثر بشكل كبير على نجاح تطبيق ERP ورحلة التحول الرقمي لعملك. من خلال التقييم الشامل للشركاء المحتملين عبر العوامل الموضحة في هذا الدليل، يمكنك اتخاذ خيار مدروس يتماشى مع احتياجات وأهداف عملك.'
                    : "Selecting the right Odoo partner in Saudi Arabia is a crucial decision that will significantly impact the success of your ERP implementation and your business's digital transformation journey. By thoroughly evaluating potential partners across the factors outlined in this guide, you can make an informed choice that aligns with your business needs and objectives."
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? 'تذكر أن أفضل شريك قد لا يكون دائماً الذي لديه أقل سعر أو أسرع جدول زمني للتطبيق. ركز على العثور على شريك يُظهر فهماً عميقاً لاحتياجات عملك، ولديه خبرة مثبتة مع أودو، ويقدم دعماً محلياً قوياً، ويُظهر التزاماً بنجاحك طويل الأمد.'
                    : 'Remember that the best partner may not always be the one with the lowest price or the fastest implementation timeline. Focus on finding a partner who demonstrates a deep understanding of your business needs, has proven experience with Odoo, offers strong local support, and shows a commitment to your long-term success.'
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? 'كشريك أودو الفضي المعتمد في المملكة العربية السعودية، أنظمة الإدارة الدقيقة تجلب خبرة واسعة في تطبيقات أودو عبر صناعات مختلفة. فريقنا من المستشارين المعتمدين يفهم التحديات والمتطلبات الفريدة للشركات في المملكة العربية السعودية وملتزم بتقديم حلول أودو ناجحة تدفع قيمة الأعمال.'
                    : 'As a certified Odoo Silver Partner in Saudi Arabia, Accurate Management Systems brings extensive experience in Odoo implementations across various industries. Our team of certified consultants understands the unique challenges and requirements of businesses in Saudi Arabia and is committed to delivering successful Odoo solutions that drive business value.'
                  }
                </p>
                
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
                        {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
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
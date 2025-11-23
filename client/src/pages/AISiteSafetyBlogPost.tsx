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
  Twitter
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useHreflang } from "@/hooks/useHreflang";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import bannerPath from "@assets/How AI Is Transforming Site-Safety A New Era of Proactive Protection Banners_1763927642028.png";
import thumbnailPath from "@assets/How AI Is Transforming Site-Safety A New Era of Proactive Protection Thumbnails_1763927648289.png";
import safetyEvolutionPath from "@assets/The Safety Evolution_1763927686039.png";
import redZoneImg from "@assets/Ellipse 62_1749847686161-CDRZKT_W_1761249503444.png";
import workHeightImg from "@assets/Ellipse 64_1749847686162-Da4SlngC_1761249509837.png";
import ppeComplianceImg from "@assets/image_1749877432121-Dm1_HHMP_1761249515284.png";
import dangerZoneImg from "@assets/Ellipse 68_1749847686163-CffqQlXR_1761249520926.png";
import fleetManagementImg from "@assets/Ellipse 71_1749847686163-4tCs4NA3_1761249525154.png";
import confinedSpaceImg from "@assets/Ellipse 72_1749847686163-D1SLgR-0_1761249530264.png";

export default function AISiteSafetyBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "كيف يحول الذكاء الاصطناعي سلامة الموقع: عصر جديد من الحماية الاستباقية"
    : "How AI Is Transforming Site-Safety: A New Era of Proactive Protection";
  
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
      ? "من المراقبة التفاعلية إلى الحماية الاستباقية - كيف يعيد الذكاء الاصطناعي تعريف سلامة مكان العمل. اكتشف الإمكانيات الأساسية والقيمة التجارية واستراتيجيات التطبيق."
      : "From reactive incident tracking to intelligent hazard prevention — how AI is redefining workplace safety. Discover core capabilities, business value, and implementation strategies.",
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
    "datePublished": "2025-11-22",
    "dateModified": "2025-11-22"
  };

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "كيف يحول الذكاء الاصطناعي سلامة الموقع: عصر جديد من الحماية الاستباقية | Accurates"
          : "How AI Is Transforming Site-Safety: A New Era of Proactive Protection | Accurates"
        }
        description={language === 'ar'
          ? "من المراقبة التفاعلية إلى الحماية الاستباقية - كيف يعيد الذكاء الاصطناعي تعريف سلامة مكان العمل. إمكانيات أساسية وقيمة تجارية واستراتيجيات تطبيق."
          : "From reactive incident tracking to intelligent hazard prevention — how AI is redefining workplace safety. Discover core capabilities, business value, and implementation strategies."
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
                  {language === 'ar' ? "سلامة الموقع" : "Site Safety"}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? "٢٢ نوفمبر ٢٠٢٥" : "November 22, 2025"}</span>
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
                  ? 'من المراقبة التفاعلية إلى الحماية الاستباقية - كيف يعيد الذكاء الاصطناعي تعريف سلامة مكان العمل'
                  : 'From reactive incident tracking to intelligent hazard prevention — how AI is redefining workplace safety'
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
                <div className="bg-gradient-to-r from-teal-600 to-teal-800 text-white px-4 py-2 rounded-lg inline-flex items-center">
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
                      <a href="#why-critical" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "لماذا الذكاء الاصطناعي مهم" : "Why AI for Safety is Critical"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#core-capabilities" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "الإمكانيات الأساسية" : "Core Capabilities"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#business-value" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "القيمة التجارية" : "Business Value"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#challenges" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "التحديات والحلول" : "Implementation Challenges"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#future" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "المستقبل" : "Future Outlook"}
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
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "المقدمة" : "Introduction"}
                </h2>
                <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'في بيئات العمل الصناعية والميدانية سريعة الحركة اليوم، إدارة السلامة لم تعد مجرد تحقق روتيني من الصناديق. تواجه المنظمات ضغطاً متزايداً للتجاوز عن الامتثال، لحماية العمال، تقليل التعرض للمخاطر، وبناء ثقافة "السلامة دائماً" بدلاً من "السلامة أحياناً".'
                    : 'In today\'s fast-moving industrial and field environments, safety management is no longer just about checking boxes. Organisations are under increasing pressure to go beyond compliance, to protect workers, reduce risk exposure, and build a culture of "safety always" rather than "safety sometimes".'
                  }
                </p>
                <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'كنتيجة لذلك، يظهر اعتماد تقنيات السلامة التي تعتمد على الذكاء الاصطناعي كمحول للعبة.'
                    : 'As such, the adoption of AI-powered safety technologies is emerging as a game-changer.'
                  }
                </p>
              </div>

              {/* Safety Evolution Infographic */}
              <div className="mb-12 flex justify-center">
                <img 
                  src={safetyEvolutionPath} 
                  alt={language === 'ar' ? "تطور السلامة" : "The Safety Evolution"}
                  className="w-full max-w-3xl h-auto object-contain rounded-lg shadow-lg"
                />
              </div>

              {/* Why Critical */}
              <div id="why-critical" className="mb-12">
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "Q1: لماذا يصبح الذكاء الاصطناعي للسلامة حتماً الآن؟" : "Q1: Why is AI for safety becoming mission-critical now?"}
                </h2>
                <Card className="mb-6">
                  <CardContent className="p-4 bg-teal-50">
                    <p className={`text-lg text-gray-800 italic font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? '"لأن إدارة السلامة التقليدية متفاعلة بطبيعتها. تنتظر حادثة، تملأ التقارير، أو اكتشف السلوك بعد الواقعة. مع الذكاء الاصطناعي، تقلب هذا النموذج: تكتشف المخاطر في الوقت الفعلي، تتدخل قبل وقوع الحادثة، وتبني بيانات أغنى للتحسين المستمر."'
                        : '"Because traditional safety management is inherently reactive. You wait for an incident, fill out reports, or spot a behaviour after the fact. With AI, you flip that paradigm: you detect hazards in real time, intervene before the incident happens, and build richer data for continuous improvement."'
                      }
                    </p>
                  </CardContent>
                </Card>

                <h3 className={`text-2xl font-black text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "المحركات الرئيسية:" : "Key Drivers:"}
                </h3>
                <ul className={`space-y-3 text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <span className={`inline-block w-2 h-2 rounded-full bg-teal-600 mt-2 ${language === 'ar' ? 'ml-3' : 'mr-3'} flex-shrink-0`}></span>
                    <span><strong>{language === 'ar' ? "تعقيد بيئات العمل" : "Increasing complexity of operational environments"}</strong> {language === 'ar' ? "(معدات ثقيلة، مناطق متعددة، عمال بعيدون)" : "(heavy equipment, multiple zones, remote or lone workers)"}</span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <span className={`inline-block w-2 h-2 rounded-full bg-teal-600 mt-2 ${language === 'ar' ? 'ml-3' : 'mr-3'} flex-shrink-0`}></span>
                    <span><strong>{language === 'ar' ? "تكاليف التوقف والعقوبات التنظيمية" : "The cost of downtime, regulatory fines and reputational damage"}</strong> {language === 'ar' ? "المرتبطة بالحوادث" : "associated with incidents"}</span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <span className={`inline-block w-2 h-2 rounded-full bg-teal-600 mt-2 ${language === 'ar' ? 'ml-3' : 'mr-3'} flex-shrink-0`}></span>
                    <span><strong>{language === 'ar' ? "نضج التقنيات الممكنة" : "The maturity of enabling technologies"}</strong> {language === 'ar' ? "(الحوسبة الحدية، الرؤية الحاسوبية، أجهزة استشعار إنترنت الأشياء)" : "(edge computing, computer vision, IoT wearables)"}</span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <span className={`inline-block w-2 h-2 rounded-full bg-teal-600 mt-2 ${language === 'ar' ? 'ml-3' : 'mr-3'} flex-shrink-0`}></span>
                    <span><strong>{language === 'ar' ? "التحول الثقافي نحو اتخاذ القرارات المستندة إلى البيانات" : "A cultural shift toward data-driven decision-making"}</strong> {language === 'ar' ? "في أطر إدارة السلامة والصحة والبيئة" : "in safety, health & environment (SHE) frameworks"}</span>
                  </li>
                </ul>
              </div>

              {/* Core Capabilities */}
              <div id="core-capabilities" className="mb-12">
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "Q2: ما الإمكانيات الأساسية التي يجب أن توفرها حل سلامة الذكاء الاصطناعي؟" : "Q2: What are the core capabilities an AI safety solution must deliver?"}
                </h2>
                <Card className="mb-6">
                  <CardContent className="p-4 bg-teal-50">
                    <p className={`text-gray-800 font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? "بناءً على ما تقدمه شركات مثل Accurate، تتضمن الإمكانيات الرئيسية:" : "From what companies like Accurate are offering, the key capabilities include:"}
                    </p>
                  </CardContent>
                </Card>

                {/* Safety Solutions Grid */}
                <div className="mb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="flex flex-col items-center text-center">
                    <img 
                      src={redZoneImg} 
                      alt={language === 'ar' ? "إدارة المنطقة الحمراء" : "Red Zone Management"}
                      className="w-32 h-32 object-contain mb-3 rounded-full shadow-md"
                    />
                    <h4 className="font-bold text-gray-900">{language === 'ar' ? "إدارة المنطقة الحمراء" : "Red Zone Management"}</h4>
                    <p className="text-sm text-gray-600 mt-1">{language === 'ar' ? "مراقبة المناطق المحظورة" : "Monitor restricted areas"}</p>
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <img 
                      src={workHeightImg} 
                      alt={language === 'ar' ? "السلامة في العمل على الارتفاعات" : "Work at Height Safety"}
                      className="w-32 h-32 object-contain mb-3 rounded-full shadow-md"
                    />
                    <h4 className="font-bold text-gray-900">{language === 'ar' ? "السلامة على الارتفاعات" : "Work at Height Safety"}</h4>
                    <p className="text-sm text-gray-600 mt-1">{language === 'ar' ? "كشف مخاطر السقوط" : "Fall risk detection"}</p>
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <img 
                      src={ppeComplianceImg} 
                      alt={language === 'ar' ? "الامتثال لمعدات الحماية الشخصية" : "PPE Compliance"}
                      className="w-32 h-32 object-contain mb-3 rounded-full shadow-md"
                    />
                    <h4 className="font-bold text-gray-900">{language === 'ar' ? "الامتثال لمعدات الحماية" : "PPE Compliance"}</h4>
                    <p className="text-sm text-gray-600 mt-1">{language === 'ar' ? "كشف معدات الحماية" : "Detect safety equipment"}</p>
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <img 
                      src={dangerZoneImg} 
                      alt={language === 'ar' ? "نقطة منطقة الخطر" : "Danger Zone Point"}
                      className="w-32 h-32 object-contain mb-3 rounded-full shadow-md"
                    />
                    <h4 className="font-bold text-gray-900">{language === 'ar' ? "منطقة الخطر" : "Danger Zone Monitoring"}</h4>
                    <p className="text-sm text-gray-600 mt-1">{language === 'ar' ? "تحديد المناطق عالية الخطورة" : "Identify high-risk areas"}</p>
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <img 
                      src={fleetManagementImg} 
                      alt={language === 'ar' ? "إدارة الأسطول" : "Fleet Management"}
                      className="w-32 h-32 object-contain mb-3 rounded-full shadow-md"
                    />
                    <h4 className="font-bold text-gray-900">{language === 'ar' ? "إدارة الأسطول" : "Fleet Management"}</h4>
                    <p className="text-sm text-gray-600 mt-1">{language === 'ar' ? "مراقبة سلامة المركبات" : "Monitor vehicle safety"}</p>
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <img 
                      src={confinedSpaceImg} 
                      alt={language === 'ar' ? "المساحات المحصورة" : "Confined Space"}
                      className="w-32 h-32 object-contain mb-3 rounded-full shadow-md"
                    />
                    <h4 className="font-bold text-gray-900">{language === 'ar' ? "المساحات المحصورة" : "Confined Space Safety"}</h4>
                    <p className="text-sm text-gray-600 mt-1">{language === 'ar' ? "مراقبة المناطق المحصورة" : "Monitor confined spaces"}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className={`p-4 border-l-4 border-l-teal-600 bg-gray-50 rounded-lg ${language === 'ar' ? 'border-l-0 border-r-4 border-r-teal-600 text-right' : ''}`}>
                    <h4 className="font-bold text-gray-900 mb-3">{language === 'ar' ? "الكشف عن المخاطر والسلوك في الوقت الفعلي" : "Real-time hazard/behaviour detection"}</h4>
                    <ul className={`space-y-2 text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      <li>• {language === 'ar' ? "استخدام الرؤية الحاسوبية لمراقبة سلوك العمال (مثل استخدام معدات الحماية الشخصية أم لا، الوضعيات غير الآمنة، الوجود في المناطق المحظورة)" : "Using computer vision to monitor worker behaviour (e.g., PPE worn or not, unsafe postures, presence in restricted zones)"}</li>
                      <li>• {language === 'ar' ? "استخدام أجهزة استشعار إنترنت الأشياء / الأجهزة القابلة للارتداء لتتبع البيئة (تسريب الغاز، الإجهاد الحراري، الحركة / العلامات الحيوية)" : "Using IoT sensors/wearables to track environment (gas leaks, heat stress, motion/vitals)"}</li>
                    </ul>
                  </div>

                  <div className={`p-4 border-l-4 border-l-teal-600 bg-gray-50 rounded-lg ${language === 'ar' ? 'border-l-0 border-r-4 border-r-teal-600 text-right' : ''}`}>
                    <h4 className="font-bold text-gray-900 mb-3">{language === 'ar' ? "التنبيهات والاستجابة الآلية" : "Automated alerting & response"}</h4>
                    <ul className={`space-y-2 text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      <li>• {language === 'ar' ? "تفعيل الأجراس / الإخطارات عند اكتشاف انتهاك أو عمل غير آمن" : "Triggering alarms/notifications when a breach or unsafe act is detected"}</li>
                      <li>• {language === 'ar' ? "سير عمل التصعيد: تدخل المشرف، إيقاف الإذن، قفل المنطقة" : "Escalation workflows: supervisor intervention, permit stop, area lockdown"}</li>
                    </ul>
                  </div>

                  <div className={`p-4 border-l-4 border-l-teal-600 bg-gray-50 rounded-lg ${language === 'ar' ? 'border-l-0 border-r-4 border-r-teal-600 text-right' : ''}`}>
                    <h4 className="font-bold text-gray-900 mb-3">{language === 'ar' ? "لوحات المعلومات والتحليلات" : "Dashboarding & analytics"}</h4>
                    <ul className={`space-y-2 text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      <li>• {language === 'ar' ? "جمع بيانات الأحداث / الحوادث القريبة / المخاطر في منصة مركزية" : "Collecting event/near-miss/hazard data into a central platform"}</li>
                      <li>• {language === 'ar' ? "توليد الرؤى: المناطق التي تحتوي على أكثر الانتهاكات، السلوكيات التي تتكرر، أوقات الخطر العالي" : "Generating insights: which zones have most violations, which behaviours repeat, what times are high risk"}</li>
                    </ul>
                  </div>

                  <div className={`p-4 border-l-4 border-l-teal-600 bg-gray-50 rounded-lg ${language === 'ar' ? 'border-l-0 border-r-4 border-r-teal-600 text-right' : ''}`}>
                    <h4 className="font-bold text-gray-900 mb-3">{language === 'ar' ? "التحكم الاستباقي / التنبؤي بالمخاطر" : "Pre-emptive/predictive risk control"}</h4>
                    <ul className={`space-y-2 text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      <li>• {language === 'ar' ? "استخدام البيانات التاريخية والفورية لتحديد الأنماط والتدخل قبل وقوع الحادثة" : "Using historical + real-time data to identify patterns and intervene before an incident"}</li>
                      <li>• {language === 'ar' ? "استخدام الذكاء الاصطناعي لاقتراح تخفيف المخاطر (مثل جدولة الورديات، تحديث التدريب، تغيير تخطيط الموقع)" : "Using AI to suggest mitigation (e.g., shift scheduling, training refresh, site layout change)"}</li>
                    </ul>
                  </div>

                  <div className={`p-4 border-l-4 border-l-teal-600 bg-gray-50 rounded-lg ${language === 'ar' ? 'border-l-0 border-r-4 border-r-teal-600 text-right' : ''}`}>
                    <h4 className="font-bold text-gray-900 mb-3">{language === 'ar' ? "النشر القابل للتوسع" : "Scalable deployment"}</h4>
                    <ul className={`space-y-2 text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      <li>• {language === 'ar' ? "دعم متعدد المواقع والمناطق، التكامل مع الأنظمة الموجودة (ERP/SCADA/EHS)" : "Multi-site, multi-zone support, integration with existing systems (ERP/SCADA/EHS)"}</li>
                      <li>• {language === 'ar' ? "خيارات النشر في المكان أو الهجين / الحافة لتقليل الكمون والتوفر" : "On-premises or hybrid/edge deployment options for latency/availability"}</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Business Value */}
              <div id="business-value" className="mb-12">
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "Q3: ما القيمة التجارية التي يمكن لهذا أن يقدمها؟" : "Q3: What business value can this deliver?"}
                </h2>
                <div className="space-y-3">
                  <div className="p-4 bg-red-50 rounded-lg border-l-4 border-l-red-600">
                    <p className={`text-gray-800 ${language === 'ar' ? 'text-right' : ''}`}><strong>{language === 'ar' ? "تقليل تكرار الحوادث والجسامة" : "Lower incident frequency & severity"}</strong> → {language === 'ar' ? "إصابات أقل، تعرض قانوني / تنظيمي أقل" : "less injury, less legal/regulatory exposure"}</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg border-l-4 border-l-green-600">
                    <p className={`text-gray-800 ${language === 'ar' ? 'text-right' : ''}`}><strong>{language === 'ar' ? "تقليل وقت التوقف" : "Reduced downtime"}</strong> → {language === 'ar' ? "فترات توقف أقل للتحقيقات أو الظروف غير الآمنة" : "fewer stoppages for investigations or unsafe conditions"}</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-l-blue-600">
                    <p className={`text-gray-800 ${language === 'ar' ? 'text-right' : ''}`}><strong>{language === 'ar' ? "تحسين الامتثال" : "Improved compliance"}</strong> → {language === 'ar' ? "سجلات أكثر شفافية وقابلية للتدقيق، محاذاة أفضل مع معايير السلامة والصحة والبيئة" : "more transparent, auditable records, better alignment with SHE standards"}</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-l-purple-600">
                    <p className={`text-gray-800 ${language === 'ar' ? 'text-right' : ''}`}><strong>{language === 'ar' ? "التغيير السلوكي وتحسين الثقافة" : "Behavioural change & culture improvement"}</strong> → {language === 'ar' ? "تساعد الرؤى المستندة إلى البيانات على تعزيز ثقافة السلامة بدلاً من الاعتماد على التدقيق اليدوي" : "data-driven insights help strengthen safety culture rather than relying purely on manual auditing"}</p>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg border-l-4 border-l-orange-600">
                    <p className={`text-gray-800 ${language === 'ar' ? 'text-right' : ''}`}><strong>{language === 'ar' ? "توفير التكاليف" : "Cost savings"}</strong> → {language === 'ar' ? "من خلال منع الحوادث وتحسين سير عمل السلامة، هناك تأثير على النتيجة النهائية (عدد أقل من المطالبات، أقساط تأمين أقل، أضرار معدات أقل)" : "by preventing incidents and optimising safety workflows, there's a bottom-line impact (fewer claims, lower insurance premiums, less equipment damage)"}</p>
                  </div>
                </div>
              </div>

              {/* Challenges */}
              <div id="challenges" className="mb-12">
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "Q4: ما التحديات الشائعة في التطبيق وكيفية معالجتها؟" : "Q4: What are common implementation challenges and how to address them?"}
                </h2>
                
                <h3 className={`text-2xl font-black text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "التحديات:" : "Challenges:"}
                </h3>
                <ul className={`space-y-2 text-gray-700 mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li>• <strong>{language === 'ar' ? "جودة البيانات والتكامل النظامي:" : "Data quality & system integration:"}</strong> {language === 'ar' ? "المعدات القديمة، المناطق المتعددة، الاتصال المتقطع" : "legacy equipment, multiple zones, patchy connectivity"}</li>
                  <li>• <strong>{language === 'ar' ? "إدارة التغيير:" : "Change-management:"}</strong> {language === 'ar' ? "جعل فريق الخطوط الأمامية يثق بتنبيهات الذكاء الاصطناعي، عدم رؤيتها كمراقبة جائرة \"الأخ الأكبر\"" : "getting frontline teams to trust and work with AI alerts, not see them as intrusive \"big brother\""}</li>
                  <li>• <strong>{language === 'ar' ? "النتائج الإيجابية / السلبية الكاذبة:" : "False positives/negatives:"}</strong> {language === 'ar' ? "ضبط نماذج الذكاء الاصطناعي على سياق الموقع المحدد أمر بالغ الأهمية" : "tuning AI models to the specific site context is critical"}</li>
                  <li>• <strong>{language === 'ar' ? "مخاوف الخصوصية والأخلاقيات:" : "Privacy & ethical concerns:"}</strong> {language === 'ar' ? "يمكن لمراقبة سلوك الناس أن تثير مشاكل" : "monitoring people's behaviour can raise issues"}</li>
                  <li>• <strong>{language === 'ar' ? "قابلية التوسع والتكلفة:" : "Scalability & cost:"}</strong> {language === 'ar' ? "الأجهزة الطرفية وأجهزة الاستشعار والكاميرات تضيف تكاليف ؛ يجب إدارة إثبات المفهوم مقابل الطرح الكامل" : "edge devices, sensors, cameras all add cost; proof-of-concept vs full roll-out must be managed"}</li>
                </ul>

                <h3 className={`text-2xl font-black text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "معالجتها:" : "Addressing them:"}
                </h3>
                <div className="space-y-3">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className={`text-gray-800 ${language === 'ar' ? 'text-right' : ''}`}><strong>{language === 'ar' ? "ابدأ بمنطقة تجريبية،" : "Start with a pilot zone,"}</strong> {language === 'ar' ? "اجمع البيانات، اضبط النظام قبل التطبيق الكامل" : "collect data, tune the system before full rollout"}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className={`text-gray-800 ${language === 'ar' ? 'text-right' : ''}`}><strong>{language === 'ar' ? "شارك فريق الخطوط الأمامية مبكراً—" : "Engage frontline workers early—"}</strong> {language === 'ar' ? "اشرح الفوائد، أظهر كيف تدعمهم التنبيهات، لا تعاقبهم" : "explain benefits, show how alerts support them, not penalise them"}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className={`text-gray-800 ${language === 'ar' ? 'text-right' : ''}`}><strong>{language === 'ar' ? "استخدم النشر بالمراحل:" : "Use phased deployment:"}</strong> {language === 'ar' ? "المناطق الحرجة أولاً (عالي الخطورة) ثم التوسع" : "critical zones first (high risk) then expand"}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className={`text-gray-800 ${language === 'ar' ? 'text-right' : ''}`}><strong>{language === 'ar' ? "دمج منصة الذكاء الاصطناعي" : "Integrate AI platform"}</strong> {language === 'ar' ? "مع أنظمة EHS/ERP الموجودة بحيث تصبح الرؤى جزءاً من سير العمل الطبيعي" : "with existing EHS/ERP systems so insights become part of normal workflows"}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className={`text-gray-800 ${language === 'ar' ? 'text-right' : ''}`}><strong>{language === 'ar' ? "إنشاء سياسات حوكمة البيانات والخصوصية الواضحة" : "Establish clear data governance & privacy policies"}</strong> {language === 'ar' ? "من البداية" : "upfront"}</p>
                  </div>
                </div>
              </div>

              {/* Future */}
              <div id="future" className="mb-12">
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "Q5: كيف يبدو المستقبل لسلامة الذكاء الاصطناعي؟" : "Q5: What does the future look like for Safety AI?"}
                </h2>
                <div className="space-y-4">
                  <div className={`p-4 bg-gray-50 rounded-lg border-l-4 border-l-teal-600 ${language === 'ar' ? 'border-l-0 border-r-4 border-r-teal-600 text-right' : ''}`}>
                    <p className="text-gray-800"><strong>{language === 'ar' ? "انتشار الذكاء الاصطناعي على الحافة:" : "Edge AI will proliferate:"}</strong> {language === 'ar' ? "المزيد من المعالجة على أجهزة / كاميرات الحافة لتقليل الكمون وزيادة الموثوقية في المناطق النائية / الخطرة" : "more processing at edge devices/cameras to reduce latency and increase reliability in remote/hazardous zones"}</p>
                  </div>
                  <div className={`p-4 bg-gray-50 rounded-lg border-l-4 border-l-teal-600 ${language === 'ar' ? 'border-l-0 border-r-4 border-r-teal-600 text-right' : ''}`}>
                    <p className="text-gray-800"><strong>{language === 'ar' ? "الأجهزة القابلة للارتداء والقياسات الحيوية:" : "Wearables + biometrics:"}</strong> {language === 'ar' ? "المراقبة في الوقت الفعلي للتعب والعلامات الحيوية والوضعية للتدخل قبل الحادثة الجسدية" : "monitoring fatigue, vitals, posture in real-time to intervene before physical incident"}</p>
                  </div>
                  <div className={`p-4 bg-gray-50 rounded-lg border-l-4 border-l-teal-600 ${language === 'ar' ? 'border-l-0 border-r-4 border-r-teal-600 text-right' : ''}`}>
                    <p className="text-gray-800"><strong>{language === 'ar' ? "تحليلات السلوك المتقدمة:" : "Advanced behavioural analytics:"}</strong> {language === 'ar' ? "دمج بيانات الفيديو والمستشعرات والسياقية للتنبؤ بـ \"اللحظات الساخنة\" بدلاً من مجرد الكشف عن الانتهاكات" : "combining video, sensor and contextual data to predict \"hot moments\" rather than simply detect violations"}</p>
                  </div>
                  <div className={`p-4 bg-gray-50 rounded-lg border-l-4 border-l-teal-600 ${language === 'ar' ? 'border-l-0 border-r-4 border-r-teal-600 text-right' : ''}`}>
                    <p className="text-gray-800"><strong>{language === 'ar' ? "الذكاء الاصطناعي التوليدي والمساعدون الرقميون:" : "Generative AI & digital assistants:"}</strong> {language === 'ar' ? "مساعدون صوتيون / نصيون في الخطوط الأمامية لتوجيه العمال خلال الإجراءات الآمنة، وتعليم المخاطر بشكل استباقي" : "frontline voice/text assistants to guide workers through safe procedures, flag risks proactively"}</p>
                  </div>
                  <div className={`p-4 bg-gray-50 rounded-lg border-l-4 border-l-teal-600 ${language === 'ar' ? 'border-l-0 border-r-4 border-r-teal-600 text-right' : ''}`}>
                    <p className="text-gray-800"><strong>{language === 'ar' ? "التكامل مع منصات التوأم الرقمي / المحاكاة:" : "Integration with digital-twin / simulation platforms:"}</strong> {language === 'ar' ? "اختبر تغييرات الموقع عملياً وقيّم تأثير السلامة قبل التغييرات الفعلية" : "test site changes virtually and evaluate safety impact before physical changes"}</p>
                  </div>
                  <div className={`p-4 bg-gray-50 rounded-lg border-l-4 border-l-teal-600 ${language === 'ar' ? 'border-l-0 border-r-4 border-r-teal-600 text-right' : ''}`}>
                    <p className="text-gray-800"><strong>{language === 'ar' ? "التقارب التنظيمي:" : "Regulatory convergence:"}</strong> {language === 'ar' ? "حيث تتوقع الحكومات والمجالس إدارة مخاطر استباقية أكثر، سيصبح ذكاء الاصطناعي جزءاً قياسياً من برامج السلامة والصحة والبيئة" : "as governments and boards expect more proactive risk management, safety AI will become a standard part of SHE programs"}</p>
                  </div>
                </div>
              </div>

              {/* Conclusion */}
              <div id="conclusion" className="mb-12 bg-gradient-to-br from-teal-50 to-teal-100 p-8 rounded-lg">
                <h2 className={`text-3xl font-black text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "الخلاصة" : "Conclusion"}
                </h2>
                <p className={`text-lg text-gray-800 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'الذكاء الاصطناعي لم يعد "لطيفاً أن يكون لديك" في إدارة السلامة - فهو يصبح ممكّناً استراتيجياً للمنظمات التي تعمل في بيئات معقدة وعالية الخطورة. بالانتقال من التفاعلي إلى الاستباقي، من المحرك بالحوادث إلى المحرك بالرؤية، يمكن للشركات بناء أساس تشغيلي أكثر أماناً وذكاءً ومرونة. بالنسبة لأولئك الذين هم مستعدون لاتخاذ تلك الخطوة، يوفر الشراكة مع المنفذين ذوي الخبرة مساراً منظماً للأمام.'
                    : 'AI is no longer a "nice to have" in safety management — it is becoming a strategic enabler for organisations who operate in complex, high-risk environments. By shifting from reactive to proactive, from incident-driven to insight-driven, companies can build a safer, smarter, more resilient operational foundation. For those ready to take that leap, partnering with experienced implementers like Accurate Management System offers a structured path forward.'
                  }
                </p>
              </div>

              {/* Explore Our Solution Section */}
              <div className="mb-12 p-8 bg-gradient-to-r from-teal-100 to-cyan-100 rounded-lg border border-teal-300">
                <div className={`flex items-center justify-between gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-2xl font-black text-gray-900 mb-3">
                      {language === 'ar' ? 'استكشف حل السلامة الخاص بنا' : 'Explore Our Safety AI Solution'}
                    </h3>
                    <p className="text-gray-700 mb-4">
                      {language === 'ar'
                        ? 'تعرف على كيفية تطبيق منصة سلامة الذكاء الاصطناعي الخاصة بنا هذه المبادئ عملياً.'
                        : 'See how our Safety AI platform puts these principles into practice.'
                      }
                    </p>
                    <Link href={language === 'ar' ? "/ar/ai-solutions/safety-ai" : "/ai-solutions/safety-ai"}>
                      <Button size="lg" variant="default" className="rounded-full bg-teal-600 hover:bg-teal-700">
                        {language === 'ar' ? 'اكتشف المزيد' : 'Learn More'}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>

              {/* CTA Section */}
              <div className="mt-12 p-8 bg-teal-600 text-white rounded-lg text-center">
                <h3 className="text-2xl font-bold mb-3">
                  {language === 'ar' ? 'جاهز للبدء؟' : 'Ready to Transform Your Safety?'}
                </h3>
                <p className="text-teal-100 mb-6">
                  {language === 'ar'
                    ? 'اتصل بفريقنا اليوم لاستكشاف كيفية تحسين الذكاء الاصطناعي لسلامة موقعك ومرونة العمليات.'
                    : 'Contact our team to explore how AI can enhance your site safety and operational resilience.'
                  }
                </p>
                <Link href={language === 'ar' ? "/ar/contact" : "/contact"}>
                  <Button size="lg" variant="secondary" className="rounded-full">
                    {language === 'ar' ? 'تواصل معنا' : 'Get in Touch'}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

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
  Truck,
  FileCheck,
  Wrench,
  BarChart3
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useHreflang } from "@/hooks/useHreflang";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import bannerPath from "@assets/Why_Transportation_Management_Systems_Are_Crucial_For_Saudi_Lo_1764767198305.png";
import thumbnailPath from "@assets/Why_Transportation_Management_Systems_Are_Crucial_For_Saudi_Lo_1764767195631.png";
import lifecyclePath from "@assets/The_Lifecycle_of_a_Smart_Logistics_Trip_in_Saudi_Arabia_1764767200429.png";
import manualVsDigitalPath from "@assets/Manual_vs_Digital_in_Transaportation_Management_System_Infogra_1764767202823.png";
import dashboard1 from "@assets/Dashboard - 1_1761070730806.jpg";
import aiTripPlanner from "@assets/AI Trip Planner_1761070730805.jpg";
import liveFleetTracking from "@assets/Live Fleet Tracking_1761070730809.jpg";
import driversManagement from "@assets/Drivers Management_1761070730807.jpg";
import driverPerformance from "@assets/Driver Performance Report_1761070730807.jpg";
import financeOverview from "@assets/Finance Overview_1761070730808.jpg";
import revenueVsCost from "@assets/Revenue vs Cost Dashboard_1761070730811.jpg";
import inventoryManagement from "@assets/Inventory Management_1761070730809.jpg";

export default function TransportationManagementBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "لماذا أنظمة إدارة النقل حاسمة للخدمات اللوجستية السعودية في 2025"
    : "Why Transportation Management Systems Are Crucial For Saudi Logistics in 2025";
  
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
    window.open(`https://wa.me/966536326303?text=${encodeURIComponent(`${blogTitle}: ${currentUrl}`)}`, '_blank');
  };
  
  const handleCall = () => {
    window.open('tel:+966536326303', '_self');
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": blogTitle,
    "description": language === 'ar'
      ? "اكتشف لماذا أنظمة إدارة النقل المخصصة حاسمة للشركات اللوجستية السعودية. من إدارة المسارات إلى الامتثال ZATCA، حلول مصممة للملكة."
      : "Discover why custom Transportation Management Systems are crucial for Saudi logistics companies. From route optimization to ZATCA compliance, solutions designed for KSA.",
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
    "datePublished": "2025-12-03",
    "dateModified": "2025-12-03"
  };

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "لماذا أنظمة إدارة النقل حاسمة للخدمات اللوجستية السعودية | Accurates"
          : "Why Transportation Management Systems Are Crucial For Saudi Logistics in 2025 | Accurates"
        }
        description={language === 'ar'
          ? "لماذا يحتاج كل متعهد نقل سعودي إلى نظام إدارة نقل مخصص. الامتثال ZATCA، إدارة الأسطول، الربحية، ودعم البيانات - كل ذلك في منصة واحدة."
          : "Why every Saudi logistics operator needs a custom Transportation Management System. ZATCA compliance, fleet management, profitability, and data-driven insights in one platform."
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
                  {language === 'ar' ? "التطبيقات المخصصة" : "Custom Apps"}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? "٣ ديسمبر ٢٠٢٥" : "December 3, 2025"}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? "١٠ دقائق قراءة" : "10 min read"}</span>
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
                ? 'مع اقتراب عام 2025، تتغير المشهد للشركات اللوجستية في المملكة بسرعة. بين دفع رؤية 2030 للتحول الرقمي والإلزاميات الجديدة من الجمارك السعودية وزكاة، أصبحت الطرق القديمة لتشغيل الأسطول أداة خطيرة.'
                : 'As we approach 2025, the landscape for logistics companies in Saudi Arabia is shifting rapidly. Between Vision 2030\'s push for digital transformation and new compliance mandates from the TGA and ZATCA, the old methods of running a fleet are becoming a liability.'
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
                    <a href="#trip-sheet" className="hover:text-primary transition-colors">
                      {language === 'ar' ? "وحدة ورقة المسار" : "Trip Sheet Module"}
                    </a>
                  </li>
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <a href="#tyre-management" className="hover:text-primary transition-colors">
                      {language === 'ar' ? "إدارة الإطارات" : "Tyre Management"}
                    </a>
                  </li>
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <a href="#workshop" className="hover:text-primary transition-colors">
                      {language === 'ar' ? "الصيانة والورشة" : "Workshop & Maintenance"}
                    </a>
                  </li>
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <a href="#compliance" className="hover:text-primary transition-colors">
                      {language === 'ar' ? "الامتثال والوثائق" : "Compliance & Documents"}
                    </a>
                  </li>
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <a href="#system-features" className="hover:text-primary transition-colors">
                      {language === 'ar' ? "ميزات النظام الفعلية" : "System Features in Action"}
                    </a>
                  </li>
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <a href="#roi" className="hover:text-primary transition-colors">
                      {language === 'ar' ? "العائد على الاستثمار" : "ROI & Benefits"}
                    </a>
                  </li>
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <a href="#conclusion" className="hover:text-primary transition-colors">
                      {language === 'ar' ? "الخاتمة" : "Conclusion"}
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
                    ? 'للنجاح والنمو، تحتاج الشركات السعودية إلى أكثر من مجرد نظام تحديد المواقع؛ فهي تحتاج إلى عمود فقري رقمي شامل. فيما يلي السبب في أن نظام إدارة النقل المخصص (TMS) هو أهم أداة لديك في هذا العام.'
                    : "To survive and scale, Saudi businesses need more than just GPS; they need a comprehensive digital backbone. Here is why a custom Transportation Management System (TMS) is your most critical asset this year."
                  }
                </p>
                <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تعرف على كيفية أن تطبيقات الويب المخصصة تحل التحديات الفريدة للشركات السعودية في مقالتنا الشاملة: '
                    : 'Learn how custom web applications solve unique challenges for Saudi businesses in our comprehensive guide: '
                  }
                  <Link to={language === 'ar' ? '/ar/blog/custom-web-app-development-saudi-arabia' : '/blog/custom-web-app-development-saudi-arabia'} className="text-primary font-semibold hover:underline">
                    {language === 'ar' ? 'كيف يحل تطوير تطبيقات الويب المخصصة التحديات الرئيسية' : 'How Custom Web App Development Solves Key Challenges'}
                  </Link>
                </p>
              </div>

              {/* Lifecycle Section */}
              <div id="lifecycle" className="mb-12">
                <h2 className={`font-black text-3xl text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'دورة حياة رحلة لوجستية ذكية' : 'The Lifecycle of a Smart Logistics Trip in KSA'}
                </h2>
                <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يوضح هذا الرسم البياني كيفية أن منصة إدارة النقل الذكية تربط كل جزء من العملية:'
                    : 'This diagram shows how a smart logistics platform connects every part of the process:'
                  }
                </p>
                <div className="mb-8">
                  <img 
                    src={lifecyclePath} 
                    alt={language === 'ar' ? 'دورة حياة رحلة لوجستية ذكية في المملكة' : 'The Lifecycle of a Smart Logistics Trip in KSA'} 
                    className="w-full h-auto rounded-lg shadow-md"
                  />
                </div>
              </div>

              {/* Trip Sheet Module */}
              <h2 id="trip-sheet" className={`font-black text-3xl text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '1. وحدة ورقة المسار: محرك الربح في الوقت الفعلي' : '1. The "Trip Sheet" Module: Your Real-Time Profit Engine'}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'غالباً ما يفشل خطة إدارة النقل العامة لأنها تنظر إلى المتوسطات وليس الأرقام الفعلية. يغير نظام Management System المخصص من Accurate هذا من خلال وحدة "ورقة المسار" التي تعمل كبيان P&L لكل رحلة واحدة.'
                  : 'A generic transportation management plan often fails because it looks at averages, not actuals. Accurate Management System\'s custom "Trip Sheet" module changes this by acting as a P&L statement for every single trip.'
                }
              </p>
              <Card className="mb-6 bg-blue-50">
                <CardContent className="p-6">
                  <h3 className={`font-black text-xl mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'يمكنك تتبع:' : 'What You Can Track:'}
                  </h3>
                  <ul className={`space-y-2 text-gray-700 ${language === 'ar' ? 'text-right list-inside' : 'ml-6'}`}>
                    <li className={language === 'ar' ? '' : ''}>
                      <span className="font-semibold">{language === 'ar' ? 'الدخل مقابل النفقات' : 'Income vs. Expense:'}</span> {language === 'ar' ? 'احسب صافي الربح لكل مسار على الفور.' : 'Instantly calculate net profit per route.'}
                    </li>
                    <li>
                      <span className="font-semibold">{language === 'ar' ? 'بدلات السائقين' : 'Driver Allowances:'}</span> {language === 'ar' ? 'إدارة البدلات اليومية والمكافآت تلقائياً.' : 'Manage per diems and bonuses automatically.'}
                    </li>
                    <li>
                      <span className="font-semibold">{language === 'ar' ? 'تكاليف العمليات' : 'Operational Costs:'}</span> {language === 'ar' ? 'تسجيل الوقود والرسوم والرسوم البوابية في الوقت الفعلي.' : 'Log fuel, tolls, and gate fees in real-time.'}
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Tyre Management */}
              <h2 id="tyre-management" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '2. إدارة الإطارات: الفوز بحرارة المملكة' : '2. Tyre Management: Beating the Saudi Heat'}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'في المناخ القاسي للمملكة، الإطارات غالباً تكون ثاني أعلى نفقات بعد الوقود. مع ذلك، معظم البرامج الجاهزة تتجاهلها تماماً.'
                  : 'In the Kingdom\'s extreme climate, tyres are often the second-highest expense after fuel. Yet, most off-the-shelf software completely ignores them.'
                }
              </p>
              <Card className="mb-6 bg-amber-50">
                <CardContent className="p-6">
                  <h3 className={`font-black text-xl mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'لماذا هذا مهم في المملكة:' : 'Why This Matters in KSA:'}
                  </h3>
                  <ul className={`space-y-2 text-gray-700 ${language === 'ar' ? 'text-right list-inside' : 'ml-6'}`}>
                    <li><span className="font-semibold">{language === 'ar' ? 'الأضرار الحرارية:' : 'Heat Damage:'}</span> {language === 'ar' ? 'منع فقدان الإطارات في المسافات الطويلة.' : 'Prevent blowouts on long hauls between Riyadh and Jeddah.'}</li>
                    <li><span className="font-semibold">{language === 'ar' ? 'منع السرقة:' : 'Theft Prevention:'}</span> {language === 'ar' ? 'تتبع أرقام تسلسلية فردية لضمان عدم مبادلة الإطارات.' : 'Track individual serial numbers to ensure tyres aren\'t swapped out.'}</li>
                    <li><span className="font-semibold">{language === 'ar' ? 'التحكم في التكاليف:' : 'Cost Control:'}</span> {language === 'ar' ? 'مراقبة دورات إعادة التجديف لتعظيم القيمة.' : 'Monitor retreading lifecycles to maximize value.'}</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Workshop & Maintenance */}
              <h2 id="workshop" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '3. الورشة والصيانة: استباقي وليس رد فعل' : '3. Workshop & Maintenance: Proactive, Not Reactive'}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'تتبع إدارة الأسطول الفعال ليس فقط حول معرفة مكان الشاحنة؛ بل حول معرفة كيفية عملها. يرقمن نظام TMS المخصص تدفق عمل الورشة بالكامل.'
                  : 'Effective fleet management tracking isn\'t just about knowing where the truck is; it\'s about knowing how it is running. A custom TMS digitizes your entire workshop flow.'
                }
              </p>
              <Card className="mb-6 bg-green-50">
                <CardContent className="p-6">
                  <h3 className={`font-black text-xl mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'الميزات الرئيسية:' : 'Key Features:'}
                  </h3>
                  <ul className={`space-y-2 text-gray-700 ${language === 'ar' ? 'text-right list-inside' : 'ml-6'}`}>
                    <li><span className="font-semibold">{language === 'ar' ? 'بطاقات العمل:' : 'Job Cards:'}</span> {language === 'ar' ? 'أوامر عمل رقمية تتبع العمل والأجزاء.' : 'Digital work orders that track labor and parts.'}</li>
                    <li><span className="font-semibold">{language === 'ar' ? 'تكامل المخزون:' : 'Inventory Integration:'}</span> {language === 'ar' ? 'يتم خصم قطع الغيار تلقائياً من المخزون عند استخدامها.' : 'Spare parts are automatically deducted from your stock when used.'}</li>
                    <li><span className="font-semibold">{language === 'ar' ? 'تنبيهات استباقية:' : 'Preventative Alerts:'}</span> {language === 'ar' ? 'إخطارات النظام بناءً على قراءات العداد (مثل "تغيير الزيت مستحق في 10000 كم").' : 'System notifications based on odometer readings (e.g., "Oil Change Due at 10,000 km").'}</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Manual vs Digital */}
              <div id="manual-vs-digital" className="mb-12">
                <h2 className={`font-black text-3xl text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'تأثير التحول الرقمي' : 'The Impact of Digital Transformation'}
                </h2>
                <div className="mb-8">
                  <img 
                    src={manualVsDigitalPath} 
                    alt={language === 'ar' ? 'المقارنة بين العمليات اليدوية والرقمية في إدارة النقل' : 'Manual vs Digital Transportation Management'} 
                    className="w-full h-auto rounded-lg shadow-md"
                  />
                </div>
              </div>

              {/* System Features in Action */}
              <div id="system-features" className="mb-12 mt-12">
                <h2 className={`font-black text-3xl text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'ميزات النظام الفعلية' : 'System Features in Action'}
                </h2>

                {/* Dashboard Overview */}
                <div className="mb-8">
                  <h3 className={`font-black text-2xl text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'لوحة المعلومات الرئيسية' : 'Command Center Dashboard'}
                  </h3>
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={dashboard1} 
                        alt="Transportation management dashboard" 
                        className="w-full h-auto rounded-lg shadow-md cursor-pointer hover:opacity-90 transition-opacity mb-4"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img src={dashboard1} alt="Dashboard" className="w-full h-auto" />
                    </DialogContent>
                  </Dialog>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'مراقبة المركبات النشطة، معدلات التسليم في الوقت المحدد، الإيرادات الشهرية، وهوامش الربح في الوقت الفعلي'
                      : 'Monitor active vehicles, on-time delivery rates, monthly revenue, and profit margins in real-time'}
                  </p>
                </div>

                {/* AI Trip Planner */}
                <div className="mb-8">
                  <h3 className={`font-black text-2xl text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'مخطط الرحلات الذكي' : 'AI-Powered Trip Planner'}
                  </h3>
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={aiTripPlanner} 
                        alt="AI trip planner interface" 
                        className="w-full h-auto rounded-lg shadow-md cursor-pointer hover:opacity-90 transition-opacity mb-4"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img src={aiTripPlanner} alt="AI Trip Planner" className="w-full h-auto" />
                    </DialogContent>
                  </Dialog>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'يحلل النظام حالة المركبة والتوفر والكفاءة وخبرة السائق ونوع الحمولة لتقديم خطط رحلة مثلى'
                      : 'The system analyzes vehicle condition, availability, efficiency, driver experience, and cargo type to recommend optimal trip plans'}
                  </p>
                </div>

                {/* Fleet Tracking */}
                <div className="mb-8">
                  <h3 className={`font-black text-2xl text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'تتبع الأسطول المباشر' : 'Live Fleet Tracking'}
                  </h3>
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={liveFleetTracking} 
                        alt="Live GPS tracking map" 
                        className="w-full h-auto rounded-lg shadow-md cursor-pointer hover:opacity-90 transition-opacity mb-4"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img src={liveFleetTracking} alt="Fleet Tracking" className="w-full h-auto" />
                    </DialogContent>
                  </Dialog>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'تتبع GPS في الوقت الفعلي مع تفاصيل الرحلة، معلومات السائق، مستويات الوقود، السرعة والتقدم'
                      : 'Real-time GPS tracking with trip details, driver information, fuel levels, speed, and progress'}
                  </p>
                </div>

                {/* Driver Management */}
                <div className="mb-8">
                  <h3 className={`font-black text-2xl text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'إدارة السائقين والأداء' : 'Driver Management & Performance'}
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <Dialog>
                      <DialogTrigger asChild>
                        <img 
                          src={driversManagement} 
                          alt="Driver management dashboard" 
                          className="w-full h-auto rounded-lg shadow-md cursor-pointer hover:opacity-90 transition-opacity"
                        />
                      </DialogTrigger>
                      <DialogContent className="max-w-5xl">
                        <img src={driversManagement} alt="Driver Management" className="w-full h-auto" />
                      </DialogContent>
                    </Dialog>
                    <Dialog>
                      <DialogTrigger asChild>
                        <img 
                          src={driverPerformance} 
                          alt="Driver performance report" 
                          className="w-full h-auto rounded-lg shadow-md cursor-pointer hover:opacity-90 transition-opacity"
                        />
                      </DialogTrigger>
                      <DialogContent className="max-w-5xl">
                        <img src={driverPerformance} alt="Driver Performance" className="w-full h-auto" />
                      </DialogContent>
                    </Dialog>
                  </div>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'مقاييس شاملة تشمل معدلات التسليم في الوقت المحدد، درجات السلامة، التقييمات وحجم الرحلات'
                      : 'Comprehensive metrics including on-time rates, safety scores, ratings, and trip volumes'}
                  </p>
                </div>

                {/* Financial Management */}
                <div className="mb-8">
                  <h3 className={`font-black text-2xl text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'الإدارة المالية الشاملة' : 'Comprehensive Financial Management'}
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <Dialog>
                      <DialogTrigger asChild>
                        <img 
                          src={financeOverview} 
                          alt="Finance overview" 
                          className="w-full h-auto rounded-lg shadow-md cursor-pointer hover:opacity-90 transition-opacity"
                        />
                      </DialogTrigger>
                      <DialogContent className="max-w-5xl">
                        <img src={financeOverview} alt="Finance Overview" className="w-full h-auto" />
                      </DialogContent>
                    </Dialog>
                    <Dialog>
                      <DialogTrigger asChild>
                        <img 
                          src={revenueVsCost} 
                          alt="Revenue vs cost dashboard" 
                          className="w-full h-auto rounded-lg shadow-md cursor-pointer hover:opacity-90 transition-opacity"
                        />
                      </DialogTrigger>
                      <DialogContent className="max-w-5xl">
                        <img src={revenueVsCost} alt="Revenue vs Cost" className="w-full h-auto" />
                      </DialogContent>
                    </Dialog>
                  </div>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'تتبع الإيرادات والتكاليف والربحية مع تكامل SAP سلس'
                      : 'Track revenue, costs, and profitability with seamless SAP integration'}
                  </p>
                </div>

                {/* Inventory Management */}
                <div className="mb-8">
                  <h3 className={`font-black text-2xl text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'إدارة المخزون وقطع الغيار' : 'Inventory & Spare Parts Management'}
                  </h3>
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={inventoryManagement} 
                        alt="Spare parts inventory management" 
                        className="w-full h-auto rounded-lg shadow-md cursor-pointer hover:opacity-90 transition-opacity mb-4"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img src={inventoryManagement} alt="Inventory Management" className="w-full h-auto" />
                    </DialogContent>
                  </Dialog>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'إدارة مخزون قطع الغيار مع تنبيهات تلقائية للمخزون المنخفض والحرج وتتبع قيمة المخزون'
                      : 'Manage spare parts inventory with automatic low and critical stock alerts and inventory value tracking'}
                  </p>
                </div>
              </div>

              {/* ROI Section */}
              <div id="roi" className="mb-12 mt-12 bg-gradient-to-r from-primary/5 to-primary/10 p-8 rounded-lg">
                <h2 className={`font-black text-3xl text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'العائد على الاستثمار النموذجي' : 'Typical ROI Results'}
                </h2>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className={`text-center ${language === 'ar' ? 'text-right' : ''}`}>
                    <div className="text-4xl font-black text-primary mb-2">25%</div>
                    <p className="text-gray-700">
                      {language === 'ar' ? 'تقليل تكاليف الوقود' : 'Fuel Cost Reduction'}
                    </p>
                  </div>
                  <div className={`text-center ${language === 'ar' ? 'text-right' : ''}`}>
                    <div className="text-4xl font-black text-primary mb-2">96.5%</div>
                    <p className="text-gray-700">
                      {language === 'ar' ? 'معدل التسليم في الوقت المحدد' : 'On-Time Delivery Rate'}
                    </p>
                  </div>
                  <div className={`text-center ${language === 'ar' ? 'text-right' : ''}`}>
                    <div className="text-4xl font-black text-primary mb-2">33%</div>
                    <p className="text-gray-700">
                      {language === 'ar' ? 'هامش ربح محسّن' : 'Improved Profit Margin'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Compliance & Document Management */}
              <h2 id="compliance" className={`font-black text-3xl text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '4. الامتثال وإدارة الوثائق' : '4. Compliance & Document Management'}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'يمكن للغرامات التنظيمية السعودية أن تشل أسطول صغير. إدارة تواريخ انتهاء الصلاحية لمئات السيارات والسائقين يدويًا مستحيلة.'
                  : 'Saudi regulatory fines can cripple a small fleet. Managing the expiry dates for hundreds of vehicles and drivers manually is impossible.'
                }
              </p>
              <Card className="mb-6 border-l-4 border-l-red-500">
                <CardContent className="p-6">
                  <h3 className={`font-black text-xl mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? '"شبكة أمان الامتثال" تغطي:' : 'The "Compliance Safety Net" covers:'}
                  </h3>
                  <ul className={`space-y-2 text-gray-700 ${language === 'ar' ? 'text-right list-inside' : 'ml-6'}`}>
                    <li>{language === 'ar' ? 'استمارة المركبة (تسجيل السيارة)' : 'Istimara (Vehicle Registration)'}</li>
                    <li>{language === 'ar' ? 'شهادة الفحص الدوري' : 'MVPI (Fahas)'}</li>
                    <li>{language === 'ar' ? 'بوليصات التأمين' : 'Insurance Policies'}</li>
                    <li>{language === 'ar' ? 'رخص السائقين والإقامة' : 'Driver Licenses & Iqamas'}</li>
                    <li>{language === 'ar' ? 'تصاريح البلدية' : 'Municipality Permits'}</li>
                  </ul>
                </CardContent>
              </Card>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'الفائدة: يعمل النظام كموظف امتثال 24/7، ويرسل تنبيهات آلية إلى الموارد البشرية والعمليات قبل انتهاء صلاحية المستند بـ 30 أو 60 أو 90 يوم. لن تدفع غرامة لمستند منتهي الصلاحية مرة أخرى.'
                  : 'The Benefit: The system acts as a 24/7 compliance officer, sending automated alerts to HR and Operations 30, 60, or 90 days before a document expires. You never pay a fine for a lapsed document again.'
                }
              </p>
              <Card className="mb-6 border-l-4 border-l-primary bg-primary/5">
                <CardContent className="p-6">
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    <span className="font-semibold">{language === 'ar' ? 'ملاحظة مهمة:' : 'Important Note:'}</span> {language === 'ar' ? ' إذا كنت تستخدم Odoo ERP، فتأكد من أن نظام التطبيق الخاص بك يتكامل بسلاسة.' : ' If you\'re using Odoo ERP, ensure your system integrates seamlessly. '}<Link to={language === 'ar' ? '/ar/blog/odoo-customization-services-saudi-arabia' : '/blog/odoo-customization-services-saudi-arabia'} className="text-primary font-semibold hover:underline">{language === 'ar' ? 'اكتشف خدمات تخصيص Odoo' : 'Discover Odoo customization services'}</Link>
                  </p>
                </CardContent>
              </Card>

              {/* Conclusion */}
              <h2 id="conclusion" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'الخاتمة: لا تستقر على "حل واحد يناسب الجميع"' : 'Conclusion: Don\'t Settle for "One-Size-Fits-All"'}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'التحديات التي تواجهها شركات الخدمات اللوجستية في المملكة العربية السعودية فريدة من نوعها. منتج SaaS معياري من أوروبا أو الولايات المتحدة لن يفهم إصدار الفاتورة الإلكترونية ZATCA أو تعقيدات التواريخ الهجرية.'
                  : 'The challenges facing logistics companies in Saudi Arabia are unique. A standard SaaS product from Europe or the US won\'t understand ZATCA e-invoicing or the nuances of Hijri dates.'
                }
              </p>
              <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'اقرأ عن '
                  : 'Read about '
                }
                <Link to={language === 'ar' ? '/ar/blog/zatca-e-invoicing-fatoorah-guide-2025-for-saudi-arabia' : '/blog/zatca-e-invoicing-fatoorah-guide-2025-for-saudi-arabia'} className="text-primary font-semibold hover:underline">
                  {language === 'ar' ? 'دليل ZATCA E-Invoicing الشامل' : 'ZATCA E-Invoicing compliance'}
                </Link>
                {language === 'ar'
                  ? ' والمتطلبات المحددة للشركات السعودية.'
                  : ' and specific requirements for Saudi companies.'
                }
              </p>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'للنجاح في عام 2025، تحتاج إلى نظام مبني لواقعك. يساعدك تطبيق ويب مخصص من Accurate Management System على تنفيذ خطة إدارة نقل بلا عيوب، مما يمنحك الرؤية والتحكم للنمو.'
                  : 'To succeed in 2025, you need a system built for your reality. A custom web application from Accurate Management System helps you execute a flawless transportation management plan, giving you the visibility and control to grow.'
                }
              </p>

              {/* Related Content */}
              <div className="mb-12 p-8 bg-gray-50 rounded-lg">
                <h3 className={`font-black text-2xl text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'اقرأ المقالات ذات الصلة' : 'Related Articles'}
                </h3>
                <div className={`grid md:grid-cols-2 gap-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  <Link to={language === 'ar' ? '/ar/blog/7-custom-web-applications-transforming-saudi-businesses' : '/blog/7-custom-web-applications-transforming-saudi-businesses'} className="p-4 bg-white rounded-lg hover:shadow-md transition-shadow border-l-4 border-l-primary">
                    <h4 className="font-semibold text-primary mb-2">
                      {language === 'ar' ? '7 تطبيقات ويب مخصصة تحول الشركات السعودية' : '7 Custom Web Apps Transforming Saudi Businesses'}
                    </h4>
                    <p className="text-gray-600 text-sm">{language === 'ar' ? 'اكتشف 7 حلول مخصصة متكاملة مع Odoo' : 'Discover 7 Odoo-integrated solutions'}</p>
                  </Link>
                  <Link to={language === 'ar' ? '/ar/blog/odoo-implementation-driving-digital-transformation' : '/blog/odoo-implementation-driving-digital-transformation'} className="p-4 bg-white rounded-lg hover:shadow-md transition-shadow border-l-4 border-l-primary">
                    <h4 className="font-semibold text-primary mb-2">
                      {language === 'ar' ? 'خدمات تنفيذ Odoo في المملكة' : 'Odoo Implementation Services in KSA'}
                    </h4>
                    <p className="text-gray-600 text-sm">{language === 'ar' ? 'قيادة التحول الرقمي لأعمالك' : 'Drive digital transformation for your business'}</p>
                  </Link>
                  <Link to={language === 'ar' ? '/ar/blog/saudi-companies-migrating-sap-oracle-to-odoo' : '/blog/saudi-companies-migrating-sap-oracle-to-odoo'} className="p-4 bg-white rounded-lg hover:shadow-md transition-shadow border-l-4 border-l-primary">
                    <h4 className="font-semibold text-primary mb-2">
                      {language === 'ar' ? 'الترحيل من SAP و Oracle إلى Odoo' : 'Migrate from SAP & Oracle to Odoo'}
                    </h4>
                    <p className="text-gray-600 text-sm">{language === 'ar' ? 'وفورات تصل إلى 90% مع نشر أسرع' : 'Up to 90% savings with faster deployment'}</p>
                  </Link>
                  <Link to={language === 'ar' ? '/ar/blog/zatca-e-invoicing-fatoorah-guide-2025-for-saudi-arabia' : '/blog/zatca-e-invoicing-fatoorah-guide-2025-for-saudi-arabia'} className="p-4 bg-white rounded-lg hover:shadow-md transition-shadow border-l-4 border-l-primary">
                    <h4 className="font-semibold text-primary mb-2">
                      {language === 'ar' ? 'دليل ZATCA E-Invoicing 2025' : 'ZATCA E-Invoicing Guide 2025'}
                    </h4>
                    <p className="text-gray-600 text-sm">{language === 'ar' ? 'امتثال الفاتورة الإلكترونية الشامل' : 'Complete e-invoicing compliance'}</p>
                  </Link>
                </div>
              </div>

              {/* CTA */}
              <div className={`p-8 bg-gradient-to-r from-primary/5 to-primary/10 rounded-lg mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                <h3 className={`font-black text-2xl mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'هل أنت مستعد لتحديث أسطولك؟' : 'Ready to Modernize Your Fleet?'}
                </h3>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'توقف عن الاعتماد على التخمين. بناء نظام يناسب سير عملك.'
                    : 'Stop relying on guesswork. Build a system that fits your workflow.'
                  }
                </p>
                <div className={`flex gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Link to={language === 'ar' ? '/ar/custom-web-apps/transportation-management' : '/custom-web-apps/transportation-management'}>
                    <Button className="bg-primary hover:bg-primary/90 text-white">
                      {language === 'ar' ? 'استكشف الحل' : 'Explore Solution'}
                      <ChevronRight className={`w-4 h-4 ${language === 'ar' ? 'mr-2' : 'ml-2'}`} />
                    </Button>
                  </Link>
                  <Link to={language === 'ar' ? '/ar/contact' : '/contact'}>
                    <Button variant="outline">
                      {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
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

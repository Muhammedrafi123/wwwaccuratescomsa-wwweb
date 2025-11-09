import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link, useRoute } from "wouter";
import { Calendar, Clock, User, Linkedin, Mail, Check, TrendingDown, DollarSign, Zap, Users, Globe, CheckCircle2, Building2, Wrench, BarChart3, Share2, ChevronRight, Copy, X, Phone, Twitter } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { SEO } from "@/components/shared/SEO";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import bannerPath from "@assets/Beyond the Giants Why Saudi Companies are Migrating from SAP & Oracle to Odoo banner_1762730639701.png";
import thumbnailPath from "@assets/Why Saudi Companies Are Replacing SAP and Oracle with the Odoo ERP System Thumbnail_1762730631744.png";
import odooAdvantagesPath from "@assets/Odoo's Advantages over SAP and Oracle_1762730646869.png";
import legacyChallengesPath from "@assets/SAP and Oracle ERP Challenges_1762730649829.png";

export default function SAPOracleToOdooBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const [match] = useRoute(language === 'ar' ? '/ar/blog/saudi-companies-migrating-sap-oracle-to-odoo' : '/blog/saudi-companies-migrating-sap-oracle-to-odoo');
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "لماذا تنتقل الشركات السعودية من SAP و Oracle إلى نظام Odoo ERP"
    : "Why Saudi Companies are Migrating from SAP & Oracle to Odoo ERP System";
  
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
    "headline": language === 'ar'
      ? "لماذا تنتقل الشركات السعودية من SAP و Oracle إلى نظام Odoo ERP"
      : "Why Saudi Companies are Migrating from SAP & Oracle to Odoo ERP System",
    "description": language === 'ar'
      ? "اكتشف لماذا تتخلى الشركات السعودية عن أنظمة SAP و Oracle القديمة لصالح Odoo ERP. وفورات تصل إلى 90٪، نشر أسرع، وامتثال محلي كامل."
      : "Discover why Saudi companies are leaving legacy SAP & Oracle systems for Odoo ERP. Up to 90% cost savings, faster deployment, and full local compliance.",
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
          ? "لماذا تنتقل الشركات السعودية من SAP و Oracle إلى Odoo ERP | Accurates"
          : "Why Saudi Companies are Migrating from SAP & Oracle to Odoo ERP | Accurates"
        }
        description={language === 'ar'
          ? "اكتشف لماذا تتخلى الشركات السعودية عن أنظمة SAP و Oracle القديمة لصالح Odoo ERP. وفورات تصل إلى 90٪، نشر أسرع، وامتثال محلي كامل مع دراسات حالة حقيقية."
          : "Discover why Saudi companies are leaving legacy SAP & Oracle systems for Odoo ERP. Up to 90% cost savings, faster deployment, and full local compliance with real case studies."
        }
        structuredData={structuredData}
      />

      <main className="pb-8" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        {/* Banner */}
        <section className="relative">
          <div className="w-full h-auto">
            <img 
              src={bannerPath} 
              alt={language === 'ar' 
                ? "لماذا تنتقل الشركات السعودية من SAP و Oracle إلى Odoo ERP"
                : "Why Saudi Companies are Migrating from SAP & Oracle to Odoo ERP"
              }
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
                  {language === 'ar' ? "هجرة ERP" : "ERP Migration"}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? "٩ نوفمبر ٢٠٢٥" : "November 9, 2025"}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? "١٥ دقيقة قراءة" : "15 min read"}</span>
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
            
            <h1 className={`text-4xl lg:text-5xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`} data-testid="text-title">
              {language === 'ar'
                ? 'لماذا تنتقل الشركات السعودية من SAP و Oracle إلى نظام Odoo ERP'
                : 'Why Saudi Companies are Migrating from SAP & Oracle to Odoo ERP System'
              }
            </h1>
            
            <p className={`text-xl text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`} data-testid="text-subtitle">
              {language === 'ar'
                ? 'اكتشف لماذا تتخلى الشركات السعودية عن أنظمة SAP و Oracle القديمة لصالح Odoo ERP مع وفورات تصل إلى 90٪ في التكاليف.'
                : 'Discover why Saudi companies are leaving legacy SAP & Oracle systems for Odoo ERP with up to 90% cost savings.'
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
                    <a href="#legacy-problems" className="hover:text-primary transition-colors">
                      {language === 'ar' ? "مشكلة الأنظمة القديمة" : "The Legacy Problem"}
                    </a>
                  </li>
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <a href="#odoo-advantages" className="hover:text-primary transition-colors">
                      {language === 'ar' ? "لماذا يتفوق Odoo" : "Why Odoo Wins"}
                    </a>
                  </li>
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <a href="#case-studies" className="hover:text-primary transition-colors">
                      {language === 'ar' ? "دراسات الحالة السعودية" : "Saudi Case Studies"}
                    </a>
                  </li>
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <a href="#vision-2030" className="hover:text-primary transition-colors">
                      {language === 'ar' ? "Odoo ورؤية 2030" : "Odoo and Vision 2030"}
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
            <div className="mb-12">
              <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'يشهد مشهد تكنولوجيا المعلومات للمؤسسات في المملكة العربية السعودية تحولاً كبيراً. نظام Odoo ERP يكتسب زخماً سريعاً كبديل حديث لعمالقة الأنظمة القديمة مثل SAP و Oracle.'
                  : "Saudi Arabia's enterprise IT landscape is in the middle of a significant shift. Odoo's ERP system is rapidly gaining traction as a modern replacement for legacy giants like SAP and Oracle."
                }
              </p>
              <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'هذا الاتجاه ليس مجرد ضجة؛ بل مدفوع بنتائج ملموسة - وفورات هائلة في التكاليف، ونشر أسرع، وتبني أفضل من قبل المستخدمين. في هذا التحليل، سنستكشف لماذا تنتقل الشركات السعودية إلى Odoo، مدعومة بدراسات حالة حقيقية والسياق الاستراتيجي لرؤية 2030.'
                  : "This trend isn't just about hype; it's driven by tangible outcomes - drastic cost savings, faster deployments, and better user adoption. In this analysis, we'll explore why Saudi companies are moving to Odoo, supported by real case studies and the strategic context of Vision 2030."
                }
              </p>
              
              {/* Related Reading Links */}
              <div className={`p-6 bg-blue-50 border-l-4 border-l-blue-500 rounded-lg mb-6 ${language === 'ar' ? 'border-l-0 border-r-4 border-r-blue-500' : ''}`}>
                <h3 className={`font-black text-lg mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? '📚 قراءات ذات صلة' : '📚 Related Reading'}
                </h3>
                <ul className={`space-y-2 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li>
                    <Link href={language === 'ar' ? '/ar/blog/odoo-vs-sap-2025' : '/blog/odoo-vs-sap-2025'} className="text-primary hover:text-primary/80 font-semibold underline">
                      {language === 'ar' 
                        ? '→ أودو مقابل SAP - أي نظام تخطيط موارد المؤسسات يناسب الشركات السعودية في 2025؟'
                        : '→ Odoo vs SAP – Which ERP Makes Sense for Saudi Businesses in 2025?'
                      }
                    </Link>
                  </li>
                  <li>
                    <Link href={language === 'ar' ? '/ar/blog/odoo-vs-oracle-2025' : '/blog/odoo-vs-oracle-2025'} className="text-primary hover:text-primary/80 font-semibold underline">
                      {language === 'ar' 
                        ? '→ أودو مقابل Oracle - إيجاد التوازن الصحيح لنظام تخطيط موارد المؤسسات للشركات السعودية'
                        : '→ Odoo vs Oracle – Finding the Right ERP Balance for Saudi Enterprises'
                      }
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 1: Legacy Problems */}
            <h2 id="legacy-problems" className={`font-black text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' 
                ? 'مشكلة الأنظمة القديمة: نقاط الألم الرئيسية لـ SAP و Oracle'
                : 'The Legacy Problem: Key Pain Points of SAP & Oracle'
              }
            </h2>
            
            <div className="mb-8">
              <img 
                src={legacyChallengesPath} 
                alt={language === 'ar' ? 'تحديات SAP و Oracle ERP' : 'SAP & Oracle ERP Challenges'} 
                className="w-full h-auto rounded-lg shadow-md mb-6"
              />
              
              <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'لعقود، هيمنت SAP و Oracle على مساحة المؤسسات الكبيرة. لكن بالنسبة للعديد من مديري تكنولوجيا المعلومات السعوديين، تأتي هذه الهيمنة مع إحباطات معروفة:'
                  : 'For decades, SAP and Oracle dominated the large enterprise space. But for many Saudi IT managers, this dominance comes with well-known frustrations:'
                }
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <Card>
                  <CardContent className="p-6">
                    <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                        <DollarSign className="w-5 h-5 text-red-600" />
                      </div>
                      <h3 className={`font-black text-lg ${language === 'ar' ? 'text-right flex-1' : ''}`}>
                        {language === 'ar' ? 'ارتفاع التكلفة الإجمالية للملكية' : 'High Total Cost of Ownership'}
                      </h3>
                    </div>
                    <p className={`text-sm text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'تكاليف الترخيص والصيانة المرتفعة بشكل سيئ السمعة. يمكن أن تكون تكاليف الترخيص وحدها 5 أضعاف تكلفة Odoo للمستخدمين المعادلين.'
                        : 'Notoriously high licensing and maintenance costs. Licensing alone can be 5x higher than Odoo for equivalent users.'
                      }
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-orange-600" />
                      </div>
                      <h3 className={`font-black text-lg ${language === 'ar' ? 'text-right flex-1' : ''}`}>
                        {language === 'ar' ? 'تجربة مستخدم معقدة وجامدة' : 'Complex & Rigid User Experience'}
                      </h3>
                    </div>
                    <p className={`text-sm text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'أنظمة غير عملية تتطلب تدريباً مكثفاً ومتخصصاً. هذا التعقيد يضر بتبني المستخدمين.'
                        : 'Clunky systems requiring extensive, specialized training. This complexity hurts user adoption.'
                      }
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                        <BarChart3 className="w-5 h-5 text-yellow-600" />
                      </div>
                      <h3 className={`font-black text-lg ${language === 'ar' ? 'text-right flex-1' : ''}`}>
                        {language === 'ar' ? 'تقارير بطيئة وصوامع البيانات' : 'Sluggish Reporting & Data Silos'}
                      </h3>
                    </div>
                    <p className={`text-sm text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'رؤية محدودة في الوقت الفعلي. البيانات محاصرة في وحدات منفصلة، مما يجعل التقارير بطيئة وصعبة التوليد.'
                        : 'Limited real-time visibility. Data trapped in separate modules makes reports slow and difficult to generate.'
                      }
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <TrendingDown className="w-5 h-5 text-blue-600" />
                      </div>
                      <h3 className={`font-black text-lg ${language === 'ar' ? 'text-right flex-1' : ''}`}>
                        {language === 'ar' ? 'نشر وترقيات بطيئة' : 'Slow Deployment & Upgrades'}
                      </h3>
                    </div>
                    <p className={`text-sm text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'يمكن أن يستغرق التنفيذ الكامل عاماً أو أكثر، مما يؤخر الوقت للقيمة. الترقيات مزعجة جداً.'
                        : 'Full implementation can take a year or more, delaying time-to-value. Upgrades are highly disruptive.'
                      }
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Section 2: Odoo Advantage */}
            <h2 id="odoo-advantages" className={`font-black text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' 
                ? 'ميزة Odoo: مرن، ميسور التكلفة ومتكامل'
                : 'The Odoo Advantage: Agile, Affordable & Integrated'
              }
            </h2>
            
            <div className="mb-8">
              <img 
                src={odooAdvantagesPath} 
                alt={language === 'ar' ? 'مزايا Odoo التنافسية' : "Odoo's Competitive Advantages"} 
                className="w-full h-auto rounded-lg shadow-md mb-6"
              />
              
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'تنبع الشعبية المتزايدة لـ Odoo في المملكة من كيفية حلها المباشرة لمشاكل الأنظمة القديمة.'
                  : "Odoo's surging popularity in KSA stems from how it directly solves these legacy problems."
                }
              </p>

              <div className="space-y-6 mb-6">
                <div className={`p-6 bg-blue-50 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className="font-black text-xl mb-3 flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-blue-600" />
                    {language === 'ar' ? '1. انخفاض كبير في التكلفة الإجمالية للملكية' : '1. Dramatically Lower TCO'}
                  </h3>
                  <p className="text-gray-700">
                    {language === 'ar'
                      ? 'فوائد تكلفة Odoo هي المحرك الأساسي. مع نموذج ترخيص أكثر تكلفة معقولة، تبلغ الشركات عن تخفيضات كبيرة في تكاليف تخطيط موارد المؤسسات. جوهرها مفتوح المصدر أيضاً يلغي تراخيص قواعد البيانات الاحتكارية المكلفة.'
                      : "Odoo's cost benefits are a primary driver. With a more affordable licensing model, companies report significant reductions in ERP costs. Its open-source core also eliminates costly proprietary database licenses."
                    }
                  </p>
                </div>

                <div className={`p-6 bg-green-50 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className="font-black text-xl mb-3 flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                    {language === 'ar' ? '2. بنية معمارية نموذجية ومرنة' : '2. Modular & Flexible Architecture'}
                  </h3>
                  <p className="text-gray-700">
                    {language === 'ar'
                      ? 'على عكس الكتل الأحادية، Odoo نموذجي. يمكن للشركات البدء بالتطبيقات التي يحتاجونها وإضافة أخرى كلما نموا. هذا النهج "الدفع كلما نمت" يحافظ على انخفاض الاستثمار الأولي.'
                      : 'Unlike all-or-nothing monoliths, Odoo is modular. Companies can start with apps they need and add others as they grow. This "pay-as-you-grow" approach keeps upfront investment low.'
                    }
                  </p>
                </div>

                <div className={`p-6 bg-purple-50 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className="font-black text-xl mb-3 flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-purple-600" />
                    {language === 'ar' ? '3. تنفيذ أسرع ووقت أسرع للقيمة' : '3. Faster Implementation & Time-to-Value'}
                  </h3>
                  <p className="text-gray-700">
                    {language === 'ar'
                      ? 'نشر Odoo أسرع بكثير. يمكن غالباً تنفيذ نظام تخطيط موارد المؤسسات الكامل لشركة متوسطة الحجم في 3-6 أشهر، مقابل عام أو أكثر لمشروع قديم مماثل.'
                      : 'An Odoo deployment is significantly faster. A full ERP for a mid-sized firm can often be implemented in 3–6 months, versus a year or more for a comparable legacy project.'
                    }
                  </p>
                </div>

                <div className={`p-6 bg-yellow-50 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className="font-black text-xl mb-3 flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-yellow-600" />
                    {language === 'ar' ? '4. تبني سهل الاستخدام' : '4. User-Friendly Adoption'}
                  </h3>
                  <p className="text-gray-700">
                    {language === 'ar'
                      ? 'واجهة Odoo قائمة على الويب، نظيفة ومتسقة عبر جميع الوحدات. تبدو كتطبيق ويب حديث، وليس محطة طرفية مخيفة من الثمانينيات. هذه البساطة تسرع التدريب وتعزز التبني.'
                      : "Odoo's interface is web-based, clean, and consistent across all modules. It feels like a modern web app, not an intimidating '80s-era terminal. This simplicity accelerates training and boosts adoption."
                    }
                  </p>
                </div>

                <div className={`p-6 bg-teal-50 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className="font-black text-xl mb-3 flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-teal-600" />
                    {language === 'ar' ? '5. مصمم للمملكة العربية السعودية' : '5. Built for Saudi Arabia'}
                  </h3>
                  <p className="text-gray-700">
                    {language === 'ar'
                      ? 'يتفوق Odoo في التوطين. يدعم العربية (RTL) جاهزاً ومتوافق تماماً مع اللوائح السعودية مثل فاتورة ZATCA (المرحلة 1 و 2) ومتطلبات ضريبة القيمة المضافة.'
                      : 'Odoo excels at localization. It supports Arabic (RTL) out-of-the-box and is fully compliant with Saudi regulations like ZATCA e-invoicing (Phase 1 & 2) and VAT requirements.'
                    }
                  </p>
                </div>
              </div>
            </div>

            {/* Section 3: Case Studies */}
            <h2 id="case-studies" className={`font-black text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' 
                ? 'دراسات حالة سعودية: هجرات في العالم الحقيقي'
                : 'Saudi Case Studies: Real-World Migrations'
              }
            </h2>
            
            <div className="mb-8">
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'يمكن رؤية التأثير بشكل أفضل في المؤسسات السعودية الحقيقية التي انتقلت من الأنظمة القديمة إلى Odoo مع Accurates، شريك Odoo الذهبي الرائد في المملكة.'
                  : 'The impact is best seen in real Saudi organizations that migrated from legacy systems to Odoo with Accurates, a leading Odoo Gold Partner in KSA.'
                }
              </p>

              <Card className="mb-6 border-l-4 border-l-primary">
                <CardContent className="p-6">
                  <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <Building2 className="w-8 h-8 text-primary" />
                    <h3 className={`font-black text-2xl ${language === 'ar' ? 'text-right flex-1' : ''}`}>
                      {language === 'ar' 
                        ? 'دراسة حالة 1: NITI (المعهد الوطني للتدريب الصناعي)'
                        : 'Case Study 1: NITI (National Industrial Training Institute)'
                      }
                    </h3>
                  </div>
                  
                  <div className={`space-y-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    <div>
                      <h4 className="font-black text-lg mb-2">
                        {language === 'ar' ? 'التحدي:' : 'The Challenge:'}
                      </h4>
                      <p className="text-gray-700">
                        {language === 'ar' ? (
                          <>
                            كان NITI يدير نظام تخطيط موارد المؤسسات قائم على Oracle مكلف وغير مرن. كان النظام يحتوي على رسوم ترخيص عالية، وتحديثات بطيئة، وأعطى الإدارة رؤية محدودة.{' '}
                            <Link href="/ar/blog/odoo-vs-oracle-2025" className="text-primary hover:text-primary/80 underline font-semibold">
                              (اقرأ مقارنتنا التفصيلية: Odoo مقابل Oracle)
                            </Link>
                          </>
                        ) : (
                          <>
                            NITI was running a costly and inflexible Oracle-based ERP. The system had high license fees, slow updates, and gave management limited visibility.{' '}
                            <Link href="/blog/odoo-vs-oracle-2025" className="text-primary hover:text-primary/80 underline font-semibold">
                              (Read our detailed comparison: Odoo vs Oracle)
                            </Link>
                          </>
                        )}
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="font-black text-lg mb-2">
                        {language === 'ar' ? 'الحل مع Odoo:' : 'The Solution with Odoo:'}
                      </h4>
                      <p className="text-gray-700 mb-3">
                        {language === 'ar'
                          ? 'بعد الهجرة إلى Odoo، حققت NITI تخفيضاً في التكلفة بنسبة 90٪ تقريباً على نظام تخطيط موارد المؤسسات الخاص بهم.'
                          : 'After migrating to Odoo, NITI achieved a cost reduction of nearly 90% on their ERP.'
                        }
                      </p>
                      <div className={`p-4 bg-green-100 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                        <p className="font-black text-green-800 text-xl">
                          {language === 'ar'
                            ? '📉 من ~1,000,000 ريال سعودي إلى ~100,000 ريال سعودي سنوياً'
                            : '📉 From ~1M SAR to ~100K SAR annually'
                          }
                        </p>
                      </div>
                      <p className="text-gray-700 mt-3">
                        {language === 'ar'
                          ? 'الأهم من ذلك، حصلوا على تكامل شامل للعمليات، موحدين بيانات التدريب والمالية والموارد البشرية في منصة واحدة مستدامة وقابلة للتوسع.'
                          : 'More importantly, they gained end-to-end process integration, unifying training, finance, and HR data into one sustainable and scalable platform.'
                        }
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-secondary">
                <CardContent className="p-6">
                  <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <Wrench className="w-8 h-8 text-secondary" />
                    <h3 className={`font-black text-2xl ${language === 'ar' ? 'text-right flex-1' : ''}`}>
                      {language === 'ar' 
                        ? 'دراسة حالة 2: Gulf Consolidated Contractors (GCC)'
                        : 'Case Study 2: Gulf Consolidated Contractors (GCC)'
                      }
                    </h3>
                  </div>
                  
                  <div className={`space-y-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    <div>
                      <h4 className="font-black text-lg mb-2">
                        {language === 'ar' ? 'التحدي:' : 'The Challenge:'}
                      </h4>
                      <p className="text-gray-700">
                        {language === 'ar' ? (
                          <>
                            كانت GCC، شركة بناء كبيرة، تستخدم SAP Business One. أدى تعقيد النظام إلى انخفاض تبني المستخدمين، وعانت الإدارة من بطء اتخاذ القرارات بسبب محدودية رؤية المشروع في الوقت الفعلي.{' '}
                            <Link href="/ar/blog/odoo-vs-sap-2025" className="text-primary hover:text-primary/80 underline font-semibold">
                              (اقرأ مقارنتنا التفصيلية: Odoo مقابل SAP)
                            </Link>
                          </>
                        ) : (
                          <>
                            GCC, a large construction firm, was using SAP Business One. The system's complexity led to low user adoption, and management suffered from slow decision-making due to limited real-time project visibility.{' '}
                            <Link href="/blog/odoo-vs-sap-2025" className="text-primary hover:text-primary/80 underline font-semibold">
                              (Read our detailed comparison: Odoo vs SAP)
                            </Link>
                          </>
                        )}
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="font-black text-lg mb-2">
                        {language === 'ar' ? 'الحل مع Odoo:' : 'The Solution with Odoo:'}
                      </h4>
                      <p className="text-gray-700 mb-3">
                        {language === 'ar'
                          ? 'وفر الانتقال إلى Odoo تحكماً تشغيلياً في الوقت الفعلي مع لوحات معلومات للمشاريع والمالية وسلسلة التوريد.'
                          : 'The move to Odoo provided real-time operational control with dashboards for projects, finance, and supply chain.'
                        }
                      </p>
                      <div className={`p-4 bg-blue-100 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                        <p className="font-black text-blue-800 text-xl">
                          {language === 'ar'
                            ? '⚡ التقارير التي كانت تستغرق أياماً في SAP يمكن الآن إنشاؤها على الفور'
                            : '⚡ Reports that took days in SAP now generated instantly'
                          }
                        </p>
                      </div>
                      <p className="text-gray-700 mt-3">
                        {language === 'ar'
                          ? 'حسنت واجهة الويب والجوال المبسطة تبني المستخدمين من المهندسين الميدانيين والموظفين، مما أدى إلى بيانات أفضل ومصدر حقيقي واحد للحقيقة.'
                          : 'The simplified web and mobile interface improved user adoption from field engineers and staff, leading to better data and a true, single source of truth.'
                        }
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Section 4: Vision 2030 Alignment */}
            <h2 id="vision-2030" className={`font-black text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' 
                ? 'متوافق مع رؤية 2030'
                : 'Aligned with Vision 2030'
              }
            </h2>
            
            <div className="mb-8">
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'يتماشى هذا التحول بشكل مثالي مع أهداف رؤية 2030 للمملكة.'
                  : "This shift perfectly aligns with the Kingdom's Vision 2030 objectives."
                }
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <Card>
                  <CardContent className="p-6">
                    <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Zap className="w-5 h-5 text-blue-600" />
                      </div>
                      <h3 className={`font-black text-lg ${language === 'ar' ? 'text-right flex-1' : ''}`}>
                        {language === 'ar' ? 'التحول الرقمي' : 'Digital Transformation'}
                      </h3>
                    </div>
                    <p className={`text-sm text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'تتطلب رؤية 2030 أن تقوم الشركات بالتحديث لزيادة الإنتاجية. يساعد Odoo في القضاء على صوامع البيانات والعمل اليدوي.'
                        : 'Vision 2030 demands companies modernize to increase productivity. Odoo helps eliminate data silos and manual work.'
                      }
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-green-600" />
                      </div>
                      <h3 className={`font-black text-lg ${language === 'ar' ? 'text-right flex-1' : ''}`}>
                        {language === 'ar' ? 'تمكين المؤسسات الصغيرة والمتوسطة' : 'SME Empowerment'}
                      </h3>
                    </div>
                    <p className={`text-sm text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'التكلفة المنخفضة وقابلية التوسع في Odoo تجعله أول نظام تخطيط موارد مؤسسات عالمي متاح حقاً للمؤسسات الصغيرة والمتوسطة.'
                        : "Odoo's low cost and scalability make it the first world-class ERP truly accessible to SMEs."
                      }
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Globe className="w-5 h-5 text-purple-600" />
                      </div>
                      <h3 className={`font-black text-lg ${language === 'ar' ? 'text-right flex-1' : ''}`}>
                        {language === 'ar' ? 'المحتوى المحلي' : 'Local Content'}
                      </h3>
                    </div>
                    <p className={`text-sm text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'طبيعة Odoo مفتوحة المصدر تعزز نظاماً محلياً من المطورين والشركاء السعوديين.'
                        : "Odoo's open-source nature fosters a local ecosystem of Saudi developers and partners."
                      }
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className={`flex items-center gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <DollarSign className="w-5 h-5 text-orange-600" />
                      </div>
                      <h3 className={`font-black text-lg ${language === 'ar' ? 'text-right flex-1' : ''}`}>
                        {language === 'ar' ? 'كفاءة التكلفة' : 'Cost Efficiency'}
                      </h3>
                    </div>
                    <p className={`text-sm text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'التكلفة الإجمالية المنخفضة لـ Odoo تحرر رأس المال. يمكن إعادة توجيه الميزانيات نحو الابتكار والتدريب والنمو.'
                        : "Odoo's low TCO frees up capital. Budgets can be redirected toward innovation, training, and growth."
                      }
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Conclusion */}
            <h2 id="conclusion" className={`font-black text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? 'الخلاصة: خيار ذكي وقابل للتوسع للمستقبل' : 'Conclusion: A Smart, Scalable Choice for the Future'}
            </h2>
            
            <div className="mb-8">
              <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'أثبت Odoo أنه خيار ذكي وقابل للتوسع وفعال من حيث التكلفة للمؤسسات السعودية. يعالج مباشرة نقاط الألم الأساسية لأنظمة تخطيط موارد المؤسسات القديمة من خلال تقديم منصة مرنة وسهلة الاستخدام ومتوافقة تماماً بجزء بسيط من التكلفة.'
                  : "Odoo has proven it's a smart, scalable, and cost-effective choice for Saudi organizations. It directly tackles the primary pain points of legacy ERPs by offering a flexible, user-friendly, and fully compliant platform at a fraction of the cost."
                }
              </p>
              <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'النجاحات في العالم الحقيقي في شركات مثل NITI و GCC تظهر أن Odoo لم يعد بديلاً "محفوفاً بالمخاطر" - بل هو حل مثبت وسائد.'
                  : 'Real-world successes at companies like NITI and GCC show that Odoo is no longer a "risky" alternative—it is a proven, mainstream solution.'
                }
              </p>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'هل يعيق نظام تخطيط موارد المؤسسات القديم الجامد والمكلف عملك؟'
                  : 'Is your rigid, high-cost legacy ERP holding your business back?'
                }
              </p>
            </div>

            {/* CTA Section */}
            <div className="my-12 p-8 bg-gradient-to-r from-primary to-primary/80 rounded-lg text-white">
              <h3 className={`text-2xl font-black mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'هل أنت مستعد للانتقال إلى Odoo؟' : 'Ready to Migrate to Odoo?'}
              </h3>
              <p className={`text-lg mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'Accurates هو شريك Odoo الذهبي الرسمي، ومزود مسجل في Industry.sa، وقد نجح في ترحيل العديد من الشركات السعودية إلى Odoo.'
                  : 'Accurates is an official Odoo Gold Partner, a registered Industry.sa provider, and has successfully migrated numerous Saudi companies to Odoo.'
                }
              </p>
              <div className={`flex gap-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <Link href={language === 'ar' ? "/ar/contact" : "/contact"}>
                  <Button variant="secondary" size="lg" className="font-bold" data-testid="button-contact">
                    {language === 'ar' ? 'اتصل بنا للحصول على استشارة مجانية' : 'Contact Us for Free Consultation'}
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

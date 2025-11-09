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
  User,
  Copy,
  X,
  Check,
  Code,
  Globe,
  ShieldCheck,
  Boxes,
  Zap,
  TrendingUp
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import bannerPath from "@assets/How Custom Web Application Development Solves Key Challenges for Saudi Businesses banner_1762728828420.png";
import thumbnailPath from "@assets/How Custom Web Application Development Solves Key Challenges for Saudi Businesses_1762728791915.png";
import whyCustomPath from "@assets/Why Custom Softwares Matter in Saudi Arabia_1762729006742.png";
import digitalTransformationPath from "@assets/Saudi Arabia''s Digital Transformation_1762729060460.png";

export default function CustomWebAppBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  const currentUrl = typeof window !== 'undefined' ? `https://accurates.com.sa${window.location.pathname}` : 'https://accurates.com.sa/blog/custom-web-app-development-saudi-arabia';
  const blogTitle = language === 'ar'
    ? "كيف يحل تطوير تطبيقات الويب المخصصة التحديات الرئيسية للشركات السعودية"
    : "How Custom Web Application Development Solves Key Challenges for Saudi Businesses";
  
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
          ? "كيف يحل تطوير تطبيقات الويب المخصصة التحديات الرئيسية للشركات السعودية"
          : "How Custom Web Application Development Solves Key Challenges for Saudi Businesses"
        }
        description={language === 'ar'
          ? "دليل لتحقيق سير العمل المخصص، والامتثال لـ ZATCA، والكفاءة التشغيلية الحقيقية بما يتجاوز البرامج العامة."
          : "A guide to achieving tailored workflows, ZATCA compliance, and true operational efficiency beyond generic software."
        }
        keywords={language === 'ar'
          ? [
              "تطوير الويب المخصص السعودية",
              "تطوير تطبيقات الويب السعودية",
              "امتثال ZATCA",
              "البرمجيات المخصصة السعودية",
              "تطوير ERP",
              "تخصيص أودو",
              "التحول الرقمي السعودية",
              "رؤية 2030",
              "برامج الأعمال السعودية",
              "تطبيقات ويب عربية"
            ]
          : [
              "Custom Web Development Saudi Arabia",
              "Web Application Development KSA",
              "ZATCA Compliance",
              "Custom Software Saudi Arabia",
              "ERP Development",
              "Odoo Customization",
              "Digital Transformation Saudi Arabia",
              "Vision 2030",
              "Business Software KSA",
              "Arabic Web Applications"
            ]
        }
        ogType="article"
        alternateLanguages={[
          {
            hrefLang: "en",
            href: "https://accurates.com.sa/blog/custom-web-app-development-saudi-arabia"
          },
          {
            hrefLang: "ar",
            href: "https://accurates.com.sa/ar/blog/custom-web-app-development-saudi-arabia"
          },
          {
            hrefLang: "x-default",
            href: "https://accurates.com.sa/blog/custom-web-app-development-saudi-arabia"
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
              ? "كيف يحل تطوير تطبيقات الويب المخصصة التحديات الرئيسية للشركات السعودية"
              : "How Custom Web Application Development Solves Key Challenges for Saudi Businesses",
            "description": language === 'ar'
              ? "دليل لتحقيق سير العمل المخصص، والامتثال لـ ZATCA، والكفاءة التشغيلية الحقيقية بما يتجاوز البرامج العامة."
              : "A guide to achieving tailored workflows, ZATCA compliance, and true operational efficiency beyond generic software.",
            "image": bannerPath,
            "author": {
              "@type": "Person",
              "name": language === 'ar' ? "محمد روشان" : "Mohammed Roshan",
              "jobTitle": language === 'ar'
                ? "مستشار وظيفي أودو | أنظمة الإدارة الدقيقة"
                : "Odoo Functional Consultant | Accurate Management Systems",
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
            "dateModified": "2025-11-09",
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": currentUrl
            }
          })
        }}
      />
      
      {/* Banner */}
      <section className="relative">
        <div className="w-full h-auto">
          <img 
            src={bannerPath} 
            alt={language === 'ar' ? 'كيف يحل تطوير تطبيقات الويب المخصصة التحديات الرئيسية للشركات السعودية' : 'How Custom Web Application Development Solves Key Challenges for Saudi Businesses'} 
            className="w-full h-auto object-contain"
          />
        </div>
        <div className="container mx-auto px-4 absolute top-0 left-0 right-0 pt-4 z-10">
          <div className="max-w-6xl mx-auto">
            <Link href={language === 'ar' ? "/ar/blog" : "/blog"} data-testid="link-back-blog">
              <Button variant="secondary" className="mb-4 rounded-full" size="sm" data-testid="button-back-blog">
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
              <span className="inline-block bg-primary/10 text-primary text-sm px-3 py-1 rounded-full font-black" data-testid="text-category">
                {language === 'ar' ? 'التحول الرقمي' : 'Digital Transformation'}
              </span>
              <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                <span data-testid="text-date">{language === 'ar' ? '٠٩ نوفمبر ٢٠٢٥' : 'November 09, 2025'}</span>
              </div>
              <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                <span data-testid="text-reading-time">{language === 'ar' ? '٦ دقائق قراءة' : '6 min read'}</span>
              </div>
              <div className={`flex items-center ${language === 'ar' ? 'mr-auto' : 'ml-auto'}`}>
                <Popover open={shareOpen} onOpenChange={setShareOpen}>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="rounded-full" size="sm" data-testid="button-share">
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
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setShareOpen(false)} data-testid="button-close-share">
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="flex gap-2 p-2">
                        <Button onClick={shareViaTwitter} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-[#1DA1F2] hover:bg-[#1DA1F2]/90 text-white" data-testid="button-share-twitter">
                          <Twitter className="h-4 w-4" />
                        </Button>
                        <Button onClick={shareViaLinkedIn} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-[#0A66C2] hover:bg-[#0A66C2]/90 text-white" data-testid="button-share-linkedin">
                          <Linkedin className="h-4 w-4" />
                        </Button>
                        <Button onClick={shareViaEmail} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-gray-700 hover:bg-gray-700/90 text-white" data-testid="button-share-email">
                          <Mail className="h-4 w-4" />
                        </Button>
                        <Button onClick={shareViaWhatsApp} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-[#25D366] hover:bg-[#25D366]/90 text-white" data-testid="button-share-whatsapp">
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
                          data-testid="input-share-url"
                        />
                        <Button onClick={handleCopyLink} variant="ghost" size="icon" className="h-6 w-6" data-testid="button-copy-link">
                          {copied ? <span className="text-xs text-green-600">Copied!</span> : <Copy className="h-3 w-3" />}
                        </Button>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            
            <h1 className={`text-4xl lg:text-5xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`} data-testid="text-title">
              {language === 'ar'
                ? 'كيف يحل تطوير تطبيقات الويب المخصصة التحديات الرئيسية للشركات السعودية'
                : 'How Custom Web Application Development Solves Key Challenges for Saudi Businesses'
              }
            </h1>
            
            <p className={`text-xl text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`} data-testid="text-subtitle">
              {language === 'ar'
                ? 'دليل لتحقيق سير العمل المخصص، والامتثال لـ ZATCA، والكفاءة التشغيلية الحقيقية بما يتجاوز البرامج العامة.'
                : 'A guide to achieving tailored workflows, ZATCA compliance, and true operational efficiency beyond generic software.'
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
                    ? 'مستشار وظيفي أودو | أنظمة الإدارة الدقيقة'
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
                </div>
              </div>
            </div>
            
            <div className={`flex mb-6 ${language === 'ar' ? 'justify-end' : 'justify-start'}`}>
              <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-4 py-2 rounded-lg inline-flex items-center" data-testid="text-badge-partner">
                <span className={`font-black ${language === 'ar' ? 'ml-1' : 'mr-1'}`}>
                  {language === 'ar' ? 'شريك أودو' : 'Official Odoo'}
                </span>
                <span className="font-black text-xl mx-1">
                  {language === 'ar' ? 'رسمي' : 'Partner'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Blog Content */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto prose prose-lg prose-h2:mt-8 prose-h2:mb-4">
            
            <h2 className="font-black text-[#000000]">Introduction</h2>
            
            <div className="mb-8">
              <p className="text-lg text-gray-700 leading-relaxed">
                Saudi Arabia is not experimenting with digital anymore. It's committed. Under Vision 2030, the Kingdom is pushing hard on e-government, paperless operations, smart industries, logistics, and services. That shift has quietly created a clear reality for businesses:
              </p>
              <p className="text-lg text-gray-700 leading-relaxed font-semibold">
                Off-the-shelf tools are not enough.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Custom web applications, built for Saudi workflows, regulations, and customers, are where real efficiency and growth happen. This article breaks down why custom web app development matters in Saudi Arabia, how it ties into government support, and what to look for in a technology partner.
              </p>
            </div>

            <h2 className="font-black text-[#000000]">Why "Custom" matters in Saudi Arabia</h2>
            
            <div className="mb-8">
              <img 
                src={whyCustomPath} 
                alt="Why Custom Softwares Matter in Saudi Arabia" 
                className="w-full h-auto rounded-lg shadow-lg mb-6"
                data-testid="img-infographic-why-custom"
              />
            </div>

            <div className="mb-8">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <Code className="w-6 h-6 text-primary" />
                1. Built around your workflows, not the other way around
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Saudi companies in logistics, industrial services, oil & gas, trading, and contracting run complex, localised processes. Trying to squeeze them into generic software leads to Excel hacks, manual approvals, duplicated data, and… frustrated teams. A custom web app is designed around:
              </p>
              <ul className="space-y-2 mb-4">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>How your teams actually work</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>How your clients expect to interact</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>How your management wants visibility and control</span>
                </li>
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <Globe className="w-6 h-6 text-primary" />
                2. Arabic-first & bilingual by design
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Saudi users move comfortably between Arabic and English. Interfaces must:
              </p>
              <ul className="space-y-2 mb-4">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Support RTL layouts</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Offer bilingual forms, notifications, invoices</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Match local expectations for clarity and trust</span>
                </li>
              </ul>
              <p className="text-lg text-gray-700 leading-relaxed">
                Custom-built systems make this native, instead of bolted on as an afterthought.
              </p>
            </div>

            <div className="mb-8">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-primary" />
                3. Compliance: ZATCA, PDPL & sector rules
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                From ZATCA e-invoicing to sector regulations and local data requirements, Saudi businesses can't afford "almost compliant" systems. Custom applications (often tied to ERP platforms like Odoo) can:
              </p>
              <ul className="space-y-2 mb-4">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Generate compliant e-invoices</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Store data according to Saudi policies</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Embed approval flows, audit logs, and reporting that satisfy both internal and external audits</span>
                </li>
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <Boxes className="w-6 h-6 text-primary" />
                4. Integration with the Saudi ecosystem
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Modern Saudi businesses interact with:
              </p>
              <ul className="space-y-2 mb-4">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Government platforms</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>E-procurement portals</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Local payment gateways</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Logistics APIs</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>HR, CRM, IoT & BI tools</span>
                </li>
              </ul>
              <p className="text-lg text-gray-700 leading-relaxed">
                Custom web apps are the glue: one interface that talks to everything you use, instead of 7 disconnected tools and manual re-entry.
              </p>
            </div>

            <div className="mb-8">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <Zap className="w-6 h-6 text-primary" />
                5. Scalability & ownership
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                You're not just buying a tool; you're building an asset. A well-architected custom web app:
              </p>
              <ul className="space-y-2 mb-4">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Scales as you open new branches, add services, or expand into the GCC</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Can be extended with new modules instead of replaced</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Keeps your business logic and data under your control</span>
                </li>
              </ul>
            </div>

            <h2 className="font-black text-[#000000]">Government support & Vision 2030 context</h2>
            
            <div className="mb-8">
              <img 
                src={digitalTransformationPath} 
                alt="Saudi Arabia's Digital Transformation" 
                className="w-full h-auto rounded-lg shadow-lg mb-6"
                data-testid="img-infographic-digital-transformation"
              />
            </div>

            <div className="mb-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Saudi Arabia's digital push is backed structurally, not just in speeches:
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>
                    <strong>Vision 2030</strong> and National Transformation initiatives push for digitised services, smart industries, logistics, and efficient government.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>
                    Platforms like <strong>Industry.sa</strong> connect industrial companies with approved service providers, encouraging adoption of trusted digital solutions.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>
                    The Kingdom invests heavily in cloud, connectivity, cybersecurity, and tech skills, making it safer and easier to run serious systems online.
                  </span>
                </li>
              </ul>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                For businesses, this means two things:
              </p>
              <ol className="space-y-2 mb-4 list-decimal list-inside">
                <li className="text-lg text-gray-700 leading-relaxed">
                  The environment is ready for serious digital tools.
                </li>
                <li className="text-lg text-gray-700 leading-relaxed">
                  Choosing reputable, registered providers adds credibility when working with large enterprises and government-linked entities.
                </li>
              </ol>
            </div>

            <h2 className="font-black text-[#000000]">What to look for in a Saudi custom web app partner</h2>
            
            <div className="mb-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                When you commission a custom solution, you're choosing a long-term partner, not a one-time vendor. Look for:
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Globe className="w-5 h-5 text-blue-600" />
                      </div>
                      <h3 className="font-black text-lg">Local understanding</h3>
                    </div>
                    <p className="text-sm text-gray-600">
                      Saudi regulations, Arabic UX, VAT, ZATCA, sector nuances.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Boxes className="w-5 h-5 text-green-600" />
                      </div>
                      <h3 className="font-black text-lg">Proven ERP & integration skills</h3>
                    </div>
                    <p className="text-sm text-gray-600">
                      Especially around platforms like Odoo, which are ideal foundations for robust custom apps. Accurates, for example, is an official Odoo partner in KSA with 10+ years' experience and 100+ projects.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Code className="w-5 h-5 text-purple-600" />
                      </div>
                      <h3 className="font-black text-lg">End-to-end delivery</h3>
                    </div>
                    <p className="text-sm text-gray-600">
                      Discovery, UX, development, testing, deployment, support.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <ShieldCheck className="w-5 h-5 text-orange-600" />
                      </div>
                      <h3 className="font-black text-lg">Security & reliability</h3>
                    </div>
                    <p className="text-sm text-gray-600">
                      Role-based access, hosting choices, backups, monitoring.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            <h2 className="font-black text-[#000000]">Conclusion</h2>
            
            <div className="mb-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                For Saudi organizations, custom web applications are no longer a luxury project.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                They are how you:
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Run leaner operations</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Prove compliance</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Serve customers better</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Integrate with the Kingdom's fast-evolving digital ecosystem</span>
                </li>
              </ul>
              <p className="text-lg text-gray-700 leading-relaxed font-semibold">
                If your team is juggling spreadsheets, disconnected tools, and patchwork portals, it's a sign: it's time to talk about a solution built specifically for you.
              </p>
            </div>

            {/* CTA Section */}
            <div className="my-12 p-8 bg-gradient-to-r from-primary to-primary/80 rounded-lg text-white">
              <h3 className={`text-2xl font-black mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'هل أنت مستعد لبناء حلك المخصص؟' : 'Ready to Build Your Custom Solution?'}
              </h3>
              <p className={`text-lg mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'دعنا نناقش كيف يمكن لتطبيقات الويب المخصصة تحويل عمليات عملك ودفع النمو في المملكة العربية السعودية.'
                  : 'Let\'s discuss how custom web applications can transform your business operations and drive growth in Saudi Arabia.'
                }
              </p>
              <div className={`flex gap-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <Link href={language === 'ar' ? "/ar/custom-web-apps" : "/custom-web-apps"}>
                  <Button variant="secondary" size="lg" className="font-bold" data-testid="button-custom-apps">
                    {language === 'ar' ? 'تطبيقات الويب المخصصة' : 'Custom Web Apps'}
                  </Button>
                </Link>
                <Link href={language === 'ar' ? "/ar/contact" : "/contact"}>
                  <Button variant="secondary" size="lg" className="font-bold" data-testid="button-contact">
                    {language === 'ar' ? 'اتصل بنا اليوم' : 'Contact Us Today'}
                  </Button>
                </Link>
              </div>
            </div>
            
          </div>
        </div>
      </section>
    </>
  );
}

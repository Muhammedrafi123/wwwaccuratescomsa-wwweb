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
  Building2,
  Hammer,
  Boxes,
  FileText,
  Truck,
  TrendingUp
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// Import banner and screenshots
import constructionBannerPath from "@assets/Odoo Construction Building Smarter Projects in Saudi Arabia_1760297481244.png";
import projectManagementPath from "@assets/project-management_1760297322627.webp";
import inventoryMaterialsPath from "@assets/inventory-materials-tracking_1760297334335.webp";
import invoicePath from "@assets/invoice_1760297341349.webp";
import fieldServicePath from "@assets/field-service-hero-image_1760297347053.webp";
import fieldServiceMobilePath from "@assets/field-service-hero-image-mobile_1760297355705.webp";

export default function OdooConstructionBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "أودو البناء: بناء مشاريع أذكى في المملكة العربية السعودية"
    : "Odoo Construction: Building Smarter Projects in Saudi Arabia";
  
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
          ? "أودو البناء في المملكة العربية السعودية | تبسيط المشاريع والمواد والفواتير"
          : "Odoo Construction in Saudi Arabia | Streamline Projects, Materials & Billing"
        }
        description={language === 'ar'
          ? "اكتشف كيف يساعد أودو البناء المقاولين السعوديين على إدارة المشاريع والمواد والفواتير والعمل الميداني - كل ذلك في نظام واحد. محلي لضريبة القيمة المضافة والامتثال لهيئة الزكاة والضريبة والجمارك."
          : "Discover how Odoo Construction helps Saudi contractors manage projects, materials, invoicing, and fieldwork — all in one system. Localized for VAT & ZATCA compliance."
        }
        keywords={language === 'ar'
          ? [
              "أودو البناء",
              "أودو ERP البناء السعودية",
              "وحدة أودو البناء",
              "أودو البناء المملكة",
              "ERP البناء السعودية"
            ]
          : [
              "Odoo construction", 
              "Odoo ERP construction Saudi Arabia", 
              "Odoo construction module", 
              "Odoo construction KSA", 
              "construction ERP Saudi Arabia"
            ]
        }
        ogType="article"
      />
      
      {/* Banner */}
      <section className="relative">
        <div className="w-full h-auto">
          <img 
            src={constructionBannerPath} 
            alt={language === 'ar' ? 'أودو البناء: بناء مشاريع أذكى في المملكة العربية السعودية' : 'Odoo Construction: Building Smarter Projects in Saudi Arabia'} 
            className="w-full h-auto object-contain"
          />
        </div>
        <div className="container mx-auto px-4 absolute top-0 left-0 right-0 pt-4 z-10">
          <div className="max-w-6xl mx-auto">
            <Link href={language === 'ar' ? "/ar/blog" : "/blog"}>
              <Button variant="secondary" className="mb-4 rounded-full" size="sm" data-testid="button-back-to-blog">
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
      
      <main className={`pb-8 ${language === 'ar' ? 'rtl' : 'ltr'}`}>
        
        {/* Blog Header */}
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className={`flex flex-wrap items-center gap-3 mb-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <span className="inline-block bg-primary/10 text-primary text-sm px-3 py-1 rounded-full font-black" data-testid="text-category">
                  {language === 'ar' ? 'البناء والتشييد' : 'Construction'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span data-testid="text-date">{language === 'ar' ? '12 أكتوبر 2025' : 'October 12, 2025'}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span data-testid="text-read-time">{language === 'ar' ? '12 دقيقة قراءة' : '12 min read'}</span>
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
                          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setShareOpen(false)}>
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
                  ? 'أودو البناء: بناء مشاريع أذكى في المملكة العربية السعودية'
                  : 'Odoo Construction: Building Smarter Projects in Saudi Arabia'
                }
              </h1>
              
              <p className={`text-xl text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`} data-testid="text-description">
                {language === 'ar'
                  ? 'اكتشف كيف يساعد أودو البناء المقاولين السعوديين على إدارة المشاريع والمواد والفواتير والعمل الميداني - كل ذلك في نظام واحد. محلي لضريبة القيمة المضافة والامتثال لهيئة الزكاة والضريبة والجمارك.'
                  : 'Discover how Odoo Construction helps Saudi contractors manage projects, materials, invoicing, and fieldwork — all in one system. Localized for VAT & ZATCA compliance.'
                }
              </p>
              
              {/* Author Info */}
              <div className={`flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-gray-500" />
                </div>
                <div className={language === 'ar' ? 'text-right' : ''}>
                  <h3 className="font-black text-lg" data-testid="text-author-name">
                    {language === 'ar' ? 'أبين سي آي' : 'Abin C I'}
                  </h3>
                  <p className="text-gray-600 text-sm mb-1" data-testid="text-author-title">
                    {language === 'ar' 
                      ? 'خبير أودو التقني والوظيفي'
                      : 'Odoo Techno-Functional Expert'
                    }
                  </p>
                  <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <a href="https://www.linkedin.com/in/abinc/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary" data-testid="link-author-linkedin">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a href="mailto:info@accurates.com.sa" className="text-gray-600 hover:text-primary" data-testid="link-author-email">
                      <Mail className="w-4 h-4" />
                    </a>
                    <a href="https://wa.me/966536326303" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary" data-testid="link-author-whatsapp">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.6 6.31999C16.8669 5.58141 15.9943 4.99596 15.033 4.60351C14.0716 4.21106 13.0406 4.02053 12 4.03999C10.6089 4.03999 9.24248 4.38559 8.03279 5.04064C6.82311 5.69568 5.8086 6.63781 5.09912 7.77919C4.38965 8.92058 4.00843 10.2184 3.99232 11.5479C3.97621 12.8774 4.32582 14.1848 5.00001 15.34L4.00001 19.96L8.64001 19C9.73923 19.6408 10.9745 20.0133 12.24 20.0C14.0743 20.0289 15.8492 19.3418 17.2 18.08C18.5508 16.8181 19.3878 15.0768 19.5621 13.2243C19.7364 11.3718 19.2355 9.52079 18.1568 8.00192C17.0781 6.48304 15.4925 5.40958 13.7 5.00999" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              
              <div className={`flex mb-6 ${language === 'ar' ? 'justify-end' : 'justify-start'}`}>
                <div className={`bg-gradient-to-r from-purple-600 to-purple-800 text-white px-4 py-2 rounded-lg inline-flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`} data-testid="text-partner-badge">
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
                  <h3 className="font-black text-lg mb-4" data-testid="text-toc-title">
                    {language === 'ar' ? 'جدول المحتويات' : 'Table of Contents'}
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#introduction" className="hover:text-primary transition-colors" data-testid="link-toc-introduction">
                        {language === 'ar' ? 'مقدمة' : 'Introduction'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#project-management" className="hover:text-primary transition-colors" data-testid="link-toc-projects">
                        {language === 'ar' ? 'إدارة المشاريع من البداية إلى النهاية مع أودو' : 'Manage Projects End-to-End with Odoo'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#inventory-control" className="hover:text-primary transition-colors" data-testid="link-toc-inventory">
                        {language === 'ar' ? 'التحكم في المواد والمخزون بدقة' : 'Control Material and Inventory with Accuracy'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#billing-invoicing" className="hover:text-primary transition-colors" data-testid="link-toc-billing">
                        {language === 'ar' ? 'تبسيط الفواتير والفوترة وتتبع التكاليف' : 'Streamline Billing, Invoicing, and Cost Tracking'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#field-service" className="hover:text-primary transition-colors" data-testid="link-toc-field">
                        {language === 'ar' ? 'خدمة الميدان والتنسيق في الموقع' : 'Field Service and On-Site Coordination'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#why-saudi" className="hover:text-primary transition-colors" data-testid="link-toc-why">
                        {language === 'ar' ? 'لماذا أودو البناء مثالي للمملكة العربية السعودية' : 'Why Odoo Construction Is Perfect for Saudi Arabia'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#implementation" className="hover:text-primary transition-colors" data-testid="link-toc-implementation">
                        {language === 'ar' ? 'أفضل ممارسات التنفيذ' : 'Implementation Best Practices'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#roi" className="hover:text-primary transition-colors" data-testid="link-toc-roi">
                        {language === 'ar' ? 'العائد على الاستثمار: ما يمكن توقعه' : 'ROI: What You Can Expect'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#conclusion" className="hover:text-primary transition-colors" data-testid="link-toc-conclusion">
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
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4">
            <div className={`max-w-4xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
              <div className="prose prose-lg prose-blue max-w-none">
                
                {/* Introduction */}
                <h2 id="introduction" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-introduction-title">
                  {language === 'ar' ? 'مقدمة' : 'Introduction'}
                </h2>
                <p data-testid="text-introduction-content">
                  {language === 'ar'
                    ? 'صناعة البناء في المملكة العربية السعودية مزدهرة - من المشاريع الضخمة الأيقونية مثل نيوم والخط وقدية، إلى تطوير البنية التحتية والعقارات واسعة النطاق في جميع أنحاء المملكة. ومع ذلك، لا يزال العديد من المقاولين يعتمدون على جداول البيانات وسير العمل اليدوي والأنظمة المنفصلة التي تبطئ التقدم وتؤثر على الربحية.'
                    : 'The construction industry in Saudi Arabia is booming — from iconic giga-projects like NEOM, The Line, and Qiddiya, to large-scale infrastructure and real estate developments across the Kingdom. Yet many contractors still rely on spreadsheets, manual workflows, and disconnected systems that slow down progress and affect profitability.'
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? 'يوفر أودو البناء منصة ERP موحدة مصممة لمساعدة شركات البناء السعودية على رقمنة العمليات وإدارة مشاريع متعددة بسلاسة والحفاظ على الرؤية الكاملة - من المواد والقوى العاملة إلى الفواتير وفواتير العملاء.'
                    : 'Odoo Construction provides a unified ERP platform designed to help Saudi construction firms digitize operations, manage multiple projects seamlessly, and maintain complete visibility — from materials and workforce to invoicing and client billing.'
                  }
                </p>

                {/* Section 1: Project Management */}
                <h2 id="project-management" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-project-title">
                  {language === 'ar' ? '1. إدارة المشاريع من البداية إلى النهاية مع أودو' : '1. Manage Projects End-to-End with Odoo'}
                </h2>
                
                {/* Project Management Image */}
                <figure className="my-8">
                  <img 
                    src={projectManagementPath} 
                    alt={language === 'ar' 
                      ? 'نظرة عامة على إدارة المشاريع في أودو'
                      : 'Odoo Project Management Overview'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-project-management"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-project-caption">
                    {language === 'ar'
                      ? 'نظرة عامة على إدارة المشاريع في أودو - عرض كانبان للمشاريع'
                      : 'Odoo Project Management Overview - Kanban View'
                    }
                  </figcaption>
                </figure>

                <p data-testid="text-project-content">
                  {language === 'ar'
                    ? 'مع تطبيق إدارة المشاريع في أودو، يمكن للمقاولين الإشراف على كل مرحلة من دورة حياة البناء الخاصة بهم - من إعداد الموقع إلى اللمسات النهائية - كل ذلك في مكان واحد.'
                    : 'With Odoo\'s Project Management app, contractors can oversee every stage of their construction lifecycle — from site preparation to finishing touches — all in one place.'
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? 'يمكن تقسيم كل مشروع إلى مراحل مثل جديد، قيد التنفيذ، عمل في الموقع، واللمسات النهائية. يتم تعيين المهام وتتبعها وتحديثها في الوقت الفعلي، مما يوفر الوضوح لكل من فرق الميدان والإدارة.'
                    : 'Each project can be broken into phases such as New, Ongoing, Onsite Work, and Finishing Touches. Tasks are assigned, tracked, and updated in real time, providing clarity to both field teams and management.'
                  }
                </p>
                
                <h3 className="font-black text-[#000000]">
                  {language === 'ar' ? 'فوائد شركات البناء السعودية:' : 'Benefits for Saudi Construction Firms:'}
                </h3>
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'رؤية واضحة في مشاريع متعددة جارية.' : 'Clear visibility into multiple ongoing projects.'}</li>
                  <li>{language === 'ar' ? 'تتبع التقدم في الوقت الفعلي لمديري المشاريع والعملاء.' : 'Real-time progress tracking for project managers and clients.'}</li>
                  <li>{language === 'ar' ? 'تعاون سلس بين فرق الموقع والمكتب الخلفي.' : 'Seamless collaboration between on-site and back-office teams.'}</li>
                  <li>{language === 'ar' ? 'الوصول عبر الهاتف المحمول للمهندسين والمشرفين الذين يعملون عن بُعد.' : 'Mobile access for engineers and supervisors working remotely.'}</li>
                </ul>

                {/* Section 2: Inventory Control */}
                <h2 id="inventory-control" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-inventory-title">
                  {language === 'ar' ? '2. التحكم في المواد والمخزون بدقة' : '2. Control Material and Inventory with Accuracy'}
                </h2>
                
                {/* Inventory Management Image */}
                <figure className="my-8">
                  <img 
                    src={inventoryMaterialsPath} 
                    alt={language === 'ar' 
                      ? 'نظام إدارة المخزون والمواد'
                      : 'Inventory and Material Management System'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-inventory-management"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-inventory-caption">
                    {language === 'ar'
                      ? 'نظام إدارة المخزون والمواد - أوامر الشراء'
                      : 'Inventory and Material Management - Purchase Orders'
                    }
                  </figcaption>
                </figure>

                <p data-testid="text-inventory-content">
                  {language === 'ar'
                    ? 'التأخير في المواد وسوء الإدارة من الأسباب الشائعة لتجاوز التكاليف. تحل وحدات المخزون والشراء في أودو هذه المشكلة من خلال تتبع كل عنصر - من الأسمنت والبلاط إلى قطع الآلات - مما يضمن التنبؤ الدقيق والشراء في الوقت المناسب.'
                    : 'Material delays and mismanagement are common causes of cost overruns. Odoo\'s Inventory and Purchase modules solve this by tracking every item — from cement and tiles to machinery parts — ensuring accurate forecasting and timely procurement.'
                  }
                </p>
                
                <h3 className="font-black text-[#000000]">
                  {language === 'ar' ? 'الميزات الرئيسية:' : 'Key Features:'}
                </h3>
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'تتبع المواد وتحديثات التوافر في الوقت الفعلي.' : 'Real-time material tracking and availability updates.'}</li>
                  <li>{language === 'ar' ? 'إنشاء أمر شراء تلقائي عندما تنخفض مستويات المخزون.' : 'Automatic purchase order generation when stock levels drop.'}</li>
                  <li>{language === 'ar' ? 'إدارة الموردين لموردين متعددين.' : 'Vendor management for multiple suppliers.'}</li>
                  <li>{language === 'ar' ? 'التكامل مع المحاسبة للتحكم الكامل في التكاليف.' : 'Integration with accounting for complete cost control.'}</li>
                </ul>
                
                <p>
                  {language === 'ar'
                    ? 'بالنسبة للمقاولين السعوديين، الذين غالباً ما يتعاملون مع مشاريع عبر الرياض وجدة والدمام، يعني هذا دورات شراء أسرع وتقليل الهدر وميزانية أفضل - كلها محلية مع ضريبة القيمة المضافة والامتثال لفواتير هيئة الزكاة والضريبة والجمارك الإلكترونية.'
                    : 'For Saudi Contractors, who often handle projects across Riyadh, Jeddah, and Dammam, this means faster procurement cycles, reduced waste, and better budgeting — all localized with VAT and ZATCA e-invoicing compliance.'
                  }
                </p>

                {/* Section 3: Billing and Invoicing */}
                <h2 id="billing-invoicing" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-billing-title">
                  {language === 'ar' ? '3. تبسيط الفواتير والفوترة وتتبع التكاليف' : '3. Streamline Billing, Invoicing, and Cost Tracking'}
                </h2>
                
                {/* Billing & Invoicing Image */}
                <figure className="my-8">
                  <img 
                    src={invoicePath} 
                    alt={language === 'ar' 
                      ? 'نظام الفواتير والفوترة المتكامل'
                      : 'Integrated Billing and Invoicing System'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-billing-invoice"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-billing-caption">
                    {language === 'ar'
                      ? 'نظام الفواتير والفوترة المتكامل - فاتورة أولية'
                      : 'Integrated Billing and Invoicing - Proforma Invoice'
                    }
                  </figcaption>
                </figure>

                <p data-testid="text-billing-content">
                  {language === 'ar'
                    ? 'الفوترة الدقيقة وتتبع التكاليف أمران حيويان لنجاح البناء. تسمح وحدات المحاسبة والفوترة المتكاملة في أودو للمقاولين بإنشاء فواتير أولية وتتبع ساعات العمل وتطبيق الضرائب تلقائياً.'
                    : 'Accurate invoicing and cost tracking are vital for construction success. Odoo\'s integrated Accounting and Invoicing modules allow contractors to create proforma invoices, track labour hours, and apply taxes automatically.'
                  }
                </p>
                
                <h3 className="font-black text-[#000000]">
                  {language === 'ar' ? 'النقاط البارزة:' : 'Highlights:'}
                </h3>
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'إنشاء فواتير قائمة على المشاريع مباشرة من المهام أو أوامر الشراء.' : 'Generate project-based invoices directly from tasks or purchase orders.'}</li>
                  <li>{language === 'ar' ? 'إدارة فواتير المقاولين من الباطن ومدفوعات الموردين.' : 'Manage subcontractor billing and vendor payments.'}</li>
                  <li>{language === 'ar' ? 'تتبع ربحية المشروع في الوقت الفعلي.' : 'Track project profitability in real time.'}</li>
                  <li>{language === 'ar' ? 'الامتثال الضريبي المحلي لضريبة القيمة المضافة السعودية وتكامل هيئة الزكاة والضريبة والجمارك.' : 'Localized tax compliance for Saudi VAT and ZATCA integration.'}</li>
                </ul>
                
                <p>
                  {language === 'ar'
                    ? 'يضمن هذا الشفافية المالية عبر الأقسام، مما يمكّن المسؤولين التنفيذيين من اتخاذ قرارات مستندة إلى البيانات والحفاظ على الربحية عبر مواقع متعددة.'
                    : 'This ensures financial transparency across departments, enabling executives to make data-driven decisions and maintain profitability across multiple sites.'
                  }
                </p>

                {/* Section 4: Field Service */}
                <h2 id="field-service" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-field-title">
                  {language === 'ar' ? '4. خدمة الميدان والتنسيق في الموقع' : '4. Field Service and On-Site Coordination'}
                </h2>
                
                {/* Field Service Image */}
                <figure className="my-8">
                  <img 
                    src={fieldServicePath} 
                    alt={language === 'ar' 
                      ? 'إدارة الخدمة الميدانية والتنسيق'
                      : 'Field Service Management and Coordination'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-field-service"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-field-caption">
                    {language === 'ar'
                      ? 'إدارة الخدمة الميدانية والتنسيق - جدولة المهام'
                      : 'Field Service Management - Task Scheduling'
                    }
                  </figcaption>
                </figure>

                <p data-testid="text-field-content">
                  {language === 'ar'
                    ? 'تجلب وحدة الخدمة الميدانية في أودو النظام إلى عمليات الموقع. يمكن لمهندسي الموقع والمشرفين تخطيط المهام اليومية وتعيين أوامر العمل وتحديث التقدم مباشرة من الأجهزة المحمولة.'
                    : 'Odoo\'s Field Service module brings order to on-site operations. Site engineers and supervisors can plan daily tasks, assign work orders, and update progress directly from mobile devices.'
                  }
                </p>
                
                <h3 className="font-black text-[#000000]">
                  {language === 'ar' ? 'حالة الاستخدام في السياق السعودي:' : 'Use Case in Saudi Context:'}
                </h3>
                <p>
                  {language === 'ar'
                    ? 'تخيل موقع بناء في الرياض - يمكن للمشرفين التحقق من جداول الفريق وتعيين الكهربائيين والسباكين أو مفتشي السلامة ومشاهدة التحديثات على الفور. يمكن للإدارة في جدة في الوقت نفسه تتبع تقدم نفس الموقع من خلال لوحات المعلومات.'
                    : 'Imagine a construction site in Riyadh — supervisors can check team schedules, assign electricians, plumbers, or safety inspectors, and view updates instantly. Management in Jeddah can simultaneously track the same site\'s progress through dashboards.'
                  }
                </p>
                
                <h3 className="font-black text-[#000000]">
                  {language === 'ar' ? 'الفوائد:' : 'Benefits:'}
                </h3>
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'تخصيص أكثر ذكاءً للقوى العاملة وتتبع الوقت.' : 'Smarter workforce allocation and time tracking.'}</li>
                  <li>{language === 'ar' ? 'تقارير المشكلات في الوقت الفعلي من الميدان.' : 'Real-time issue reporting from the field.'}</li>
                  <li>{language === 'ar' ? 'تقليل وقت التوقف وتحسين التنسيق في الموقع.' : 'Reduced downtime and improved on-site coordination.'}</li>
                  <li>{language === 'ar' ? 'التكامل مع وحدات الجداول الزمنية والمشاريع والموارد البشرية.' : 'Integration with Timesheets, Projects, and HR modules.'}</li>
                </ul>

                {/* Section 5: Why Saudi Arabia */}
                <h2 id="why-saudi" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-why-title">
                  {language === 'ar' ? '5. لماذا أودو البناء مثالي للمملكة العربية السعودية' : '5. Why Odoo Construction Is Perfect for Saudi Arabia'}
                </h2>
                
                {/* Field Service Mobile Image */}
                <figure className="my-8">
                  <img 
                    src={fieldServiceMobilePath} 
                    alt={language === 'ar' 
                      ? 'ميزات محلية للمملكة العربية السعودية'
                      : 'Mobile Field Service Access'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-field-service-mobile"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-why-caption">
                    {language === 'ar'
                      ? 'الوصول الميداني عبر الهاتف المحمول - إدارة المهام في الموقع'
                      : 'Mobile Field Service Access - On-Site Task Management'
                    }
                  </figcaption>
                </figure>

                <p data-testid="text-why-content">
                  {language === 'ar'
                    ? 'يتطلب نظام البناء البيئي في المملكة العربية السعودية المرونة وقابلية التوسع والامتثال - ثلاثة مجالات يتفوق فيها أودو.'
                    : 'Saudi Arabia\'s construction ecosystem requires flexibility, scalability, and compliance — three areas where Odoo excels.'
                  }
                </p>
                
                <h3 className="font-black text-[#000000]">
                  {language === 'ar' ? 'إليك السبب:' : 'Here\'s why:'}
                </h3>
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'محلي بالكامل للمملكة العربية السعودية: واجهة عربية، دعم ضريبة القيمة المضافة، فواتير هيئة الزكاة والضريبة والجمارك الإلكترونية.' : 'Fully localized for Saudi Arabia: Arabic interface, VAT support, ZATCA e-invoicing.'}</li>
                  <li>{language === 'ar' ? 'نموذجي وقابل للتطوير: ابدأ بالوحدات الأساسية وتوسع مع نمو المشاريع.' : 'Modular and scalable: start with core modules and expand as projects grow.'}</li>
                  <li>{language === 'ar' ? 'الوصول القائم على السحابة: مثالي لإدارة المشاريع متعددة المواقع.' : 'Cloud-based access: perfect for multi-location project management.'}</li>
                  <li>{language === 'ar' ? 'مثالي لكل من المقاولين من الشركات الصغيرة والمتوسطة وشركات EPC الكبيرة المشاركة في مشاريع رؤية 2030.' : 'Ideal for both SME contractors and large EPC companies involved in Vision 2030 projects.'}</li>
                </ul>
                
                <p>
                  {language === 'ar'
                    ? 'من خلال رقمنة العمليات مع أودو، يمكن لشركات البناء السعودية القضاء على عدم الكفاءة وزيادة المساءلة ووضع أنفسهم كقادة في الصناعة يقودهم التكنولوجيا.'
                    : 'By digitizing operations with Odoo, Saudi construction companies can eliminate inefficiencies, increase accountability, and position themselves as technology-driven industry leaders.'
                  }
                </p>

                {/* Section 6: Implementation */}
                <h2 id="implementation" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-implementation-title">
                  {language === 'ar' ? '6. أفضل ممارسات التنفيذ' : '6. Implementation Best Practices'}
                </h2>
                
                <p data-testid="text-implementation-content">
                  {language === 'ar'
                    ? 'للحصول على أقصى استفادة من أودو البناء في السوق السعودي، اتبع هذه الخطوات المثبتة:'
                    : 'To get the most out of Odoo Construction in the Saudi market, follow these proven steps:'
                  }
                </p>
                
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'ابدأ بمشروع تجريبي قبل النشر الكامل.' : 'Start with a pilot project before full deployment.'}</li>
                  <li>{language === 'ar' ? 'اعمل مع شركاء أودو السعوديين المعتمدين المطلعين على سير عمل البناء والامتثال لهيئة الزكاة والضريبة والجمارك.' : 'Work with certified Saudi Odoo partners familiar with construction workflows and ZATCA compliance.'}</li>
                  <li>{language === 'ar' ? 'تدريب الموظفين باللغتين العربية والإنجليزية لاعتماد سلس.' : 'Train staff in Arabic and English for seamless adoption.'}</li>
                  <li>{language === 'ar' ? 'تمكين الوصول عبر الهاتف المحمول للمهندسين ومديري الموقع.' : 'Enable mobile access for engineers and site managers.'}</li>
                  <li>{language === 'ar' ? 'تعيين مؤشرات الأداء الرئيسية القابلة للقياس مثل أيام تأخير المشروع والتكلفة لكل متر مربع ونسبة هدر المواد.' : 'Set measurable KPIs such as project delay days, cost per square meter, and material waste percentage.'}</li>
                  <li>{language === 'ar' ? 'التكرار باستمرار - أودو مرن، لذا قم بالتحسين بناءً على تعليقات الميدان.' : 'Iterate continuously — Odoo is flexible, so optimize based on field feedback.'}</li>
                </ul>

                {/* Section 7: ROI */}
                <h2 id="roi" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-roi-title">
                  {language === 'ar' ? '7. العائد على الاستثمار: ما يمكن توقعه' : '7. ROI: What You Can Expect'}
                </h2>
                
                <p data-testid="text-roi-content">
                  {language === 'ar'
                    ? 'بعد تطبيق أودو البناء، عادة ما ترى الشركات:'
                    : 'After implementing Odoo Construction, companies typically see:'
                  }
                </p>
                
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'تحسين بنسبة 20-30٪ في كفاءة المشروع.' : '20–30% improvement in project efficiency.'}</li>
                  <li>{language === 'ar' ? 'انخفاض هدر المواد وتأخيرات الشراء.' : 'Reduced material waste and procurement delays.'}</li>
                  <li>{language === 'ar' ? 'اتخاذ قرارات أسرع مع لوحات معلومات مباشرة.' : 'Faster decision-making with live dashboards.'}</li>
                  <li>{language === 'ar' ? 'رؤية مالية دقيقة عبر الأقسام.' : 'Accurate financial visibility across departments.'}</li>
                </ul>
                
                <p>
                  {language === 'ar'
                    ? 'بالنسبة للمقاولين السعوديين المشاركين في مشاريع رؤية 2030، تُترجم هذه المكاسب إلى امتثال أقوى وتسليم أسرع وربحية أعلى.'
                    : 'For Saudi contractors participating in Vision 2030 projects, these gains translate into stronger compliance, faster delivery, and higher profitability.'
                  }
                </p>

                {/* Conclusion */}
                <h2 id="conclusion" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-conclusion-title">
                  {language === 'ar' ? 'الخاتمة' : 'Conclusion'}
                </h2>
                
                <p data-testid="text-conclusion-content">
                  {language === 'ar'
                    ? 'مع تقدم المملكة العربية السعودية بأهدافها الطموحة في البنية التحتية والعقارات، لم يعد التحول الرقمي اختيارياً. يمكّن أودو البناء المقاولين من إدارة كل مرحلة من مراحل المشروع - من التخطيط والتحكم في المواد إلى الفواتير والعمليات الميدانية - في منصة متكاملة واحدة.'
                    : 'As Saudi Arabia pushes forward with its ambitious infrastructure and real-estate goals, digital transformation is no longer optional. Odoo Construction empowers contractors to manage every project stage — from planning and material control to billing and field operations — in one integrated platform.'
                  }
                </p>
                
                <p>
                  {language === 'ar'
                    ? 'سواء كنت تدير مشروعاً سكنياً في الرياض أو تطويراً واسع النطاق في نيوم، يقدم أودو الرؤية والتحكم والكفاءة التي يحتاجها عملك للتوسع.'
                    : 'Whether you\'re managing a residential project in Riyadh or a large-scale development in NEOM, Odoo delivers the visibility, control, and efficiency your business needs to scale.'
                  }
                </p>
                
                <p className="font-black text-lg">
                  {language === 'ar'
                    ? 'ابدأ رحلة التحول الرقمي الخاصة بك اليوم مع أودو البناء للمملكة العربية السعودية.'
                    : 'Start your digital transformation journey today with Odoo Construction for Saudi Arabia.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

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
  BarChart3,
  Users,
  Target,
  TrendingUp,
  Settings,
  Phone,
  MessageSquare
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// Import the CRM screenshots
import leadsAnalysisPath from "@assets/Odoo CRM – Leads Analysis Chart by Month and Sales Team_1759080800595.png";
import pipelineAnalysisPath from "@assets/Odoo CRM – Pipeline Analysis Chart_1759080800596.png";
import salesForecastPath from "@assets/Odoo CRM – Sales Forecast by Expected Closing Month_1759080800597.png";
import quotationsListPath from "@assets/Odoo CRM – Sales Quotations List View_1759080800597.png";
import teamDashboardPath from "@assets/Odoo CRM – Sales Team Dashboard Overview_1759080800598.png";
import pipelineViewPath from "@assets/Odoo CRM Pipeline View – Lead Stages Overview_1759080800598.png";
import activitiesViewPath from "@assets/Odoo CRM – Activities View (List Format)_1759080800599.png";
import configurationMenuPath from "@assets/Odoo CRM – Configuration Menu Dropdown_1759080800600.png";
import customersKanbanPath from "@assets/Odoo CRM – Customers Kanban View_1759080800601.png";

export default function OdooCrmBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "دليل شامل لنظام أودو CRM (إدارة علاقات العملاء): تعزيز المبيعات ونمو الأعمال"
    : "Complete Guide to Odoo CRM (Customer Relationship Management): Boosting Sales & Business Growth";
  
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
          ? "دليل شامل لنظام أودو CRM (إدارة علاقات العملاء): تعزيز المبيعات ونمو الأعمال"
          : "Complete Guide to Odoo CRM (Customer Relationship Management): Boosting Sales & Business Growth"
        }
        description={language === 'ar'
          ? "اكتشف كيفية استخدام نظام أودو CRM لإدارة العملاء المحتملين، تحليل المبيعات، توقع الإيرادات، وإدارة فرق المبيعات. دليل شامل مع لقطات شاشة حقيقية."
          : "Discover how to use Odoo CRM for lead management, sales analytics, revenue forecasting, and sales team management. Comprehensive guide with real screenshots and practical insights."
        }
        keywords={language === 'ar'
          ? [
              "أودو CRM المملكة العربية السعودية",
              "إدارة علاقات العملاء",
              "إدارة المبيعات أودو",
              "تحليل العملاء المحتملين",
              "توقع المبيعات",
              "إدارة فرق المبيعات",
              "شريك أودو الفضي السعودية",
              "أتمتة المبيعات"
            ]
          : [
              "Odoo CRM Saudi Arabia", 
              "Customer Relationship Management", 
              "Odoo Sales Management", 
              "Lead Management Analytics", 
              "Sales Forecasting", 
              "Sales Team Management", 
              "Odoo Silver Partner KSA", 
              "Sales Automation"
            ]
        }
        ogType="article"
      />
      <main className={`pb-8 ${language === 'ar' ? 'rtl' : 'ltr'}`}>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-green-600 to-teal-700 text-white py-20">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-6xl mx-auto">
              <Link href={`${language === 'ar' ? '/ar' : ''}/blog`}>
                <Button variant="secondary" className={`mb-6 rounded-full ${language === 'ar' ? 'flex-row-reverse' : ''}`} size="sm" data-testid="button-back-to-blog">
                  <ArrowLeft className={`h-4 w-4 ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} /> 
                  {language === 'ar' ? 'العودة إلى المدونة' : 'Back to Blog'}
                </Button>
              </Link>
              
              <div className={`flex flex-wrap items-center gap-3 mb-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <span className="inline-block bg-white/20 text-white text-sm px-3 py-1 rounded-full font-black" data-testid="text-category">
                  {language === 'ar' ? 'إدارة علاقات العملاء' : 'Customer Relationship Management'}
                </span>
                <div className={`flex items-center text-white/80 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span data-testid="text-date">{language === 'ar' ? '28 سبتمبر 2025' : 'September 28, 2025'}</span>
                </div>
                <div className={`flex items-center text-white/80 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span data-testid="text-read-time">{language === 'ar' ? '14 دقيقة قراءة' : '14 min read'}</span>
                </div>
                <div className={`flex items-center ${language === 'ar' ? 'mr-auto' : 'ml-auto'}`}>
                  <Popover open={shareOpen} onOpenChange={setShareOpen}>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className={`rounded-full bg-white/10 border-white/20 text-white hover:bg-white/20 ${language === 'ar' ? 'flex-row-reverse' : ''}`} size="sm" data-testid="button-share">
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
              
              <h1 className="text-4xl lg:text-6xl font-black mb-6" data-testid="text-title">
                {language === 'ar' 
                  ? 'دليل شامل لنظام أودو CRM (إدارة علاقات العملاء): تعزيز المبيعات ونمو الأعمال'
                  : 'Complete Guide to Odoo CRM (Customer Relationship Management): Boosting Sales & Business Growth'
                }
              </h1>
              
              <p className="text-xl mb-6 max-w-4xl" data-testid="text-description">
                {language === 'ar'
                  ? 'اكتشف كيفية استخدام نظام أودو CRM لإدارة العملاء المحتملين، تحليل المبيعات، توقع الإيرادات، وإدارة فرق المبيعات. دليل شامل مع لقطات شاشة حقيقية وتوضيحات عملية لتعزيز نمو أعمالك.'
                  : 'Discover how to use Odoo CRM for lead management, sales analytics, revenue forecasting, and sales team management. Comprehensive guide with real screenshots and practical insights to boost your business growth.'
                }
              </p>
            </div>
          </div>
        </section>
        
        {/* Blog Header */}
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4">
            <div className={`max-w-5xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
              {/* Author Info */}
              <div className={`flex items-center gap-4 mb-8 p-6 bg-gray-50 rounded-lg ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center" data-testid="img-author">
                  <User className="w-8 h-8 text-gray-500" />
                </div>
                <div className={`${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className="font-black text-lg" data-testid="text-author-name">{language === 'ar' ? 'محمد روشان' : 'Mohammed Roshan'}</h3>
                  <p className="text-gray-600 text-sm mb-1" data-testid="text-author-title">
                    {language === 'ar' 
                      ? 'استشاري أودو الوظيفي | شركة أكيوريت لأنظمة الإدارة'
                      : 'Odoo Functional Consultant | Accurate Management Systems'
                    }
                  </p>
                  <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <a href="https://www.linkedin.com/in/mohammed-roshan-056b2bb4/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary" data-testid="link-author-linkedin">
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
                        {language === 'ar' ? 'مقدمة لنظام أودو CRM' : 'Introduction to Odoo CRM'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#leads-analytics" className="hover:text-primary transition-colors" data-testid="link-toc-leads">
                        {language === 'ar' ? 'تحليل العملاء المحتملين والمبيعات' : 'Leads Analytics & Sales Analysis'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#pipeline-management" className="hover:text-primary transition-colors" data-testid="link-toc-pipeline">
                        {language === 'ar' ? 'إدارة خط أنابيب المبيعات' : 'Sales Pipeline Management'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#sales-forecasting" className="hover:text-primary transition-colors" data-testid="link-toc-forecasting">
                        {language === 'ar' ? 'توقع المبيعات والإيرادات' : 'Sales Forecasting & Revenue Prediction'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#team-management" className="hover:text-primary transition-colors" data-testid="link-toc-team">
                        {language === 'ar' ? 'إدارة فرق المبيعات' : 'Sales Team Management'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#customer-management" className="hover:text-primary transition-colors" data-testid="link-toc-customers">
                        {language === 'ar' ? 'إدارة العملاء والأنشطة' : 'Customer & Activity Management'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#configuration" className="hover:text-primary transition-colors" data-testid="link-toc-config">
                        {language === 'ar' ? 'إعدادات وتخصيصات النظام' : 'System Configuration & Customization'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#benefits" className="hover:text-primary transition-colors" data-testid="link-toc-benefits">
                        {language === 'ar' ? 'فوائد أودو CRM للشركات السعودية' : 'Benefits of Odoo CRM for Saudi Businesses'}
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
              <div className="prose prose-lg prose-teal max-w-none">
                <h2 id="introduction" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-introduction-title">
                  {language === 'ar' ? 'مقدمة لنظام أودو CRM' : 'Introduction to Odoo CRM'}
                </h2>
                <p data-testid="text-introduction-content">
                  {language === 'ar'
                    ? 'في عصر التنافس الشديد في السوق، تحتاج الشركات إلى أدوات قوية لإدارة علاقات العملاء وتتبع العملاء المحتملين وتحليل أداء المبيعات. نظام أودو CRM (إدارة علاقات العملاء) يوفر منصة شاملة تساعد الشركات في بناء علاقات أقوى مع العملاء، تحسين معدلات التحويل، وزيادة الإيرادات من خلال رؤى دقيقة وأتمتة ذكية.'
                    : 'In today\'s competitive business landscape, companies need powerful tools to manage customer relationships, track leads, and analyze sales performance. Odoo CRM (Customer Relationship Management) provides a comprehensive platform that helps businesses build stronger customer relationships, improve conversion rates, and increase revenue through precise insights and intelligent automation.'
                  }
                </p>
                <p data-testid="text-introduction-benefit">
                  {language === 'ar'
                    ? 'كشركاء أودو الفضيين المعتمدين في المملكة العربية السعودية، ساعدنا العديد من الشركات في تطبيق نظام أودو CRM لتحقيق نمو استثنائي في المبيعات وتحسين رضا العملاء. هذا الدليل الشامل يستعرض جميع ميزات أودو CRM مع أمثلة عملية ولقطات شاشة حقيقية.'
                    : 'As certified Odoo Silver Partners in Saudi Arabia, we have helped numerous companies implement Odoo CRM to achieve exceptional sales growth and improved customer satisfaction. This comprehensive guide showcases all Odoo CRM features with practical examples and real screenshots.'
                  }
                </p>
                
                <h2 id="leads-analytics" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-leads-title">
                  {language === 'ar' ? 'تحليل العملاء المحتملين والمبيعات' : 'Leads Analytics & Sales Analysis'}
                </h2>
                
                {/* Leads Analysis Image */}
                <figure className="my-8">
                  <img 
                    src={leadsAnalysisPath} 
                    alt={language === 'ar' 
                      ? 'تحليل العملاء المحتملين حسب الشهر وفريق المبيعات'
                      : 'Leads Analysis by Month and Sales Team'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-leads-analysis"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-leads-caption">
                    {language === 'ar'
                      ? 'مخطط تحليل العملاء المحتملين يعرض الأداء الشهري لفرق المبيعات'
                      : 'Leads analysis chart showing monthly performance across sales teams'
                    }
                  </figcaption>
                </figure>
                
                <p data-testid="text-leads-content">
                  {language === 'ar'
                    ? 'نظام تحليل العملاء المحتملين في أودو CRM يوفر رؤى شاملة لأداء المبيعات عبر فترات زمنية مختلفة. كما يظهر في الرسم البياني، يمكنك تتبع تقدم العملاء المحتملين من مختلف المراحل: "None" للعملاء الجدد، "Sales" للعملاء في مرحلة المبيعات النشطة، "Pre-Sales" للعملاء في مرحلة ما قبل البيع، و"Sun" لإجمالي النشاط.'
                    : 'The leads analytics system in Odoo CRM provides comprehensive insights into sales performance across different time periods. As shown in the chart, you can track lead progression through various stages: "None" for new leads, "Sales" for active sales stage leads, "Pre-Sales" for pre-sales stage prospects, and "Sun" for total activity overview.'
                  }
                </p>
                
                <div className="grid md:grid-cols-2 gap-6 my-6">
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200" data-testid="card-leads-feature-1">
                    <BarChart3 className="h-8 w-8 text-blue-600 mb-2" />
                    <h4 className="font-black text-blue-800 mb-2">
                      {language === 'ar' ? 'تحليل الأداء الشهري' : 'Monthly Performance Analysis'}
                    </h4>
                    <p className="text-sm text-blue-700">
                      {language === 'ar'
                        ? 'تتبع نمو العملاء المحتملين شهرياً وتحديد الاتجاهات والأنماط الموسمية.'
                        : 'Track monthly lead growth and identify seasonal trends and patterns in customer acquisition.'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200" data-testid="card-leads-feature-2">
                    <Users className="h-8 w-8 text-green-600 mb-2" />
                    <h4 className="font-black text-green-800 mb-2">
                      {language === 'ar' ? 'تحليل فرق المبيعات' : 'Sales Team Analysis'}
                    </h4>
                    <p className="text-sm text-green-700">
                      {language === 'ar'
                        ? 'مقارنة أداء فرق المبيعات المختلفة وتحديد نقاط القوة والضعف.'
                        : 'Compare performance across different sales teams and identify strengths and areas for improvement.'
                      }
                    </p>
                  </div>
                </div>
                
                <h2 id="pipeline-management" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-pipeline-title">
                  {language === 'ar' ? 'إدارة خط أنابيب المبيعات' : 'Sales Pipeline Management'}
                </h2>
                
                {/* Pipeline Analysis Image */}
                <figure className="my-8">
                  <img 
                    src={pipelineAnalysisPath} 
                    alt={language === 'ar' 
                      ? 'مخطط تحليل خط أنابيب المبيعات'
                      : 'Pipeline Analysis Chart'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-pipeline-analysis"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-pipeline-caption">
                    {language === 'ar'
                      ? 'تحليل خط أنابيب المبيعات يعرض توزيع الفرص عبر مراحل مختلفة'
                      : 'Pipeline analysis showing opportunity distribution across different stages'
                    }
                  </figcaption>
                </figure>
                
                <p data-testid="text-pipeline-content">
                  {language === 'ar'
                    ? 'إدارة خط أنابيب المبيعات هي واحدة من أقوى ميزات أودو CRM. يعرض هذا التحليل توزيع الفرص عبر أربع مراحل رئيسية: "New" للفرص الجديدة، "Qualified" للفرص المؤهلة، "Proposition" للعروض المقدمة، و"Won" للصفقات المربحة. هذا يساعد فرق المبيعات في فهم مسار التحويل وتحديد الاختناقات.'
                    : 'Sales pipeline management is one of the most powerful features of Odoo CRM. This analysis shows opportunity distribution across four key stages: "New" for fresh opportunities, "Qualified" for qualified prospects, "Proposition" for submitted proposals, and "Won" for closed deals. This helps sales teams understand the conversion funnel and identify bottlenecks.'
                  }
                </p>
                
                {/* Pipeline View Image */}
                <figure className="my-8">
                  <img 
                    src={pipelineViewPath} 
                    alt={language === 'ar' 
                      ? 'عرض خط أنابيب CRM - نظرة عامة على مراحل العملاء المحتملين'
                      : 'CRM Pipeline View - Lead Stages Overview'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-pipeline-view"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-pipeline-view-caption">
                    {language === 'ar'
                      ? 'عرض كانبان لخط أنابيب المبيعات مع تفاصيل كل فرصة'
                      : 'Kanban view of sales pipeline with detailed opportunity cards'
                    }
                  </figcaption>
                </figure>
                
                <h3 className="font-black text-xl mb-4" data-testid="text-pipeline-features-title">
                  {language === 'ar' ? 'ميزات إدارة خط الأنابيب' : 'Pipeline Management Features'}
                </h3>
                
                <div className="space-y-4 my-6" data-testid="list-pipeline-features">
                  <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-400">
                    <h4 className="font-black text-purple-800 mb-2">{language === 'ar' ? 'السحب والإفلات' : 'Drag & Drop Interface'}</h4>
                    <p className="text-sm text-purple-700">
                      {language === 'ar'
                        ? 'نقل الفرص بسهولة بين المراحل المختلفة باستخدام واجهة السحب والإفلات البديهية.'
                        : 'Easily move opportunities between different stages using an intuitive drag-and-drop interface.'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-teal-50 p-4 rounded-lg border-l-4 border-teal-400">
                    <h4 className="font-black text-teal-800 mb-2">{language === 'ar' ? 'تتبع القيمة المتوقعة' : 'Expected Value Tracking'}</h4>
                    <p className="text-sm text-teal-700">
                      {language === 'ar'
                        ? 'تتبع القيمة المتوقعة لكل فرصة مع حسابات احتمالية النجاح لكل مرحلة.'
                        : 'Track expected value of each opportunity with probability calculations for each stage.'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-400">
                    <h4 className="font-black text-orange-800 mb-2">{language === 'ar' ? 'تصنيف الأولويات' : 'Priority Ranking'}</h4>
                    <p className="text-sm text-orange-700">
                      {language === 'ar'
                        ? 'تصنيف الفرص حسب الأولوية والتقييم باستخدام نظام النجوم والعلامات الملونة.'
                        : 'Rank opportunities by priority and rating using star system and colored tags.'
                      }
                    </p>
                  </div>
                </div>
                
                <h2 id="sales-forecasting" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-forecasting-title">
                  {language === 'ar' ? 'توقع المبيعات والإيرادات' : 'Sales Forecasting & Revenue Prediction'}
                </h2>
                
                {/* Sales Forecast Image */}
                <figure className="my-8">
                  <img 
                    src={salesForecastPath} 
                    alt={language === 'ar' 
                      ? 'توقع المبيعات حسب الشهر المتوقع للإغلاق'
                      : 'Sales Forecast by Expected Closing Month'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-sales-forecast"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-forecast-caption">
                    {language === 'ar'
                      ? 'عرض توقع المبيعات مقسم حسب الأشهر المتوقعة للإغلاق'
                      : 'Sales forecast view organized by expected closing months'
                    }
                  </figcaption>
                </figure>
                
                <p data-testid="text-forecasting-content">
                  {language === 'ar'
                    ? 'ميزة توقع المبيعات في أودو CRM توفر رؤية استراتيجية للإيرادات المتوقعة عبر الأشهر القادمة. يمكن تصنيف الفرص حسب تاريخ الإغلاق المتوقع، مما يساعد في التخطيط المالي واتخاذ القرارات الاستراتيجية. كل فرصة تعرض مع تفاصيل شاملة تشمل القيمة، العميل، ومرحلة التقدم.'
                    : 'The sales forecasting feature in Odoo CRM provides strategic visibility into expected revenue across upcoming months. Opportunities can be organized by expected closing date, helping with financial planning and strategic decision-making. Each opportunity displays comprehensive details including value, customer, and progress stage.'
                  }
                </p>
                
                {/* Quotations List Image */}
                <figure className="my-8">
                  <img 
                    src={quotationsListPath} 
                    alt={language === 'ar' 
                      ? 'قائمة عروض أسعار المبيعات'
                      : 'Sales Quotations List View'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-quotations-list"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-quotations-caption">
                    {language === 'ar'
                      ? 'عرض قائمة شامل لعروض الأسعار مع تفاصيل العملاء والحالة'
                      : 'Comprehensive list view of sales quotations with customer details and status'
                    }
                  </figcaption>
                </figure>
                
                <h3 className="font-black text-xl mb-4" data-testid="text-forecasting-benefits-title">
                  {language === 'ar' ? 'فوائد توقع المبيعات' : 'Sales Forecasting Benefits'}
                </h3>
                
                <div className="bg-gradient-to-r from-blue-500 to-teal-600 text-white p-6 rounded-lg my-6" data-testid="card-forecasting-benefits">
                  <h4 className="font-black text-lg mb-3">
                    {language === 'ar' ? 'مزايا التخطيط الاستراتيجي' : 'Strategic Planning Advantages'}
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {language === 'ar'
                        ? 'توقع دقيق للإيرادات الشهرية والفصلية'
                        : 'Accurate monthly and quarterly revenue predictions'
                      }
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {language === 'ar'
                        ? 'تحديد الفجوات المحتملة في المبيعات مبكراً'
                        : 'Early identification of potential sales gaps'
                      }
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {language === 'ar'
                        ? 'تحسين تخطيط الموارد والميزانيات'
                        : 'Improved resource planning and budget allocation'
                      }
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {language === 'ar'
                        ? 'دعم اتخاذ القرارات الاستراتيجية بالبيانات'
                        : 'Data-driven strategic decision making support'
                      }
                    </li>
                  </ul>
                </div>
                
                <h2 id="team-management" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-team-title">
                  {language === 'ar' ? 'إدارة فرق المبيعات' : 'Sales Team Management'}
                </h2>
                
                {/* Team Dashboard Image */}
                <figure className="my-8">
                  <img 
                    src={teamDashboardPath} 
                    alt={language === 'ar' 
                      ? 'لوحة تحكم فريق المبيعات - نظرة عامة'
                      : 'Sales Team Dashboard Overview'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-team-dashboard"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-team-caption">
                    {language === 'ar'
                      ? 'لوحة تحكم فرق المبيعات تعرض الأداء والأهداف لكل فريق'
                      : 'Sales team dashboard showing performance metrics and targets for each team'
                    }
                  </figcaption>
                </figure>
                
                <p data-testid="text-team-content">
                  {language === 'ar'
                    ? 'لوحة تحكم فرق المبيعات تعرض أداء مختلف الفرق بطريقة مرئية وتفاعلية. كما يظهر في الصورة، يمكنك رؤية فريق "Sales" مع 9 فرص مفتوحة بقيمة إجمالية 210,400.00، فريق "Kiosk Sale Team" مع أهداف محددة للفوترة، وفريق "Pre-Sales" مع عميل غير مخصص و5 فرص مفتوحة. هذا التنظيم يساعد المدراء في تتبع الأداء وتحديد احتياجات كل فريق.'
                    : 'The sales team dashboard provides a visual and interactive view of different team performances. As shown in the image, you can see the "Sales" team with 9 open opportunities worth 210,400.00 total, "Kiosk Sale Team" with specific invoicing targets, and "Pre-Sales" team with unassigned leads and 5 open opportunities. This organization helps managers track performance and identify each team\'s needs.'
                  }
                </p>
                
                <h2 id="customer-management" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-customer-title">
                  {language === 'ar' ? 'إدارة العملاء والأنشطة' : 'Customer & Activity Management'}
                </h2>
                
                {/* Activities View Image */}
                <figure className="my-8">
                  <img 
                    src={activitiesViewPath} 
                    alt={language === 'ar' 
                      ? 'عرض الأنشطة (تنسيق القائمة)'
                      : 'Activities View (List Format)'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-activities-view"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-activities-caption">
                    {language === 'ar'
                      ? 'عرض شامل للأنشطة مع معلومات الاتصال والمراحل المتوقعة'
                      : 'Comprehensive activities view with contact information and expected stages'
                    }
                  </figcaption>
                </figure>
                
                <p data-testid="text-activities-content">
                  {language === 'ar'
                    ? 'نظام إدارة الأنشطة يوفر عرضاً شاملاً لجميع الأنشطة المرتبطة بالعملاء والفرص. يمكنك رؤية تفاصيل الاتصال لكل عميل، القيمة المتوقعة للصفقة، والمرحلة الحالية. كما يتيح النظام تتبع الأنشطة المختلفة مثل الاتصالات الهاتفية، إرسال الرسائل الإلكترونية، وإرسال الرسائل النصية مباشرة من الواجهة.'
                    : 'The activity management system provides a comprehensive view of all activities related to customers and opportunities. You can see contact details for each customer, expected deal value, and current stage. The system also allows tracking various activities like phone calls, email sending, and SMS messaging directly from the interface.'
                  }
                </p>
                
                {/* Customers Kanban Image */}
                <figure className="my-8">
                  <img 
                    src={customersKanbanPath} 
                    alt={language === 'ar' 
                      ? 'عرض كانبان للعملاء'
                      : 'Customers Kanban View'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-customers-kanban"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-customers-kanban-caption">
                    {language === 'ar'
                      ? 'عرض كانبان للعملاء مع بطاقات تفاعلية ومعلومات شاملة'
                      : 'Customers Kanban view with interactive cards and comprehensive information'
                    }
                  </figcaption>
                </figure>
                
                <h3 className="font-black text-xl mb-4" data-testid="text-customer-features-title">
                  {language === 'ar' ? 'ميزات إدارة العملاء' : 'Customer Management Features'}
                </h3>
                
                <div className="grid md:grid-cols-3 gap-4 my-6">
                  <div className="bg-indigo-50 p-4 rounded-lg text-center" data-testid="card-customer-feature-1">
                    <Phone className="h-8 w-8 text-indigo-600 mx-auto mb-2" />
                    <h4 className="font-black text-indigo-800 mb-1">
                      {language === 'ar' ? 'اتصالات مباشرة' : 'Direct Communication'}
                    </h4>
                    <p className="text-xs text-indigo-700">
                      {language === 'ar'
                        ? 'اتصال مباشر وإرسال رسائل من الواجهة'
                        : 'Direct calling and messaging from interface'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-pink-50 p-4 rounded-lg text-center" data-testid="card-customer-feature-2">
                    <Users className="h-8 w-8 text-pink-600 mx-auto mb-2" />
                    <h4 className="font-black text-pink-800 mb-1">
                      {language === 'ar' ? 'ملفات شاملة' : 'Comprehensive Profiles'}
                    </h4>
                    <p className="text-xs text-pink-700">
                      {language === 'ar'
                        ? 'معلومات كاملة عن العملاء والشركات'
                        : 'Complete customer and company information'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-amber-50 p-4 rounded-lg text-center" data-testid="card-customer-feature-3">
                    <Target className="h-8 w-8 text-amber-600 mx-auto mb-2" />
                    <h4 className="font-black text-amber-800 mb-1">
                      {language === 'ar' ? 'تتبع التفاعلات' : 'Interaction Tracking'}
                    </h4>
                    <p className="text-xs text-amber-700">
                      {language === 'ar'
                        ? 'سجل كامل لجميع التفاعلات'
                        : 'Complete history of all interactions'
                      }
                    </p>
                  </div>
                </div>
                
                <h2 id="configuration" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-config-title">
                  {language === 'ar' ? 'إعدادات وتخصيصات النظام' : 'System Configuration & Customization'}
                </h2>
                
                {/* Configuration Menu Image */}
                <figure className="my-8">
                  <img 
                    src={configurationMenuPath} 
                    alt={language === 'ar' 
                      ? 'قائمة إعدادات CRM المنسدلة'
                      : 'CRM Configuration Menu Dropdown'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-config-menu"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-config-caption">
                    {language === 'ar'
                      ? 'قائمة الإعدادات الشاملة لتخصيص نظام CRM'
                      : 'Comprehensive configuration menu for CRM system customization'
                    }
                  </figcaption>
                </figure>
                
                <p data-testid="text-config-content">
                  {language === 'ar'
                    ? 'نظام أودو CRM يوفر إعدادات شاملة قابلة للتخصيص لتلبية احتياجات أي مؤسسة. قائمة الإعدادات تشمل إعداد فرق المبيعات، أنواع الأنشطة، مراحل خط الأنابيب، العلامات، أسباب الفقدان، البائعين، مستويات الشركاء، أنشطة الشركاء، خطط العمولة، وإعدادات توليد العملاء المحتملين. هذا المستوى من المرونة يضمن أن النظام يتماشى تماماً مع عمليات عملك.'
                    : 'Odoo CRM provides comprehensive customizable settings to meet any organization\'s needs. The configuration menu includes sales teams setup, activity types, pipeline stages, tags, lost reasons, resellers, partner levels, partner activities, commission plans, and lead generation settings. This level of flexibility ensures the system aligns perfectly with your business processes.'
                  }
                </p>
                
                <div className="bg-gray-50 p-6 rounded-lg my-6" data-testid="card-config-options">
                  <h4 className="font-black text-lg mb-4">
                    {language === 'ar' ? 'خيارات التخصيص الرئيسية' : 'Key Customization Options'}
                  </h4>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>{language === 'ar' ? 'فرق المبيعات' : 'Sales Teams'}:</strong>
                      <p className="text-gray-600 mb-2">{language === 'ar' ? 'تكوين فرق متخصصة حسب المنطقة أو المنتج' : 'Configure specialized teams by region or product'}</p>
                      
                      <strong>{language === 'ar' ? 'مراحل الأنبوب' : 'Pipeline Stages'}:</strong>
                      <p className="text-gray-600 mb-2">{language === 'ar' ? 'تخصيص مراحل البيع حسب عمليتك' : 'Customize sales stages according to your process'}</p>
                      
                      <strong>{language === 'ar' ? 'أنواع الأنشطة' : 'Activity Types'}:</strong>
                      <p className="text-gray-600">{language === 'ar' ? 'تعريف أنشطة مخصصة للمتابعة' : 'Define custom activities for follow-up'}</p>
                    </div>
                    <div>
                      <strong>{language === 'ar' ? 'العلامات والتصنيفات' : 'Tags & Classifications'}:</strong>
                      <p className="text-gray-600 mb-2">{language === 'ar' ? 'تصنيف العملاء والفرص بطرق مختلفة' : 'Classify customers and opportunities in various ways'}</p>
                      
                      <strong>{language === 'ar' ? 'خطط العمولة' : 'Commission Plans'}:</strong>
                      <p className="text-gray-600 mb-2">{language === 'ar' ? 'تحديد هياكل عمولة مرنة للمبيعات' : 'Set flexible commission structures for sales'}</p>
                      
                      <strong>{language === 'ar' ? 'إعدادات الشركاء' : 'Partner Settings'}:</strong>
                      <p className="text-gray-600">{language === 'ar' ? 'إدارة علاقات الشركاء والموزعين' : 'Manage partner and distributor relationships'}</p>
                    </div>
                  </div>
                </div>
                
                <h2 id="benefits" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-benefits-title">
                  {language === 'ar' ? 'فوائد أودو CRM للشركات السعودية' : 'Benefits of Odoo CRM for Saudi Businesses'}
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6 my-8">
                  <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-lg border border-green-200" data-testid="card-benefit-1">
                    <TrendingUp className="h-8 w-8 text-green-600 mb-3" />
                    <h3 className="font-black text-green-800 text-lg mb-3">
                      {language === 'ar' ? 'زيادة معدلات التحويل' : 'Increased Conversion Rates'}
                    </h3>
                    <p className="text-green-700 text-sm">
                      {language === 'ar'
                        ? 'تحسين معدلات تحويل العملاء المحتملين إلى عملاء فعليين من خلال المتابعة المنظمة والتحليل الدقيق.'
                        : 'Improve lead-to-customer conversion rates through organized follow-up and precise analytics.'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200" data-testid="card-benefit-2">
                    <BarChart3 className="h-8 w-8 text-blue-600 mb-3" />
                    <h3 className="font-black text-blue-800 text-lg mb-3">
                      {language === 'ar' ? 'رؤى مبنية على البيانات' : 'Data-Driven Insights'}
                    </h3>
                    <p className="text-blue-700 text-sm">
                      {language === 'ar'
                        ? 'اتخاذ قرارات مدروسة بناءً على تحليلات شاملة لسلوك العملاء وأداء المبيعات.'
                        : 'Make informed decisions based on comprehensive analytics of customer behavior and sales performance.'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border border-purple-200" data-testid="card-benefit-3">
                    <Users className="h-8 w-8 text-purple-600 mb-3" />
                    <h3 className="font-black text-purple-800 text-lg mb-3">
                      {language === 'ar' ? 'تحسين التعاون الجماعي' : 'Enhanced Team Collaboration'}
                    </h3>
                    <p className="text-purple-700 text-sm">
                      {language === 'ar'
                        ? 'تعزيز التعاون بين فرق المبيعات والتسويق من خلال منصة موحدة وشاملة.'
                        : 'Foster collaboration between sales and marketing teams through a unified, comprehensive platform.'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-lg border border-orange-200" data-testid="card-benefit-4">
                    <MessageSquare className="h-8 w-8 text-orange-600 mb-3" />
                    <h3 className="font-black text-orange-800 text-lg mb-3">
                      {language === 'ar' ? 'تحسين خدمة العملاء' : 'Improved Customer Service'}
                    </h3>
                    <p className="text-orange-700 text-sm">
                      {language === 'ar'
                        ? 'تقديم خدمة عملاء متميزة من خلال الوصول السريع لتاريخ العميل والتفاعلات السابقة.'
                        : 'Deliver exceptional customer service through quick access to customer history and previous interactions.'
                      }
                    </p>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-teal-500 to-green-600 text-white p-6 rounded-lg my-8" data-testid="card-saudi-benefits">
                  <h3 className="font-black text-xl mb-4">
                    {language === 'ar' ? 'مزايا خاصة للسوق السعودي' : 'Special Benefits for Saudi Market'}
                  </h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {language === 'ar'
                        ? 'دعم كامل للغة العربية في جميع التقارير والواجهات'
                        : 'Full Arabic language support in all reports and interfaces'
                      }
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {language === 'ar'
                        ? 'تكامل مع أنظمة الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك'
                        : 'Integration with ZATCA e-invoicing systems for compliance'
                      }
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {language === 'ar'
                        ? 'تخصيصات تتماشى مع الممارسات التجارية السعودية'
                        : 'Customizations aligned with Saudi business practices'
                      }
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {language === 'ar'
                        ? 'دعم فني محلي من شركاء أودو المعتمدين في المملكة'
                        : 'Local technical support from certified Odoo partners in the Kingdom'
                      }
                    </li>
                  </ul>
                </div>
                
                <h2 id="conclusion" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-conclusion-title">
                  {language === 'ar' ? 'الخاتمة' : 'Conclusion'}
                </h2>
                <p data-testid="text-conclusion-content">
                  {language === 'ar'
                    ? 'نظام أودو CRM يمثل حلاً شاملاً لإدارة علاقات العملاء للشركات السعودية التي تسعى لتحقيق نمو مستدام في المبيعات وتحسين رضا العملاء. من خلال ميزات متقدمة في تحليل العملاء المحتملين، إدارة خط أنابيب المبيعات، توقع الإيرادات، وإدارة الفرق، يمكن للشركات تحقيق تحسينات ملموسة في أدائها التجاري.'
                    : 'Odoo CRM represents a comprehensive customer relationship management solution for Saudi businesses seeking sustainable sales growth and improved customer satisfaction. Through advanced features in lead analytics, sales pipeline management, revenue forecasting, and team management, companies can achieve tangible improvements in their business performance.'
                  }
                </p>
                <p data-testid="text-conclusion-partnership">
                  {language === 'ar'
                    ? 'كشركاء أودو الفضيين المعتمدين، نحن ملتزمون بمساعدة الشركات السعودية في تطبيق وتخصيص نظام أودو CRM ليتماشى مع احتياجاتهم الفريدة ومتطلبات السوق المحلي، مع ضمان الحصول على أقصى عائد من الاستثمار في تقنيات إدارة علاقات العملاء.'
                    : 'As certified Odoo Silver Partners, we are committed to helping Saudi businesses implement and customize Odoo CRM to align with their unique needs and local market requirements, ensuring maximum return on investment in customer relationship management technology.'
                  }
                </p>
                
                {/* Call to Action */}
                <div className={`bg-gradient-to-r from-green-600 to-teal-600 text-white p-8 rounded-lg my-8 text-center ${language === 'ar' ? 'rtl' : ''}`} data-testid="card-cta">
                  <h3 className="font-black text-2xl mb-4" data-testid="text-cta-title">
                    {language === 'ar' ? 'هل أنت مستعد لتحويل مبيعاتك مع أودو CRM؟' : 'Ready to Transform Your Sales with Odoo CRM?'}
                  </h3>
                  <p className="mb-6 text-lg" data-testid="text-cta-description">
                    {language === 'ar'
                      ? 'احصل على استشارة مجانية من خبرائنا المعتمدين في أودو CRM'
                      : 'Get a free consultation from our certified Odoo CRM experts'
                    }
                  </p>
                  <div className={`flex gap-4 justify-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                      <Button className="bg-white text-green-600 hover:bg-gray-100 font-black" data-testid="button-contact">
                        {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                      </Button>
                    </Link>
                    <a href="https://wa.me/966536263303" target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" className="border-white text-white hover:bg-white hover:text-green-600 font-black" data-testid="button-whatsapp-cta">
                        {language === 'ar' ? 'واتساب' : 'WhatsApp'}
                      </Button>
                    </a>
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
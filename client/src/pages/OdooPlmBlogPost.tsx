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
  Settings,
  Package,
  FileText,
  BarChart3,
  Workflow
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// Import the PLM banner and screenshots
import plmBannerPath from "@assets/Complete Guide to Successful Odoo ERP Implementation in Saudi Arabia_1759083740184.png";
import plmOverviewPath from "@assets/Odoo PLM (Product Lifecycle Management) - PLM Overview_1759080147539.png";
import ecoTypesPath from "@assets/Odoo PLM (Product Lifecycle Management) - ECO (Engineering Change Order) Types_1759080147538.png";
import ecoStagesPath from "@assets/Odoo PLM (Product Lifecycle Management) - ECO (Engineering Change Order) Stages_1759080147542.png";
import productCatalogPath from "@assets/Odoo PLM (Product Lifecycle Management) - Product Catalog_1759080147540.png";
import workCentersPath from "@assets/Odoo PLM (Product Lifecycle Management) - Work Centers Configuration_1759080147540.png";
import bomPath from "@assets/Odoo PLM (Product Lifecycle Management) - Bill of Materials (BoM)_1759080147542.png";

export default function OdooPlmBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "دليل شامل لنظام أودو PLM (إدارة دورة حياة المنتج): تبسيط التطوير والتصنيع"
    : "Complete Guide to Odoo PLM (Product Lifecycle Management): Streamlining Development & Manufacturing";
  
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
          ? "دليل شامل لنظام أودو PLM (إدارة دورة حياة المنتج): تبسيط التطوير والتصنيع"
          : "Complete Guide to Odoo PLM (Product Lifecycle Management): Streamlining Development & Manufacturing"
        }
        description={language === 'ar'
          ? "اكتشف كيفية استخدام نظام أودو PLM لإدارة دورة حياة المنتج، أوامر التغيير الهندسية (ECO)، قوائم المواد (BOM)، ومراكز العمل. دليل شامل مع لقطات شاشة حقيقية."
          : "Discover how to use Odoo PLM for product lifecycle management, engineering change orders (ECO), bills of materials (BOM), and work centers. Comprehensive guide with real screenshots."
        }
        keywords={language === 'ar'
          ? [
              "أودو PLM المملكة العربية السعودية",
              "إدارة دورة حياة المنتج",
              "أوامر التغيير الهندسية ECO",
              "قوائم المواد BOM أودو",
              "مراكز العمل أودو",
              "تطوير المنتجات أودو",
              "إدارة التصنيع أودو",
              "شريك أودو الفضي السعودية"
            ]
          : [
              "Odoo PLM Saudi Arabia", 
              "Product Lifecycle Management", 
              "Engineering Change Orders ECO", 
              "Bill of Materials BOM Odoo", 
              "Odoo Work Centers", 
              "Product Development Odoo", 
              "Manufacturing Management Odoo", 
              "Odoo Silver Partner KSA"
            ]
        }
        ogType="article"
      />
      <main className={`pb-8 ${language === 'ar' ? 'rtl' : 'ltr'}`}>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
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
                  {language === 'ar' ? 'إدارة دورة حياة المنتج' : 'Product Lifecycle Management'}
                </span>
                <div className={`flex items-center text-white/80 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span data-testid="text-date">{language === 'ar' ? '28 سبتمبر 2025' : 'September 28, 2025'}</span>
                </div>
                <div className={`flex items-center text-white/80 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span data-testid="text-read-time">{language === 'ar' ? '12 دقيقة قراءة' : '12 min read'}</span>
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
                  ? 'دليل شامل لنظام أودو PLM (إدارة دورة حياة المنتج): تبسيط التطوير والتصنيع'
                  : 'Complete Guide to Odoo PLM (Product Lifecycle Management): Streamlining Development & Manufacturing'
                }
              </h1>
              
              <p className="text-xl mb-6 max-w-4xl" data-testid="text-description">
                {language === 'ar'
                  ? 'اكتشف كيفية استخدام نظام أودو PLM لإدارة دورة حياة المنتج، أوامر التغيير الهندسية (ECO)، قوائم المواد (BOM)، ومراكز العمل. دليل شامل مع لقطات شاشة حقيقية وتوضيحات عملية.'
                  : 'Discover how to use Odoo PLM for product lifecycle management, engineering change orders (ECO), bills of materials (BOM), and work centers. Comprehensive guide with real screenshots and practical explanations.'
                }
              </p>
            </div>
          </div>
        </section>
        
        {/* Banner Section */}
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <figure className="mb-8">
                <img 
                  src={plmBannerPath} 
                  alt={language === 'ar' 
                    ? 'دليل شامل لنظام أودو PLM (إدارة دورة حياة المنتج)'
                    : 'Complete Guide to Odoo PLM (Product Lifecycle Management)'
                  }
                  className="w-full h-auto rounded-lg shadow-lg"
                  data-testid="img-plm-banner"
                />
              </figure>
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
                        {language === 'ar' ? 'مقدمة لنظام أودو PLM' : 'Introduction to Odoo PLM'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#plm-overview" className="hover:text-primary transition-colors" data-testid="link-toc-overview">
                        {language === 'ar' ? 'نظرة عامة على لوحة تحكم PLM' : 'PLM Dashboard Overview'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#eco-management" className="hover:text-primary transition-colors" data-testid="link-toc-eco">
                        {language === 'ar' ? 'إدارة أوامر التغيير الهندسية (ECO)' : 'Engineering Change Orders (ECO) Management'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#product-catalog" className="hover:text-primary transition-colors" data-testid="link-toc-catalog">
                        {language === 'ar' ? 'كتالوج المنتجات وإدارة البيانات الرئيسية' : 'Product Catalog & Master Data Management'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#work-centers" className="hover:text-primary transition-colors" data-testid="link-toc-work-centers">
                        {language === 'ar' ? 'تكوين مراكز العمل' : 'Work Centers Configuration'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#bom-management" className="hover:text-primary transition-colors" data-testid="link-toc-bom">
                        {language === 'ar' ? 'إدارة قوائم المواد (BOM)' : 'Bill of Materials (BOM) Management'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#benefits" className="hover:text-primary transition-colors" data-testid="link-toc-benefits">
                        {language === 'ar' ? 'فوائد أودو PLM للشركات السعودية' : 'Benefits of Odoo PLM for Saudi Businesses'}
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
                  {language === 'ar' ? 'مقدمة لنظام أودو PLM' : 'Introduction to Odoo PLM'}
                </h2>
                <p data-testid="text-introduction-content">
                  {language === 'ar'
                    ? 'في عالم التصنيع والتطوير المعاصر، تواجه الشركات تحديات متزايدة في إدارة دورة حياة المنتجات من الفكرة الأولى وحتى التقاعد النهائي. نظام أودو PLM (إدارة دورة حياة المنتج) يقدم حلاً شاملاً يساعد الشركات على تبسيط عمليات تطوير المنتجات، إدارة التغييرات الهندسية، وتحسين التعاون بين الفرق المختلفة.'
                    : 'In today\'s manufacturing and development landscape, companies face increasing challenges in managing product lifecycles from initial concept to final retirement. Odoo PLM (Product Lifecycle Management) provides a comprehensive solution that helps businesses streamline product development processes, manage engineering changes, and enhance collaboration across different teams.'
                  }
                </p>
                <p data-testid="text-introduction-benefit">
                  {language === 'ar'
                    ? 'كشركاء أودو الفضيين المعتمدين في المملكة العربية السعودية، ساعدنا العديد من الشركات في تطبيق نظام أودو PLM لتحسين كفاءة التطوير وتقليل وقت وصول المنتجات للسوق. هذا الدليل يستعرض الميزات الرئيسية لنظام أودو PLM مع لقطات شاشة حقيقية وتوضيحات عملية.'
                    : 'As certified Odoo Silver Partners in Saudi Arabia, we have helped numerous companies implement Odoo PLM to improve development efficiency and reduce time-to-market. This guide showcases the key features of Odoo PLM with real screenshots and practical explanations.'
                  }
                </p>
                
                <h2 id="plm-overview" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-plm-overview-title">
                  {language === 'ar' ? 'نظرة عامة على لوحة تحكم PLM' : 'PLM Dashboard Overview'}
                </h2>
                
                {/* PLM Overview Image */}
                <figure className="my-8">
                  <img 
                    src={plmOverviewPath} 
                    alt={language === 'ar' 
                      ? 'لوحة تحكم أودو PLM - نظرة عامة على أوامر التغيير الهندسية'
                      : 'Odoo PLM Dashboard - Engineering Change Orders Overview'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-plm-overview"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-plm-overview-caption">
                    {language === 'ar'
                      ? 'لوحة تحكم أودو PLM تعرض أوامر التغيير الهندسية المختلفة'
                      : 'Odoo PLM Dashboard showing different Engineering Change Orders'
                    }
                  </figcaption>
                </figure>
                
                <p data-testid="text-plm-overview-content">
                  {language === 'ar'
                    ? 'لوحة تحكم أودو PLM تعرض نظرة شاملة على جميع أوامر التغيير الهندسية (ECO) الجارية في مؤسستك. كما يظهر في الصورة أعلاه، يمكنك رؤية مشاريع مختلفة مثل "New Product Introduction" و "BOM Updates" مع عدد التغييرات الهندسية المطلوبة لكل مشروع. هذا يساعد المدراء في الحصول على رؤية واضحة لحالة جميع المشاريع الجارية.'
                    : 'The Odoo PLM dashboard provides a comprehensive overview of all ongoing Engineering Change Orders (ECO) in your organization. As shown in the image above, you can see different projects like "New Product Introduction" and "BOM Updates" with the number of engineering changes required for each project. This helps managers get a clear view of the status of all ongoing projects.'
                  }
                </p>
                
                <div className={`bg-blue-50 border-l-4 border-blue-400 p-4 my-6 ${language === 'ar' ? 'border-r-4 border-l-0' : ''}`} data-testid="card-plm-tip">
                  <div className={`flex ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <div className={`flex-shrink-0 ${language === 'ar' ? 'mr-3' : 'ml-3'}`}>
                      <BarChart3 className="h-5 w-5 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-blue-800 mb-2">
                        {language === 'ar' ? 'نصيحة إدارية' : 'Management Tip'}
                      </h4>
                      <p className="text-sm text-blue-700">
                        {language === 'ar'
                          ? 'استخدم لوحة التحكم لمتابعة تقدم المشاريع بصريًا والتأكد من أن جميع أوامر التغيير الهندسية تسير وفق الجدولة المحددة.'
                          : 'Use the dashboard to visually track project progress and ensure all engineering change orders are progressing according to schedule.'
                        }
                      </p>
                    </div>
                  </div>
                </div>
                
                <h2 id="eco-management" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-eco-title">
                  {language === 'ar' ? 'إدارة أوامر التغيير الهندسية (ECO)' : 'Engineering Change Orders (ECO) Management'}
                </h2>
                
                <h3 className="font-black text-xl mb-4" data-testid="text-eco-types-title">
                  {language === 'ar' ? 'أنواع أوامر التغيير الهندسية' : 'ECO Types Configuration'}
                </h3>
                
                {/* ECO Types Image */}
                <figure className="my-8">
                  <img 
                    src={ecoTypesPath} 
                    alt={language === 'ar' 
                      ? 'أنواع أوامر التغيير الهندسية في أودو PLM'
                      : 'Engineering Change Order Types in Odoo PLM'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-eco-types"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-eco-types-caption">
                    {language === 'ar'
                      ? 'تكوين أنواع أوامر التغيير الهندسية المختلفة'
                      : 'Configuration of different Engineering Change Order types'
                    }
                  </figcaption>
                </figure>
                
                <p data-testid="text-eco-types-content">
                  {language === 'ar'
                    ? 'يتيح نظام أودو PLM تعريف أنواع مختلفة من أوامر التغيير الهندسية حسب احتياجات مؤسستك. في المثال المعروض، نرى نوعين رئيسيين: "New Product Introduction" لإدخال منتجات جديدة و "BOM Updates" لتحديث قوائم المواد. كل نوع يمكن تخصيصه بمراحل عمل مختلفة ومتطلبات موافقة محددة.'
                    : 'Odoo PLM allows you to define different types of Engineering Change Orders according to your organization\'s needs. In the example shown, we see two main types: "New Product Introduction" for introducing new products and "BOM Updates" for updating bills of materials. Each type can be customized with different workflow stages and specific approval requirements.'
                  }
                </p>
                
                <h3 className="font-black text-xl mb-4" data-testid="text-eco-stages-title">
                  {language === 'ar' ? 'مراحل سير العمل لأوامر التغيير الهندسية' : 'ECO Workflow Stages'}
                </h3>
                
                {/* ECO Stages Image */}
                <figure className="my-8">
                  <img 
                    src={ecoStagesPath} 
                    alt={language === 'ar' 
                      ? 'مراحل سير العمل لأوامر التغيير الهندسية'
                      : 'Engineering Change Order workflow stages'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-eco-stages"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-eco-stages-caption">
                    {language === 'ar'
                      ? 'تكوين مراحل سير العمل للتحكم في عملية الموافقة'
                      : 'Workflow stages configuration for approval process control'
                    }
                  </figcaption>
                </figure>
                
                <p data-testid="text-eco-stages-content">
                  {language === 'ar'
                    ? 'نظام مراحل سير العمل في أودو PLM يوفر تحكماً كاملاً في عملية الموافقة على التغييرات الهندسية. المراحل المعيارية تشمل:'
                    : 'The workflow stages system in Odoo PLM provides complete control over the engineering change approval process. Standard stages include:'
                  }
                </p>
                
                <ul className="list-disc ml-6 mb-6 space-y-2" data-testid="list-eco-stages">
                  <li><strong>{language === 'ar' ? 'جديد (New)' : 'New'}:</strong> {language === 'ar' ? 'المرحلة الأولى عندما يتم إنشاء طلب التغيير' : 'Initial stage when change request is created'}</li>
                  <li><strong>{language === 'ar' ? 'قيد التقدم (In Progress)' : 'In Progress'}:</strong> {language === 'ar' ? 'مرحلة العمل على التغيير والتطوير' : 'Active development and change implementation stage'}</li>
                  <li><strong>{language === 'ar' ? 'مصدق (Validated)' : 'Validated'}:</strong> {language === 'ar' ? 'مرحلة التصديق والمراجعة النهائية' : 'Final validation and review stage'}</li>
                  <li><strong>{language === 'ar' ? 'فعال (Effective)' : 'Effective'}:</strong> {language === 'ar' ? 'تطبيق التغيير على البيئة الإنتاجية' : 'Change implementation in production environment'}</li>
                </ul>
                
                <h2 id="product-catalog" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-catalog-title">
                  {language === 'ar' ? 'كتالوج المنتجات وإدارة البيانات الرئيسية' : 'Product Catalog & Master Data Management'}
                </h2>
                
                {/* Product Catalog Image */}
                <figure className="my-8">
                  <img 
                    src={productCatalogPath} 
                    alt={language === 'ar' 
                      ? 'كتالوج المنتجات في أودو PLM'
                      : 'Product Catalog in Odoo PLM'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-catalog"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-catalog-caption">
                    {language === 'ar'
                      ? 'كتالوج المنتجات الشامل مع الصور والأسعار والكميات'
                      : 'Comprehensive product catalog with images, prices, and quantities'
                    }
                  </figcaption>
                </figure>
                
                <p data-testid="text-catalog-content">
                  {language === 'ar'
                    ? 'كتالوج المنتجات في أودو PLM يوفر عرضاً شاملاً لجميع المنتجات في مؤسستك مع إمكانية عرض الصور، الأسعار، والكميات المتاحة. كما يظهر في الصورة، يمكن تصنيف المنتجات حسب الفئات المختلفة مثل الأطعمة، الملابس، والأثاث، مما يسهل عملية البحث والإدارة.'
                    : 'The product catalog in Odoo PLM provides a comprehensive view of all products in your organization with the ability to display images, prices, and available quantities. As shown in the image, products can be categorized by different types such as food, clothing, and furniture, making search and management easier.'
                  }
                </p>
                
                <h3 className="font-black text-xl mb-4" data-testid="text-catalog-features-title">
                  {language === 'ar' ? 'ميزات كتالوج المنتجات' : 'Product Catalog Features'}
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6 my-6">
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200" data-testid="card-catalog-feature-1">
                    <Package className="h-8 w-8 text-green-600 mb-2" />
                    <h4 className="font-black text-green-800 mb-2">
                      {language === 'ar' ? 'إدارة المخزون المتكاملة' : 'Integrated Inventory Management'}
                    </h4>
                    <p className="text-sm text-green-700">
                      {language === 'ar'
                        ? 'ربط مباشر مع نظام إدارة المخزون لمتابعة الكميات المتاحة والحد الأدنى للمخزون.'
                        : 'Direct integration with inventory management system to track available quantities and minimum stock levels.'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-purple-50 p-4 rounded-lg border border-purple-200" data-testid="card-catalog-feature-2">
                    <FileText className="h-8 w-8 text-purple-600 mb-2" />
                    <h4 className="font-black text-purple-800 mb-2">
                      {language === 'ar' ? 'وثائق المنتج المرفقة' : 'Attached Product Documents'}
                    </h4>
                    <p className="text-sm text-purple-700">
                      {language === 'ar'
                        ? 'إمكانية ربط المواصفات الفنية، أدلة المستخدم، وشهادات الجودة بكل منتج.'
                        : 'Ability to attach technical specifications, user manuals, and quality certificates to each product.'
                      }
                    </p>
                  </div>
                </div>
                
                <h2 id="work-centers" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-work-centers-title">
                  {language === 'ar' ? 'تكوين مراكز العمل' : 'Work Centers Configuration'}
                </h2>
                
                {/* Work Centers Image */}
                <figure className="my-8">
                  <img 
                    src={workCentersPath} 
                    alt={language === 'ar' 
                      ? 'تكوين مراكز العمل في أودو PLM'
                      : 'Work Centers Configuration in Odoo PLM'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-work-centers"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-work-centers-caption">
                    {language === 'ar'
                      ? 'تكوين مراكز العمل مع التكاليف والطاقة الإنتاجية'
                      : 'Work centers configuration with costs and production capacity'
                    }
                  </figcaption>
                </figure>
                
                <p data-testid="text-work-centers-content">
                  {language === 'ar'
                    ? 'تكوين مراكز العمل يتيح لك تحديد الموارد الإنتاجية المختلفة في مصنعك مع معايير التكلفة والطاقة الإنتاجية. في المثال المعروض، نرى مراكز عمل مختلفة مثل "Assembly 1" و "Drill 1" مع تكلفة الساعة، الطاقة الإنتاجية، والكفاءة المتوقعة لكل مركز.'
                    : 'Work centers configuration allows you to define different production resources in your factory with cost and capacity parameters. In the shown example, we see different work centers like "Assembly 1" and "Drill 1" with hourly cost, production capacity, and expected efficiency for each center.'
                  }
                </p>
                
                <div className="bg-gray-50 p-6 rounded-lg my-6" data-testid="card-work-centers-metrics">
                  <h4 className="font-black text-lg mb-3">
                    {language === 'ar' ? 'معايير مراكز العمل الرئيسية' : 'Key Work Center Metrics'}
                  </h4>
                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <strong>{language === 'ar' ? 'التكلفة بالساعة' : 'Cost per Hour'}:</strong>
                      <p className="text-gray-600">{language === 'ar' ? 'تحديد تكلفة تشغيل المركز بالساعة' : 'Define operational cost per hour'}</p>
                    </div>
                    <div>
                      <strong>{language === 'ar' ? 'الطاقة الإنتاجية' : 'Capacity'}:</strong>
                      <p className="text-gray-600">{language === 'ar' ? 'عدد الوحدات المنتجة بالساعة' : 'Number of units produced per hour'}</p>
                    </div>
                    <div>
                      <strong>{language === 'ar' ? 'الكفاءة' : 'Efficiency'}:</strong>
                      <p className="text-gray-600">{language === 'ar' ? 'نسبة الكفاءة المتوقعة للمركز' : 'Expected efficiency percentage'}</p>
                    </div>
                  </div>
                </div>
                
                <h2 id="bom-management" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-bom-title">
                  {language === 'ar' ? 'إدارة قوائم المواد (BOM)' : 'Bill of Materials (BOM) Management'}
                </h2>
                
                {/* BOM Image */}
                <figure className="my-8">
                  <img 
                    src={bomPath} 
                    alt={language === 'ar' 
                      ? 'إدارة قوائم المواد في أودو PLM'
                      : 'Bill of Materials Management in Odoo PLM'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-bom"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-bom-caption">
                    {language === 'ar'
                      ? 'قوائم المواد الشاملة مع أنواع التصنيع المختلفة'
                      : 'Comprehensive Bill of Materials with different manufacturing types'
                    }
                  </figcaption>
                </figure>
                
                <p data-testid="text-bom-content">
                  {language === 'ar'
                    ? 'إدارة قوائم المواد (BOM) في أودو PLM توفر رؤية شاملة لجميع المكونات المطلوبة لتصنيع كل منتج. كما يظهر في الصورة، يمكن تعريف قوائم مواد مختلفة لنفس المنتج حسب طريقة التصنيع (Manufacture this product) أو نوع الطلب (Kit, Subcontracting). هذا يتيح مرونة كبيرة في إدارة العمليات الإنتاجية.'
                    : 'Bill of Materials (BOM) management in Odoo PLM provides a comprehensive view of all components required to manufacture each product. As shown in the image, different BOMs can be defined for the same product based on manufacturing method (Manufacture this product) or order type (Kit, Subcontracting). This allows great flexibility in managing production operations.'
                  }
                </p>
                
                <h3 className="font-black text-xl mb-4" data-testid="text-bom-types-title">
                  {language === 'ar' ? 'أنواع قوائم المواد' : 'BOM Types'}
                </h3>
                
                <div className="space-y-4 my-6" data-testid="list-bom-types">
                  <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                    <h4 className="font-black text-blue-800 mb-2">{language === 'ar' ? 'تصنيع المنتج (Manufacture this product)' : 'Manufacture this product'}</h4>
                    <p className="text-sm text-blue-700">
                      {language === 'ar'
                        ? 'قائمة المواد للمنتجات التي يتم تصنيعها داخلياً مع تحديد المكونات والعمليات المطلوبة.'
                        : 'BOM for products manufactured internally with specified components and required operations.'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
                    <h4 className="font-black text-green-800 mb-2">{language === 'ar' ? 'المجموعة (Kit)' : 'Kit'}</h4>
                    <p className="text-sm text-green-700">
                      {language === 'ar'
                        ? 'قائمة مواد للمنتجات التي يتم تجميعها من مكونات جاهزة دون عمليات تصنيع معقدة.'
                        : 'BOM for products assembled from ready components without complex manufacturing operations.'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-400">
                    <h4 className="font-black text-orange-800 mb-2">{language === 'ar' ? 'المقاولة الفرعية (Subcontracting)' : 'Subcontracting'}</h4>
                    <p className="text-sm text-orange-700">
                      {language === 'ar'
                        ? 'قائمة مواد للمنتجات التي يتم تصنيع جزء منها لدى مقاولين خارجيين.'
                        : 'BOM for products where part of manufacturing is done by external contractors.'
                      }
                    </p>
                  </div>
                </div>
                
                <h2 id="benefits" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-benefits-title">
                  {language === 'ar' ? 'فوائد أودو PLM للشركات السعودية' : 'Benefits of Odoo PLM for Saudi Businesses'}
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6 my-8">
                  <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-6 rounded-lg border border-teal-200" data-testid="card-benefit-1">
                    <Workflow className="h-8 w-8 text-teal-600 mb-3" />
                    <h3 className="font-black text-teal-800 text-lg mb-3">
                      {language === 'ar' ? 'تبسيط عمليات التطوير' : 'Streamlined Development Processes'}
                    </h3>
                    <p className="text-teal-700 text-sm">
                      {language === 'ar'
                        ? 'تقليل وقت تطوير المنتجات من خلال سير عمل منظم وإدارة فعالة لأوامر التغيير الهندسية.'
                        : 'Reduce product development time through organized workflows and effective management of engineering change orders.'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border border-purple-200" data-testid="card-benefit-2">
                    <Settings className="h-8 w-8 text-purple-600 mb-3" />
                    <h3 className="font-black text-purple-800 text-lg mb-3">
                      {language === 'ar' ? 'تحسين الجودة والامتثال' : 'Enhanced Quality & Compliance'}
                    </h3>
                    <p className="text-purple-700 text-sm">
                      {language === 'ar'
                        ? 'ضمان الامتثال للمعايير السعودية والدولية من خلال توثيق شامل وسير عمل للموافقات.'
                        : 'Ensure compliance with Saudi and international standards through comprehensive documentation and approval workflows.'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200" data-testid="card-benefit-3">
                    <BarChart3 className="h-8 w-8 text-blue-600 mb-3" />
                    <h3 className="font-black text-blue-800 text-lg mb-3">
                      {language === 'ar' ? 'تحليل التكاليف الدقيق' : 'Accurate Cost Analysis'}
                    </h3>
                    <p className="text-blue-700 text-sm">
                      {language === 'ar'
                        ? 'حساب دقيق لتكاليف التطوير والإنتاج من خلال تتبع تكاليف مراكز العمل والمواد المستخدمة.'
                        : 'Precise calculation of development and production costs through tracking work center costs and materials used.'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg border border-green-200" data-testid="card-benefit-4">
                    <ArrowRight className="h-8 w-8 text-green-600 mb-3" />
                    <h3 className="font-black text-green-800 text-lg mb-3">
                      {language === 'ar' ? 'تسريع وقت الوصول للسوق' : 'Faster Time-to-Market'}
                    </h3>
                    <p className="text-green-700 text-sm">
                      {language === 'ar'
                        ? 'تسريع عمليات طرح المنتجات الجديدة من خلال إدارة فعالة للمشاريع وتنسيق أفضل بين الفرق.'
                        : 'Accelerate new product launches through effective project management and better team coordination.'
                      }
                    </p>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white p-6 rounded-lg my-8" data-testid="card-saudi-specific">
                  <h3 className="font-black text-xl mb-4">
                    {language === 'ar' ? 'مزايا خاصة للشركات السعودية' : 'Special Benefits for Saudi Companies'}
                  </h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {language === 'ar'
                        ? 'دعم كامل للغة العربية في جميع الوثائق والتقارير'
                        : 'Full Arabic language support in all documents and reports'
                      }
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {language === 'ar'
                        ? 'التكامل مع أنظمة هيئة الزكاة والضريبة والجمارك (ZATCA)'
                        : 'Integration with ZATCA (Zakat, Tax and Customs Authority) systems'
                      }
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {language === 'ar'
                        ? 'دعم فني محلي من شركاء أودو الفضيين المعتمدين'
                        : 'Local technical support from certified Odoo Silver Partners'
                      }
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {language === 'ar'
                        ? 'تخصيصات تتماشى مع متطلبات السوق السعودي'
                        : 'Customizations aligned with Saudi market requirements'
                      }
                    </li>
                  </ul>
                </div>
                
                <h2 id="conclusion" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-conclusion-title">
                  {language === 'ar' ? 'الخاتمة' : 'Conclusion'}
                </h2>
                <p data-testid="text-conclusion-content">
                  {language === 'ar'
                    ? 'نظام أودو PLM يقدم حلاً شاملاً لإدارة دورة حياة المنتجات للشركات السعودية التي تسعى لتحسين كفاءة التطوير وتقليل التكاليف. من خلال الميزات المتقدمة لإدارة أوامر التغيير الهندسية، كتالوج المنتجات، مراكز العمل، وقوائم المواد، يمكن للشركات تحقيق تحسينات كبيرة في عملياتها الإنتاجية.'
                    : 'Odoo PLM provides a comprehensive solution for product lifecycle management for Saudi companies seeking to improve development efficiency and reduce costs. Through advanced features for engineering change order management, product catalog, work centers, and bill of materials, companies can achieve significant improvements in their production operations.'
                  }
                </p>
                <p data-testid="text-conclusion-partnership">
                  {language === 'ar'
                    ? 'كشركاء أودو الفضيين المعتمدين، نحن مستعدون لمساعدتك في تطبيق نظام أودو PLM في مؤسستك وتخصيصه ليتماشى مع احتياجاتك المحددة ومتطلبات السوق السعودي.'
                    : 'As certified Odoo Silver Partners, we are ready to help you implement Odoo PLM in your organization and customize it to align with your specific needs and Saudi market requirements.'
                  }
                </p>
                
                {/* Call to Action */}
                <div className={`bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-lg my-8 text-center ${language === 'ar' ? 'rtl' : ''}`} data-testid="card-cta">
                  <h3 className="font-black text-2xl mb-4" data-testid="text-cta-title">
                    {language === 'ar' ? 'هل أنت مستعد لتطبيق أودو PLM؟' : 'Ready to Implement Odoo PLM?'}
                  </h3>
                  <p className="mb-6 text-lg" data-testid="text-cta-description">
                    {language === 'ar'
                      ? 'تواصل معنا للحصول على استشارة مجانية وتقييم احتياجاتك'
                      : 'Contact us for a free consultation and needs assessment'
                    }
                  </p>
                  <div className={`flex gap-4 justify-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                      <Button className="bg-white text-blue-600 hover:bg-gray-100 font-black" data-testid="button-contact">
                        {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                      </Button>
                    </Link>
                    <a href="https://wa.me/966536263303" target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 font-black" data-testid="button-whatsapp-cta">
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
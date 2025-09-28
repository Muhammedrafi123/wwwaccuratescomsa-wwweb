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
  Car,
  Wrench,
  DollarSign,
  TrendingUp,
  Settings,
  BarChart3,
  Users,
  Gauge
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// Import the Fleet Management screenshots
import contractDetailsPath from "@assets/Odoo Fleet Management - Vehicle Contract Details_1759081378720.png";
import contractsOverviewPath from "@assets/Odoo Fleet Management - Vehicle Contracts Overview_1759081378722.png";
import manufacturersOverviewPath from "@assets/Odoo Fleet Management - Vehicle Manufacturers Overview_1759081378723.png";
import servicesMaintenancePath from "@assets/Odoo Fleet Management - Vehicle Services & Maintenance_1759081378724.png";
import vehiclesOverviewPath from "@assets/Odoo Fleet Management - Vehicles Overview_1759081378727.png";
import costAnalysisReportPath from "@assets/Odoo Fleet Management - Cost Analysis Report_1759081378729.png";
import odometerReadingsPath from "@assets/Odoo Fleet Management - Odometer Readings_1759081378729.png";

export default function OdooFleetBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "دليل شامل لنظام أودو إدارة الأسطول: تحسين عمليات النقل وإدارة المركبات"
    : "Complete Guide to Odoo Fleet Management: Optimizing Transportation Operations & Vehicle Management";
  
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
          ? "دليل شامل لنظام أودو إدارة الأسطول: تحسين عمليات النقل وإدارة المركبات"
          : "Complete Guide to Odoo Fleet Management: Optimizing Transportation Operations & Vehicle Management"
        }
        description={language === 'ar'
          ? "اكتشف كيفية استخدام نظام أودو إدارة الأسطول لتتبع المركبات، إدارة العقود، صيانة الأسطول، وتحليل التكاليف. دليل شامل مع لقطات شاشة حقيقية."
          : "Discover how to use Odoo Fleet Management for vehicle tracking, contract management, fleet maintenance, and cost analysis. Comprehensive guide with real screenshots and practical insights."
        }
        keywords={language === 'ar'
          ? [
              "أودو إدارة الأسطول المملكة العربية السعودية",
              "إدارة المركبات والنقل",
              "تتبع الصيانة والعقود",
              "تحليل تكاليف الأسطول",
              "إدارة السائقين والمركبات",
              "شريك أودو الفضي السعودية",
              "نظام إدارة الأسطول"
            ]
          : [
              "Odoo Fleet Management Saudi Arabia", 
              "Vehicle Transportation Management", 
              "Fleet Maintenance Tracking", 
              "Fleet Cost Analysis", 
              "Driver Vehicle Management", 
              "Odoo Silver Partner KSA", 
              "Fleet Management System"
            ]
        }
        ogType="article"
      />
      <main className={`pb-8 ${language === 'ar' ? 'rtl' : 'ltr'}`}>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-20">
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
                  {language === 'ar' ? 'إدارة الأسطول' : 'Fleet Management'}
                </span>
                <div className={`flex items-center text-white/80 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span data-testid="text-date">{language === 'ar' ? '28 سبتمبر 2025' : 'September 28, 2025'}</span>
                </div>
                <div className={`flex items-center text-white/80 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span data-testid="text-read-time">{language === 'ar' ? '15 دقيقة قراءة' : '15 min read'}</span>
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
                  ? 'دليل شامل لنظام أودو إدارة الأسطول: تحسين عمليات النقل وإدارة المركبات'
                  : 'Complete Guide to Odoo Fleet Management: Optimizing Transportation Operations & Vehicle Management'
                }
              </h1>
              
              <p className="text-xl mb-6 max-w-4xl" data-testid="text-description">
                {language === 'ar'
                  ? 'اكتشف كيفية استخدام نظام أودو إدارة الأسطول لتتبع المركبات، إدارة العقود، صيانة الأسطول، تحليل التكاليف، وإدارة السائقين. دليل شامل مع لقطات شاشة حقيقية وتوضيحات عملية لتحسين كفاءة أسطولك.'
                  : 'Discover how to use Odoo Fleet Management for vehicle tracking, contract management, fleet maintenance, cost analysis, and driver management. Comprehensive guide with real screenshots and practical insights to optimize your fleet efficiency.'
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
                        {language === 'ar' ? 'مقدمة لنظام أودو إدارة الأسطول' : 'Introduction to Odoo Fleet Management'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#vehicle-management" className="hover:text-primary transition-colors" data-testid="link-toc-vehicles">
                        {language === 'ar' ? 'إدارة المركبات والتتبع' : 'Vehicle Management & Tracking'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#contracts-management" className="hover:text-primary transition-colors" data-testid="link-toc-contracts">
                        {language === 'ar' ? 'إدارة العقود والتأجير' : 'Contract & Leasing Management'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#maintenance-tracking" className="hover:text-primary transition-colors" data-testid="link-toc-maintenance">
                        {language === 'ar' ? 'تتبع الصيانة والخدمات' : 'Maintenance & Service Tracking'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#cost-analysis" className="hover:text-primary transition-colors" data-testid="link-toc-cost">
                        {language === 'ar' ? 'تحليل التكاليف والتقارير' : 'Cost Analysis & Reporting'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#manufacturers" className="hover:text-primary transition-colors" data-testid="link-toc-manufacturers">
                        {language === 'ar' ? 'إدارة الشركات المصنعة والنماذج' : 'Manufacturer & Model Management'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#benefits" className="hover:text-primary transition-colors" data-testid="link-toc-benefits">
                        {language === 'ar' ? 'فوائد أودو إدارة الأسطول للشركات السعودية' : 'Benefits of Odoo Fleet Management for Saudi Businesses'}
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
                <h2 id="introduction" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-introduction-title">
                  {language === 'ar' ? 'مقدمة لنظام أودو إدارة الأسطول' : 'Introduction to Odoo Fleet Management'}
                </h2>
                <p data-testid="text-introduction-content">
                  {language === 'ar'
                    ? 'في عالم الأعمال اليوم، تعتمد العديد من الشركات على أساطيل المركبات لتسيير عملياتها اليومية. من شركات النقل والخدمات اللوجستية إلى الشركات التي تملك مركبات للموظفين والعمليات الميدانية، فإن إدارة الأسطول بكفاءة أمر بالغ الأهمية. نظام أودو إدارة الأسطول يوفر حلاً شاملاً لتتبع المركبات، إدارة العقود، جدولة الصيانة، وتحليل التكاليف.'
                    : 'In today\'s business world, many companies rely on vehicle fleets to run their daily operations. From transportation and logistics companies to businesses that own vehicles for employees and field operations, efficient fleet management is crucial. Odoo Fleet Management provides a comprehensive solution for vehicle tracking, contract management, maintenance scheduling, and cost analysis.'
                  }
                </p>
                <p data-testid="text-introduction-benefit">
                  {language === 'ar'
                    ? 'كشركاء أودو الفضيين المعتمدين في المملكة العربية السعودية، ساعدنا العديد من الشركات في تطبيق نظام أودو إدارة الأسطول لتحقيق وفورات كبيرة في التكاليف وتحسين كفاءة العمليات. هذا الدليل الشامل يستعرض جميع ميزات أودو إدارة الأسطول مع أمثلة عملية ولقطات شاشة حقيقية.'
                    : 'As certified Odoo Silver Partners in Saudi Arabia, we have helped numerous companies implement Odoo Fleet Management to achieve significant cost savings and improved operational efficiency. This comprehensive guide showcases all Odoo Fleet Management features with practical examples and real screenshots.'
                  }
                </p>
                
                <h2 id="vehicle-management" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-vehicle-title">
                  {language === 'ar' ? 'إدارة المركبات والتتبع' : 'Vehicle Management & Tracking'}
                </h2>
                
                {/* Vehicles Overview Image */}
                <figure className="my-8">
                  <img 
                    src={vehiclesOverviewPath} 
                    alt={language === 'ar' 
                      ? 'نظرة عامة على المركبات - عرض كانبان'
                      : 'Vehicles Overview - Kanban View'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-vehicles-overview"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-vehicles-caption">
                    {language === 'ar'
                      ? 'عرض كانبان للمركبات يعرض مراحل دورة حياة المركبات من الطلب إلى التشغيل'
                      : 'Kanban view of vehicles showing the vehicle lifecycle from request to operation'
                    }
                  </figcaption>
                </figure>
                
                <p data-testid="text-vehicle-content">
                  {language === 'ar'
                    ? 'نظام إدارة المركبات في أودو يوفر عرضاً شاملاً لجميع مراحل دورة حياة المركبة. كما يظهر في الصورة، يمكن تتبع المركبات من خلال مراحل مختلفة: "New Request" للطلبات الجديدة، "To Order" للمركبات المطلوب طلبها، "Ordered" للمركبات المطلوبة، "Registered" للمركبات المسجلة، و"Downgraded" للمركبات المستبعدة. كل مركبة تعرض مع تفاصيل شاملة تشمل النوع، السائق المخصص، والعقود المرتبطة.'
                    : 'The vehicle management system in Odoo provides a comprehensive view of all vehicle lifecycle stages. As shown in the image, vehicles can be tracked through different phases: "New Request" for new requests, "To Order" for vehicles to be ordered, "Ordered" for ordered vehicles, "Registered" for registered vehicles, and "Downgraded" for retired vehicles. Each vehicle displays comprehensive details including type, assigned driver, and associated contracts.'
                  }
                </p>
                
                <div className="grid md:grid-cols-2 gap-6 my-6">
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200" data-testid="card-vehicle-feature-1">
                    <Car className="h-8 w-8 text-blue-600 mb-2" />
                    <h4 className="font-black text-blue-800 mb-2">
                      {language === 'ar' ? 'تتبع شامل للمركبات' : 'Comprehensive Vehicle Tracking'}
                    </h4>
                    <p className="text-sm text-blue-700">
                      {language === 'ar'
                        ? 'تتبع تفصيلي لجميع معلومات المركبات من النوع والموديل إلى السائق والحالة الحالية.'
                        : 'Detailed tracking of all vehicle information from type and model to driver and current status.'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200" data-testid="card-vehicle-feature-2">
                    <Users className="h-8 w-8 text-green-600 mb-2" />
                    <h4 className="font-black text-green-800 mb-2">
                      {language === 'ar' ? 'إدارة السائقين' : 'Driver Management'}
                    </h4>
                    <p className="text-sm text-green-700">
                      {language === 'ar'
                        ? 'ربط المركبات بالسائقين المخصصين وتتبع المسؤوليات والأنشطة.'
                        : 'Assign vehicles to designated drivers and track responsibilities and activities.'
                      }
                    </p>
                  </div>
                </div>
                
                <h2 id="contracts-management" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-contracts-title">
                  {language === 'ar' ? 'إدارة العقود والتأجير' : 'Contract & Leasing Management'}
                </h2>
                
                {/* Contracts Overview Image */}
                <figure className="my-8">
                  <img 
                    src={contractsOverviewPath} 
                    alt={language === 'ar' 
                      ? 'نظرة عامة على عقود المركبات'
                      : 'Vehicle Contracts Overview'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-contracts-overview"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-contracts-caption">
                    {language === 'ar'
                      ? 'عرض قائمة شامل لعقود المركبات مع تفاصيل التكاليف والتواريخ'
                      : 'Comprehensive list view of vehicle contracts with cost details and dates'
                    }
                  </figcaption>
                </figure>
                
                <p data-testid="text-contracts-content">
                  {language === 'ar'
                    ? 'نظام إدارة العقود في أودو يوفر تتبعاً شاملاً لجميع عقود المركبات سواء كانت للتأجير أو الشراء. يمكن رؤية تفاصيل كل عقد تشمل تاريخ البدء والانتهاء، المركبة المرتبطة، المورد، السائق، والتكاليف المتكررة. هذا يساعد في التخطيط المالي وضمان عدم انتهاء العقود دون تجديد.'
                    : 'The contract management system in Odoo provides comprehensive tracking of all vehicle contracts whether for leasing or purchase. You can see details of each contract including start and end dates, associated vehicle, vendor, driver, and recurring costs. This helps with financial planning and ensuring contracts don\'t expire without renewal.'
                  }
                </p>
                
                {/* Contract Details Image */}
                <figure className="my-8">
                  <img 
                    src={contractDetailsPath} 
                    alt={language === 'ar' 
                      ? 'تفاصيل عقد المركبة'
                      : 'Vehicle Contract Details'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-contract-details"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-contract-details-caption">
                    {language === 'ar'
                      ? 'تفاصيل شاملة لعقد التأجير مع معلومات الأنشطة والتكاليف'
                      : 'Comprehensive lease contract details with activities and cost information'
                    }
                  </figcaption>
                </figure>
                
                <h3 className="font-black text-xl mb-4" data-testid="text-contracts-features-title">
                  {language === 'ar' ? 'ميزات إدارة العقود' : 'Contract Management Features'}
                </h3>
                
                <div className="space-y-4 my-6" data-testid="list-contracts-features">
                  <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-400">
                    <h4 className="font-black text-purple-800 mb-2">{language === 'ar' ? 'تتبع تلقائي للتجديد' : 'Automatic Renewal Tracking'}</h4>
                    <p className="text-sm text-purple-700">
                      {language === 'ar'
                        ? 'تنبيهات تلقائية قبل انتهاء العقود لضمان التجديد في الوقت المناسب وتجنب التعطيل.'
                        : 'Automatic alerts before contract expiration to ensure timely renewal and avoid disruption.'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-teal-50 p-4 rounded-lg border-l-4 border-teal-400">
                    <h4 className="font-black text-teal-800 mb-2">{language === 'ar' ? 'إدارة التكاليف المتكررة' : 'Recurring Cost Management'}</h4>
                    <p className="text-sm text-teal-700">
                      {language === 'ar'
                        ? 'تتبع التكاليف المتكررة مثل الإيجار الشهري، التأمين، والرسوم الحكومية بطريقة منظمة.'
                        : 'Track recurring costs like monthly rent, insurance, and government fees in an organized manner.'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-400">
                    <h4 className="font-black text-orange-800 mb-2">{language === 'ar' ? 'تتبع الأنشطة المخططة' : 'Planned Activity Tracking'}</h4>
                    <p className="text-sm text-orange-700">
                      {language === 'ar'
                        ? 'إدارة الأنشطة المخططة والمهام المرتبطة بكل عقد مع تنبيهات المواعيد النهائية.'
                        : 'Manage planned activities and tasks related to each contract with deadline reminders.'
                      }
                    </p>
                  </div>
                </div>
                
                <h2 id="maintenance-tracking" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-maintenance-title">
                  {language === 'ar' ? 'تتبع الصيانة والخدمات' : 'Maintenance & Service Tracking'}
                </h2>
                
                {/* Services Maintenance Image */}
                <figure className="my-8">
                  <img 
                    src={servicesMaintenancePath} 
                    alt={language === 'ar' 
                      ? 'خدمات وصيانة المركبات'
                      : 'Vehicle Services & Maintenance'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-services-maintenance"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-maintenance-caption">
                    {language === 'ar'
                      ? 'سجل شامل لخدمات وصيانة المركبات مع تفاصيل التكاليف والحالة'
                      : 'Comprehensive log of vehicle services and maintenance with cost details and status'
                    }
                  </figcaption>
                </figure>
                
                <p data-testid="text-maintenance-content">
                  {language === 'ar'
                    ? 'نظام تتبع الصيانة في أودو يوفر سجلاً مفصلاً لجميع أعمال الصيانة والإصلاح التي تتم على المركبات. يمكن تتبع كل خدمة مع تفاصيل التاريخ، نوع الخدمة، المركبة، السائق، المورد، والتكلفة. هذا يساعد في التخطيط للصيانة الوقائية وتتبع تكاليف التشغيل لكل مركبة.'
                    : 'The maintenance tracking system in Odoo provides a detailed record of all maintenance and repair work performed on vehicles. Each service can be tracked with details of date, service type, vehicle, driver, vendor, and cost. This helps with preventive maintenance planning and tracking operating costs for each vehicle.'
                  }
                </p>
                
                <div className="bg-gradient-to-r from-blue-500 to-teal-600 text-white p-6 rounded-lg my-6" data-testid="card-maintenance-benefits">
                  <h4 className="font-black text-lg mb-3">
                    {language === 'ar' ? 'مزايا تتبع الصيانة' : 'Maintenance Tracking Advantages'}
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {language === 'ar'
                        ? 'جدولة الصيانة الوقائية لتجنب الأعطال المفاجئة'
                        : 'Schedule preventive maintenance to avoid unexpected breakdowns'
                      }
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {language === 'ar'
                        ? 'تتبع تكاليف الصيانة لكل مركبة ومقارنة الأداء'
                        : 'Track maintenance costs per vehicle and compare performance'
                      }
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {language === 'ar'
                        ? 'إدارة علاقات الموردين ومقارنة أسعار الخدمات'
                        : 'Manage vendor relationships and compare service prices'
                      }
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {language === 'ar'
                        ? 'تحسين دورة حياة المركبات وقرارات الاستبدال'
                        : 'Optimize vehicle lifecycle and replacement decisions'
                      }
                    </li>
                  </ul>
                </div>
                
                <h2 id="cost-analysis" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-cost-title">
                  {language === 'ar' ? 'تحليل التكاليف والتقارير' : 'Cost Analysis & Reporting'}
                </h2>
                
                {/* Cost Analysis Image */}
                <figure className="my-8">
                  <img 
                    src={costAnalysisReportPath} 
                    alt={language === 'ar' 
                      ? 'تقرير تحليل التكاليف'
                      : 'Cost Analysis Report'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-cost-analysis"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-cost-caption">
                    {language === 'ar'
                      ? 'تقرير تحليل التكاليف يعرض الإنفاق الشهري على الأسطول'
                      : 'Cost analysis report showing monthly fleet spending'
                    }
                  </figcaption>
                </figure>
                
                <p data-testid="text-cost-content">
                  {language === 'ar'
                    ? 'ميزة تحليل التكاليف في أودو توفر رؤى شاملة للإنفاق على الأسطول عبر فترات زمنية مختلفة. يمكن تتبع التكاليف حسب الشهر، المركبة، أو نوع الخدمة. هذا التحليل يساعد في اتخاذ قرارات مدروسة حول الميزانية، تحسين العمليات، وتحديد الفرص للوفورات في التكاليف.'
                    : 'The cost analysis feature in Odoo provides comprehensive insights into fleet spending across different time periods. Costs can be tracked by month, vehicle, or service type. This analysis helps make informed decisions about budgeting, optimizing operations, and identifying opportunities for cost savings.'
                  }
                </p>
                
                {/* Odometer Readings Image */}
                <figure className="my-8">
                  <img 
                    src={odometerReadingsPath} 
                    alt={language === 'ar' 
                      ? 'قراءات عداد المسافات'
                      : 'Odometer Readings'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-odometer-readings"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-odometer-caption">
                    {language === 'ar'
                      ? 'تتبع قراءات عداد المسافات لمراقبة استخدام المركبات'
                      : 'Odometer readings tracking for vehicle usage monitoring'
                    }
                  </figcaption>
                </figure>
                
                <h3 className="font-black text-xl mb-4" data-testid="text-reporting-features-title">
                  {language === 'ar' ? 'ميزات التقارير والتحليل' : 'Reporting & Analysis Features'}
                </h3>
                
                <div className="grid md:grid-cols-3 gap-4 my-6">
                  <div className="bg-indigo-50 p-4 rounded-lg text-center" data-testid="card-reporting-feature-1">
                    <BarChart3 className="h-8 w-8 text-indigo-600 mx-auto mb-2" />
                    <h4 className="font-black text-indigo-800 mb-1">
                      {language === 'ar' ? 'تحليل التكاليف' : 'Cost Analysis'}
                    </h4>
                    <p className="text-xs text-indigo-700">
                      {language === 'ar'
                        ? 'تقارير مفصلة للتكاليف حسب المركبة والفترة'
                        : 'Detailed cost reports by vehicle and period'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-pink-50 p-4 rounded-lg text-center" data-testid="card-reporting-feature-2">
                    <Gauge className="h-8 w-8 text-pink-600 mx-auto mb-2" />
                    <h4 className="font-black text-pink-800 mb-1">
                      {language === 'ar' ? 'تتبع المسافات' : 'Mileage Tracking'}
                    </h4>
                    <p className="text-xs text-pink-700">
                      {language === 'ar'
                        ? 'مراقبة قراءات العداد واستخدام المركبات'
                        : 'Monitor odometer readings and vehicle usage'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-amber-50 p-4 rounded-lg text-center" data-testid="card-reporting-feature-3">
                    <TrendingUp className="h-8 w-8 text-amber-600 mx-auto mb-2" />
                    <h4 className="font-black text-amber-800 mb-1">
                      {language === 'ar' ? 'تحليل الاتجاهات' : 'Trend Analysis'}
                    </h4>
                    <p className="text-xs text-amber-700">
                      {language === 'ar'
                        ? 'تحليل اتجاهات التكاليف والاستخدام'
                        : 'Analyze cost and usage trends'
                      }
                    </p>
                  </div>
                </div>
                
                <h2 id="manufacturers" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-manufacturers-title">
                  {language === 'ar' ? 'إدارة الشركات المصنعة والنماذج' : 'Manufacturer & Model Management'}
                </h2>
                
                {/* Manufacturers Overview Image */}
                <figure className="my-8">
                  <img 
                    src={manufacturersOverviewPath} 
                    alt={language === 'ar' 
                      ? 'نظرة عامة على الشركات المصنعة للمركبات'
                      : 'Vehicle Manufacturers Overview'
                    }
                    className="w-full h-auto rounded-lg shadow-lg border"
                    data-testid="img-manufacturers-overview"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-2" data-testid="text-manufacturers-caption">
                    {language === 'ar'
                      ? 'عرض منظم للشركات المصنعة للمركبات مع عدد النماذج لكل شركة'
                      : 'Organized view of vehicle manufacturers with model counts for each brand'
                    }
                  </figcaption>
                </figure>
                
                <p data-testid="text-manufacturers-content">
                  {language === 'ar'
                    ? 'نظام إدارة الشركات المصنعة في أودو يوفر تنظيماً منهجياً لجميع العلامات التجارية والنماذج المستخدمة في الأسطول. كما يظهر في الصورة، يمكن رؤية شركات مثل فورد، نيسان، رينو، تويوتا، فولكس واجن، وفولفو مع عدد النماذج المتاحة لكل شركة. هذا التنظيم يساعد في اتخاذ قرارات الشراء والحصول على قطع الغيار المناسبة.'
                    : 'The manufacturer management system in Odoo provides systematic organization of all brands and models used in the fleet. As shown in the image, you can see companies like Ford, Nissan, Renault, Toyota, Volkswagen, and Volvo with the number of available models for each company. This organization helps with purchasing decisions and obtaining appropriate spare parts.'
                  }
                </p>
                
                <div className="bg-gray-50 p-6 rounded-lg my-6" data-testid="card-manufacturer-benefits">
                  <h4 className="font-black text-lg mb-4">
                    {language === 'ar' ? 'فوائد إدارة الشركات المصنعة' : 'Benefits of Manufacturer Management'}
                  </h4>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>{language === 'ar' ? 'توحيد الأسطول' : 'Fleet Standardization'}:</strong>
                      <p className="text-gray-600 mb-2">{language === 'ar' ? 'تقليل التنوع لتحسين الصيانة والتكاليف' : 'Reduce variety to improve maintenance and costs'}</p>
                      
                      <strong>{language === 'ar' ? 'إدارة قطع الغيار' : 'Spare Parts Management'}:</strong>
                      <p className="text-gray-600 mb-2">{language === 'ar' ? 'تسهيل الحصول على قطع الغيار المناسبة' : 'Facilitate obtaining appropriate spare parts'}</p>
                      
                      <strong>{language === 'ar' ? 'علاقات الموردين' : 'Vendor Relationships'}:</strong>
                      <p className="text-gray-600">{language === 'ar' ? 'بناء علاقات قوية مع وكلاء العلامات التجارية' : 'Build strong relationships with brand dealers'}</p>
                    </div>
                    <div>
                      <strong>{language === 'ar' ? 'قرارات الشراء' : 'Purchase Decisions'}:</strong>
                      <p className="text-gray-600 mb-2">{language === 'ar' ? 'اتخاذ قرارات مدروسة للتوسع في الأسطول' : 'Make informed decisions for fleet expansion'}</p>
                      
                      <strong>{language === 'ar' ? 'تحليل الأداء' : 'Performance Analysis'}:</strong>
                      <p className="text-gray-600 mb-2">{language === 'ar' ? 'مقارنة أداء العلامات التجارية المختلفة' : 'Compare performance of different brands'}</p>
                      
                      <strong>{language === 'ar' ? 'التخطيط الاستراتيجي' : 'Strategic Planning'}:</strong>
                      <p className="text-gray-600">{language === 'ar' ? 'وضع استراتيجية طويلة المدى للأسطول' : 'Develop long-term fleet strategy'}</p>
                    </div>
                  </div>
                </div>
                
                <h2 id="benefits" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-benefits-title">
                  {language === 'ar' ? 'فوائد أودو إدارة الأسطول للشركات السعودية' : 'Benefits of Odoo Fleet Management for Saudi Businesses'}
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6 my-8">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-lg border border-blue-200" data-testid="card-benefit-1">
                    <DollarSign className="h-8 w-8 text-blue-600 mb-3" />
                    <h3 className="font-black text-blue-800 text-lg mb-3">
                      {language === 'ar' ? 'تقليل التكاليف التشغيلية' : 'Reduced Operating Costs'}
                    </h3>
                    <p className="text-blue-700 text-sm">
                      {language === 'ar'
                        ? 'تحسين كفاءة الوقود، تقليل تكاليف الصيانة، وتحسين استغلال المركبات لتقليل التكاليف الإجمالية.'
                        : 'Improve fuel efficiency, reduce maintenance costs, and optimize vehicle utilization to lower overall costs.'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-lg border border-green-200" data-testid="card-benefit-2">
                    <Wrench className="h-8 w-8 text-green-600 mb-3" />
                    <h3 className="font-black text-green-800 text-lg mb-3">
                      {language === 'ar' ? 'تحسين الصيانة الوقائية' : 'Enhanced Preventive Maintenance'}
                    </h3>
                    <p className="text-green-700 text-sm">
                      {language === 'ar'
                        ? 'جدولة منتظمة للصيانة لتجنب الأعطال المكلفة وضمان موثوقية الأسطول.'
                        : 'Regular maintenance scheduling to avoid costly breakdowns and ensure fleet reliability.'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border border-purple-200" data-testid="card-benefit-3">
                    <BarChart3 className="h-8 w-8 text-purple-600 mb-3" />
                    <h3 className="font-black text-purple-800 text-lg mb-3">
                      {language === 'ar' ? 'رؤى مبنية على البيانات' : 'Data-Driven Insights'}
                    </h3>
                    <p className="text-purple-700 text-sm">
                      {language === 'ar'
                        ? 'تقارير شاملة وتحليلات تساعد في اتخاذ قرارات استراتيجية لتحسين أداء الأسطول.'
                        : 'Comprehensive reports and analytics help make strategic decisions to improve fleet performance.'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-lg border border-orange-200" data-testid="card-benefit-4">
                    <Settings className="h-8 w-8 text-orange-600 mb-3" />
                    <h3 className="font-black text-orange-800 text-lg mb-3">
                      {language === 'ar' ? 'تحسين الامتثال' : 'Improved Compliance'}
                    </h3>
                    <p className="text-orange-700 text-sm">
                      {language === 'ar'
                        ? 'ضمان الامتثال للوائح المحلية وتجديد التراخيص والتأمين في الوقت المناسب.'
                        : 'Ensure compliance with local regulations and timely renewal of licenses and insurance.'
                      }
                    </p>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6 rounded-lg my-8" data-testid="card-saudi-benefits">
                  <h3 className="font-black text-xl mb-4">
                    {language === 'ar' ? 'مزايا خاصة للسوق السعودي' : 'Special Benefits for Saudi Market'}
                  </h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {language === 'ar'
                        ? 'تكامل مع أنظمة النقل الذكي ونجم لتتبع المركبات'
                        : 'Integration with smart transportation systems and Najm for vehicle tracking'
                      }
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {language === 'ar'
                        ? 'دعم متطلبات وزارة النقل والخدمات اللوجستية'
                        : 'Support for Ministry of Transport and Logistic Services requirements'
                      }
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {language === 'ar'
                        ? 'تتبع استهلاك الوقود لبرنامج كفاءة الطاقة السعودي'
                        : 'Fuel consumption tracking for Saudi Energy Efficiency Program'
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
                    ? 'نظام أودو إدارة الأسطول يمثل حلاً شاملاً للشركات السعودية التي تعتمد على المركبات في عملياتها اليومية. من خلال ميزات متقدمة في تتبع المركبات، إدارة العقود، صيانة الأسطول، وتحليل التكاليف، يمكن للشركات تحقيق وفورات كبيرة في التكاليف وتحسين كفاءة العمليات بشكل ملحوظ.'
                    : 'Odoo Fleet Management represents a comprehensive solution for Saudi companies that rely on vehicles in their daily operations. Through advanced features in vehicle tracking, contract management, fleet maintenance, and cost analysis, companies can achieve significant cost savings and noticeably improve operational efficiency.'
                  }
                </p>
                <p data-testid="text-conclusion-partnership">
                  {language === 'ar'
                    ? 'كشركاء أودو الفضيين المعتمدين، نحن ملتزمون بمساعدة الشركات السعودية في تطبيق وتخصيص نظام أودو إدارة الأسطول ليتماشى مع احتياجاتهم الفريدة ومتطلبات السوق المحلي، مع ضمان الحصول على أقصى عائد من الاستثمار في تقنيات إدارة الأسطول.'
                    : 'As certified Odoo Silver Partners, we are committed to helping Saudi businesses implement and customize Odoo Fleet Management to align with their unique needs and local market requirements, ensuring maximum return on investment in fleet management technology.'
                  }
                </p>
                
                {/* Call to Action */}
                <div className={`bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8 rounded-lg my-8 text-center ${language === 'ar' ? 'rtl' : ''}`} data-testid="card-cta">
                  <h3 className="font-black text-2xl mb-4" data-testid="text-cta-title">
                    {language === 'ar' ? 'هل أنت مستعد لتحسين إدارة أسطولك مع أودو؟' : 'Ready to Optimize Your Fleet Management with Odoo?'}
                  </h3>
                  <p className="mb-6 text-lg" data-testid="text-cta-description">
                    {language === 'ar'
                      ? 'احصل على استشارة مجانية من خبرائنا المعتمدين في أودو إدارة الأسطول'
                      : 'Get a free consultation from our certified Odoo Fleet Management experts'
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
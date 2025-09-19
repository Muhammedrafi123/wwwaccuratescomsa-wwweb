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
  Phone,
  TrendingUp,
  Users,
  DollarSign,
  BarChart3,
  Target,
  Package,
  FileText,
  CreditCard,
  Zap,
  Globe,
  Building,
  HardHat,
  Calculator,
  PieChart,
  ClipboardCheck,
  Truck,
  MapPin,
  Construction
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import contractingBannerPath from "@assets/Odoo Contracting_1757879800872.png";
import projectDashboardPath from "@assets/Odoo Contracting Project_1756669084919.png";
import projectEstimationPath from "@assets/Odoo Contracting Project Estimation_1756669084918.png";
import costTrackingPath from "@assets/Odoo Contracting Cost_1756669084915.png";
import costReportsPath from "@assets/Odoo Contracting Project Cost Report_1756669084918.png";
import comparisonReportsPath from "@assets/Odoo Contracting Project Comparison Report_1756669084917.png";
import projectMarginPath from "@assets/Odoo Contracting Project Margin_1756669084918.png";
import laborTimesheetPath from "@assets/Odoo Contracting Labour Timesheet_1756669084917.png";
import deliveryOrdersPath from "@assets/Odoo Contracting Delivery Orders_1756669084916.png";
import salesOrdersPath from "@assets/Odoo Contracting Sales Orders_1756669084919.png";
import invoicesPath from "@assets/Odoo Contracting Invoices_1756669084916.png";
import vendorBillsPath from "@assets/Odoo Contracting Vendor Bills_1756669084919.png";
import revenuePath from "@assets/Odoo Contracting Revenue_1756669084919.png";

export default function OdooContractingBlogPost() {
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = "Complete Guide to Odoo Contracting & Project Management: Real Screenshots & Use Cases";
  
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
          ? "دليل شامل لأودو المقاولات وإدارة المشاريع: لقطات شاشة حقيقية وحالات استخدام"
          : "Complete Guide to Odoo Contracting & Project Management: Real Screenshots & Use Cases"
        }
        description={language === 'ar'
          ? "دليل تفصيلي لنظام أودو المقاولات وإدارة المشاريع مع شرح مفصل لكل واجهة، لقطات شاشة حقيقية، وحالات استخدام عملية من الواقع. تعرف على تقدير المشاريع، تتبع التكاليف، والتحليلات المالية."
          : "Detailed guide to Odoo Contracting and Project Management with in-depth explanations of every interface, real screenshots, and practical use cases. Learn about project estimation, cost tracking, and financial analytics."
        }
        keywords={language === 'ar'
          ? [
              "أودو المقاولات",
              "إدارة المشاريع أودو",
              "تتبع التكاليف",
              "تقدير المشاريع",
              "إدارة العمالة",
              "تحليل الهامش",
              "فواتير المشاريع",
              "إدارة المقاولين الفرعيين",
              "نظام المقاولات السعودية",
              "أودو البناء والتشييد"
            ]
          : [
              "Odoo Contracting", 
              "Project Management Odoo", 
              "Cost Tracking", 
              "Project Estimation", 
              "Labor Management", 
              "Margin Analysis", 
              "Project Invoicing", 
              "Subcontractor Management", 
              "Construction ERP Saudi Arabia", 
              "Odoo Construction",
              "Building Management System",
              "Construction Project Control",
              "Budget vs Actual Analysis"
            ]
        }
        ogType="article"
        alternateLanguages={hreflangLinks.map(link => ({ hrefLang: link.lang, href: link.url }))}
      />
      <main className="pb-8">
        {/* Hero Section */}
        {/* Banner */}
        <section className="relative">
          <div className="w-full h-auto">
            <img 
              src={contractingBannerPath} 
              alt={language === 'ar' ? 'دليل شامل لأودو المقاولات في السعودية' : 'Complete Guide to Odoo Contracting in Saudi Arabia'}
              title=""
              className="w-full h-auto object-contain"
            />
          </div>
          <div className="container mx-auto px-4 absolute top-0 left-0 right-0 pt-4 z-10">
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
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className={`flex flex-wrap items-center gap-3 mb-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <span className="inline-block bg-primary/10 text-primary text-sm px-3 py-1 rounded-full font-black">
                  {language === 'ar' ? 'المقاولات' : 'Contracting'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '8 سبتمبر 2025' : 'September 8, 2025'}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '20 دقيقة قراءة' : '20 min read'}</span>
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
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/>
                            </svg>
                          </Button>
                          <Button onClick={handleCopyLink} variant="outline" size="icon" className="h-8 w-8 rounded-full">
                            {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                          </Button>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              
              <h1 className={`text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-4 leading-tight ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'دليل شامل لأودو المقاولات وإدارة المشاريع: لقطات شاشة حقيقية وحالات استخدام'
                  : 'Complete Guide to Odoo Contracting & Project Management: Real Screenshots & Use Cases'
                }
              </h1>
              
              <p className={`text-lg md:text-xl text-gray-600 mb-8 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'دليل عملي شامل لنظام أودو المقاولات وإدارة المشاريع مع شرح تفصيلي لكل واجهة مستخدم، لقطات شاشة حقيقية من النظام، وحالات استخدام عملية تساعدك في إدارة مشاريع البناء والتشييد بكفاءة عالية وتحكم كامل في التكاليف.'
                  : 'A comprehensive practical guide to Odoo Contracting and Project Management with detailed explanations of every user interface, real system screenshots, and practical use cases to help you efficiently manage construction projects with full cost control and high efficiency.'
                }
              </p>
              
              {/* Author Section */}
              <div className={`flex items-center gap-4 mb-8 p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-gray-600" />
                </div>
                <div className={`flex-1 ${language === 'ar' ? 'text-right' : ''}`}>
                  <h4 className="font-semibold text-gray-900 text-lg">
                    {language === 'ar' ? 'محمد روشان' : 'Mohammed Roshan'}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {language === 'ar' ? 'مستشار أودو الوظيفي | أنظمة الإدارة الدقيقة' : 'Odoo Functional Consultant | Accurate Management Systems'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button onClick={shareViaLinkedIn} variant="outline" size="sm" className="rounded-full">
                    <Linkedin className="h-4 w-4" />
                  </Button>
                  <Button onClick={shareViaEmail} variant="outline" size="sm" className="rounded-full">
                    <Mail className="h-4 w-4" />
                  </Button>
                  <Button onClick={handleCall} variant="outline" size="sm" className="rounded-full">
                    <Phone className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Table of Contents */}
        <section className="py-8 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-2xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'جدول المحتويات' : 'Table of Contents'}
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { 
                    id: 1, 
                    title: language === 'ar' ? 'مقدمة حول أودو المقاولات' : 'Introduction to Odoo Contracting',
                    icon: <Construction className="h-5 w-5" />
                  },
                  { 
                    id: 2, 
                    title: language === 'ar' ? 'لوحة معلومات المشروع' : 'Project Dashboard Overview',
                    icon: <BarChart3 className="h-5 w-5" />
                  },
                  { 
                    id: 3, 
                    title: language === 'ar' ? 'تقدير المشاريع' : 'Project Estimation System',
                    icon: <Calculator className="h-5 w-5" />
                  },
                  { 
                    id: 4, 
                    title: language === 'ar' ? 'تتبع التكاليف' : 'Cost Tracking & Monitoring',
                    icon: <DollarSign className="h-5 w-5" />
                  },
                  { 
                    id: 5, 
                    title: language === 'ar' ? 'تقارير تكاليف المشروع' : 'Project Cost Reports',
                    icon: <FileText className="h-5 w-5" />
                  },
                  { 
                    id: 6, 
                    title: language === 'ar' ? 'مقارنة المقدر مقابل الفعلي' : 'Estimated vs Actual Analysis',
                    icon: <PieChart className="h-5 w-5" />
                  },
                  { 
                    id: 7, 
                    title: language === 'ar' ? 'تحليل هامش المشروع' : 'Project Margin Analysis',
                    icon: <TrendingUp className="h-5 w-5" />
                  },
                  { 
                    id: 8, 
                    title: language === 'ar' ? 'جداول العمالة الزمنية' : 'Labor Timesheets',
                    icon: <ClipboardCheck className="h-5 w-5" />
                  },
                  { 
                    id: 9, 
                    title: language === 'ar' ? 'أوامر التسليم' : 'Delivery Orders',
                    icon: <Truck className="h-5 w-5" />
                  },
                  { 
                    id: 10, 
                    title: language === 'ar' ? 'إدارة أوامر البيع' : 'Sales Orders Management',
                    icon: <FileText className="h-5 w-5" />
                  },
                  { 
                    id: 11, 
                    title: language === 'ar' ? 'إدارة الفواتير والإيرادات' : 'Invoice & Revenue Management',
                    icon: <CreditCard className="h-5 w-5" />
                  },
                  { 
                    id: 12, 
                    title: language === 'ar' ? 'حالات الاستخدام العملية' : 'Real Use Cases',
                    icon: <Globe className="h-5 w-5" />
                  }
                ].map((item) => (
                  <Card key={item.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <div className="p-2 bg-primary/10 rounded-lg text-primary">
                          {item.icon}
                        </div>
                        <div className={`flex-1 ${language === 'ar' ? 'text-right' : ''}`}>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-500 font-bold">
                              {String(item.id).padStart(2, '0')}
                            </span>
                            <ChevronRight className={`h-4 w-4 text-gray-400 ${language === 'ar' ? 'rotate-180' : ''}`} />
                            <span className="font-semibold text-gray-900 text-sm">
                              {item.title}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '1. مقدمة حول أودو المقاولات' : '1. Introduction to Odoo Contracting'}
              </h2>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'نظام أودو المقاولات هو حل شامل مصمم خصيصاً لشركات المقاولات والبناء لإدارة دورة حياة المشاريع الكاملة من التقدير الأولي وحتى التسليم النهائي. يوفر النظام تحكماً كاملاً في التكاليف، تتبع الموارد، إدارة العمالة، والتحليلات المالية المتقدمة.'
                    : 'Odoo Contracting is a comprehensive solution specifically designed for contracting and construction companies to manage the complete project lifecycle from initial estimation to final delivery. The system provides full cost control, resource tracking, labor management, and advanced financial analytics.'
                  }
                </p>
                
                <p className={`text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يتميز النظام بقدرته على التعامل مع جميع أنواع مشاريع المقاولات من البناء السكني والتجاري إلى مشاريع البنية التحتية الكبيرة، مع دعم كامل لإدارة المقاولين الفرعيين، تتبع المواد، وتحليل الهوامش الربحية لكل مشروع على حدة.'
                    : 'The system excels at handling all types of contracting projects from residential and commercial construction to large infrastructure projects, with full support for subcontractor management, material tracking, and profit margin analysis for each individual project.'
                  }
                </p>
              </div>

              <div className="bg-gradient-to-r from-primary/5 to-primary/10 p-6 rounded-lg border-l-4 border-primary mb-8">
                <h3 className={`font-black text-xl text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'الفوائد الرئيسية لنظام أودو المقاولات' : 'Key Benefits of Odoo Contracting System'}
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    {
                      title: language === 'ar' ? 'زيادة الهوامش الربحية' : 'Better Project Margins',
                      desc: language === 'ar' ? 'تحكم فوري في التكاليف يزيد ربحية المشاريع بنسبة 25%' : 'Real-time cost control increases project profitability by 25%'
                    },
                    {
                      title: language === 'ar' ? 'تقديرات دقيقة' : 'Accurate Estimations',
                      desc: language === 'ar' ? 'البيانات التاريخية تحسن دقة تقدير المشاريع' : 'Historical data improves project estimation accuracy'
                    },
                    {
                      title: language === 'ar' ? 'تحسين الموارد' : 'Resource Optimization',
                      desc: language === 'ar' ? 'توزيع فعال للعمالة والمواد عبر المشاريع' : 'Efficient allocation of labor and materials across projects'
                    },
                    {
                      title: language === 'ar' ? 'تحكم المدفوعات' : 'Payment Control',
                      desc: language === 'ar' ? 'تتبع المدفوعات والتدفق النقدي لإدارة مالية أفضل' : 'Track payments and cash flow for better financial management'
                    }
                  ].map((benefit, index) => (
                    <div key={index} className={`flex gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Check className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <div className={`${language === 'ar' ? 'text-right' : ''}`}>
                        <h4 className="font-semibold text-gray-900">{benefit.title}</h4>
                        <p className="text-gray-600 text-sm">{benefit.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Project Dashboard Section */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '2. لوحة معلومات المشروع' : '2. Project Dashboard Overview'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src={projectDashboardPath}
                  alt={language === 'ar' ? "لوحة معلومات المشروع" : "Project Dashboard Overview"} 
                  className="w-full rounded-lg shadow-lg"
                  loading="lazy"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'لوحة معلومات المشروع توفر نظرة شاملة مركزية على جميع المشاريع الجارية والمكتملة. تعرض الواجهة ملخصاً تنفيذياً لكل مشروع يشمل التقدم المحرز، الميزانية المخصصة، التكاليف الفعلية، والهوامش الربحية.'
                    : 'The Project Dashboard provides a centralized comprehensive overview of all ongoing and completed projects. The interface displays an executive summary for each project including progress made, allocated budget, actual costs, and profit margins.'
                  }
                </p>
                
                <h3 className={`text-xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'المؤشرات الرئيسية في لوحة المعلومات:' : 'Key Dashboard Indicators:'}
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  {[
                    {
                      title: language === 'ar' ? 'حالة المشاريع' : 'Project Status',
                      desc: language === 'ar' ? 'تتبع فوري لحالة كل مشروع (مخطط، قيد التنفيذ، مكتمل، معلق)' : 'Real-time tracking of each project status (planned, in progress, completed, on hold)',
                      icon: <BarChart3 className="h-6 w-6 text-primary" />
                    },
                    {
                      title: language === 'ar' ? 'التقدم المحرز' : 'Progress Tracking',
                      desc: language === 'ar' ? 'نسبة الإنجاز الفعلية مقابل المخططة مع مؤشرات بصرية واضحة' : 'Actual completion percentage vs planned with clear visual indicators',
                      icon: <Target className="h-6 w-6 text-primary" />
                    },
                    {
                      title: language === 'ar' ? 'المؤشرات المالية' : 'Financial Metrics',
                      desc: language === 'ar' ? 'الميزانية المخصصة، التكاليف المنفقة، والهوامش الربحية لكل مشروع' : 'Allocated budget, spent costs, and profit margins for each project',
                      icon: <DollarSign className="h-6 w-6 text-primary" />
                    },
                    {
                      title: language === 'ar' ? 'تنبيهات المشروع' : 'Project Alerts',
                      desc: language === 'ar' ? 'تحذيرات تلقائية لتجاوز الميزانية أو التأخير في المواعيد' : 'Automatic alerts for budget overruns or schedule delays',
                      icon: <Zap className="h-6 w-6 text-primary" />
                    }
                  ].map((feature, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className={`flex gap-3 items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                          {feature.icon}
                          <div className={`${language === 'ar' ? 'text-right' : ''}`}>
                            <h4 className="font-bold text-gray-900 mb-2">{feature.title}</h4>
                            <p className="text-gray-600 text-sm">{feature.desc}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Project Estimation Section */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '3. تقدير المشاريع' : '3. Project Estimation System'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src={projectEstimationPath}
                  alt={language === 'ar' ? "تقدير المشاريع" : "Project Estimation System"} 
                  className="w-full rounded-lg shadow-lg"
                  loading="lazy"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'نظام تقدير المشاريع يوفر أدوات شاملة لحساب التكاليف المتوقعة بدقة عالية. يغطي النظام جميع عناصر التكلفة من المواد والعمالة إلى المعدات والمصاريف العامة، مع إمكانية الاستفادة من البيانات التاريخية لتحسين دقة التقديرات.'
                    : 'The Project Estimation System provides comprehensive tools for calculating expected costs with high accuracy. The system covers all cost elements from materials and labor to equipment and overhead expenses, with the ability to leverage historical data to improve estimation accuracy.'
                  }
                </p>
                
                <div className="grid md:grid-cols-3 gap-6 mb-6">
                  {[
                    {
                      title: language === 'ar' ? 'تكاليف المواد' : 'Material Costs',
                      desc: language === 'ar' ? 'حساب دقيق لتكاليف جميع المواد المطلوبة مع أسعار الموردين الحالية' : 'Accurate calculation of all required material costs with current supplier prices',
                      icon: <Package className="h-6 w-6 text-primary" />
                    },
                    {
                      title: language === 'ar' ? 'تكاليف العمالة' : 'Labor Costs',
                      desc: language === 'ar' ? 'تقدير ساعات العمل المطلوبة مع معدلات الأجور للمهن المختلفة' : 'Estimate required working hours with wage rates for different professions',
                      icon: <Users className="h-6 w-6 text-primary" />
                    },
                    {
                      title: language === 'ar' ? 'تكاليف المعدات' : 'Equipment Costs',
                      desc: language === 'ar' ? 'حساب تكاليف استئجار أو شراء المعدات والآلات اللازمة' : 'Calculate costs of renting or purchasing necessary equipment and machinery',
                      icon: <HardHat className="h-6 w-6 text-primary" />
                    }
                  ].map((category, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className={`text-center ${language === 'ar' ? 'rtl' : ''}`}>
                          <div className="flex justify-center mb-4">
                            {category.icon}
                          </div>
                          <h3 className="font-bold text-lg text-gray-900 mb-3">{category.title}</h3>
                          <p className="text-gray-600 text-sm">{category.desc}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'النظام يدعم إنشاء قوالب تقدير قابلة للإعادة الاستخدام للمشاريع المشابهة، مما يوفر الوقت ويضمن الاتساق في التقديرات. كما يوفر تحليل حساسية لفهم تأثير تغيير الأسعار على إجمالي تكلفة المشروع.'
                    : 'The system supports creating reusable estimation templates for similar projects, saving time and ensuring consistency in estimates. It also provides sensitivity analysis to understand the impact of price changes on total project costs.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Cost Tracking Section */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '4. تتبع التكاليف' : '4. Cost Tracking & Monitoring'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src={costTrackingPath}
                  alt={language === 'ar' ? "تتبع التكاليف" : "Cost Tracking & Monitoring"} 
                  className="w-full rounded-lg shadow-lg"
                  loading="lazy"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'نظام تتبع التكاليف يوفر مراقبة مباشرة ومستمرة لجميع النفقات المرتبطة بكل مشروع. يتم تسجيل وتصنيف جميع التكاليف تلقائياً، مما يوفر رؤية واضحة للوضع المالي للمشروع في أي لحظة.'
                    : 'The Cost Tracking system provides direct and continuous monitoring of all expenses associated with each project. All costs are automatically recorded and categorized, providing clear visibility of the project\'s financial status at any moment.'
                  }
                </p>
                
                <h3 className={`text-xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'فئات التكاليف المتتبعة:' : 'Tracked Cost Categories:'}
                </h3>
                
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  {[
                    {
                      category: language === 'ar' ? 'المواد المباشرة' : 'Direct Materials',
                      items: [
                        language === 'ar' ? 'مواد البناء الأساسية (إسمنت، حديد، رمل)' : 'Basic construction materials (cement, steel, sand)',
                        language === 'ar' ? 'التشطيبات والمواد النهائية' : 'Finishes and final materials',
                        language === 'ar' ? 'مواد السباكة والكهرباء' : 'Plumbing and electrical materials'
                      ]
                    },
                    {
                      category: language === 'ar' ? 'العمالة المباشرة' : 'Direct Labor',
                      items: [
                        language === 'ar' ? 'أجور العمال المهرة وغير المهرة' : 'Wages for skilled and unskilled workers',
                        language === 'ar' ? 'مكافآت الإنتاجية والحوافز' : 'Productivity bonuses and incentives',
                        language === 'ar' ? 'تكاليف التأمينات الاجتماعية' : 'Social insurance costs'
                      ]
                    },
                    {
                      category: language === 'ar' ? 'المعدات والآلات' : 'Equipment & Machinery',
                      items: [
                        language === 'ar' ? 'تكاليف إيجار المعدات الثقيلة' : 'Heavy equipment rental costs',
                        language === 'ar' ? 'صيانة وإصلاح الآلات' : 'Machinery maintenance and repair',
                        language === 'ar' ? 'تكاليف الوقود والتشغيل' : 'Fuel and operation costs'
                      ]
                    },
                    {
                      category: language === 'ar' ? 'المصاريف العامة' : 'Overhead Expenses',
                      items: [
                        language === 'ar' ? 'تكاليف الموقع والمرافق المؤقتة' : 'Site and temporary facilities costs',
                        language === 'ar' ? 'تراخيص البناء والرسوم الحكومية' : 'Building permits and government fees',
                        language === 'ar' ? 'تأمين المشروع والسلامة' : 'Project insurance and safety'
                      ]
                    }
                  ].map((category, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <h4 className={`font-bold text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : ''}`}>{category.category}</h4>
                        <ul className="space-y-2">
                          {category.items.map((item, itemIndex) => (
                            <li key={itemIndex} className={`text-sm text-gray-600 flex gap-2 ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                              <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Project Cost Reports Section */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '5. تقارير تكاليف المشروع' : '5. Project Cost Reports'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src={costReportsPath}
                  alt={language === 'ar' ? "تقارير تكاليف المشروع" : "Project Cost Reports"} 
                  className="w-full rounded-lg shadow-lg"
                  loading="lazy"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تقارير تكاليف المشروع توفر تحليلاً شاملاً ومفصلاً لجميع النفقات المرتبطة بكل مشروع، مما يساعد في اتخاذ قرارات مدروسة وتحسين الكفاءة المالية للمشاريع المستقبلية.'
                    : 'Project Cost Reports provide comprehensive and detailed analysis of all expenses associated with each project, helping make informed decisions and improve financial efficiency for future projects.'
                  }
                </p>
                
                <h3 className={`text-xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'أنواع التقارير المتاحة:' : 'Available Report Types:'}
                </h3>
                
                <ul className={`list-none space-y-3 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {[
                    language === 'ar' ? 'تقرير تفصيلي للتكاليف حسب فئة النفقات' : 'Detailed cost breakdown by expense category',
                    language === 'ar' ? 'تحليل التكاليف الشهرية والتراكمية' : 'Monthly and cumulative cost analysis',
                    language === 'ar' ? 'مقارنة التكاليف المقدرة مقابل الفعلية' : 'Estimated vs actual cost comparison',
                    language === 'ar' ? 'تقارير هامش الربح والخسارة' : 'Profit and loss margin reports',
                    language === 'ar' ? 'تحليل كفاءة استخدام الموارد' : 'Resource utilization efficiency analysis'
                  ].map((report, index) => (
                    <li key={index} className={`flex gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <FileText className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{report}</span>
                    </li>
                  ))}
                </ul>
                
                <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تساعد هذه التقارير الإدارة في تحديد مناطق الإسراف، تحسين التخطيط المالي، وضمان الحفاظ على الهوامش الربحية المستهدفة لكل مشروع.'
                    : 'These reports help management identify areas of waste, improve financial planning, and ensure maintenance of target profit margins for each project.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Estimated vs Actual Analysis Section */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '6. مقارنة المقدر مقابل الفعلي' : '6. Estimated vs Actual Analysis'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src={comparisonReportsPath}
                  alt={language === 'ar' ? "مقارنة المقدر مقابل الفعلي" : "Estimated vs Actual Analysis"} 
                  className="w-full rounded-lg shadow-lg"
                  loading="lazy"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تحليل المقارنة بين المقدر والفعلي يوفر رؤى قيمة حول دقة التخطيط المالي والتشغيلي، مما يساعد في تحسين عمليات التقدير المستقبلية وتحديد الانحرافات قبل أن تؤثر على ربحية المشروع.'
                    : 'Estimated vs Actual analysis provides valuable insights into financial and operational planning accuracy, helping improve future estimation processes and identify deviations before they impact project profitability.'
                  }
                </p>
                
                <h3 className={`text-xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'مجالات المقارنة الرئيسية:' : 'Key Comparison Areas:'}
                </h3>
                
                <ul className={`list-none space-y-3 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {[
                    language === 'ar' ? 'مقارنة تكاليف المواد المقدرة مع المشتراة فعلياً' : 'Compare estimated material costs with actual purchases',
                    language === 'ar' ? 'تحليل ساعات العمل المخططة مقابل المنجزة' : 'Analyze planned vs completed labor hours',
                    language === 'ar' ? 'مقارنة مدة المشروع المتوقعة مع الفعلية' : 'Compare expected vs actual project duration',
                    language === 'ar' ? 'تحليل انحرافات التكاليف وأسبابها' : 'Analyze cost variances and their causes',
                    language === 'ar' ? 'تقييم دقة توقعات المخاطر والطوارئ' : 'Evaluate accuracy of risk and contingency predictions'
                  ].map((area, index) => (
                    <li key={index} className={`flex gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <PieChart className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{area}</span>
                    </li>
                  ))}
                </ul>
                
                <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'هذا التحليل المستمر يساعد في بناء قاعدة بيانات تاريخية دقيقة تحسن من جودة التقديرات وتقلل من المخاطر المالية في المشاريع المستقبلية.'
                    : 'This continuous analysis helps build an accurate historical database that improves estimation quality and reduces financial risks in future projects.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Project Margin Analysis Section */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '7. تحليل هامش المشروع' : '7. Project Margin Analysis'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src={projectMarginPath}
                  alt={language === 'ar' ? "تحليل هامش المشروع" : "Project Margin Analysis"} 
                  className="w-full rounded-lg shadow-lg"
                  loading="lazy"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تحليل هامش المشروع يوفر فهماً عميقاً للربحية الحقيقية لكل مشروع، مما يساعد في اتخاذ قرارات استراتيجية مدروسة حول التسعير، الموارد، والنمو المستقبلي.'
                    : 'Project Margin Analysis provides deep understanding of the true profitability of each project, helping make strategic decisions about pricing, resources, and future growth.'
                  }
                </p>
                
                <h3 className={`text-xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'مؤشرات الربحية المحتسبة:' : 'Calculated Profitability Indicators:'}
                </h3>
                
                <ul className={`list-none space-y-3 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {[
                    language === 'ar' ? 'الهامش الإجمالي للمشروع (الإيرادات - التكاليف المباشرة)' : 'Gross project margin (Revenue - Direct costs)',
                    language === 'ar' ? 'الهامش الصافي بعد احتساب جميع المصاريف' : 'Net margin after accounting for all expenses',
                    language === 'ar' ? 'معدل العائد على الاستثمار للمشروع' : 'Project return on investment rate',
                    language === 'ar' ? 'تحليل الربحية لكل مرحلة من مراحل المشروع' : 'Profitability analysis for each project phase',
                    language === 'ar' ? 'مقارنة الهوامش عبر أنواع المشاريع المختلفة' : 'Margin comparison across different project types'
                  ].map((indicator, index) => (
                    <li key={index} className={`flex gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <TrendingUp className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{indicator}</span>
                    </li>
                  ))}
                </ul>
                
                <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يساعد هذا التحليل الشركات في تحديد المشاريع الأكثر ربحية وتحسين استراتيجيات التسعير لزيادة الهوامش في المشاريع المستقبلية.'
                    : 'This analysis helps companies identify the most profitable projects and improve pricing strategies to increase margins in future projects.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Labor Timesheets Section */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '8. جداول العمالة الزمنية' : '8. Labor Timesheets'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src={laborTimesheetPath}
                  alt={language === 'ar' ? "جداول العمالة الزمنية" : "Labor Timesheets"} 
                  className="w-full rounded-lg shadow-lg"
                  loading="lazy"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'نظام جداول العمالة الزمنية يوفر تتبعاً دقيقاً لساعات العمل وإنتاجية الفرق، مما يساعد في تحليل كفاءة العمالة وتوزيع التكاليف بدقة على المشاريع المختلفة.'
                    : 'The Labor Timesheet system provides accurate tracking of working hours and team productivity, helping analyze labor efficiency and accurately distribute costs across different projects.'
                  }
                </p>
                
                <h3 className={`text-xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'ميزات تتبع الوقت:' : 'Time Tracking Features:'}
                </h3>
                
                <ul className={`list-none space-y-3 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {[
                    language === 'ar' ? 'تسجيل الحضور والانصراف الإلكتروني' : 'Electronic attendance and departure recording',
                    language === 'ar' ? 'تتبع ساعات العمل لكل مهمة ومشروع' : 'Track working hours for each task and project',
                    language === 'ar' ? 'حساب الساعات الإضافية تلقائياً' : 'Automatic overtime calculation',
                    language === 'ar' ? 'تقارير الإنتاجية والكفاءة للعمال' : 'Productivity and efficiency reports for workers',
                    language === 'ar' ? 'تحليل تكاليف العمالة لكل مشروع' : 'Labor cost analysis for each project'
                  ].map((feature, index) => (
                    <li key={index} className={`flex gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ClipboardCheck className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يتكامل النظام مع أنظمة الرواتب والحوافز لضمان دقة حساب الأجور وتوزيع عادل للمكافآت بناءً على الأداء الفعلي.'
                    : 'The system integrates with payroll and incentive systems to ensure accurate wage calculation and fair distribution of bonuses based on actual performance.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Delivery Orders Section */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '9. أوامر التسليم' : '9. Delivery Orders'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src={deliveryOrdersPath}
                  alt={language === 'ar' ? "أوامر التسليم" : "Delivery Orders"} 
                  className="w-full rounded-lg shadow-lg"
                  loading="lazy"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'نظام أوامر التسليم ينظم عملية نقل المواد والمعدات إلى مواقع المشاريع، مع تتبع شامل للشحنات وضمان وصول المواد في الوقت المحدد وبالحالة المطلوبة.'
                    : 'The Delivery Orders system organizes the process of transporting materials and equipment to project sites, with comprehensive shipment tracking and ensuring materials arrive on time and in the required condition.'
                  }
                </p>
                
                <h3 className={`text-xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'عمليات إدارة التسليم:' : 'Delivery Management Operations:'}
                </h3>
                
                <ul className={`list-none space-y-3 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {[
                    language === 'ar' ? 'جدولة التسليمات حسب خطة المشروع' : 'Schedule deliveries according to project plan',
                    language === 'ar' ? 'تتبع الشحنات في الوقت الفعلي' : 'Real-time shipment tracking',
                    language === 'ar' ? 'إدارة تخزين المواد في الموقع' : 'Manage on-site material storage',
                    language === 'ar' ? 'إثباتات الاستلام والتوقيعات الرقمية' : 'Delivery receipts and digital signatures',
                    language === 'ar' ? 'تنسيق مع موردين ومقاولين فرعيين' : 'Coordination with suppliers and subcontractors'
                  ].map((operation, index) => (
                    <li key={index} className={`flex gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Truck className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{operation}</span>
                    </li>
                  ))}
                </ul>
                
                <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يساعد النظام في تقليل التأخير في التسليم وتحسين تخطيط المخزون، مما يضمن سير العمل بسلاسة وتجنب توقف الإنتاج بسبب نقص المواد.'
                    : 'The system helps reduce delivery delays and improve inventory planning, ensuring smooth workflow and avoiding production stoppage due to material shortages.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Sales Orders Management Section */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '10. إدارة أوامر البيع' : '10. Sales Orders Management'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src={salesOrdersPath}
                  alt={language === 'ar' ? "إدارة أوامر البيع" : "Sales Orders Management"} 
                  className="w-full rounded-lg shadow-lg"
                  loading="lazy"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'إدارة أوامر البيع تنظم العملية الكاملة من طلب العميل حتى تسليم المشروع، مع تتبع شامل لحالة كل طلب ومراحل التنفيذ المختلفة.'
                    : 'Sales Orders Management organizes the complete process from customer request to project delivery, with comprehensive tracking of each order status and different execution phases.'
                  }
                </p>
                
                <h3 className={`text-xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'مراحل دورة حياة الطلب:' : 'Order Lifecycle Stages:'}
                </h3>
                
                <ul className={`list-none space-y-3 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {[
                    language === 'ar' ? 'استلام طلب العميل ومراجعة المتطلبات' : 'Receive customer order and review requirements',
                    language === 'ar' ? 'إعداد عرض السعر والمواصفات التقنية' : 'Prepare quotation and technical specifications',
                    language === 'ar' ? 'توقيع العقد وبدء التخطيط للمشروع' : 'Contract signing and project planning initiation',
                    language === 'ar' ? 'تنفيذ المشروع مع تتبع التقدم' : 'Project execution with progress tracking',
                    language === 'ar' ? 'التسليم النهائي وإقفال الحساب' : 'Final delivery and account closure'
                  ].map((stage, index) => (
                    <li key={index} className={`flex gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Target className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{stage}</span>
                    </li>
                  ))}
                </ul>
                
                <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يوفر النظام لوحات تحكم تفاعلية لمتابعة حالة جميع الطلبات ومعدلات الإنجاز، مما يساعد في تحسين خدمة العملاء وإدارة التوقعات.'
                    : 'The system provides interactive dashboards to monitor the status of all orders and completion rates, helping improve customer service and manage expectations.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Invoice & Revenue Management Section */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '11. إدارة الفواتير والإيرادات' : '11. Invoice & Revenue Management'}
              </h2>
              
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className={`text-lg font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'إدارة الفواتير' : 'Invoice Management'}
                  </h3>
                  <img 
                    src={invoicesPath}
                    alt={language === 'ar' ? "إدارة الفواتير" : "Invoice Management"} 
                    className="w-full rounded-lg shadow-lg mb-4"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h3 className={`text-lg font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'إدارة الإيرادات' : 'Revenue Management'}
                  </h3>
                  <img 
                    src={revenuePath}
                    alt={language === 'ar' ? "إدارة الإيرادات" : "Revenue Management"} 
                    className="w-full rounded-lg shadow-lg mb-4"
                    loading="lazy"
                  />
                </div>
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'نظام إدارة الفواتير والإيرادات يوفر أتمتة كاملة لدورة الفوترة من إصدار الفواتير حتى استلام المدفوعات، مع تتبع دقيق للتدفق النقدي وتحليل الإيرادات.'
                    : 'The Invoice and Revenue Management system provides complete automation of the billing cycle from invoice issuance to payment receipt, with accurate cash flow tracking and revenue analysis.'
                  }
                </p>
                
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className={`text-lg font-bold text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'ميزات الفوترة:' : 'Invoicing Features:'}
                    </h4>
                    <ul className={`list-none space-y-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {[
                        language === 'ar' ? 'فواتير التقدم المرحلية' : 'Milestone progress invoicing',
                        language === 'ar' ? 'فوترة المواد والعمالة' : 'Material and labor billing',
                        language === 'ar' ? 'إدارة المدفوعات المقدمة' : 'Advance payment management',
                        language === 'ar' ? 'فواتير التغييرات والإضافات' : 'Change order billing'
                      ].map((feature, index) => (
                        <li key={index} className={`flex gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                          <CreditCard className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className={`text-lg font-bold text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'تحليل الإيرادات:' : 'Revenue Analysis:'}
                    </h4>
                    <ul className={`list-none space-y-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {[
                        language === 'ar' ? 'تتبع الإيرادات المحققة والمتوقعة' : 'Track realized and expected revenue',
                        language === 'ar' ? 'تحليل الربحية حسب المشروع' : 'Profitability analysis by project',
                        language === 'ar' ? 'توقعات التدفق النقدي' : 'Cash flow forecasting',
                        language === 'ar' ? 'تقارير الأداء المالي' : 'Financial performance reports'
                      ].map((analysis, index) => (
                        <li key={index} className={`flex gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                          <DollarSign className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{analysis}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يتكامل النظام مع البنوك وأنظمة الدفع الإلكتروني لتسريع عملية التحصيل وتحسين السيولة النقدية للشركة.'
                    : 'The system integrates with banks and electronic payment systems to accelerate collection process and improve company cash liquidity.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Real Use Cases Section */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '12. حالات الاستخدام العملية' : '12. Real Use Cases'}
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {[
                  {
                    title: language === 'ar' ? 'مشاريع البناء السكني والتجاري' : 'Residential & Commercial Construction',
                    desc: language === 'ar' ? 'إدارة مشاريع البناء من التخطيط إلى التسليم مع تتبع المواد وفواتير التقدم' : 'Manage construction projects from planning to delivery with material tracking and progress billing',
                    icon: <Building className="h-6 w-6" />
                  },
                  {
                    title: language === 'ar' ? 'مشاريع البنية التحتية' : 'Infrastructure Development',
                    desc: language === 'ar' ? 'مشاريع البنية التحتية واسعة النطاق مع التخطيط متعدد المراحل والامتثال الحكومي' : 'Large-scale infrastructure projects with multi-phase planning and government compliance',
                    icon: <MapPin className="h-6 w-6" />
                  },
                  {
                    title: language === 'ar' ? 'مقاولات الكهرباء والسباكة والميكانيكا' : 'MEP Contracting',
                    desc: language === 'ar' ? 'مشاريع الأنظمة الميكانيكية والكهربائية والسباكة مع معدات متخصصة وتتبع العمالة' : 'Mechanical, electrical, and plumbing projects with specialized equipment and labor tracking',
                    icon: <Zap className="h-6 w-6" />
                  },
                  {
                    title: language === 'ar' ? 'التجديد والصيانة' : 'Renovation & Maintenance',
                    desc: language === 'ar' ? 'عقود صيانة المباني مع أوامر العمل المتكررة والجدولة الوقائية' : 'Building maintenance contracts with recurring work orders and preventive scheduling',
                    icon: <HardHat className="h-6 w-6" />
                  },
                  {
                    title: language === 'ar' ? 'التشطيبات الداخلية' : 'Interior Fit-out',
                    desc: language === 'ar' ? 'مشاريع تشطيب المكاتب والمحلات التجارية مع تنسيق التصميم وإدارة المواد' : 'Office and retail space fit-out projects with design coordination and material management',
                    icon: <Package className="h-6 w-6" />
                  },
                  {
                    title: language === 'ar' ? 'مشاريع تنسيق الحدائق' : 'Landscaping Projects',
                    desc: language === 'ar' ? 'تصميم وتنفيذ المناظر الطبيعية مع عقود الصيانة الموسمية' : 'Landscape design and installation with seasonal maintenance contracts',
                    icon: <Globe className="h-6 w-6" />
                  }
                ].map((useCase, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className={`flex gap-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <div className="p-3 bg-primary/10 rounded-lg text-primary">
                          {useCase.icon}
                        </div>
                        <div className={`flex-1 ${language === 'ar' ? 'text-right' : ''}`}>
                          <h3 className="font-bold text-lg text-gray-900 mb-2">{useCase.title}</h3>
                          <p className="text-gray-600 text-sm leading-relaxed">{useCase.desc}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Conclusion Section */}
        <section className="py-12 bg-gradient-to-br from-primary/5 to-primary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className={`text-center mb-8 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'الخلاصة' : 'Conclusion'}
                </h2>
                <p className={`text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'نظام أودو المقاولات يوفر حلاً شاملاً لإدارة مشاريع البناء والتشييد بكفاءة عالية. من خلال الميزات المتقدمة لتتبع التكاليف وإدارة المشاريع، يمكن لشركات المقاولات تحسين هوامشها الربحية وضمان تسليم المشاريع في الوقت المحدد.'
                    : 'Odoo Contracting provides a comprehensive solution for efficiently managing construction and building projects. Through advanced cost tracking and project management features, contracting companies can improve their profit margins and ensure on-time project delivery.'
                  }
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className={`text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <h3 className={`text-2xl font-black text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'هل أنت مستعد لرؤية مشاريعك على هذه الشاشات؟' : 'Ready to see your projects on these screens?'}
                  </h3>
                  <p className={`text-gray-600 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'احصل على عرض توضيحي مخصص لنظام أودو المقاولات واكتشف كيف يمكنه تحويل إدارة مشاريعك'
                      : 'Get a customized demo of Odoo Contracting and discover how it can transform your project management'
                    }
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/contact">
                      <Button size="lg" className="rounded-full px-8">
                        {language === 'ar' ? 'طلب عرض توضيحي' : 'Request a Demo'}
                        <ArrowRight className={`h-5 w-5 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
                      </Button>
                    </Link>
                    <Button onClick={handleCall} variant="outline" size="lg" className="rounded-full px-8">
                      <Phone className={`h-5 w-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {language === 'ar' ? 'اتصل بنا الآن' : 'Call Now'}
                    </Button>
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
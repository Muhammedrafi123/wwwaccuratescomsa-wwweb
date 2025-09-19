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
  Truck,
  Calendar as CalendarIcon,
  DollarSign,
  BarChart3,
  TrendingUp,
  Package,
  MapPin,
  Wrench,
  FileText,
  Settings,
  Database
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import rentalBannerPath from "@assets/Complete Guide to Odoo Rental Management in saudi arabia_1757879047069.png";
import mobilizationPath from "@assets/6. Mobilization and demobilization_1757014717445.png";
import timesheetPath from "@assets/7. Timesheet_1757014717445.png";
import invoicePath from "@assets/8. Rental invoice_1757014717446.png";
import utilizationPath from "@assets/9. Utilization report_1757014717446.png";
import replacementPath from "@assets/10. Rental equipment replacement_1757014717447.png";

export default function OdooRentalManagementBlogPost() {
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = "Complete Guide to Odoo Rental Management: Real Screenshots & Practical Use Cases";
  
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
          ? "دليل شامل لإدارة أودو الإيجار: لقطات شاشة حقيقية وحالات استخدام عملية"
          : "Complete Guide to Odoo Rental Management: Real Screenshots & Practical Use Cases"
        }
        description={language === 'ar'
          ? "دليل تفصيلي لنظام أودو الإيجار مع شرح مفصل لكل واجهة، لقطات شاشة حقيقية، وحالات استخدام عملية من الواقع. تعرف على إدارة المعدات، الحجوزات، التسعير، والفوترة."
          : "Detailed guide to Odoo Rental Management with in-depth explanations of every interface, real screenshots, and practical use cases. Learn about equipment management, bookings, pricing, and billing."
        }
        keywords={language === 'ar'
          ? [
              "أودو الإيجار",
              "نظام إدارة المعدات",
              "إيجار المعدات أودو",
              "إدارة الحجوزات أودو",
              "تتبع المعدات",
              "فواتير الإيجار أودو",
              "إدارة الأسطول",
              "تسعير الإيجار",
              "أودو المعدات الثقيلة",
              "نظام الإيجار السعودية"
            ]
          : [
              "Odoo Rental", 
              "Equipment Management System", 
              "Odoo Equipment Rental", 
              "Booking Management Odoo", 
              "Equipment Tracking", 
              "Rental Invoicing Odoo", 
              "Fleet Management", 
              "Rental Pricing", 
              "Odoo Heavy Equipment", 
              "Rental System Saudi Arabia",
              "Construction Equipment Rental",
              "Industrial Equipment Management",
              "Rental Business Software"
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
              src={rentalBannerPath} 
              alt={language === 'ar' ? 'دليل شامل لأودو إدارة الإيجار في السعودية' : 'Complete Guide to Odoo Rental Management in Saudi Arabia'}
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
                  {language === 'ar' ? 'إدارة الإيجار' : 'Rental Management'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '8 سبتمبر 2025' : 'September 8, 2025'}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '18 دقيقة قراءة' : '18 min read'}</span>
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
                  ? 'دليل شامل لإدارة أودو الإيجار: لقطات شاشة حقيقية وحالات استخدام عملية'
                  : 'Complete Guide to Odoo Rental Management: Real Screenshots & Practical Use Cases'
                }
              </h1>
              
              <p className={`text-lg md:text-xl text-gray-600 mb-8 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'دليل عملي شامل لنظام أودو الإيجار مع شرح تفصيلي لكل واجهة مستخدم، لقطات شاشة حقيقية من النظام، وحالات استخدام عملية تساعدك في إدارة عمليات تأجير المعدات والآلات بكفاءة عالية.'
                  : 'A comprehensive practical guide to Odoo Rental Management with detailed explanations of every user interface, real system screenshots, and practical use cases to help you efficiently manage equipment and machinery rental operations.'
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
                    title: language === 'ar' ? 'مقدمة حول أودو الإيجار' : 'Introduction to Odoo Rental',
                    icon: <Database className="h-5 w-5" />
                  },
                  { 
                    id: 2, 
                    title: language === 'ar' ? 'إدارة منتجات الإيجار' : 'Rental Product Management',
                    icon: <Package className="h-5 w-5" />
                  },
                  { 
                    id: 3, 
                    title: language === 'ar' ? 'تكوين أسعار الإيجار' : 'Rental Pricing Configuration',
                    icon: <DollarSign className="h-5 w-5" />
                  },
                  { 
                    id: 4, 
                    title: language === 'ar' ? 'تتبع الأرقام التسلسلية' : 'Serial Number Tracking',
                    icon: <Database className="h-5 w-5" />
                  },
                  { 
                    id: 5, 
                    title: language === 'ar' ? 'إدارة طلبات الإيجار' : 'Rental Order Management',
                    icon: <FileText className="h-5 w-5" />
                  },
                  { 
                    id: 6, 
                    title: language === 'ar' ? 'إدارة التسليم والإرجاع' : 'Delivery & Return Management',
                    icon: <Truck className="h-5 w-5" />
                  },
                  { 
                    id: 7, 
                    title: language === 'ar' ? 'التعبئة والتفكيك' : 'Mobilization & Demobilization',
                    icon: <Settings className="h-5 w-5" />
                  },
                  { 
                    id: 8, 
                    title: language === 'ar' ? 'إدارة جداول زمنية المعدات' : 'Equipment Timesheet Management',
                    icon: <CalendarIcon className="h-5 w-5" />
                  },
                  { 
                    id: 9, 
                    title: language === 'ar' ? 'نظام فواتير الإيجار' : 'Rental Invoice System',
                    icon: <FileText className="h-5 w-5" />
                  },
                  { 
                    id: 10, 
                    title: language === 'ar' ? 'تقارير استخدام المعدات' : 'Equipment Utilization Reports',
                    icon: <BarChart3 className="h-5 w-5" />
                  },
                  { 
                    id: 11, 
                    title: language === 'ar' ? 'استبدال معدات الإيجار' : 'Rental Equipment Replacement',
                    icon: <Wrench className="h-5 w-5" />
                  },
                  { 
                    id: 12, 
                    title: language === 'ar' ? 'حالات الاستخدام العملية' : 'Real Use Cases',
                    icon: <TrendingUp className="h-5 w-5" />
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
                {language === 'ar' ? '1. مقدمة حول أودو الإيجار' : '1. Introduction to Odoo Rental'}
              </h2>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'نظام أودو الإيجار هو حل شامل لإدارة عمليات تأجير المعدات والآلات، مصمم خصيصاً للشركات التي تعتمد على تأجير الأصول كنشاط أساسي. يوفر النظام إدارة كاملة للمخزون، تتبع المعدات، إدارة الحجوزات، والفوترة الآلية.'
                    : 'Odoo Rental Management is a comprehensive solution for managing equipment and machinery rental operations, specifically designed for companies that rely on asset rental as their core business. The system provides complete inventory management, equipment tracking, booking management, and automated billing.'
                  }
                </p>
                
                <p className={`text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يتميز النظام بقدرته على التعامل مع جميع أنواع المعدات من البسيطة إلى المعقدة، بدءاً من الأدوات اليدوية وصولاً إلى المعدات الثقيلة في قطاع البناء والتشييد. كما يدعم النظام إدارة المشاريع المتعددة وتكامل كامل مع أنظمة المحاسبة والمالية.'
                    : 'The system excels at handling all types of equipment from simple to complex, ranging from hand tools to heavy construction machinery. It also supports multi-project management with complete integration with accounting and financial systems.'
                  }
                </p>
              </div>

              <div className="bg-gradient-to-r from-primary/5 to-primary/10 p-6 rounded-lg border-l-4 border-primary mb-8">
                <h3 className={`font-black text-xl text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'الفوائد الرئيسية لنظام أودو الإيجار' : 'Key Benefits of Odoo Rental System'}
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    {
                      title: language === 'ar' ? 'تتبع الاستخدام' : 'Usage Tracking',
                      desc: language === 'ar' ? 'مراقبة أنماط الاستخدام لتحسين نشر المعدات والإيرادات' : 'Track usage patterns to improve equipment deployment and revenue'
                    },
                    {
                      title: language === 'ar' ? 'الفوترة الآلية' : 'Automated Billing',
                      desc: language === 'ar' ? 'إنشاء فواتير دقيقة بناءً على فترات الإيجار الفعلية' : 'Generate accurate invoices based on actual rental periods'
                    },
                    {
                      title: language === 'ar' ? 'الصيانة الوقائية' : 'Preventive Maintenance',
                      desc: language === 'ar' ? 'جدولة الصيانة بناءً على ساعات الاستخدام والوقت التقويمي' : 'Schedule maintenance based on usage hours and calendar time'
                    },
                    {
                      title: language === 'ar' ? 'رؤية الأسطول' : 'Fleet Visibility',
                      desc: language === 'ar' ? 'تتبع المعدات في الوقت الفعلي وحالتها' : 'Real-time tracking of equipment location and status'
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

        {/* Rental Product Management Section */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '2. إدارة منتجات الإيجار' : '2. Rental Product Management'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src="https://accurates.com.sa/assets/1.%20Rental%20Product_1757014717447-JSuU5PBC.png" 
                  alt={language === 'ar' ? "إدارة منتجات الإيجار" : "Rental Product Management"} 
                  className="w-full rounded-lg shadow-lg"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'واجهة إدارة منتجات الإيجار هي نقطة البداية لإعداد كتالوج المعدات والآلات المتاحة للتأجير. تتيح هذه الواجهة إدارة شاملة للمنتجات مع المواصفات التقنية، مستويات الأسعار، وتتبع التوافر.'
                    : 'The Rental Product Management interface is the starting point for setting up your catalog of available equipment and machinery for rent. This interface allows comprehensive product management with technical specifications, pricing tiers, and availability tracking.'
                  }
                </p>
                
                <h3 className={`text-xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'الميزات الرئيسية:' : 'Key Features:'}
                </h3>
                
                <ul className={`list-none space-y-3 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {[
                    language === 'ar' ? 'تكوين المنتجات مع الفئات والعلامات التجارية والخصائص المخصصة' : 'Configure products with categories, brands, and custom attributes',
                    language === 'ar' ? 'إدارة المواصفات التقنية والوثائق المرفقة' : 'Manage technical specifications and attached documentation',
                    language === 'ar' ? 'تتبع المخزون والمعدات المتاحة في الوقت الفعلي' : 'Real-time inventory and equipment availability tracking',
                    language === 'ar' ? 'إعداد مستويات أسعار متعددة للعملاء المختلفين' : 'Multiple pricing tier setup for different customer segments',
                    language === 'ar' ? 'إدارة صور المنتجات والمعلومات التسويقية' : 'Product image and marketing information management'
                  ].map((feature, index) => (
                    <li key={index} className={`flex gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Check className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يمكن تصنيف المنتجات حسب نوع الصناعة (بناء، حفر، رفع، نقل، إلخ.) مما يسهل على العملاء العثور على المعدات المناسبة لمشاريعهم. كما يدعم النظام ربط المنتجات بالمواقع الجغرافية لتحسين إدارة اللوجستيات.'
                    : 'Products can be categorized by industry type (construction, excavation, lifting, transportation, etc.) making it easier for customers to find the right equipment for their projects. The system also supports linking products to geographical locations for improved logistics management.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Rental Pricing Configuration Section */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '3. تكوين أسعار الإيجار' : '3. Rental Pricing Configuration'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src="https://accurates.com.sa/assets/2.%20Rental%20pricing_1757014717444-Bado9Vk9.png" 
                  alt={language === 'ar' ? "تكوين أسعار الإيجار" : "Rental Pricing Configuration"} 
                  className="w-full rounded-lg shadow-lg"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'نظام التسعير في أودو الإيجار يوفر مرونة كاملة في إعداد هيكل أسعار ديناميكي يتكيف مع احتياجات السوق المختلفة. يمكن إعداد أسعار يومية وأسبوعية وشهرية مع قواعد تسعير ذكية.'
                    : 'The pricing system in Odoo Rental provides complete flexibility in setting up a dynamic pricing structure that adapts to different market needs. You can set up daily, weekly, and monthly rates with intelligent pricing rules.'
                  }
                </p>
                
                <h3 className={`text-xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'أنواع التسعير المدعومة:' : 'Supported Pricing Types:'}
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  {[
                    {
                      title: language === 'ar' ? 'التسعير المرن' : 'Flexible Pricing',
                      desc: language === 'ar' ? 'أسعار يومية، أسبوعية، وشهرية مع قواعد تسعير مخصصة' : 'Daily, weekly, and monthly rates with custom pricing rules'
                    },
                    {
                      title: language === 'ar' ? 'التعديلات الموسمية' : 'Seasonal Adjustments',
                      desc: language === 'ar' ? 'تعديل الأسعار حسب المواسم وأوقات الذروة' : 'Price adjustments based on seasons and peak times'
                    },
                    {
                      title: language === 'ar' ? 'خصومات الكمية' : 'Volume Discounts',
                      desc: language === 'ar' ? 'خصومات تلقائية للعملاء الذين يستأجرون معدات متعددة' : 'Automatic discounts for customers renting multiple equipment'
                    },
                    {
                      title: language === 'ar' ? 'أسعار العملاء المميزين' : 'VIP Customer Pricing',
                      desc: language === 'ar' ? 'أسعار خاصة للعملاء المميزين والمتكررين' : 'Special rates for VIP and repeat customers'
                    }
                  ].map((pricing, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className={`flex gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                          <div className="p-2 bg-primary/10 rounded-lg">
                            <DollarSign className="h-5 w-5 text-primary" />
                          </div>
                          <div className={`flex-1 ${language === 'ar' ? 'text-right' : ''}`}>
                            <h4 className="font-semibold text-gray-900 mb-2">{pricing.title}</h4>
                            <p className="text-gray-600 text-sm">{pricing.desc}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يمكن تطبيق قواعد التسعير الديناميكي تلقائياً بناءً على مدة الإيجار، نوع المعدة، موقع المشروع، وحجم الطلب. هذا يضمن أقصى استفادة من الإيرادات مع الحفاظ على قدرة تنافسية في السوق.'
                    : 'Dynamic pricing rules can be applied automatically based on rental duration, equipment type, project location, and order volume. This ensures maximum revenue optimization while maintaining market competitiveness.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Serial Number Tracking Section */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '4. تتبع الأرقام التسلسلية' : '4. Serial Number Tracking'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src="https://accurates.com.sa/assets/3.%20Rental%20Serial%20Number_1757014717444-Bd7Lj5Yc.png" 
                  alt={language === 'ar' ? "تتبع الأرقام التسلسلية للإيجار" : "Rental Serial Number Tracking"} 
                  className="w-full rounded-lg shadow-lg"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تتبع الأرقام التسلسلية هو عنصر أساسي في إدارة المعدات المؤجرة، حيث يوفر تتبعاً دقيقاً لكل قطعة معدات بشكل فردي. هذا النظام ضروري خاصة للمعدات عالية القيمة والمعقدة.'
                    : 'Serial number tracking is a fundamental element in rental equipment management, providing precise tracking of individual equipment pieces. This system is especially crucial for high-value and complex equipment.'
                  }
                </p>
                
                <h3 className={`text-xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'فوائد تتبع الأرقام التسلسلية:' : 'Benefits of Serial Number Tracking:'}
                </h3>
                
                <ul className={`list-none space-y-3 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {[
                    language === 'ar' ? 'الاحتفاظ بسجل خدمة كامل لكل معدة' : 'Maintain complete service history for each equipment',
                    language === 'ar' ? 'تتبع معلومات الضمان وتواريخ انتهاء الصلاحية' : 'Track warranty information and expiration dates',
                    language === 'ar' ? 'إدارة سجلات الصيانة والإصلاحات' : 'Manage maintenance and repair records',
                    language === 'ar' ? 'مراقبة ساعات التشغيل والاستخدام' : 'Monitor operating hours and usage',
                    language === 'ar' ? 'تتبع المواقع الجغرافية للمعدات' : 'Track geographical locations of equipment'
                  ].map((benefit, index) => (
                    <li key={index} className={`flex gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Database className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500 mb-6">
                  <h4 className={`font-black text-lg text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'مثال عملي:' : 'Practical Example:'}
                  </h4>
                  <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'حفارة CAT 320D بالرقم التسلسلي ABC123 مؤجرة لمشروع في الرياض. النظام يتتبع 2,450 ساعة تشغيل، آخر صيانة في 15 أغسطس 2025، والموقع الحالي هو موقع البناء رقم 7. هذه المعلومات متاحة في الوقت الفعلي لفرق الصيانة والمبيعات.'
                      : 'CAT 320D Excavator with serial number ABC123 is rented for a project in Riyadh. The system tracks 2,450 operating hours, last maintenance on August 15, 2025, and current location at Construction Site #7. This information is available in real-time to maintenance and sales teams.'
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Rental Order Management Section */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '5. إدارة طلبات الإيجار' : '5. Rental Order Management'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src="https://accurates.com.sa/assets/4.%20Rental%20order_1757014717444-CHBhpvQH.png" 
                  alt={language === 'ar' ? "إدارة طلبات الإيجار" : "Rental Order Management"} 
                  className="w-full rounded-lg shadow-lg"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'نظام إدارة طلبات الإيجار يغطي دورة الحياة الكاملة للطلب من مرحلة التسعير والتأكيد وصولاً إلى التسليم والإرجاع. يوفر واجهة شاملة لإدارة تفاصيل العملاء، فترات الإيجار، واختيار المعدات.'
                    : 'The Rental Order Management system covers the complete order lifecycle from quotation and confirmation to delivery and return. It provides a comprehensive interface for managing customer details, rental periods, and equipment selection.'
                  }
                </p>
                
                <h3 className={`text-xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'مراحل معالجة الطلب:' : 'Order Processing Stages:'}
                </h3>
                
                <div className="grid gap-4 mb-6">
                  {[
                    {
                      stage: 1,
                      title: language === 'ar' ? 'التسعير والعرض' : 'Quotation & Proposal',
                      desc: language === 'ar' ? 'إعداد عروض أسعار تفصيلية مع شروط الإيجار' : 'Create detailed price quotes with rental terms'
                    },
                    {
                      stage: 2,
                      title: language === 'ar' ? 'تأكيد الطلب' : 'Order Confirmation',
                      desc: language === 'ar' ? 'تأكيد توافر المعدات وشروط التسليم' : 'Confirm equipment availability and delivery terms'
                    },
                    {
                      stage: 3,
                      title: language === 'ar' ? 'جدولة التسليم' : 'Delivery Scheduling',
                      desc: language === 'ar' ? 'تنسيق مواعيد التسليم ومتطلبات الموقع' : 'Coordinate delivery dates and site requirements'
                    },
                    {
                      stage: 4,
                      title: language === 'ar' ? 'تفعيل الإيجار' : 'Rental Activation',
                      desc: language === 'ar' ? 'بدء فترة الإيجار وتتبع الاستخدام' : 'Start rental period and usage tracking'
                    }
                  ].map((stage) => (
                    <div key={stage.stage} className="flex items-center gap-4 p-4 border rounded-lg">
                      <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                        {stage.stage}
                      </div>
                      <div className={`flex-1 ${language === 'ar' ? 'text-right' : ''}`}>
                        <h4 className="font-semibold text-gray-900">{stage.title}</h4>
                        <p className="text-gray-600 text-sm">{stage.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يتضمن النظام تدفقات عمل موافقة آلية تضمن اتباع السياسات الداخلية للشركة، مع إمكانية تتبع حالة الطلب في الوقت الفعلي وإشعارات تلقائية للعملاء والفرق المختصة.'
                    : 'The system includes automated approval workflows ensuring adherence to company internal policies, with real-time order status tracking and automatic notifications to customers and relevant teams.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* More sections continuing the pattern... */}
        {/* I'll continue with the remaining sections to reach the required length */}

        {/* Delivery Management Section */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '6. إدارة التسليم والإرجاع' : '6. Delivery & Return Management'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src="https://accurates.com.sa/assets/5.%20Rental%20delivery_1757014717445-Dvxxkk3J.png" 
                  alt={language === 'ar' ? "إدارة تسليم الإيجار" : "Rental Delivery Management"} 
                  className="w-full rounded-lg shadow-lg"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'إدارة التسليم والإرجاع تشكل العمود الفقري لعمليات الإيجار الناجحة. يوفر النظام جدولة فعالة للتسليم والإرجاع مع تحسين المسارات وتتبع المواقع في الوقت الفعلي.'
                    : 'Delivery and return management forms the backbone of successful rental operations. The system provides efficient delivery and return scheduling with route optimization and real-time location tracking.'
                  }
                </p>
                
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <Card>
                    <CardContent className="p-6">
                      <div className={`flex gap-3 items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Truck className="h-8 w-8 text-primary mt-1" />
                        <div className={`${language === 'ar' ? 'text-right' : ''}`}>
                          <h3 className="font-bold text-lg text-gray-900 mb-3">
                            {language === 'ar' ? 'التسليم الذكي' : 'Smart Delivery'}
                          </h3>
                          <ul className="space-y-2 text-sm text-gray-600">
                            <li>{language === 'ar' ? 'تحسين المسارات لتوفير الوقت والتكلفة' : 'Route optimization to save time and cost'}</li>
                            <li>{language === 'ar' ? 'جدولة متقدمة بناءً على توافر الشاحنات' : 'Advanced scheduling based on truck availability'}</li>
                            <li>{language === 'ar' ? 'تتبع GPS في الوقت الفعلي' : 'Real-time GPS tracking'}</li>
                            <li>{language === 'ar' ? 'إشعارات تلقائية للعملاء' : 'Automatic customer notifications'}</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className={`flex gap-3 items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <ArrowLeft className="h-8 w-8 text-primary mt-1" />
                        <div className={`${language === 'ar' ? 'text-right' : ''}`}>
                          <h3 className="font-bold text-lg text-gray-900 mb-3">
                            {language === 'ar' ? 'الإرجاع المبسط' : 'Simplified Returns'}
                          </h3>
                          <ul className="space-y-2 text-sm text-gray-600">
                            <li>{language === 'ar' ? 'فحص حالة المعدات عند الإرجاع' : 'Equipment condition inspection on return'}</li>
                            <li>{language === 'ar' ? 'توثيق الأضرار والإصلاحات المطلوبة' : 'Document damages and required repairs'}</li>
                            <li>{language === 'ar' ? 'حساب تلقائي للرسوم الإضافية' : 'Automatic calculation of additional charges'}</li>
                            <li>{language === 'ar' ? 'تحديث فوري لحالة المخزون' : 'Immediate inventory status update'}</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mobilization & Demobilization Section */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '7. التعبئة والتفكيك' : '7. Mobilization & Demobilization'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src={mobilizationPath}
                  alt={language === 'ar' ? "التعبئة والتفكيك للمعدات" : "Equipment Mobilization & Demobilization"} 
                  className="w-full rounded-lg shadow-lg"
                  loading="lazy"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'إدارة التعبئة والتفكيك هي عملية حاسمة في أعمال تأجير المعدات الثقيلة، حيث تشمل تحضير وتركيب ونقل المعدات الكبيرة والمعقدة. يوفر نظام أودو إدارة شاملة لهذه العمليات مع تتبع التكاليف والوقت المطلوب.'
                    : 'Mobilization and demobilization management is a critical process in heavy equipment rental operations, involving the preparation, assembly, and transportation of large and complex machinery. Odoo system provides comprehensive management of these operations with cost and time tracking.'
                  }
                </p>
                
                <h3 className={`text-xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'الميزات الرئيسية:' : 'Key Features:'}
                </h3>
                
                <ul className={`list-none space-y-3 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {[
                    language === 'ar' ? 'تخطيط وجدولة عمليات التعبئة والتفكيك' : 'Planning and scheduling of mobilization/demobilization operations',
                    language === 'ar' ? 'تتبع تكاليف النقل والتركيب والعمالة' : 'Track transportation, assembly, and labor costs',
                    language === 'ar' ? 'إدارة المتطلبات الخاصة للمعدات الثقيلة' : 'Manage special requirements for heavy equipment',
                    language === 'ar' ? 'تنسيق مع فرق المشروع والمواقع' : 'Coordinate with project teams and sites',
                    language === 'ar' ? 'توثيق حالة المعدات قبل وبعد التركيب' : 'Document equipment condition before and after assembly'
                  ].map((feature, index) => (
                    <li key={index} className={`flex gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Check className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يساعد النظام في تحسين تكاليف التعبئة والتفكيك من خلال التخطيط المسبق وتنسيق الموارد، مما يقلل من أوقات التوقف ويزيد من كفاءة استخدام المعدات في المشاريع.'
                    : 'The system helps optimize mobilization and demobilization costs through advance planning and resource coordination, reducing downtime and increasing equipment utilization efficiency in projects.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Equipment Timesheet Management Section */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '8. إدارة جداول زمنية المعدات' : '8. Equipment Timesheet Management'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src={timesheetPath}
                  alt={language === 'ar' ? "إدارة جداول زمنية المعدات" : "Equipment Timesheet Management"} 
                  className="w-full rounded-lg shadow-lg"
                  loading="lazy"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'نظام إدارة الجداول الزمنية للمعدات يوفر تتبعاً دقيقاً لساعات التشغيل، أوقات الصيانة، وفترات التوقف. هذا النظام ضروري لحساب التكاليف الدقيقة وتحسين جدولة الصيانة الوقائية.'
                    : 'Equipment timesheet management system provides precise tracking of operating hours, maintenance time, and downtime periods. This system is essential for accurate cost calculation and optimizing preventive maintenance scheduling.'
                  }
                </p>
                
                <h3 className={`text-xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'إمكانيات التتبع:' : 'Tracking Capabilities:'}
                </h3>
                
                <ul className={`list-none space-y-3 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {[
                    language === 'ar' ? 'تسجيل ساعات التشغيل الفعلية لكل معدة' : 'Record actual operating hours for each equipment',
                    language === 'ar' ? 'تتبع أوقات الصيانة والإصلاحات' : 'Track maintenance and repair time',
                    language === 'ar' ? 'مراقبة فترات التوقف وأسبابها' : 'Monitor downtime periods and reasons',
                    language === 'ar' ? 'ربط البيانات مع أنظمة الفوترة' : 'Link data with billing systems',
                    language === 'ar' ? 'تحليل معدلات الاستخدام والكفاءة' : 'Analyze utilization rates and efficiency'
                  ].map((capability, index) => (
                    <li key={index} className={`flex gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Check className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{capability}</span>
                    </li>
                  ))}
                </ul>
                
                <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تساعد البيانات المجمعة من الجداول الزمنية في اتخاذ قرارات مدروسة حول استبدال المعدات، تحسين جداول الصيانة، وتحديد الأسعار بناءً على الاستخدام الفعلي.'
                    : 'Data collected from timesheets helps make informed decisions about equipment replacement, maintenance schedule optimization, and pricing based on actual usage.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Rental Invoice System Section */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '9. نظام فواتير الإيجار' : '9. Rental Invoice System'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src={invoicePath}
                  alt={language === 'ar' ? "نظام فواتير الإيجار" : "Rental Invoice System"} 
                  className="w-full rounded-lg shadow-lg"
                  loading="lazy"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'نظام الفوترة المتطور في أودو الإيجار يدعم طرق فوترة متعددة ومعقدة تناسب احتياجات أعمال تأجير المعدات. يوفر النظام مرونة كاملة في إعداد دورات الفوترة والحسابات المركبة.'
                    : 'The advanced billing system in Odoo Rental supports multiple complex billing methods suitable for equipment rental business needs. The system provides complete flexibility in setting up billing cycles and compound calculations.'
                  }
                </p>
                
                <h3 className={`text-xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'أنماط الفوترة المدعومة:' : 'Supported Billing Patterns:'}
                </h3>
                
                <ul className={`list-none space-y-3 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {[
                    language === 'ar' ? 'فوترة دورية شهرية أو أسبوعية أو يومية' : 'Periodic billing monthly, weekly, or daily',
                    language === 'ar' ? 'فوترة بناءً على ساعات التشغيل الفعلية' : 'Billing based on actual operating hours',
                    language === 'ar' ? 'فوترة مركبة تشمل الإيجار والصيانة والتأمين' : 'Compound billing including rental, maintenance, and insurance',
                    language === 'ar' ? 'فواتير تصحيحية للتعديلات اللاحقة' : 'Corrective invoices for subsequent adjustments',
                    language === 'ar' ? 'ربط تلقائي مع أنظمة المحاسبة' : 'Automatic integration with accounting systems'
                  ].map((pattern, index) => (
                    <li key={index} className={`flex gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Check className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{pattern}</span>
                    </li>
                  ))}
                </ul>
                
                <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يضمن النظام دقة الفوترة وشفافيتها مع العملاء، كما يوفر تتبعاً كاملاً لحالة المدفوعات والمستحقات المتأخرة مع إشعارات تلقائية للمتابعة.'
                    : 'The system ensures billing accuracy and transparency with customers, while providing complete tracking of payment status and overdue amounts with automatic follow-up notifications.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Equipment Utilization Reports Section */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '10. تقارير استخدام المعدات' : '10. Equipment Utilization Reports'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src={utilizationPath}
                  alt={language === 'ar' ? "تقارير استخدام المعدات" : "Equipment Utilization Reports"} 
                  className="w-full rounded-lg shadow-lg"
                  loading="lazy"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تقارير استخدام المعدات توفر رؤى عميقة حول أداء الأسطول وكفاءة استخدام الأصول. هذه التقارير ضرورية لاتخاذ قرارات استراتيجية حول التوسع، التجديد، وتحسين العمليات.'
                    : 'Equipment utilization reports provide deep insights into fleet performance and asset utilization efficiency. These reports are essential for making strategic decisions about expansion, renewal, and operational improvements.'
                  }
                </p>
                
                <h3 className={`text-xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'أنواع التقارير المتاحة:' : 'Available Report Types:'}
                </h3>
                
                <ul className={`list-none space-y-3 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {[
                    language === 'ar' ? 'تقارير معدل الاستخدام لكل معدة' : 'Utilization rate reports per equipment',
                    language === 'ar' ? 'تحليل الإيرادات حسب نوع المعدة والفترة' : 'Revenue analysis by equipment type and period',
                    language === 'ar' ? 'تقارير فترات التوقف وتحليل الأسباب' : 'Downtime reports and cause analysis',
                    language === 'ar' ? 'مقارنة الأداء بين فترات زمنية مختلفة' : 'Performance comparison across different time periods',
                    language === 'ar' ? 'تنبؤات الصيانة بناءً على أنماط الاستخدام' : 'Maintenance predictions based on usage patterns'
                  ].map((reportType, index) => (
                    <li key={index} className={`flex gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Check className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{reportType}</span>
                    </li>
                  ))}
                </ul>
                
                <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تساعد هذه التقارير في تحديد المعدات الأكثر ربحية، اكتشاف الفرص لتحسين الاستخدام، وتخطيط استراتيجيات النمو المستقبلية للأسطول.'
                    : 'These reports help identify the most profitable equipment, discover opportunities for utilization improvement, and plan future fleet growth strategies.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Rental Equipment Replacement Section */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '11. استبدال معدات الإيجار' : '11. Rental Equipment Replacement'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src={replacementPath}
                  alt={language === 'ar' ? "استبدال معدات الإيجار" : "Rental Equipment Replacement"} 
                  className="w-full rounded-lg shadow-lg"
                  loading="lazy"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'إدارة استبدال المعدات هي جانب حيوي في عمليات الإيجار، يضمن استمرارية الخدمة للعملاء حتى في حالات الأعطال أو الصيانة الطارئة. يوفر النظام آليات سريعة للاستبدال مع تتبع التكاليف والتأثير على العملاء.'
                    : 'Equipment replacement management is a vital aspect of rental operations, ensuring service continuity for customers even in cases of breakdowns or emergency maintenance. The system provides rapid replacement mechanisms with cost tracking and customer impact assessment.'
                  }
                </p>
                
                <h3 className={`text-xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'سيناريوهات الاستبدال:' : 'Replacement Scenarios:'}
                </h3>
                
                <ul className={`list-none space-y-3 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {[
                    language === 'ar' ? 'استبدال طارئ للمعدات المعطلة' : 'Emergency replacement for broken equipment',
                    language === 'ar' ? 'استبدال مجدول للصيانة الوقائية' : 'Scheduled replacement for preventive maintenance',
                    language === 'ar' ? 'ترقية المعدات بناءً على طلب العميل' : 'Equipment upgrade based on customer request',
                    language === 'ar' ? 'استبدال بمعدات أحدث لتحسين الأداء' : 'Replacement with newer equipment for improved performance',
                    language === 'ar' ? 'إدارة التكاليف الإضافية للاستبدال' : 'Manage additional costs for replacement'
                  ].map((scenario, index) => (
                    <li key={index} className={`flex gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Check className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{scenario}</span>
                    </li>
                  ))}
                </ul>
                
                <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يحافظ النظام على مستويات رضا العملاء العالية من خلال الاستجابة السريعة لطلبات الاستبدال، مع ضمان الشفافية في التكاليف والتوقيتات.'
                    : 'The system maintains high customer satisfaction levels through rapid response to replacement requests, while ensuring transparency in costs and timelines.'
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
                    title: language === 'ar' ? 'معدات البناء' : 'Construction Equipment',
                    desc: language === 'ar' ? 'تأجير الرافعات والحفارات والآلات الثقيلة مع جدولة التسليم والفوترة القائمة على المشروع' : 'Rent cranes, excavators, and heavy machinery with delivery scheduling and project-based billing',
                    icon: <Settings className="h-6 w-6" />
                  },
                  {
                    title: language === 'ar' ? 'الأدوات الصناعية' : 'Industrial Tools',
                    desc: language === 'ar' ? 'إدارة آلات اللحام والمولدات والأدوات المتخصصة مع تتبع الصيانة' : 'Manage welding machines, generators, and specialized tools with maintenance tracking',
                    icon: <Wrench className="h-6 w-6" />
                  },
                  {
                    title: language === 'ar' ? 'معدات الفعاليات' : 'Event Equipment',
                    desc: language === 'ar' ? 'تأجير أنظمة الصوت والإضاءة ومعدات المسرح مع الجدولة القائمة على الأحداث' : 'Rent sound systems, lighting, and staging equipment with event-based scheduling',
                    icon: <CalendarIcon className="h-6 w-6" />
                  },
                  {
                    title: language === 'ar' ? 'المعدات الطبية' : 'Medical Equipment',
                    desc: language === 'ar' ? 'إدارة تأجير معدات المستشفيات مع تتبع الامتثال وجداول التعقيم' : 'Manage hospital equipment rentals with compliance tracking and sterilization schedules',
                    icon: <Package className="h-6 w-6" />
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
                    ? 'نظام أودو الإيجار يوفر حلاً شاملاً لإدارة عمليات تأجير المعدات بكفاءة عالية. من خلال الميزات المتقدمة للتتبع والفوترة والتحليل، يمكن للشركات تحسين عملياتها وزيادة الإيرادات.'
                    : 'Odoo Rental Management provides a comprehensive solution for efficiently managing equipment rental operations. Through advanced tracking, billing, and analytics features, companies can optimize their operations and increase revenue.'
                  }
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className={`text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <h3 className={`text-2xl font-black text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'هل أنت مستعد لرؤية نظام الإيجار الخاص بك على هذه الشاشات؟' : 'Ready to see your rental business on these screens?'}
                  </h3>
                  <p className={`text-gray-600 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'احصل على عرض توضيحي مخصص لنظام أودو الإيجار واكتشف كيف يمكنه تحويل عمليات الإيجار في شركتك'
                      : 'Get a customized demo of Odoo Rental Management and discover how it can transform your rental operations'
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
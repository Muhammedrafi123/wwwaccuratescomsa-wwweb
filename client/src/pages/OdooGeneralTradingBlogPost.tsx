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
  ShoppingCart
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import tradingBannerPath from "@assets/Complete Guide to Odoo General Trading in saudi arabia_1757879497923.png";

export default function OdooGeneralTradingBlogPost() {
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = "Complete Guide to Odoo General Trading: Real Screenshots & Practical Use Cases";
  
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
          ? "دليل شامل لأودو التجارة العامة: لقطات شاشة حقيقية وحالات استخدام عملية"
          : "Complete Guide to Odoo General Trading: Real Screenshots & Practical Use Cases"
        }
        description={language === 'ar'
          ? "دليل تفصيلي لنظام أودو التجارة العامة والمبيعات مع شرح مفصل لكل واجهة، لقطات شاشة حقيقية، وحالات استخدام عملية من الواقع. تعرف على إدارة العملاء، المبيعات، والتحليلات."
          : "Detailed guide to Odoo General Trading and Sales Management with in-depth explanations of every interface, real screenshots, and practical use cases. Learn about customer management, sales pipelines, and analytics."
        }
        keywords={language === 'ar'
          ? [
              "أودو التجارة العامة",
              "نظام إدارة المبيعات",
              "أودو CRM",
              "إدارة العملاء أودو",
              "المبيعات أودو",
              "تحليلات المبيعات",
              "إدارة الفواتير",
              "نظام التجارة السعودية",
              "أودو الشركات التجارية",
              "إدارة المخزون التجاري"
            ]
          : [
              "Odoo General Trading", 
              "Sales Management System", 
              "Odoo CRM", 
              "Customer Management Odoo", 
              "Odoo Sales", 
              "Sales Analytics", 
              "Invoice Management", 
              "Trading System Saudi Arabia", 
              "Odoo Trading Companies", 
              "Commercial Inventory Management",
              "B2B Sales Management",
              "Import Export Management",
              "Wholesale Distribution"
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
              src={tradingBannerPath} 
              alt={language === 'ar' ? 'دليل شامل لأودو التجارة العامة في السعودية' : 'Complete Guide to Odoo General Trading in Saudi Arabia'}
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
                  {language === 'ar' ? 'التجارة العامة' : 'General Trading'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '8 سبتمبر 2025' : 'September 8, 2025'}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '16 دقيقة قراءة' : '16 min read'}</span>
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
                  ? 'دليل شامل لأودو التجارة العامة: لقطات شاشة حقيقية وحالات استخدام عملية'
                  : 'Complete Guide to Odoo General Trading: Real Screenshots & Practical Use Cases'
                }
              </h1>
              
              <p className={`text-lg md:text-xl text-gray-600 mb-8 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'دليل عملي شامل لنظام أودو التجارة العامة والمبيعات مع شرح تفصيلي لكل واجهة مستخدم، لقطات شاشة حقيقية من النظام، وحالات استخدام عملية تساعدك في إدارة عمليات البيع والعملاء بكفاءة عالية.'
                  : 'A comprehensive practical guide to Odoo General Trading and Sales Management with detailed explanations of every user interface, real system screenshots, and practical use cases to help you efficiently manage sales operations and customer relationships.'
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
                    title: language === 'ar' ? 'مقدمة حول أودو التجارة العامة' : 'Introduction to Odoo General Trading',
                    icon: <ShoppingCart className="h-5 w-5" />
                  },
                  { 
                    id: 2, 
                    title: language === 'ar' ? 'أنابيب إدارة علاقات العملاء' : 'CRM Pipeline Management',
                    icon: <TrendingUp className="h-5 w-5" />
                  },
                  { 
                    id: 3, 
                    title: language === 'ar' ? 'إدارة العملاء المحتملين' : 'Lead Management System',
                    icon: <Target className="h-5 w-5" />
                  },
                  { 
                    id: 4, 
                    title: language === 'ar' ? 'قاعدة بيانات العملاء' : 'Customer Database Management',
                    icon: <Users className="h-5 w-5" />
                  },
                  { 
                    id: 5, 
                    title: language === 'ar' ? 'تحليل الفواتير والإيرادات' : 'Invoice & Revenue Analytics',
                    icon: <BarChart3 className="h-5 w-5" />
                  },
                  { 
                    id: 6, 
                    title: language === 'ar' ? 'إدارة الفواتير' : 'Invoice Management System',
                    icon: <FileText className="h-5 w-5" />
                  },
                  { 
                    id: 7, 
                    title: language === 'ar' ? 'تتبع المدفوعات' : 'Payment Tracking System',
                    icon: <CreditCard className="h-5 w-5" />
                  },
                  { 
                    id: 8, 
                    title: language === 'ar' ? 'تحليل خط الأنابيب' : 'Pipeline Analytics',
                    icon: <BarChart3 className="h-5 w-5" />
                  },
                  { 
                    id: 9, 
                    title: language === 'ar' ? 'كتالوج المنتجات' : 'Product Catalog Management',
                    icon: <Package className="h-5 w-5" />
                  },
                  { 
                    id: 10, 
                    title: language === 'ar' ? 'إدارة عروض الأسعار' : 'Quotation Management',
                    icon: <FileText className="h-5 w-5" />
                  },
                  { 
                    id: 11, 
                    title: language === 'ar' ? 'تحليلات المبيعات' : 'Sales Analytics Dashboard',
                    icon: <TrendingUp className="h-5 w-5" />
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
                {language === 'ar' ? '1. مقدمة حول أودو التجارة العامة' : '1. Introduction to Odoo General Trading'}
              </h2>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'نظام أودو التجارة العامة هو حل شامل لإدارة عمليات البيع وعلاقات العملاء، مصمم خصيصاً للشركات التجارية التي تحتاج إلى إدارة محفظة عملاء واسعة ومتنوعة. يوفر النظام إدارة كاملة للمبيعات، تتبع العملاء المحتملين، إدارة الفواتير، والتحليلات المتقدمة.'
                    : 'Odoo General Trading is a comprehensive solution for managing sales operations and customer relationships, specifically designed for trading companies that need to manage a diverse and extensive customer portfolio. The system provides complete sales management, lead tracking, invoice management, and advanced analytics.'
                  }
                </p>
                
                <p className={`text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يتميز النظام بقدرته على التعامل مع جميع أنواع الأعمال التجارية من تجارة التجزئة إلى التجارة بالجملة، بدءاً من الاستيراد والتصدير وصولاً إلى التوزيع المحلي. كما يدعم النظام إدارة العملات المتعددة والتكامل الكامل مع أنظمة المحاسبة والمالية.'
                    : 'The system excels at handling all types of trading businesses from retail to wholesale, ranging from import/export operations to local distribution. It also supports multi-currency management with complete integration with accounting and financial systems.'
                  }
                </p>
              </div>

              <div className="bg-gradient-to-r from-primary/5 to-primary/10 p-6 rounded-lg border-l-4 border-primary mb-8">
                <h3 className={`font-black text-xl text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'الفوائد الرئيسية لنظام أودو التجارة العامة' : 'Key Benefits of Odoo General Trading System'}
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    {
                      title: language === 'ar' ? 'زيادة سرعة المبيعات' : 'Increase Sales Velocity',
                      desc: language === 'ar' ? 'عملية مبيعات مبسطة تقلل من وقت إغلاق الصفقات بنسبة 40%' : 'Streamlined sales process reduces deal closing time by 40%'
                    },
                    {
                      title: language === 'ar' ? 'تحويل أفضل للعملاء المحتملين' : 'Better Lead Conversion',
                      desc: language === 'ar' ? 'تنظيم خطوط الأنابيب والمتابعة يعزز معدلات التحويل' : 'Organized pipelines and follow-ups boost conversion rates'
                    },
                    {
                      title: language === 'ar' ? 'رؤى العملاء' : 'Customer Insights',
                      desc: language === 'ar' ? 'تاريخ كامل للعملاء وتحليلات السلوك' : 'Complete customer history and behavior analytics'
                    },
                    {
                      title: language === 'ar' ? 'أداء الفريق' : 'Team Performance',
                      desc: language === 'ar' ? 'تتبع أداء المبيعات الفردي وأداء الفريق' : 'Track individual and team sales performance metrics'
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

        {/* CRM Pipeline Management Section */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '2. أنابيب إدارة علاقات العملاء' : '2. CRM Pipeline Management'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src="https://accurates.com.sa/assets/Odoo%20General%20Trading%20Creating%20CRM%20Pipelines_1756668863418-zUnaKyVH.png" 
                  alt={language === 'ar' ? "أنابيب إدارة علاقات العملاء" : "CRM Pipeline Management"} 
                  className="w-full rounded-lg shadow-lg"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'إدارة أنابيب CRM هي الأداة الأساسية لتنظيم وتتبع الفرص التجارية من خلال مراحل مختلفة من عملية البيع. توفر واجهة بصرية بسيطة مع إمكانية السحب والإفلات لإدارة الصفقات بكفاءة.'
                    : 'CRM Pipeline management is the essential tool for organizing and tracking business opportunities through different stages of the sales process. It provides a simple visual interface with drag-and-drop functionality for efficient deal management.'
                  }
                </p>
                
                <h3 className={`text-xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'مراحل خط الأنابيب:' : 'Pipeline Stages:'}
                </h3>
                
                <div className="grid gap-4 mb-6">
                  {[
                    {
                      stage: language === 'ar' ? 'عملاء محتملون جدد' : 'New Leads',
                      desc: language === 'ar' ? 'عملاء محتملون تم تحديدهم حديثاً ويحتاجون إلى تأهيل' : 'Newly identified prospects requiring qualification'
                    },
                    {
                      stage: language === 'ar' ? 'عملاء مؤهلون' : 'Qualified',
                      desc: language === 'ar' ? 'عملاء محتملون تم تأهيلهم ولديهم اهتمام حقيقي' : 'Prospects that have been qualified with genuine interest'
                    },
                    {
                      stage: language === 'ar' ? 'اقتراح' : 'Proposal',
                      desc: language === 'ar' ? 'تم إرسال عروض الأسعار والاقتراحات للعملاء' : 'Quotations and proposals have been sent to customers'
                    },
                    {
                      stage: language === 'ar' ? 'تفاوض' : 'Negotiation',
                      desc: language === 'ar' ? 'في مرحلة مناقشة الشروط والأسعار النهائية' : 'In the process of discussing final terms and pricing'
                    },
                    {
                      stage: language === 'ar' ? 'فاز' : 'Won',
                      desc: language === 'ar' ? 'صفقات تم إغلاقها بنجاح وتحويلها إلى طلبات مبيعات' : 'Successfully closed deals converted to sales orders'
                    }
                  ].map((stage, index) => (
                    <div key={index} className="flex items-start gap-4 p-4 border rounded-lg bg-white">
                      <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">
                        {index + 1}
                      </div>
                      <div className={`flex-1 ${language === 'ar' ? 'text-right' : ''}`}>
                        <h4 className="font-semibold text-gray-900 mb-1">{stage.stage}</h4>
                        <p className="text-gray-600 text-sm">{stage.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يمكن تخصيص مراحل خط الأنابيب حسب طبيعة العمل التجاري، مع إمكانية إضافة مراحل إضافية أو تعديل المراحل الموجودة. النظام يوفر تقارير تحليلية مفصلة عن أداء كل مرحلة ومعدلات التحويل.'
                    : 'Pipeline stages can be customized according to the nature of the trading business, with the ability to add additional stages or modify existing ones. The system provides detailed analytical reports on the performance of each stage and conversion rates.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Lead Management Section */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '3. إدارة العملاء المحتملين' : '3. Lead Management System'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src="https://accurates.com.sa/assets/Odoo%20General%20Trading%20Creating%20Leads_1756668863419-DctXsrwK.png" 
                  alt={language === 'ar' ? "إدارة العملاء المحتملين" : "Lead Management System"} 
                  className="w-full rounded-lg shadow-lg"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'نظام إدارة العملاء المحتملين يوفر منصة شاملة لالتقاط وتنظيم وتأهيل العملاء المحتملين من مصادر مختلفة. يمكن إدخال تفاصيل الاتصال، مستويات الأولوية، ومصدر العميل المحتمل بسهولة.'
                    : 'The Lead Management System provides a comprehensive platform for capturing, organizing, and qualifying prospects from various sources. Contact details, priority levels, and lead sources can be easily entered and managed.'
                  }
                </p>
                
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className={`flex gap-3 items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Target className="h-8 w-8 text-primary mt-1" />
                        <div className={`${language === 'ar' ? 'text-right' : ''}`}>
                          <h3 className="font-bold text-lg text-gray-900 mb-3">
                            {language === 'ar' ? 'تسجيل العملاء المحتملين' : 'Lead Scoring'}
                          </h3>
                          <ul className="space-y-2 text-sm text-gray-600">
                            <li>{language === 'ar' ? 'أولوية تلقائية للعملاء المحتملين بناءً على المشاركة والمعايير' : 'Automatic lead prioritization based on engagement and criteria'}</li>
                            <li>{language === 'ar' ? 'تتبع مصدر العميل المحتمل ومستوى الاهتمام' : 'Track lead source and interest level'}</li>
                            <li>{language === 'ar' ? 'تصنيف العملاء حسب الصناعة والحجم' : 'Classify customers by industry and size'}</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className={`flex gap-3 items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Zap className="h-8 w-8 text-primary mt-1" />
                        <div className={`${language === 'ar' ? 'text-right' : ''}`}>
                          <h3 className="font-bold text-lg text-gray-900 mb-3">
                            {language === 'ar' ? 'التأهيل التلقائي' : 'Automated Qualification'}
                          </h3>
                          <ul className="space-y-2 text-sm text-gray-600">
                            <li>{language === 'ar' ? 'قواعد تأهيل تلقائية بناءً على سلوك العميل' : 'Automated qualification rules based on customer behavior'}</li>
                            <li>{language === 'ar' ? 'تحديد العملاء عالي القيمة تلقائياً' : 'Automatically identify high-value customers'}</li>
                            <li>{language === 'ar' ? 'تنبيهات للمتابعة في الوقت المناسب' : 'Timely follow-up alerts and notifications'}</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يمكن دمج نظام إدارة العملاء المحتملين مع قنوات مختلفة مثل الموقع الإلكتروني، وسائل التواصل الاجتماعي، والحملات التسويقية لضمان عدم فقدان أي فرصة تجارية.'
                    : 'The Lead Management System can be integrated with various channels such as websites, social media, and marketing campaigns to ensure no business opportunity is lost.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Customer Database Section */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '4. قاعدة بيانات العملاء' : '4. Customer Database Management'}
              </h2>
              
              <div className="mb-8">
                <img 
                  src="https://accurates.com.sa/assets/Odoo%20General%20Trading%20Customers_1756668863420-9MEfX2La.png" 
                  alt={language === 'ar' ? "قاعدة بيانات العملاء" : "Customer Database Management"} 
                  className="w-full rounded-lg shadow-lg"
                />
              </div>
              
              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'prose-rtl' : ''}`}>
                <p className={`text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'قاعدة بيانات العملاء الشاملة توفر ملفات تعريف مفصلة للعملاء مع تاريخ الاتصالات والتفاصيل التجارية. تشمل معلومات الاتصال، تاريخ المعاملات، والتفضيلات الشخصية لكل عميل.'
                    : 'The comprehensive Customer Database provides detailed customer profiles with contact history and business details. It includes contact information, transaction history, and personal preferences for each customer.'
                  }
                </p>
                
                <h3 className={`text-xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'معلومات العملاء المتاحة:' : 'Available Customer Information:'}
                </h3>
                
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  {[
                    {
                      title: language === 'ar' ? 'معلومات الاتصال' : 'Contact Information',
                      items: [
                        language === 'ar' ? 'أرقام الهاتف وعناوين البريد الإلكتروني' : 'Phone numbers and email addresses',
                        language === 'ar' ? 'العناوين الفعلية ومواقع الشركات' : 'Physical addresses and company locations',
                        language === 'ar' ? 'أسماء جهات الاتصال الرئيسية' : 'Key contact person names'
                      ]
                    },
                    {
                      title: language === 'ar' ? 'التاريخ التجاري' : 'Business History',
                      items: [
                        language === 'ar' ? 'تاريخ جميع المعاملات والطلبات' : 'History of all transactions and orders',
                        language === 'ar' ? 'قيمة العمولات وأنماط الشراء' : 'Commission values and buying patterns',
                        language === 'ar' ? 'تقييم الائتمان وحدود الدفع' : 'Credit rating and payment limits'
                      ]
                    },
                    {
                      title: language === 'ar' ? 'تفضيلات العميل' : 'Customer Preferences',
                      items: [
                        language === 'ar' ? 'أوقات الاتصال المفضلة' : 'Preferred contact times',
                        language === 'ar' ? 'طرق التواصل المفضلة' : 'Preferred communication methods',
                        language === 'ar' ? 'تفضيلات المنتجات والخدمات' : 'Product and service preferences'
                      ]
                    }
                  ].map((category, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <h4 className={`font-bold text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : ''}`}>{category.title}</h4>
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
                    title: language === 'ar' ? 'تجارة الاستيراد والتصدير' : 'Import/Export Trading',
                    desc: language === 'ar' ? 'إدارة الموردين والعملاء الدوليين مع التسعير متعدد العملات وتنسيق الشحن' : 'Manage international suppliers and customers with multi-currency pricing and shipping coordination',
                    icon: <Globe className="h-6 w-6" />
                  },
                  {
                    title: language === 'ar' ? 'توزيع الإلكترونيات' : 'Electronics Distribution',
                    desc: language === 'ar' ? 'تتبع متغيرات المنتجات والأرقام التسلسلية وإدارة الضمان عبر قنوات المبيعات المتعددة' : 'Track product variants, serial numbers, and warranty management across multiple sales channels',
                    icon: <Zap className="h-6 w-6" />
                  },
                  {
                    title: language === 'ar' ? 'المبيعات بالجملة للشركات' : 'B2B Wholesale',
                    desc: language === 'ar' ? 'إدارة الطلبات الكبيرة مع التسعير المتدرج وحدود الائتمان وإعادة الطلب التلقائي للعملاء التجاريين' : 'Manage bulk orders with tiered pricing, credit limits, and automated reordering for business customers',
                    icon: <Users className="h-6 w-6" />
                  },
                  {
                    title: language === 'ar' ? 'إدارة سلسلة المتاجر' : 'Retail Chain Management',
                    desc: language === 'ar' ? 'تنسيق المخزون عبر متاجر متعددة مع التسعير المركزي وإدارة العروض الترويجية' : 'Coordinate inventory across multiple stores with centralized pricing and promotion management',
                    icon: <ShoppingCart className="h-6 w-6" />
                  },
                  {
                    title: language === 'ar' ? 'التوريدات الصناعية' : 'Industrial Supplies',
                    desc: language === 'ar' ? 'التعامل مع منتجات تقنية معقدة مع المواصفات وتتبع التوافق والمبيعات القائمة على المشاريع' : 'Handle complex technical products with specifications, compatibility tracking, and project-based sales',
                    icon: <Package className="h-6 w-6" />
                  },
                  {
                    title: language === 'ar' ? 'توزيع السلع الاستهلاكية سريعة الحركة' : 'FMCG Distribution',
                    desc: language === 'ar' ? 'إدارة السلع الاستهلاكية سريعة الحركة مع تتبع انتهاء الصلاحية وإدارة الدفعات ومعالجة الطلبات السريعة' : 'Manage fast-moving consumer goods with expiration tracking, batch management, and rapid order processing',
                    icon: <TrendingUp className="h-6 w-6" />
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
                    ? 'نظام أودو التجارة العامة يوفر حلاً شاملاً لإدارة عمليات المبيعات والعملاء بكفاءة عالية. من خلال الميزات المتقدمة لإدارة CRM والتحليلات، يمكن للشركات التجارية تحسين عملياتها وزيادة الإيرادات.'
                    : 'Odoo General Trading provides a comprehensive solution for efficiently managing sales operations and customer relationships. Through advanced CRM management and analytics features, trading companies can optimize their operations and increase revenue.'
                  }
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className={`text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <h3 className={`text-2xl font-black text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'هل أنت مستعد لرؤية بياناتك التجارية على هذه الشاشات؟' : 'Ready to see your sales data on these screens?'}
                  </h3>
                  <p className={`text-gray-600 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'احصل على عرض توضيحي مخصص لنظام أودو التجارة العامة واكتشف كيف يمكنه تحويل عمليات المبيعات في شركتك'
                      : 'Get a customized demo of Odoo General Trading and discover how it can transform your sales operations'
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
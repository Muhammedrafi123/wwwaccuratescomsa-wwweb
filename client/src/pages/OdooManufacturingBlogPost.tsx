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
  Factory,
  Settings,
  BarChart3,
  TrendingUp,
  Wrench,
  RecycleIcon,
  Package
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import odooManufacturingBannerPath from "@assets/Complete Guide to Successful Odoo ERP Implementation in Saudi Arabia_1757878184136.png";
import operationsManagementPath from "@assets/Odoo Manufacturing - Operations Management.png";
import workCentersConfigPath from "@assets/Odoo Manufacturing - Work Centers Configuration.png";
import manufacturingOrdersPath from "@assets/Odoo Manufacturing - Manufacturing Orders Overview.png";
import oeeAnalysisPath from "@assets/Odoo Manufacturing - Overall Equipment Effectiveness (OEE) Analysis.png";
import productionAnalysisPath from "@assets/Odoo Manufacturing - Production Analysis Chart.png";
import scrapOrdersPath from "@assets/Odoo Manufacturing - Scrap Orders Overview.png";
import unbuildOrdersPath from "@assets/Odoo Manufacturing - Unbuild Orders Overview.png";
import workCentersOverviewPath from "@assets/Odoo Manufacturing - Work Centers Overview.png";
import workOrdersPath from "@assets/Odoo Manufacturing - Work Orders Overview.png";

export default function OdooManufacturingBlogPost() {
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = "Complete Guide to Odoo Manufacturing: Real Screenshots & Practical Use Cases";
  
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
          ? "دليل شامل لأودو التصنيع: لقطات شاشة حقيقية وحالات استخدام عملية"
          : "Complete Guide to Odoo Manufacturing: Real Screenshots & Practical Use Cases"
        }
        description={language === 'ar'
          ? "دليل تفصيلي لنظام أودو التصنيع مع شرح مفصل لكل واجهة، لقطات شاشة حقيقية، وحالات استخدام عملية من الواقع. تعرف على إدارة الإنتاج، مراكز العمل، والتحليلات."
          : "Detailed guide to Odoo Manufacturing with in-depth explanations of every interface, real screenshots, and practical use cases. Learn about production management, work centers, and analytics."
        }
        keywords={language === 'ar'
          ? [
              "أودو التصنيع",
              "نظام إدارة التصنيع",
              "أودو MRP",
              "مراكز العمل أودو",
              "أوامر العمل أودو",
              "تحليل الإنتاج أودو",
              "إدارة الجودة أودو",
              "تتبع الإنتاج",
              "قوائم المواد BOM أودو",
              "تخطيط الإنتاج أودو"
            ]
          : [
              "Odoo Manufacturing", 
              "Manufacturing Management System", 
              "Odoo MRP", 
              "Work Centers Odoo", 
              "Work Orders Odoo", 
              "Production Analysis Odoo", 
              "Quality Management Odoo", 
              "Production Tracking", 
              "Bill of Materials BOM Odoo", 
              "Production Planning Odoo",
              "Manufacturing ERP",
              "Shop Floor Management",
              "OEE Tracking",
              "Manufacturing Operations"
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
              src={odooManufacturingBannerPath} 
              alt={language === 'ar' ? 'دليل شامل لأودو التصنيع في السعودية' : 'Complete Guide to Odoo Manufacturing in Saudi Arabia'}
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
                  {language === 'ar' ? 'التصنيع' : 'Manufacturing'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '8 سبتمبر 2025' : 'September 8, 2025'}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '15 دقيقة قراءة' : '15 min read'}</span>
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
                  ? 'دليل شامل لأودو التصنيع: لقطات شاشة حقيقية وحالات استخدام عملية'
                  : 'Complete Guide to Odoo Manufacturing: Real Screenshots & Practical Use Cases'
                }
              </h1>
              
              <p className={`text-lg md:text-xl text-gray-600 mb-8 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'دليل عملي مفصل لنظام أودو التصنيع مع شرح كامل لكل واجهة مستخدم، لقطات شاشة حقيقية من النظام، وحالات استخدام من الواقع تساعدك في فهم كيفية إدارة عمليات التصنيع بكفاءة.'
                  : 'A practical, detailed guide to Odoo Manufacturing with complete explanations of every user interface, real system screenshots, and real-world use cases to help you understand how to manage manufacturing operations efficiently.'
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
                  <a href="https://www.linkedin.com/in/mohammed-roshan-056b2bb4/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#0A66C2] transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="mailto:info@accurates.com.sa" className="text-gray-500 hover:text-gray-700 transition-colors">
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>
              
              <div className={`flex items-center gap-6 mb-8 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <Button onClick={handleCall} className="bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-2">
                  <Phone className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  {language === 'ar' ? 'احجز استشارة مجانية' : 'Book Free Consultation'}
                </Button>
                <span className={`text-sm text-gray-500 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'أو تواصل معنا للمساعدة' : 'Or contact us for assistance'}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              
              {/* Introduction */}
              <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''} mb-12`}>
                <p className="text-lg leading-relaxed text-gray-700">
                  {language === 'ar'
                    ? 'إدارة عمليات التصنيع الحديثة تتطلب نظاماً متكاملاً يوفر رؤية شاملة وتحكماً دقيقاً في كل مرحلة من مراحل الإنتاج. نظام أودو التصنيع يوفر حلولاً شاملة تغطي كل شيء من تخطيط الإنتاج إلى تتبع الجودة والتحليلات المتقدمة.'
                    : 'Modern manufacturing operations require an integrated system that provides comprehensive visibility and precise control over every stage of production. Odoo Manufacturing offers comprehensive solutions covering everything from production planning to quality tracking and advanced analytics.'
                  }
                </p>
                
                <p className="text-lg leading-relaxed text-gray-700">
                  {language === 'ar'
                    ? 'في هذا الدليل، سنستكشف كل واجهة في نظام أودو التصنيع بالتفصيل، مع شرح عملي لكيفية استخدام كل ميزة وفوائدها الحقيقية لعمليات التصنيع. سنغطي تسع واجهات رئيسية مع أمثلة عملية من الواقع.'
                    : 'In this guide, we\'ll explore every interface in Odoo Manufacturing in detail, with practical explanations of how to use each feature and their real benefits for manufacturing operations. We\'ll cover nine key interfaces with real-world practical examples.'
                  }
                </p>
              </div>

              {/* Table of Contents */}
              <Card className="mb-12 border-l-4 border-l-primary">
                <CardContent className="p-6">
                  <h3 className={`text-xl font-bold mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'محتويات المقال' : 'Article Contents'}
                  </h3>
                  <div className={`grid gap-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    <a href="#operations-management" className="flex items-center text-primary hover:underline">
                      <Factory className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {language === 'ar' ? '1. إدارة العمليات - التحكم الشامل في التصنيع' : '1. Operations Management - Comprehensive Manufacturing Control'}
                    </a>
                    <a href="#work-centers-config" className="flex items-center text-primary hover:underline">
                      <Settings className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {language === 'ar' ? '2. إعداد مراكز العمل - تحسين الكفاءة والتكاليف' : '2. Work Centers Configuration - Optimizing Efficiency and Costs'}
                    </a>
                    <a href="#manufacturing-orders" className="flex items-center text-primary hover:underline">
                      <Package className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {language === 'ar' ? '3. أوامر التصنيع - تتبع الإنتاج في الوقت الفعلي' : '3. Manufacturing Orders - Real-time Production Tracking'}
                    </a>
                    <a href="#oee-analysis" className="flex items-center text-primary hover:underline">
                      <BarChart3 className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {language === 'ar' ? '4. تحليل OEE - قياس فعالية المعدات الشاملة' : '4. OEE Analysis - Overall Equipment Effectiveness Measurement'}
                    </a>
                    <a href="#production-analysis" className="flex items-center text-primary hover:underline">
                      <TrendingUp className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {language === 'ar' ? '5. تحليل الإنتاج - رؤى الأداء والاتجاهات' : '5. Production Analysis - Performance Insights and Trends'}
                    </a>
                    <a href="#scrap-orders" className="flex items-center text-primary hover:underline">
                      <RecycleIcon className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {language === 'ar' ? '6. أوامر الخردة - إدارة المنتجات المعيبة' : '6. Scrap Orders - Managing Defective Products'}
                    </a>
                    <a href="#unbuild-orders" className="flex items-center text-primary hover:underline">
                      <Wrench className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {language === 'ar' ? '7. أوامر التفكيك - استرداد المواد الخام' : '7. Unbuild Orders - Raw Material Recovery'}
                    </a>
                    <a href="#work-centers-overview" className="flex items-center text-primary hover:underline">
                      <BarChart3 className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {language === 'ar' ? '8. نظرة عامة على مراكز العمل - لوحة تحكم في الوقت الفعلي' : '8. Work Centers Overview - Real-time Dashboard'}
                    </a>
                    <a href="#work-orders" className="flex items-center text-primary hover:underline">
                      <Check className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {language === 'ar' ? '9. أوامر العمل - إدارة تفصيلية للمهام' : '9. Work Orders - Detailed Task Management'}
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Section 1: Operations Management */}
              <section id="operations-management" className="mb-16">
                <div className="flex items-center gap-3 mb-6">
                  <Factory className="h-8 w-8 text-primary" />
                  <h2 className={`text-3xl font-bold text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'إدارة العمليات - التحكم الشامل في التصنيع' : 'Operations Management - Comprehensive Manufacturing Control'}
                  </h2>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <img 
                    src={operationsManagementPath} 
                    alt={language === 'ar' ? 'واجهة إدارة العمليات في أودو التصنيع' : 'Odoo Manufacturing Operations Management Interface'}
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
                
                <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="text-lg leading-relaxed text-gray-700 mb-4">
                    {language === 'ar'
                      ? 'واجهة إدارة العمليات هي نقطة التحكم المركزية لجميع أنشطة التصنيع في نظام أودو. هذه الواجهة توفر نظرة شاملة على جميع العمليات الجارية، من إدارة قوائم المواد (BOM) إلى تعيين مراكز العمل وتتبع حالة الإنتاج.'
                      : 'The Operations Management interface is the central control point for all manufacturing activities in Odoo. This interface provides a comprehensive view of all ongoing operations, from managing Bills of Materials (BOM) to work center assignments and production status tracking.'
                    }
                  </p>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">
                    {language === 'ar' ? 'الميزات الرئيسية المرئية في الواجهة:' : 'Key Features Visible in the Interface:'}
                  </h4>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>جدول العمليات المركزي:</strong> يعرض جميع أوامر التصنيع النشطة مع معلومات مفصلة عن المنتج، الكمية، التاريخ المتوقع للإنتهاء، والحالة الحالية.</>
                          : <><strong>Central Operations Table:</strong> Displays all active manufacturing orders with detailed information about product, quantity, expected completion date, and current status.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>إدارة قوائم المواد (BOM):</strong> عرض وتحرير قوائم المواد متعددة المستويات مع حساب التكلفة التلقائي لكل مكون.</>
                          : <><strong>Bill of Materials (BOM) Management:</strong> View and edit multi-level BOMs with automatic cost calculation for each component.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تعيين مراكز العمل:</strong> ربط كل عملية تصنيع بمركز العمل المناسب مع مراعاة السعة والكفاءة.</>
                          : <><strong>Work Center Assignment:</strong> Link each manufacturing operation to the appropriate work center considering capacity and efficiency.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>مؤشرات الحالة الفورية:</strong> ألوان وأيقونات تدل على حالة كل أمر تصنيع (قيد الانتظار، قيد التشغيل، مكتمل، متأخر).</>
                          : <><strong>Instant Status Indicators:</strong> Colors and icons indicating the status of each manufacturing order (waiting, in progress, completed, delayed).</>
                        }
                      </span>
                    </li>
                  </ul>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    {language === 'ar' ? 'الفوائد العملية لإدارة العمليات:' : 'Practical Benefits of Operations Management:'}
                  </h4>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تحسين تخطيط الإنتاج:</strong> رؤية شاملة تساعد في تحديد الأولويات وتوزيع الموارد بكفاءة أعلى.</>
                          : <><strong>Improved Production Planning:</strong> Comprehensive visibility helps prioritize and allocate resources more efficiently.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تقليل أوقات التوقف:</strong> التنبؤ المبكر بالمشاكل المحتملة وإعادة جدولة العمليات قبل حدوث تأخير.</>
                          : <><strong>Reduced Downtime:</strong> Early prediction of potential issues and rescheduling operations before delays occur.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تحكم دقيق في التكاليف:</strong> حساب دقيق لتكلفة كل منتج بناءً على المواد الخام ووقت مراكز العمل.</>
                          : <><strong>Precise Cost Control:</strong> Accurate calculation of each product's cost based on raw materials and work center time.</>
                        }
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Section 2: Work Centers Configuration */}
              <section id="work-centers-config" className="mb-16">
                <div className="flex items-center gap-3 mb-6">
                  <Settings className="h-8 w-8 text-primary" />
                  <h2 className={`text-3xl font-bold text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'إعداد مراكز العمل - تحسين الكفاءة والتكاليف' : 'Work Centers Configuration - Optimizing Efficiency and Costs'}
                  </h2>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <img 
                    src={workCentersConfigPath} 
                    alt={language === 'ar' ? 'واجهة إعداد مراكز العمل في أودو التصنيع' : 'Odoo Manufacturing Work Centers Configuration Interface'}
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
                
                <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="text-lg leading-relaxed text-gray-700 mb-4">
                    {language === 'ar'
                      ? 'إعداد مراكز العمل هو حجر الأساس لنظام تصنيع فعال. هذه الواجهة تمكنك من تحديد السعة، حساب التكاليف، ووضع أهداف الكفاءة لكل محطة عمل في المصنع.'
                      : 'Work Centers Configuration is the cornerstone of an effective manufacturing system. This interface allows you to define capacity, calculate costs, and set efficiency targets for each workstation in your factory.'
                    }
                  </p>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">
                    {language === 'ar' ? 'عناصر التكوين الأساسية:' : 'Essential Configuration Elements:'}
                  </h4>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تحديد السعة الإنتاجية:</strong> تحديد عدد الساعات التشغيلية اليومية والأسبوعية لكل مركز عمل.</>
                          : <><strong>Production Capacity Definition:</strong> Set daily and weekly operating hours for each work center.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>حساب التكاليف التفصيلي:</strong> تكلفة الساعة الواحدة للمعدات والعمالة، مع حساب التكاليف الإضافية.</>
                          : <><strong>Detailed Cost Calculation:</strong> Hourly cost for equipment and labor, including additional overhead costs.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>أهداف الكفاءة:</strong> تحديد معايير الأداء المتوقع ومقارنة الأداء الفعلي بالأهداف المحددة.</>
                          : <><strong>Efficiency Targets:</strong> Set expected performance standards and compare actual performance to defined targets.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>أوقات الإعداد والتنظيف:</strong> حساب الأوقات اللازمة لإعداد المعدات وتنظيفها بين العمليات.</>
                          : <><strong>Setup and Cleaning Times:</strong> Calculate time required for equipment setup and cleaning between operations.</>
                        }
                      </span>
                    </li>
                  </ul>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    {language === 'ar' ? 'كيفية استخدام البيانات المرئية:' : 'How to Use the Visible Data:'}
                  </h4>
                  
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
                    <p className="text-blue-800">
                      {language === 'ar'
                        ? 'في الصورة، يمكنك رؤية مركز عمل "Assembly Line 1" مع تكلفة ساعة تشغيل 75.00، وكفاءة 85%، وسعة إنتاجية يومية 8 ساعات. هذه المعلومات تساعد في:'
                        : 'In the image, you can see work center "Assembly Line 1" with an operating cost of 75.00 per hour, 85% efficiency, and 8 hours daily capacity. This information helps with:'
                      }
                    </p>
                  </div>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تسعير المنتجات بدقة:</strong> حساب التكلفة الحقيقية لكل منتج بناءً على الوقت المستغرق في كل مركز عمل.</>
                          : <><strong>Accurate Product Pricing:</strong> Calculate true cost of each product based on time spent in each work center.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تخطيط الإنتاج الواقعي:</strong> جدولة العمليات بناءً على السعة الفعلية المتاحة.</>
                          : <><strong>Realistic Production Planning:</strong> Schedule operations based on actual available capacity.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تحديد نقاط الاختناق:</strong> معرفة مراكز العمل التي تحد من الإنتاجية العامة.</>
                          : <><strong>Bottleneck Identification:</strong> Identify work centers that limit overall productivity.</>
                        }
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Section 3: Manufacturing Orders */}
              <section id="manufacturing-orders" className="mb-16">
                <div className="flex items-center gap-3 mb-6">
                  <Package className="h-8 w-8 text-primary" />
                  <h2 className={`text-3xl font-bold text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'أوامر التصنيع - تتبع الإنتاج في الوقت الفعلي' : 'Manufacturing Orders - Real-time Production Tracking'}
                  </h2>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <img 
                    src={manufacturingOrdersPath} 
                    alt={language === 'ar' ? 'واجهة أوامر التصنيع في أودو' : 'Odoo Manufacturing Orders Interface'}
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
                
                <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="text-lg leading-relaxed text-gray-700 mb-4">
                    {language === 'ar'
                      ? 'واجهة أوامر التصنيع هي قلب نظام إدارة الإنتاج، حيث تتتبع كل أمر تصنيع من البداية حتى النهاية مع معلومات مفصلة عن حالة المواد الخام وتوفر المكونات.'
                      : 'The Manufacturing Orders interface is the heart of the production management system, tracking each manufacturing order from start to finish with detailed information about raw material status and component availability.'
                    }
                  </p>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">
                    {language === 'ar' ? 'المعلومات المتاحة لكل أمر تصنيع:' : 'Information Available for Each Manufacturing Order:'}
                  </h4>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تفاصيل المنتج:</strong> اسم المنتج، الكمية المطلوبة، ورقم المرجع الفريد لكل أمر.</>
                          : <><strong>Product Details:</strong> Product name, required quantity, and unique reference number for each order.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>حالة توفر المكونات:</strong> مؤشرات ملونة تظهر ما إذا كانت جميع المواد الخام متوفرة أم لا.</>
                          : <><strong>Component Availability Status:</strong> Color-coded indicators showing whether all raw materials are available or not.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>التواريخ المجدولة:</strong> تاريخ البدء المخطط، تاريخ الإنتهاء المتوقع، وحالة التقدم الحالية.</>
                          : <><strong>Scheduled Dates:</strong> Planned start date, expected completion date, and current progress status.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>مسؤولية الإنتاج:</strong> تعيين المسؤول عن كل أمر تصنيع لضمان المساءلة.</>
                          : <><strong>Production Responsibility:</strong> Assignment of responsible person for each manufacturing order to ensure accountability.</>
                        }
                      </span>
                    </li>
                  </ul>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    {language === 'ar' ? 'استخدامات عملية لتتبع أوامر التصنيع:' : 'Practical Uses for Manufacturing Order Tracking:'}
                  </h4>
                  
                  <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-4">
                    <p className="text-yellow-800">
                      {language === 'ar'
                        ? 'مثال من الصورة: أمر تصنيع "WH/MO/00001" لإنتاج 10 وحدات من "Conference Chair" مجدول للبدء في 12/01/2025 مع توفر جميع المكونات (مؤشر أخضر).'
                        : 'Example from image: Manufacturing order "WH/MO/00001" for producing 10 units of "Conference Chair" scheduled to start on 12/01/2025 with all components available (green indicator).'
                      }
                    </p>
                  </div>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>اتخاذ قرارات سريعة:</strong> معرفة الأوامر التي يمكن بدء تنفيذها فوراً والأوامر التي تحتاج انتظار توفر المواد.</>
                          : <><strong>Quick Decision Making:</strong> Know which orders can be started immediately and which need to wait for material availability.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>إدارة الأولويات:</strong> ترتيب أوامر التصنيع حسب الأهمية والمواعيد النهائية.</>
                          : <><strong>Priority Management:</strong> Arrange manufacturing orders by importance and deadlines.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تحسين تدفق العمل:</strong> تحديد التسلسل الأمثل لتنفيذ الأوامر لتقليل أوقات الانتظار.</>
                          : <><strong>Workflow Optimization:</strong> Determine optimal sequence for executing orders to minimize wait times.</>
                        }
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Section 4: OEE Analysis */}
              <section id="oee-analysis" className="mb-16">
                <div className="flex items-center gap-3 mb-6">
                  <BarChart3 className="h-8 w-8 text-primary" />
                  <h2 className={`text-3xl font-bold text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'تحليل OEE - قياس فعالية المعدات الشاملة' : 'OEE Analysis - Overall Equipment Effectiveness Measurement'}
                  </h2>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <img 
                    src={oeeAnalysisPath} 
                    alt={language === 'ar' ? 'تحليل فعالية المعدات الشاملة في أودو' : 'Odoo Overall Equipment Effectiveness Analysis'}
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
                
                <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="text-lg leading-relaxed text-gray-700 mb-4">
                    {language === 'ar'
                      ? 'تحليل OEE (فعالية المعدات الشاملة) هو مؤشر أداء رئيسي يقيس مدى فعالية استخدام المعدات من خلال قياس ثلاثة عوامل: التوفر، الأداء، والجودة.'
                      : 'OEE (Overall Equipment Effectiveness) analysis is a key performance indicator that measures equipment utilization effectiveness through three factors: Availability, Performance, and Quality.'
                    }
                  </p>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">
                    {language === 'ar' ? 'مكونات مؤشر OEE الثلاثة:' : 'Three Components of OEE Indicator:'}
                  </h4>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>التوفر (Availability):</strong> النسبة المئوية للوقت الذي تكون فيه المعدات قيد التشغيل مقابل الوقت المجدول.</>
                          : <><strong>Availability:</strong> Percentage of time equipment is operating versus scheduled time.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>الأداء (Performance):</strong> مقارنة معدل الإنتاج الفعلي بالمعدل المثالي المحدد للمعدات.</>
                          : <><strong>Performance:</strong> Comparison of actual production rate to the ideal rate defined for equipment.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>الجودة (Quality):</strong> نسبة المنتجات الجيدة (غير المعيبة) من إجمالي الإنتاج.</>
                          : <><strong>Quality:</strong> Ratio of good products (non-defective) to total production.</>
                        }
                      </span>
                    </li>
                  </ul>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    {language === 'ar' ? 'قراءة الرسوم البيانية في الواجهة:' : 'Reading Charts in the Interface:'}
                  </h4>
                  
                  <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-4">
                    <p className="text-green-800">
                      {language === 'ar'
                        ? 'في الصورة، يمكن رؤية مخطط دائري يعرض توزيع الوقت: وقت الإنتاج الفعلي (أخضر)، أوقات التوقف المخططة (أزرق)، وأوقات التوقف غير المخططة (أحمر).'
                        : 'In the image, you can see a pie chart showing time distribution: actual production time (green), planned downtime (blue), and unplanned downtime (red).'
                      }
                    </p>
                  </div>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تحديد المشاكل بسرعة:</strong> الألوان الحمراء تشير إلى أوقات التوقف غير المخططة التي تحتاج تدخل فوري.</>
                          : <><strong>Quick Problem Identification:</strong> Red colors indicate unplanned downtime requiring immediate intervention.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>مقارنة أداء المعدات:</strong> إمكانية مقارنة OEE بين مراكز العمل المختلفة لتحديد الأفضل أداءً.</>
                          : <><strong>Equipment Performance Comparison:</strong> Ability to compare OEE between different work centers to identify best performers.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تخطيط الصيانة:</strong> استخدام بيانات التوقف لتخطيط برامج الصيانة الوقائية.</>
                          : <><strong>Maintenance Planning:</strong> Use downtime data to plan preventive maintenance programs.</>
                        }
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Section 5: Production Analysis */}
              <section id="production-analysis" className="mb-16">
                <div className="flex items-center gap-3 mb-6">
                  <TrendingUp className="h-8 w-8 text-primary" />
                  <h2 className={`text-3xl font-bold text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'تحليل الإنتاج - رؤى الأداء والاتجاهات' : 'Production Analysis - Performance Insights and Trends'}
                  </h2>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <img 
                    src={productionAnalysisPath} 
                    alt={language === 'ar' ? 'مخطط تحليل الإنتاج في أودو' : 'Odoo Production Analysis Chart'}
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
                
                <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="text-lg leading-relaxed text-gray-700 mb-4">
                    {language === 'ar'
                      ? 'واجهة تحليل الإنتاج توفر رؤى عميقة حول اتجاهات الأداء ومؤشرات الإنتاجية عبر فترات زمنية مختلفة، مما يساعد في اتخاذ قرارات استراتيجية مدروسة.'
                      : 'The Production Analysis interface provides deep insights into performance trends and productivity indicators across different time periods, helping make informed strategic decisions.'
                    }
                  </p>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">
                    {language === 'ar' ? 'أنواع التحليلات المتاحة:' : 'Available Analysis Types:'}
                  </h4>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تحليل الإنتاجية الزمني:</strong> مخططات خطية تعرض تطور معدلات الإنتاج على مدى أسابيع أو أشهر.</>
                          : <><strong>Time-based Productivity Analysis:</strong> Line charts showing production rate evolution over weeks or months.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>مقارنة المعايير:</strong> مقارنة الأداء الفعلي بالأهداف المحددة مسبقاً لكل مركز عمل.</>
                          : <><strong>Benchmark Comparison:</strong> Compare actual performance to predefined targets for each work center.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تحليل الكفاءة:</strong> رسوم بيانية تظهر نسب الكفاءة ومناطق التحسين المحتملة.</>
                          : <><strong>Efficiency Analysis:</strong> Charts showing efficiency ratios and potential improvement areas.</>
                        }
                      </span>
                    </li>
                  </ul>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    {language === 'ar' ? 'استخدام البيانات المرئية للتحسين:' : 'Using Visual Data for Improvement:'}
                  </h4>
                  
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
                    <p className="text-blue-800">
                      {language === 'ar'
                        ? 'الرسم البياني في الصورة يعرض اتجاه تصاعدي في الإنتاجية خلال الربع الأول، مما يشير إلى نجاح التحسينات المطبقة.'
                        : 'The chart in the image shows an upward trend in productivity during the first quarter, indicating successful implementation of improvements.'
                      }
                    </p>
                  </div>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>اكتشاف الأنماط:</strong> تحديد الأوقات والفترات التي يكون فيها الأداء أفضل أو أسوأ.</>
                          : <><strong>Pattern Discovery:</strong> Identify times and periods when performance is better or worse.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>التنبؤ بالاتجاهات:</strong> استخدام البيانات التاريخية للتنبؤ بالأداء المستقبلي وتخطيط الموارد.</>
                          : <><strong>Trend Forecasting:</strong> Use historical data to predict future performance and plan resources.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>قياس تأثير التحسينات:</strong> تتبع تأثير التغييرات والتحسينات على الأداء العام.</>
                          : <><strong>Measuring Improvement Impact:</strong> Track the impact of changes and improvements on overall performance.</>
                        }
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Section 6: Scrap Orders */}
              <section id="scrap-orders" className="mb-16">
                <div className="flex items-center gap-3 mb-6">
                  <RecycleIcon className="h-8 w-8 text-primary" />
                  <h2 className={`text-3xl font-bold text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'أوامر الخردة - إدارة المنتجات المعيبة' : 'Scrap Orders - Managing Defective Products'}
                  </h2>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <img 
                    src={scrapOrdersPath} 
                    alt={language === 'ar' ? 'واجهة أوامر الخردة في أودو التصنيع' : 'Odoo Manufacturing Scrap Orders Interface'}
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
                
                <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="text-lg leading-relaxed text-gray-700 mb-4">
                    {language === 'ar'
                      ? 'إدارة أوامر الخردة هي جزء حيوي من نظام مراقبة الجودة، حيث تتيح تسجيل وتتبع المنتجات المعيبة أو التالفة، وإجراء التعديلات اللازمة على المخزون.'
                      : 'Scrap Orders management is a vital part of quality control system, allowing recording and tracking of defective or damaged products, and making necessary inventory adjustments.'
                    }
                  </p>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">
                    {language === 'ar' ? 'معلومات أوامر الخردة:' : 'Scrap Order Information:'}
                  </h4>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تصنيف نوع الخردة:</strong> تحديد ما إذا كانت المواد الخام، منتجات نصف مصنعة، أو منتجات نهائية.</>
                          : <><strong>Scrap Type Classification:</strong> Identify whether it's raw materials, semi-finished, or finished products.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>سبب الخردة:</strong> توثيق أسباب التلف أو العيوب لتحليل الجودة اللاحق.</>
                          : <><strong>Scrap Reason:</strong> Document reasons for damage or defects for subsequent quality analysis.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>الموقع والمسؤولية:</strong> تحديد موقع حدوث التلف والشخص المسؤول عن التسجيل.</>
                          : <><strong>Location and Responsibility:</strong> Identify damage location and person responsible for recording.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>التكلفة المرتبطة:</strong> حساب التكلفة المالية للخردة لتقييم تأثيرها على الربحية.</>
                          : <><strong>Associated Cost:</strong> Calculate financial cost of scrap to assess impact on profitability.</>
                        }
                      </span>
                    </li>
                  </ul>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    {language === 'ar' ? 'فوائد تتبع أوامر الخردة:' : 'Benefits of Scrap Order Tracking:'}
                  </h4>
                  
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
                    <p className="text-red-800">
                      {language === 'ar'
                        ? 'مثال من الواجهة: تسجيل خردة لـ 5 وحدات من "Steel Bracket" بسبب "Manufacturing Defect" بتكلفة إجمالية 125.00 ريال.'
                        : 'Example from interface: Recording scrap for 5 units of "Steel Bracket" due to "Manufacturing Defect" with total cost of 125.00 SAR.'
                      }
                    </p>
                  </div>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تحسين الجودة:</strong> تحليل أسباب الخردة لتحديد نقاط الضعف في العمليات.</>
                          : <><strong>Quality Improvement:</strong> Analyze scrap reasons to identify weak points in processes.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>دقة المخزون:</strong> تحديث أرقام المخزون تلقائياً عند تسجيل الخردة.</>
                          : <><strong>Inventory Accuracy:</strong> Automatically update inventory numbers when recording scrap.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تقارير التكلفة:</strong> حساب دقيق لتكلفة الفاقد وتأثيرها على الأرباح.</>
                          : <><strong>Cost Reporting:</strong> Accurate calculation of waste cost and its impact on profits.</>
                        }
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Section 7: Unbuild Orders */}
              <section id="unbuild-orders" className="mb-16">
                <div className="flex items-center gap-3 mb-6">
                  <Wrench className="h-8 w-8 text-primary" />
                  <h2 className={`text-3xl font-bold text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'أوامر التفكيك - استرداد المواد الخام' : 'Unbuild Orders - Raw Material Recovery'}
                  </h2>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <img 
                    src={unbuildOrdersPath} 
                    alt={language === 'ar' ? 'واجهة أوامر التفكيك في أودو التصنيع' : 'Odoo Manufacturing Unbuild Orders Interface'}
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
                
                <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="text-lg leading-relaxed text-gray-700 mb-4">
                    {language === 'ar'
                      ? 'أوامر التفكيك تسمح بتفكيك المنتجات النهائية أو نصف المصنعة للحصول على مكوناتها الأساسية، مما يوفر مرونة في إدارة المخزون واستخدام الموارد.'
                      : 'Unbuild Orders allow disassembly of finished or semi-finished products to recover their basic components, providing flexibility in inventory management and resource utilization.'
                    }
                  </p>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">
                    {language === 'ar' ? 'حالات استخدام أوامر التفكيك:' : 'Unbuild Orders Use Cases:'}
                  </h4>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>المنتجات المرتجعة:</strong> تفكيك المنتجات المرتجعة من العملاء لاستخدام مكوناتها في منتجات أخرى.</>
                          : <><strong>Returned Products:</strong> Disassemble products returned by customers to use components in other products.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تغيير المواصفات:</strong> تفكيك منتجات لإعادة تجميعها بمواصفات مختلفة حسب طلب العملاء.</>
                          : <><strong>Specification Changes:</strong> Disassemble products to reassemble them with different specifications per customer requests.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>استخدام المكونات القيمة:</strong> استخراج المكونات عالية القيمة من منتجات منتهية الصلاحية أو قديمة.</>
                          : <><strong>Valuable Component Usage:</strong> Extract high-value components from expired or obsolete products.</>
                        }
                      </span>
                    </li>
                  </ul>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    {language === 'ar' ? 'عملية التفكيك في النظام:' : 'Unbuild Process in the System:'}
                  </h4>
                  
                  <div className="bg-purple-50 border-l-4 border-purple-500 p-4 mb-4">
                    <p className="text-purple-800">
                      {language === 'ar'
                        ? 'من الواجهة: تفكيك 3 وحدات من "Office Desk Assembly" للحصول على 12 قطعة "Desktop Panel" و 12 قطعة "Desk Leg".'
                        : 'From interface: Unbuild 3 units of "Office Desk Assembly" to obtain 12 pieces "Desktop Panel" and 12 pieces "Desk Leg".'
                      }
                    </p>
                  </div>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تحديث المخزون التلقائي:</strong> النظام يقلل كمية المنتج المفكك ويزيد كمية المكونات المستردة.</>
                          : <><strong>Automatic Inventory Update:</strong> System reduces quantity of disassembled product and increases recovered component quantities.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تتبع تكلفة التفكيك:</strong> حساب تكلفة عملية التفكيك وتأثيرها على قيمة المكونات المستردة.</>
                          : <><strong>Unbuild Cost Tracking:</strong> Calculate cost of unbuild process and its impact on recovered component values.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>التتبع المسلسل:</strong> الحفاظ على معلومات التتبع والرقم المسلسل للمكونات المستردة.</>
                          : <><strong>Serial Tracking:</strong> Maintain tracking information and serial numbers for recovered components.</>
                        }
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Section 8: Work Centers Overview */}
              <section id="work-centers-overview" className="mb-16">
                <div className="flex items-center gap-3 mb-6">
                  <BarChart3 className="h-8 w-8 text-primary" />
                  <h2 className={`text-3xl font-bold text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'نظرة عامة على مراكز العمل - لوحة تحكم في الوقت الفعلي' : 'Work Centers Overview - Real-time Dashboard'}
                  </h2>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <img 
                    src={workCentersOverviewPath} 
                    alt={language === 'ar' ? 'نظرة عامة على مراكز العمل في أودو التصنيع' : 'Odoo Manufacturing Work Centers Overview'}
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
                
                <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="text-lg leading-relaxed text-gray-700 mb-4">
                    {language === 'ar'
                      ? 'لوحة تحكم مراكز العمل توفر رؤية شاملة وفورية لحالة جميع مراكز العمل في المصنع، مما يساعد المديرين في اتخاذ قرارات سريعة وفعالة.'
                      : 'The Work Centers dashboard provides comprehensive and instant visibility of all work center statuses in the factory, helping managers make quick and effective decisions.'
                    }
                  </p>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">
                    {language === 'ar' ? 'المعلومات المعروضة لكل مركز عمل:' : 'Information Displayed for Each Work Center:'}
                  </h4>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>الحالة الحالية:</strong> مؤشرات ملونة تظهر ما إذا كان مركز العمل في حالة تشغيل، توقف، أو صيانة.</>
                          : <><strong>Current Status:</strong> Color-coded indicators showing whether work center is operating, stopped, or under maintenance.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>الحمولة الحالية:</strong> نسبة الاستخدام الحالي مقارنة بالسعة القصوى لمركز العمل.</>
                          : <><strong>Current Load:</strong> Current utilization percentage compared to work center maximum capacity.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>أوامر العمل المعلقة:</strong> عدد أوامر العمل المنتظرة في طابور كل مركز عمل.</>
                          : <><strong>Pending Work Orders:</strong> Number of work orders waiting in each work center queue.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>أداء اليوم:</strong> إحصائيات أداء اليوم الحالي مقارنة بالأهداف المحددة.</>
                          : <><strong>Today\'s Performance:</strong> Current day performance statistics compared to set targets.</>
                        }
                      </span>
                    </li>
                  </ul>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    {language === 'ar' ? 'استخدام اللوحة في إدارة الإنتاج:' : 'Using Dashboard in Production Management:'}
                  </h4>
                  
                  <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 mb-4">
                    <p className="text-indigo-800">
                      {language === 'ar'
                        ? 'في الواجهة المعروضة: "Assembly Line 1" يعمل بنسبة 78% من طاقته مع 4 أوامر عمل معلقة، بينما "Quality Control" يعمل بنسبة 45% مع أمر عمل واحد فقط.'
                        : 'In the displayed interface: "Assembly Line 1" operating at 78% capacity with 4 pending work orders, while "Quality Control" operates at 45% with only one work order.'
                      }
                    </p>
                  </div>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>إعادة توزيع الأحمال:</strong> نقل أوامر العمل من مراكز مكتظة إلى مراكز أقل حملاً.</>
                          : <><strong>Load Redistribution:</strong> Move work orders from congested centers to less loaded centers.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>التدخل السريع:</strong> اكتشاف مراكز العمل المتوقفة أو التي تعاني من مشاكل تقنية.</>
                          : <><strong>Quick Intervention:</strong> Detect stopped work centers or those experiencing technical problems.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تحسين الجدولة:</strong> اتخاذ قرارات فورية لتحسين جدولة الإنتاج وتقليل أوقات الانتظار.</>
                          : <><strong>Schedule Optimization:</strong> Make instant decisions to optimize production scheduling and reduce wait times.</>
                        }
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Section 9: Work Orders */}
              <section id="work-orders" className="mb-16">
                <div className="flex items-center gap-3 mb-6">
                  <Check className="h-8 w-8 text-primary" />
                  <h2 className={`text-3xl font-bold text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'أوامر العمل - إدارة تفصيلية للمهام' : 'Work Orders - Detailed Task Management'}
                  </h2>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <img 
                    src={workOrdersPath} 
                    alt={language === 'ar' ? 'واجهة أوامر العمل في أودو التصنيع' : 'Odoo Manufacturing Work Orders Interface'}
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
                
                <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="text-lg leading-relaxed text-gray-700 mb-4">
                    {language === 'ar'
                      ? 'أوامر العمل توفر إدارة تفصيلية لكل مهمة في عملية الإنتاج، مع تتبع دقيق للتقدم والأوقات وإدارة شاملة للموارد البشرية والمعدات.'
                      : 'Work Orders provide detailed management of each task in the production process, with precise progress and time tracking and comprehensive management of human resources and equipment.'
                    }
                  </p>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">
                    {language === 'ar' ? 'تفاصيل أوامر العمل:' : 'Work Order Details:'}
                  </h4>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تعليمات العمل المفصلة:</strong> وصف دقيق لكل خطوة في العملية مع الإرشادات اللازمة.</>
                          : <><strong>Detailed Work Instructions:</strong> Precise description of each step in the process with necessary guidelines.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تتبع الوقت المفصل:</strong> تسجيل وقت البدء، التوقف، والانتهاء لكل مرحلة عمل.</>
                          : <><strong>Detailed Time Tracking:</strong> Record start, pause, and completion time for each work stage.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>إدارة العمالة:</strong> تحديد العمال المسؤولين عن كل أمر عمل وتتبع ساعات عملهم.</>
                          : <><strong>Labor Management:</strong> Assign workers responsible for each work order and track their working hours.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>مراقبة الجودة:</strong> نقاط فحص الجودة المدمجة في كل مرحلة من مراحل العمل.</>
                          : <><strong>Quality Control:</strong> Quality check points integrated into each work stage.</>
                        }
                      </span>
                    </li>
                  </ul>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    {language === 'ar' ? 'المزايا التشغيلية لأوامر العمل:' : 'Operational Advantages of Work Orders:'}
                  </h4>
                  
                  <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 mb-4">
                    <p className="text-emerald-800">
                      {language === 'ar'
                        ? 'مثال من الواجهة: أمر عمل "WO/0001" لعملية "Assembly" يستغرق 2.5 ساعة ويتم تنفيذه بواسطة "John Smith" في "Assembly Line 1".'
                        : 'Example from interface: Work order "WO/0001" for "Assembly" operation takes 2.5 hours executed by "John Smith" at "Assembly Line 1".'
                      }
                    </p>
                  </div>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تحسين الإنتاجية:</strong> توفير تعليمات واضحة يقلل أوقات التدريب وأخطاء التنفيذ.</>
                          : <><strong>Productivity Improvement:</strong> Clear instructions reduce training time and execution errors.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>حساب التكاليف الدقيق:</strong> تتبع دقيق للعمالة والوقت يؤدي إلى حساب تكلفة حقيقية.</>
                          : <><strong>Accurate Costing:</strong> Precise tracking of labor and time leads to true cost calculation.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>ضمان الجودة:</strong> نقاط فحص مدمجة تضمن الحفاظ على معايير الجودة طوال العملية.</>
                          : <><strong>Quality Assurance:</strong> Integrated check points ensure quality standards are maintained throughout the process.</>
                        }
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Call to Action */}
              <section className="mt-16 bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-center text-white">
                <h3 className={`text-2xl font-bold mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' 
                    ? 'هل تريد تطبيق نظام أودو التصنيع في شركتك؟'
                    : 'Ready to Implement Odoo Manufacturing in Your Company?'
                  }
                </h3>
                <p className={`text-lg mb-6 opacity-90 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تحدث مع خبرائنا اليوم للحصول على استشارة مجانية وخطة تنفيذ مخصصة لاحتياجات شركتك.'
                    : 'Talk to our experts today for a free consultation and customized implementation plan for your company needs.'
                  }
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Button 
                    onClick={handleCall} 
                    size="lg" 
                    className="bg-white text-primary hover:bg-gray-100 font-semibold px-8"
                  >
                    <Phone className={`h-5 w-5 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                    {language === 'ar' ? 'اتصل بنا الآن' : 'Call Us Now'}
                  </Button>
                  <Link href="/contact">
                    <Button 
                      size="lg" 
                      variant="outline" 
                      className="border-white text-white hover:bg-white hover:text-primary font-semibold px-8"
                    >
                      <Mail className={`h-5 w-5 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      {language === 'ar' ? 'احجز استشارة مجانية' : 'Book Free Consultation'}
                    </Button>
                  </Link>
                </div>
              </section>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
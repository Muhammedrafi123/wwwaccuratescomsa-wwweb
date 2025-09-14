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
  Users,
  UserCheck,
  BarChart3,
  ClockIcon,
  FileText,
  Settings,
  TrendingUp
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import odooHrmsBannerPath from "@assets/Complete Guide to Odoo HRMS in saudi arabia_1757878785474.png";

export default function OdooHrmsBlogPost() {
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = "Complete Guide to Odoo HRMS: Real Screenshots & Practical Use Cases";
  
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
          ? "دليل شامل لأودو HRMS: لقطات شاشة حقيقية وحالات استخدام عملية"
          : "Complete Guide to Odoo HRMS: Real Screenshots & Practical Use Cases"
        }
        description={language === 'ar'
          ? "دليل تفصيلي لنظام أودو HRMS مع شرح مفصل لكل واجهة، لقطات شاشة حقيقية من النظام، وحالات استخدام عملية من الواقع. تعرف على إدارة الحضور، التوظيف، والتحليلات."
          : "Detailed guide to Odoo HRMS with in-depth explanations of every interface, real screenshots, and practical use cases. Learn about attendance management, recruitment, overtime tracking, and HR analytics."
        }
        keywords={language === 'ar'
          ? [
              "أودو HRMS",
              "نظام إدارة الموارد البشرية",
              "أودو HR",
              "إدارة الحضور أودو",
              "التوظيف أودو",
              "تحليل الموارد البشرية أودو",
              "كشك الحضور أودو",
              "إدارة الإجازات",
              "تتبع وقت العمل",
              "نظام الرواتب أودو"
            ]
          : [
              "Odoo HRMS", 
              "Human Resources Management System", 
              "Odoo HR", 
              "Attendance Management Odoo", 
              "Recruitment Odoo", 
              "HR Analytics Odoo", 
              "Employee Management", 
              "Payroll Management", 
              "Time Tracking Odoo", 
              "Leave Management Odoo",
              "HR Software",
              "Employee Self Service",
              "Workforce Management",
              "HR Operations"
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
              src={odooHrmsBannerPath} 
              alt={language === 'ar' ? 'دليل شامل لأودو HRMS في السعودية' : 'Complete Guide to Odoo HRMS in Saudi Arabia'}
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
                  {language === 'ar' ? 'الموارد البشرية' : 'Human Resources'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '8 سبتمبر 2025' : 'September 8, 2025'}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '12 دقيقة قراءة' : '12 min read'}</span>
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
                  ? 'دليل شامل لأودو HRMS: لقطات شاشة حقيقية وحالات استخدام عملية'
                  : 'Complete Guide to Odoo HRMS: Real Screenshots & Practical Use Cases'
                }
              </h1>
              
              <p className={`text-lg md:text-xl text-gray-600 mb-8 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'دليل عملي مفصل لنظام أودو HRMS مع شرح كامل لكل واجهة مستخدم، لقطات شاشة حقيقية من النظام، وحالات استخدام من الواقع تساعدك في فهم كيفية إدارة الموارد البشرية بكفاءة.'
                  : 'A practical, detailed guide to Odoo HRMS with complete explanations of every user interface, real system screenshots, and real-world use cases to help you understand how to manage human resources efficiently.'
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
                    ? 'إدارة الموارد البشرية الحديثة تتطلب نظاماً متكاملاً يوفر رؤية شاملة وتحكماً دقيقاً في كل جانب من جوانب إدارة الموظفين. نظام أودو HRMS يوفر حلولاً شاملة تغطي كل شيء من إدارة الحضور إلى التوظيف والتحليلات المتقدمة.'
                    : 'Modern human resources management requires an integrated system that provides comprehensive visibility and precise control over every aspect of employee management. Odoo HRMS offers comprehensive solutions covering everything from attendance management to recruitment and advanced analytics.'
                  }
                </p>
                
                <p className="text-lg leading-relaxed text-gray-700">
                  {language === 'ar'
                    ? 'في هذا الدليل، سنستكشف كل واجهة في نظام أودو HRMS بالتفصيل، مع شرح عملي لكيفية استخدام كل ميزة وفوائدها الحقيقية لإدارة الموارد البشرية. سنغطي سبع واجهات رئيسية مع أمثلة عملية من الواقع.'
                    : 'In this guide, we\'ll explore every interface in Odoo HRMS in detail, with practical explanations of how to use each feature and their real benefits for human resources management. We\'ll cover seven key interfaces with real-world practical examples.'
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
                    <a href="#attendance-approval" className="flex items-center text-primary hover:underline">
                      <UserCheck className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {language === 'ar' ? '1. موافقة الحضور - مراجعة واعتماد سجلات الموظفين' : '1. Attendance Approval - Review and Approve Employee Records'}
                    </a>
                    <a href="#kiosk-mode" className="flex items-center text-primary hover:underline">
                      <ClockIcon className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {language === 'ar' ? '2. واجهة الكشك - تسجيل دخول وخروج بسيط' : '2. Kiosk Mode Interface - Simple Check-in and Check-out'}
                    </a>
                    <a href="#monthly-overview" className="flex items-center text-primary hover:underline">
                      <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {language === 'ar' ? '3. النظرة الشهرية - تحليل أنماط الحضور الشهرية' : '3. Monthly Overview - Monthly Attendance Pattern Analysis'}
                    </a>
                    <a href="#overtime-management" className="flex items-center text-primary hover:underline">
                      <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {language === 'ar' ? '4. إدارة الوقت الإضافي - حساب واعتماد أوتوماتيكي' : '4. Overtime Management - Automatic Calculation and Approval'}
                    </a>
                    <a href="#recruitment-analytics" className="flex items-center text-primary hover:underline">
                      <TrendingUp className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {language === 'ar' ? '5. تحليلات التوظيف - تتبع اتجاهات التوظيف' : '5. Recruitment Analytics - Track Hiring Trends'}
                    </a>
                    <a href="#application-pipeline" className="flex items-center text-primary hover:underline">
                      <Users className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {language === 'ar' ? '6. مسار التطبيقات - إدارة المرشحين خلال عملية التوظيف' : '6. Application Pipeline - Managing Candidates Through Hiring Process'}
                    </a>
                    <a href="#employment-configuration" className="flex items-center text-primary hover:underline">
                      <Settings className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {language === 'ar' ? '7. إعداد التوظيف - تكوين أنواع العمل والعقود' : '7. Employment Configuration - Configure Job Types and Contracts'}
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Section 1: Attendance Approval */}
              <section id="attendance-approval" className="mb-16">
                <div className="flex items-center gap-3 mb-6">
                  <UserCheck className="h-8 w-8 text-primary" />
                  <h2 className={`text-3xl font-bold text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'موافقة الحضور - مراجعة واعتماد سجلات الموظفين' : 'Attendance Approval - Review and Approve Employee Records'}
                  </h2>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <img 
                    src="/attached_assets/Odoo Attendances – Approval History View_1756668327192.png" 
                    alt={language === 'ar' ? 'واجهة موافقة الحضور في أودو HRMS' : 'Odoo HRMS Attendance Approval Interface'}
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
                
                <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="text-lg leading-relaxed text-gray-700 mb-4">
                    {language === 'ar'
                      ? 'واجهة موافقة الحضور هي أداة مركزية لمراجعة واعتماد سجلات حضور الموظفين. هذه الواجهة تمكن المديرين والمشرفين من مراجعة طلبات تعديل الحضور، اعتماد الوقت الإضافي، وضمان دقة البيانات.'
                      : 'The Attendance Approval interface is a central tool for reviewing and approving employee attendance records. This interface enables managers and supervisors to review attendance modification requests, approve overtime, and ensure data accuracy.'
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
                          ? <><strong>جدول التوافق المركزي:</strong> يعرض جميع طلبات موافقة الحضور مع معلومات مفصلة عن الموظف، التاريخ، نوع الطلب، والحالة الحالية.</>
                          : <><strong>Central Approval Table:</strong> Displays all attendance approval requests with detailed information about employee, date, request type, and current status.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تتبع الوقت الإضافي:</strong> مراجعة وموافقة دقيقة على ساعات العمل الإضافية مع حساب تلقائي للمستحقات.</>
                          : <><strong>Overtime Tracking:</strong> Accurate review and approval of overtime hours with automatic calculation of entitlements.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تعديلات الحضور:</strong> إمكانية مراجعة واعتماد طلبات تعديل أوقات الدخول والخروج للموظفين.</>
                          : <><strong>Attendance Modifications:</strong> Ability to review and approve employee requests for check-in and check-out time modifications.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تصفية متقدمة:</strong> تصفية الطلبات حسب التاريخ، الموظف، القسم، أو نوع الطلب لسهولة المراجعة.</>
                          : <><strong>Advanced Filtering:</strong> Filter requests by date, employee, department, or request type for easy review.</>
                        }
                      </span>
                    </li>
                  </ul>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    {language === 'ar' ? 'سير عمل الموافقة:' : 'Approval Workflow:'}
                  </h4>
                  
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
                    <p className="text-blue-800">
                      {language === 'ar'
                        ? 'من الواجهة المعروضة: يمكن للمدير مراجعة طلب "Ahmad M." لتعديل وقت الخروج في 15 أغسطس من 17:30 إلى 18:00 مع 30 دقيقة وقت إضافي.'
                        : 'From the displayed interface: Manager can review "Ahmad M." request to modify check-out time on August 15 from 17:30 to 18:00 with 30 minutes overtime.'
                      }
                    </p>
                  </div>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>مراجعة سريعة:</strong> عرض شامل لجميع التفاصيل في شاشة واحدة يسرع عملية اتخاذ القرار.</>
                          : <><strong>Quick Review:</strong> Comprehensive view of all details in one screen speeds up decision-making process.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>موافقة جماعية:</strong> إمكانية اعتماد عدة طلبات في نفس الوقت لتوفير الوقت والجهد.</>
                          : <><strong>Bulk Approval:</strong> Ability to approve multiple requests simultaneously to save time and effort.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تتبع المراجعة:</strong> سجل كامل لجميع الموافقات والرفضات مع التواريخ والمبررات.</>
                          : <><strong>Review Tracking:</strong> Complete record of all approvals and rejections with dates and justifications.</>
                        }
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Section 2: Kiosk Mode Interface */}
              <section id="kiosk-mode" className="mb-16">
                <div className="flex items-center gap-3 mb-6">
                  <ClockIcon className="h-8 w-8 text-primary" />
                  <h2 className={`text-3xl font-bold text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'واجهة الكشك - تسجيل دخول وخروج بسيط' : 'Kiosk Mode Interface - Simple Check-in and Check-out'}
                  </h2>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <img 
                    src="/attached_assets/Odoo Attendances – Kiosk Mode Interface_1756668327192.png" 
                    alt={language === 'ar' ? 'واجهة كشك الحضور في أودو HRMS' : 'Odoo HRMS Kiosk Mode Interface'}
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
                
                <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="text-lg leading-relaxed text-gray-700 mb-4">
                    {language === 'ar'
                      ? 'واجهة الكشك توفر طريقة بسيطة وسريعة للموظفين لتسجيل الدخول والخروج. هذه الواجهة مصممة للاستخدام في أجهزة مخصصة في مدخل المكتب أو المصنع، وتوفر تجربة مستخدم مبسطة وفعالة.'
                      : 'The Kiosk interface provides a simple and quick way for employees to check in and out. This interface is designed for use on dedicated devices at office or factory entrances, offering a simplified and efficient user experience.'
                    }
                  </p>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">
                    {language === 'ar' ? 'مميزات واجهة الكشك:' : 'Kiosk Interface Features:'}
                  </h4>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>مسح البطاقة السريع:</strong> دعم مسح بطاقات الموظفين أو رموز QR للتسجيل السريع والآمن.</>
                          : <><strong>Quick Badge Scanning:</strong> Support for employee badge or QR code scanning for quick and secure registration.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>واجهة مبسطة:</strong> تصميم واضح ومباشر يمكن لجميع الموظفين استخدامه بسهولة.</>
                          : <><strong>Simplified Interface:</strong> Clear and straightforward design that all employees can use easily.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>عرض الحالة الفورية:</strong> إظهار حالة الموظف الحالية (داخل/خارج) مع آخر وقت تسجيل.</>
                          : <><strong>Instant Status Display:</strong> Show employee current status (in/out) with last registration time.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>رسائل تأكيد:</strong> إشعارات واضحة لتأكيد نجاح عملية التسجيل أو تنبيه الأخطاء.</>
                          : <><strong>Confirmation Messages:</strong> Clear notifications to confirm successful registration or alert errors.</>
                        }
                      </span>
                    </li>
                  </ul>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    {language === 'ar' ? 'فوائد الاستخدام:' : 'Usage Benefits:'}
                  </h4>
                  
                  <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-4">
                    <p className="text-green-800">
                      {language === 'ar'
                        ? 'في الواجهة المعروضة: الموظف "Sarah J." مسجلة كـ "داخل العمل" منذ 08:15 صباحاً مع إمكانية التسجيل للخروج بنقرة واحدة.'
                        : 'In the displayed interface: Employee "Sarah J." is registered as "Checked In" since 08:15 AM with the ability to check out with one click.'
                      }
                    </p>
                  </div>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>توفير الوقت:</strong> تسجيل سريع يستغرق ثوانٍ معدودة فقط، مما يقلل الازدحام في ساعات الذروة.</>
                          : <><strong>Time Saving:</strong> Quick registration takes only seconds, reducing congestion during peak hours.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>دقة البيانات:</strong> تسجيل تلقائي للأوقات يلغي الأخطاء البشرية في تسجيل الحضور.</>
                          : <><strong>Data Accuracy:</strong> Automatic time recording eliminates human errors in attendance recording.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>مراقبة في الوقت الفعلي:</strong> تحديث فوري لحالة الموظفين في النظام للمديرين وقسم الموارد البشرية.</>
                          : <><strong>Real-time Monitoring:</strong> Instant update of employee status in the system for managers and HR department.</>
                        }
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Section 3: Monthly Overview */}
              <section id="monthly-overview" className="mb-16">
                <div className="flex items-center gap-3 mb-6">
                  <Calendar className="h-8 w-8 text-primary" />
                  <h2 className={`text-3xl font-bold text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'النظرة الشهرية - تحليل أنماط الحضور الشهرية' : 'Monthly Overview - Monthly Attendance Pattern Analysis'}
                  </h2>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <img 
                    src="/attached_assets/Odoo Attendances – Monthly Overview by Employee_1756668327193.png" 
                    alt={language === 'ar' ? 'النظرة الشهرية للحضور في أودو HRMS' : 'Odoo HRMS Monthly Attendance Overview'}
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
                
                <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="text-lg leading-relaxed text-gray-700 mb-4">
                    {language === 'ar'
                      ? 'النظرة الشهرية توفر تحليلاً شاملاً لأنماط حضور الموظفين على مدار الشهر. هذه الواجهة تعرض التقويم الشهري مع تفاصيل دقيقة لساعات العمل، الغياب، والوقت الإضافي لكل موظف.'
                      : 'The Monthly Overview provides comprehensive analysis of employee attendance patterns throughout the month. This interface displays the monthly calendar with precise details of working hours, absences, and overtime for each employee.'
                    }
                  </p>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">
                    {language === 'ar' ? 'المعلومات المعروضة في التقويم:' : 'Information Displayed in Calendar:'}
                  </h4>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>أيام العمل الفعلية:</strong> تمييز أيام الحضور الفعلي مع إجمالي ساعات العمل لكل يوم.</>
                          : <><strong>Actual Working Days:</strong> Highlighting actual attendance days with total working hours for each day.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>أيام الغياب:</strong> عرض واضح للأيام المتغيب عنها مع تصنيف نوع الغياب (مرضي، شخصي، إجازة).</>
                          : <><strong>Absence Days:</strong> Clear display of absent days with classification of absence type (sick, personal, vacation).</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>ساعات الوقت الإضافي:</strong> تتبع دقيق للوقت الإضافي المعمول في كل يوم مع الحساب التراكمي.</>
                          : <><strong>Overtime Hours:</strong> Precise tracking of overtime worked each day with cumulative calculation.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>التأخير والانصراف المبكر:</strong> رصد أوقات التأخير في الوصول والانصراف المبكر مع الأسباب.</>
                          : <><strong>Late Arrivals and Early Departures:</strong> Monitoring late arrival times and early departures with reasons.</>
                        }
                      </span>
                    </li>
                  </ul>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    {language === 'ar' ? 'الإحصائيات الشهرية الرئيسية:' : 'Key Monthly Statistics:'}
                  </h4>
                  
                  <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 mb-4">
                    <p className="text-indigo-800">
                      {language === 'ar'
                        ? 'من التقويم المعروض: الموظف عمل 176 ساعة في أغسطس مع 8 ساعات وقت إضافي و3 أيام إجازة، مما يُظهر التزاماً ممتازاً بمواعيد العمل.'
                        : 'From the displayed calendar: Employee worked 176 hours in August with 8 hours overtime and 3 vacation days, showing excellent work schedule compliance.'
                      }
                    </p>
                  </div>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تحليل الأداء:</strong> تحديد أنماط الحضور والغياب لفهم سلوك الموظفين بشكل أفضل.</>
                          : <><strong>Performance Analysis:</strong> Identify attendance and absence patterns to better understand employee behavior.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تخطيط الموارد:</strong> استخدام البيانات الشهرية لتخطيط احتياجات الموظفين والجدولة المستقبلية.</>
                          : <><strong>Resource Planning:</strong> Use monthly data for planning employee needs and future scheduling.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>حساب الرواتب:</strong> دعم دقيق لحساب الرواتب بناءً على الحضور الفعلي والوقت الإضافي المعتمد.</>
                          : <><strong>Payroll Calculation:</strong> Accurate support for payroll calculation based on actual attendance and approved overtime.</>
                        }
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Section 4: Overtime Management */}
              <section id="overtime-management" className="mb-16">
                <div className="flex items-center gap-3 mb-6">
                  <Clock className="h-8 w-8 text-primary" />
                  <h2 className={`text-3xl font-bold text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'إدارة الوقت الإضافي - حساب واعتماد أوتوماتيكي' : 'Overtime Management - Automatic Calculation and Approval'}
                  </h2>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <img 
                    src="/attached_assets/Odoo Attendances – Overtime Approval Management_1756668327193.png" 
                    alt={language === 'ar' ? 'إدارة الوقت الإضافي في أودو HRMS' : 'Odoo HRMS Overtime Management'}
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
                
                <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="text-lg leading-relaxed text-gray-700 mb-4">
                    {language === 'ar'
                      ? 'نظام إدارة الوقت الإضافي يوفر عملية منظمة ودقيقة لتتبع واعتماد ساعات العمل الإضافية. هذا النظام يضمن الامتثال لقوانين العمل السعودية ويوفر الشفافية في حساب المستحقات الإضافية.'
                      : 'The Overtime Management system provides an organized and precise process for tracking and approving overtime hours. This system ensures compliance with Saudi labor laws and provides transparency in calculating additional entitlements.'
                    }
                  </p>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">
                    {language === 'ar' ? 'مكونات نظام الوقت الإضافي:' : 'Overtime System Components:'}
                  </h4>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>الحساب التلقائي:</strong> حساب تلقائي للوقت الإضافي بناءً على ساعات العمل المعيارية المحددة في العقد.</>
                          : <><strong>Automatic Calculation:</strong> Automatic overtime calculation based on standard working hours defined in the contract.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>طلبات الاعتماد:</strong> إمكانية الموظفين لتقديم طلبات اعتماد الوقت الإضافي مع المبررات والتفاصيل.</>
                          : <><strong>Approval Requests:</strong> Employee ability to submit overtime approval requests with justifications and details.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>مراجعة إدارية:</strong> واجهة للمديرين لمراجعة واعتماد أو رفض طلبات الوقت الإضافي.</>
                          : <><strong>Management Review:</strong> Interface for managers to review and approve or reject overtime requests.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تقارير شاملة:</strong> تقارير مفصلة عن الوقت الإضافي لكل موظف وقسم على أساس يومي وشهري.</>
                          : <><strong>Comprehensive Reports:</strong> Detailed overtime reports for each employee and department on daily and monthly basis.</>
                        }
                      </span>
                    </li>
                  </ul>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    {language === 'ar' ? 'عملية الموافقة على الوقت الإضافي:' : 'Overtime Approval Process:'}
                  </h4>
                  
                  <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-4">
                    <p className="text-yellow-800">
                      {language === 'ar'
                        ? 'مثال من الواجهة: طلب "Mohamed K." للوقت الإضافي في 20 أغسطس لـ 3 ساعات إضافية لإنهاء مشروع عاجل - بانتظار موافقة المدير المباشر.'
                        : 'Example from interface: "Mohamed K." overtime request on August 20 for 3 additional hours to complete urgent project - awaiting direct manager approval.'
                      }
                    </p>
                  </div>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>الامتثال القانوني:</strong> ضمان الامتثال لقوانين العمل السعودية بخصوص الحد الأقصى للوقت الإضافي.</>
                          : <><strong>Legal Compliance:</strong> Ensure compliance with Saudi labor laws regarding maximum overtime limits.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>التحكم في التكاليف:</strong> مراقبة دقيقة لتكاليف الوقت الإضافي وتأثيرها على ميزانية الشركة.</>
                          : <><strong>Cost Control:</strong> Precise monitoring of overtime costs and their impact on company budget.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>الشفافية والعدالة:</strong> عملية واضحة ومنصفة لجميع الموظفين تضمن المساواة في الفرص.</>
                          : <><strong>Transparency and Fairness:</strong> Clear and fair process for all employees ensuring equal opportunities.</>
                        }
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Section 5: Recruitment Analytics */}
              <section id="recruitment-analytics" className="mb-16">
                <div className="flex items-center gap-3 mb-6">
                  <TrendingUp className="h-8 w-8 text-primary" />
                  <h2 className={`text-3xl font-bold text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'تحليلات التوظيف - تتبع اتجاهات التوظيف' : 'Recruitment Analytics - Track Hiring Trends'}
                  </h2>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <img 
                    src="/attached_assets/Odoo Recruitment – Applicant Trend Line Chart_1756668327194.png" 
                    alt={language === 'ar' ? 'تحليلات التوظيف في أودو HRMS' : 'Odoo HRMS Recruitment Analytics'}
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
                
                <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="text-lg leading-relaxed text-gray-700 mb-4">
                    {language === 'ar'
                      ? 'تحليلات التوظيف توفر رؤى قيمة حول أداء عملية التوظيف وفعالية استراتيجيات البحث عن المواهب. هذه الواجهة تعرض اتجاهات التوظيف عبر الزمن مع مؤشرات أداء رئيسية لتحسين عملية التوظيف.'
                      : 'Recruitment Analytics provides valuable insights into hiring process performance and talent acquisition strategy effectiveness. This interface displays hiring trends over time with key performance indicators to improve the recruitment process.'
                    }
                  </p>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">
                    {language === 'ar' ? 'المؤشرات الرئيسية في التحليلات:' : 'Key Indicators in Analytics:'}
                  </h4>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>اتجاهات الطلبات:</strong> رسوم بيانية تُظهر عدد المتقدمين للوظائف على مدار فترات زمنية مختلفة.</>
                          : <><strong>Application Trends:</strong> Charts showing number of job applicants over different time periods.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>معدلات التحويل:</strong> نسب تحويل المرشحين من مرحلة إلى أخرى في عملية التوظيف.</>
                          : <><strong>Conversion Rates:</strong> Candidate conversion rates from one stage to another in the hiring process.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>مصادر التوظيف:</strong> تحليل فعالية مختلف قنوات التوظيف وأيها يجلب أفضل المرشحين.</>
                          : <><strong>Recruitment Sources:</strong> Analysis of different recruitment channels effectiveness and which brings best candidates.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>الوقت للتوظيف:</strong> متوسط الوقت المطلوب لملء المناصب الشاغرة من الإعلان إلى التوظيف.</>
                          : <><strong>Time to Hire:</strong> Average time required to fill vacant positions from posting to hiring.</>
                        }
                      </span>
                    </li>
                  </ul>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    {language === 'ar' ? 'فوائد تحليلات التوظيف:' : 'Benefits of Recruitment Analytics:'}
                  </h4>
                  
                  <div className="bg-purple-50 border-l-4 border-purple-500 p-4 mb-4">
                    <p className="text-purple-800">
                      {language === 'ar'
                        ? 'من الرسم البياني المعروض: ازدياد في طلبات التوظيف من 45 متقدم في يناير إلى 78 متقدم في أغسطس، مما يُظهر نمو الاهتمام بالشركة.'
                        : 'From the displayed chart: Increase in job applications from 45 applicants in January to 78 applicants in August, showing growing interest in the company.'
                      }
                    </p>
                  </div>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تحسين الاستراتيجية:</strong> استخدام البيانات لتحسين استراتيجيات التوظيف وتركيز الجهود على القنوات الأكثر فعالية.</>
                          : <><strong>Strategy Improvement:</strong> Use data to improve recruitment strategies and focus efforts on most effective channels.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تخطيط الميزانية:</strong> فهم تكاليف التوظيف الفعلية وتخطيط الميزانيات المستقبلية بشكل أدق.</>
                          : <><strong>Budget Planning:</strong> Understand actual recruitment costs and plan future budgets more accurately.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>قرارات مدعومة بالبيانات:</strong> اتخاذ قرارات التوظيف بناءً على أدلة ملموسة بدلاً من التخمين.</>
                          : <><strong>Data-Driven Decisions:</strong> Make hiring decisions based on concrete evidence rather than guesswork.</>
                        }
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Section 6: Application Pipeline */}
              <section id="application-pipeline" className="mb-16">
                <div className="flex items-center gap-3 mb-6">
                  <Users className="h-8 w-8 text-primary" />
                  <h2 className={`text-3xl font-bold text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'مسار التطبيقات - إدارة المرشحين خلال عملية التوظيف' : 'Application Pipeline - Managing Candidates Through Hiring Process'}
                  </h2>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <img 
                    src="/attached_assets/Odoo Recruitment – Applications by Stage_1756668327194.png" 
                    alt={language === 'ar' ? 'مسار التطبيقات في أودو HRMS' : 'Odoo HRMS Application Pipeline'}
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
                
                <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="text-lg leading-relaxed text-gray-700 mb-4">
                    {language === 'ar'
                      ? 'مسار التطبيقات يوفر عرضاً مرئياً وتفاعلياً لجميع المرشحين في مختلف مراحل عملية التوظيف. هذه الواجهة تساعد فريق الموارد البشرية في تتبع تقدم كل مرشح وإدارة العملية بكفاءة.'
                      : 'The Application Pipeline provides a visual and interactive view of all candidates in different stages of the hiring process. This interface helps HR teams track each candidate\'s progress and manage the process efficiently.'
                    }
                  </p>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">
                    {language === 'ar' ? 'مراحل عملية التوظيف:' : 'Hiring Process Stages:'}
                  </h4>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>الطلبات الجديدة:</strong> المرشحون الذين تقدموا حديثاً والذين يحتاجون للمراجعة الأولية.</>
                          : <><strong>New Applications:</strong> Recently applied candidates who need initial review.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>المراجعة الأولية:</strong> تقييم المؤهلات الأساسية ومطابقة المتطلبات مع الوصف الوظيفي.</>
                          : <><strong>Initial Review:</strong> Evaluating basic qualifications and matching requirements with job description.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>المقابلة الأولى:</strong> جدولة وإجراء المقابلات الأولية مع المرشحين المؤهلين.</>
                          : <><strong>First Interview:</strong> Scheduling and conducting initial interviews with qualified candidates.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>التقييم النهائي:</strong> إجراء التقييمات النهائية واتخاذ قرار التوظيف.</>
                          : <><strong>Final Assessment:</strong> Conducting final assessments and making hiring decisions.</>
                        }
                      </span>
                    </li>
                  </ul>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    {language === 'ar' ? 'إدارة مسار التوظيف:' : 'Recruitment Pipeline Management:'}
                  </h4>
                  
                  <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 mb-4">
                    <p className="text-emerald-800">
                      {language === 'ar'
                        ? 'من الواجهة المعروضة: 23 طلباً جديداً، 15 في المراجعة الأولية، 8 في المقابلة الأولى، و5 في التقييم النهائي - إجمالي 51 مرشحاً نشطاً.'
                        : 'From the displayed interface: 23 new applications, 15 in initial review, 8 in first interview, and 5 in final assessment - total of 51 active candidates.'
                      }
                    </p>
                  </div>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تتبع شامل:</strong> رؤية واضحة لحالة كل مرشح ومرحلته الحالية في عملية التوظيف.</>
                          : <><strong>Comprehensive Tracking:</strong> Clear view of each candidate\'s status and current stage in hiring process.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>إدارة فعالة:</strong> سهولة نقل المرشحين بين المراحل وتحديث حالتهم حسب التقدم.</>
                          : <><strong>Efficient Management:</strong> Easy movement of candidates between stages and updating their status as they progress.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>تحسين العملية:</strong> تحديد نقاط الاختناق في عملية التوظيف والعمل على تحسينها.</>
                          : <><strong>Process Improvement:</strong> Identify bottlenecks in hiring process and work on improving them.</>
                        }
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Section 7: Employment Configuration */}
              <section id="employment-configuration" className="mb-16">
                <div className="flex items-center gap-3 mb-6">
                  <Settings className="h-8 w-8 text-primary" />
                  <h2 className={`text-3xl font-bold text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'إعداد التوظيف - تكوين أنواع العمل والعقود' : 'Employment Configuration - Configure Job Types and Contracts'}
                  </h2>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <img 
                    src="/attached_assets/Odoo Recruitment – Employment Types List View_1756668327195.png" 
                    alt={language === 'ar' ? 'إعداد أنواع التوظيف في أودو HRMS' : 'Odoo HRMS Employment Types Configuration'}
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
                
                <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                  <p className="text-lg leading-relaxed text-gray-700 mb-4">
                    {language === 'ar'
                      ? 'إعداد التوظيف يوفر مرونة كاملة في تكوين أنواع العمل المختلفة والعقود المناسبة لكل منصب. هذه الواجهة تساعد في توحيد عمليات التوظيف وضمان الامتثال للوائح العمل المحلية.'
                      : 'Employment Configuration provides complete flexibility in configuring different job types and appropriate contracts for each position. This interface helps standardize hiring processes and ensure compliance with local labor regulations.'
                    }
                  </p>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">
                    {language === 'ar' ? 'أنواع التوظيف المتاحة:' : 'Available Employment Types:'}
                  </h4>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>دوام كامل:</strong> عقود العمل الثابتة بدوام كامل مع جميع المزايا والحقوق الكاملة.</>
                          : <><strong>Full-Time:</strong> Permanent full-time employment contracts with all benefits and full rights.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>دوام جزئي:</strong> عقود بدوام جزئي مع ساعات عمل مرنة ومزايا متناسبة.</>
                          : <><strong>Part-Time:</strong> Part-time contracts with flexible working hours and proportional benefits.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>عقود مؤقتة:</strong> عقود محددة المدة للمشاريع الخاصة أو التغطية المؤقتة.</>
                          : <><strong>Temporary Contracts:</strong> Fixed-term contracts for special projects or temporary coverage.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>التدريب التعاوني:</strong> برامج التدريب للطلاب والخريجين الجدد مع مسارات تطوير محددة.</>
                          : <><strong>Internship:</strong> Training programs for students and new graduates with defined development paths.</>
                        }
                      </span>
                    </li>
                  </ul>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    {language === 'ar' ? 'تكوين شروط العمل:' : 'Work Conditions Configuration:'}
                  </h4>
                  
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
                    <p className="text-blue-800">
                      {language === 'ar'
                        ? 'من الواجهة المعروضة: تكوين نوع "مطور برامج كبير" بدوام كامل مع راتب أساسي 8000 ريال ومزايا إضافية شاملة.'
                        : 'From the displayed interface: Configuration of "Senior Software Developer" type full-time with base salary 8000 SAR and comprehensive additional benefits.'
                      }
                    </p>
                  </div>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>توحيد العمليات:</strong> ضمان تطبيق نفس المعايير والشروط لجميع الموظفين في نفس الفئة.</>
                          : <><strong>Process Standardization:</strong> Ensure same standards and conditions are applied to all employees in same category.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>الامتثال القانوني:</strong> ضمان امتثال جميع العقود لقوانين العمل السعودية ولوائح التأمينات الاجتماعية.</>
                          : <><strong>Legal Compliance:</strong> Ensure all contracts comply with Saudi labor laws and social insurance regulations.</>
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? <><strong>مرونة في التخصيص:</strong> إمكانية تخصيص أنواع توظيف جديدة حسب احتياجات الشركة المتغيرة.</>
                          : <><strong>Customization Flexibility:</strong> Ability to customize new employment types according to changing company needs.</>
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
                    ? 'هل تريد تطبيق نظام أودو HRMS في شركتك؟'
                    : 'Ready to Implement Odoo HRMS in Your Company?'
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
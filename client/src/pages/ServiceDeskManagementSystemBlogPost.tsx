import { useState, useEffect } from "react";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { 
  Calendar, 
  Clock, 
  User, 
  Linkedin, 
  Mail, 
  Share2, 
  ChevronRight, 
  Copy, 
  X, 
  Phone, 
  Twitter,
  MessageCircle,
  CheckCircle
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useHreflang } from "@/hooks/useHreflang";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { initImageOptimizations } from "@/utils/imageOptimization";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import bannerPath from "@assets/Service_Desk_Management_System_for_Enterprises_Meaning,_Levels_1765730307409.png";
import thumbnailPath from "@assets/Service_Desk_Management_System_for_Enterprises_Meaning,_Levels_1765730307427.png";
import helpDeskVsServiceDeskPath from "@assets/Decoding_Support_Help_Desk_vs._Service_Desk_vs._ITSM_1765731318925.png";
import escalationFlowPath from "@assets/The_5-Level_Support_Pyramid_1765731318927.png";
import ecosystemPath from "@assets/The_Enterprise_Service_Desk_Ecosystem_1765731318928.png";

export default function ServiceDeskManagementSystemBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "نظام إدارة مكتب الخدمات للمؤسسات: المعنى والمستويات والميزات وحالات الاستخدام الفعلية"
    : "Service Desk Management System for Enterprises: Meaning, Levels, Features and Real Use Cases";
  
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
    window.open(`https://wa.me/966536326303?text=${encodeURIComponent(`${blogTitle}: ${currentUrl}`)}`, '_blank');
  };
  
  const handleCall = () => {
    window.open('tel:+966536326303', '_self');
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": blogTitle,
    "description": language === 'ar'
      ? "دليل شامل لنظام إدارة مكتب الخدمات للمؤسسات. اكتشف المستويات والميزات وحالات الاستخدام الفعلية."
      : "Comprehensive guide to enterprise service desk management systems. Discover levels, features, and real-world use cases.",
    "image": bannerPath,
    "author": {
      "@type": "Person",
      "name": "Abin CI",
      "jobTitle": language === 'ar'
        ? "متخصص تطبيقات الويب المخصصة / استشاري Odoo الوظيفي"
        : "Custom Web App Specialist / Odoo Implementation Functional Consultant",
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
    "datePublished": "2025-12-14",
    "dateModified": "2025-12-14"
  };

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "نظام إدارة مكتب الخدمات للمؤسسات | Accurates"
          : "Service Desk Management System for Enterprises | Accurates"
        }
        description={language === 'ar'
          ? "دليل شامل لأنظمة إدارة مكتب الخدمات للمؤسسات. تعرف على المستويات والميزات الأساسية وحالات الاستخدام الفعلية وحلول Accurates المخصصة."
          : "Complete guide to enterprise service desk management systems. Learn about levels, key features, real use cases, and Accurates custom solutions."
        }
      />
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>

      <main className={language === 'ar' ? 'rtl' : 'ltr'}>
        {/* Banner Section */}
        <section className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
          <img 
            src={bannerPath} 
            alt={language === 'ar' ? "نظام إدارة مكتب الخدمات للمؤسسات" : "Service Desk Management System for Enterprises"}
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
        </section>

        {/* Header Section */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className={`flex flex-wrap items-center gap-3 mb-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <span className="inline-block bg-primary/10 text-primary text-sm px-3 py-1 rounded-full font-black">
                  {language === 'ar' ? 'إدارة الخدمات' : 'Service Management'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '14 ديسمبر 2025' : 'December 14, 2025'}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '12 دقيقة قراءة' : '12 min read'}</span>
                </div>
              </div>
              
              <h1 className={`text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-4 leading-tight ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "نظام إدارة مكتب الخدمات للمؤسسات: المعنى والمستويات والميزات وحالات الاستخدام الفعلية"
                  : "Service Desk Management System for Enterprises: Meaning, Levels, Features and Real Use Cases"
                }
              </h1>
              
              <p className={`text-lg md:text-xl text-gray-600 mb-6 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "دليل شامل لفهم أنظمة إدارة مكتب الخدمات، مستوياتها، ميزاتها الأساسية، وكيف تستخدمها المؤسسات الحديثة لتحسين العمليات."
                  : "A comprehensive guide to understanding service desk management systems, their levels, key features, and how modern enterprises use them to improve operations."
                }
              </p>

              <div className={`flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <p className="font-black text-gray-900">{language === 'ar' ? 'أبين سي آي' : 'Abin CI'}</p>
                  <p className="text-sm text-gray-600">{language === 'ar' ? 'متخصص تطبيقات الويب المخصصة / استشاري Odoo الوظيفي' : 'Custom Web App Specialist / Odoo Implementation Functional Consultant'}</p>
                </div>
              </div>

              {/* Share Button */}
              <div className={`flex gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <Popover open={shareOpen} onOpenChange={setShareOpen}>
                  <PopoverTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Share2 className="w-4 h-4 mr-2" />
                      {language === 'ar' ? 'مشاركة' : 'Share'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className={`w-48 ${language === 'ar' ? 'text-right' : ''}`}>
                    <div className={`flex flex-col gap-2 ${language === 'ar' ? 'items-end' : ''}`}>
                      <button onClick={handleCopyLink} className={`flex items-center gap-2 w-full p-2 hover:bg-gray-100 rounded text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Copy className="w-4 h-4" />
                        {copied ? (language === 'ar' ? 'تم النسخ' : 'Copied') : (language === 'ar' ? 'نسخ الرابط' : 'Copy Link')}
                      </button>
                      <button onClick={shareViaEmail} className={`flex items-center gap-2 w-full p-2 hover:bg-gray-100 rounded text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Mail className="w-4 h-4" />
                        {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                      </button>
                      <button onClick={shareViaLinkedIn} className={`flex items-center gap-2 w-full p-2 hover:bg-gray-100 rounded text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Linkedin className="w-4 h-4" />
                        LinkedIn
                      </button>
                      <button onClick={shareViaWhatsApp} className={`flex items-center gap-2 w-full p-2 hover:bg-gray-100 rounded text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <MessageCircle className="w-4 h-4" />
                        WhatsApp
                      </button>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </div>
        </section>

        {/* Table of Contents */}
        <section className="py-8 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <Card>
                <CardContent className="p-6">
                  <h3 className={`font-black text-lg mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'محتويات المقال' : 'Table of Contents'}
                  </h3>
                  <ul className={`space-y-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#what-is" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'ما هو نظام إدارة مكتب الخدمات' : 'What Is a Service Desk System'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#levels" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'مستويات الخدمة' : 'Service Desk Levels'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#features" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'الميزات الأساسية' : 'Key Features'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#differences" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'الفروقات' : 'Differences'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#ecosystem" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'النظام الشامل' : 'Ecosystem'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#use-cases" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'حالات الاستخدام' : 'Use Cases'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#accurates" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'حل Accurates' : 'Accurates Solution'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#conclusion" className="hover:text-primary transition-colors">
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
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className={`max-w-4xl mx-auto prose prose-lg ${language === 'ar' ? 'prose-rtl' : ''}`}>
              
              {/* Introduction */}
              <div className="mb-12">
                <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "مع نمو المؤسسات، تصبح إدارة طلبات الخدمات الداخلية من خلال رسائل البريد الإلكتروني أو جداول البيانات أو الأدوات غير الرسمية غير فعالة بسرعة. التأخيرات والطلبات المفقودة وغياب الملكية الواضحة تبدأ بالتأثير على الإنتاجية وجودة الخدمة."
                    : "As organizations grow, managing internal service requests through emails, spreadsheets, or informal tools quickly becomes inefficient. Delays, lost requests, and unclear ownership start affecting productivity and service quality."
                  }
                </p>
                <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "نظام إدارة مكتب الخدمات للمؤسسات يجلب هيكلاً وجودة وشفافية لعمليات الدعم الداخلي. يخلق نظاماً موحداً حيث يتم تسجيل طلبات الخدمة وتتبعها وتصعيدها وحلها بطريقة منظمة وقابلة للقياس."
                    : "A service desk management system for enterprises brings structure, accountability, and visibility to internal support operations. It creates a single system where service requests are logged, tracked, escalated, and resolved in a controlled and measurable way."
                  }
                </p>
              </div>

              {/* What Is Section */}
              <h2 id="what-is" className={`font-black text-3xl text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "ما هو نظام إدارة مكتب الخدمات في بيئة المؤسسة" : "What Is a Service Desk Management System in an Enterprise Environment"}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "نظام إدارة مكتب الخدمات هو منصة مركزية تستخدمها المؤسسات لإدارة طلبات الخدمة والحوادث وسير العمل في دعم المؤسسة عبر الأقسام المختلفة."
                  : "A service desk management system is a central platform used by enterprises to manage service requests, incidents, and internal support workflows across departments."
                }
              </p>

              <Card className="mb-6 bg-blue-50">
                <CardContent className="p-6">
                  <h4 className={`font-black text-xl mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "تستخدم المؤسسات نظام إدارة مكتب الخدمات لـ:" : "Enterprises typically use a service desk management system to:"}
                  </h4>
                  <ul className={`space-y-3 text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'تركيز طلبات دعم تكنولوجيا المعلومات والموارد البشرية والتسهيلات' : 'Centralise IT, HR, and facilities support requests'}</span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'تتبع حالة التذكرة والملكية' : 'Track ticket status and ownership'}</span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'فرض اتفاقيات مستوى الخدمة' : 'Enforce service level agreements'}</span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'تحسين التواصل مع الموظفين' : 'Improve communication with employees'}</span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'قياس الأداء العملياتي' : 'Measure operational performance'}</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Help Desk vs Service Desk vs ITSM */}
              <h2 id="differences" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "الفروقات: مكتب الخدمات مقابل مكتب المساعدة مقابل ITSM" : "Service Desk vs Help Desk vs ITSM: Key Differences"}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "غالباً ما يتم الخلط بين هذه المصطلحات الثلاثة. إليك كيفية اختلافها والدور الذي تلعبه المنصات المخصصة مثل Accurates."
                  : "These three terms are often confused. Here's how they differ and the role custom platforms like Accurates play in bridging them."
                }
              </p>

              {/* Help Desk vs Service Desk Infographic */}
              <div className="my-8">
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer group">
                      <img 
                        src={helpDeskVsServiceDeskPath}
                        alt={language === 'ar' ? 'مقارنة مكتب المساعدة مقابل مكتب الخدمات مقابل ITSM' : 'Help Desk vs Service Desk vs ITSM Comparison'}
                        className="w-full h-auto rounded-lg shadow-md group-hover:shadow-lg transition-shadow"
                        loading="lazy"
                        decoding="async"
                      />
                      <p className={`text-sm text-gray-600 mt-2 text-center ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'اضغط للتكبير' : 'Click to enlarge'}
                      </p>
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl w-full max-h-[90vh] overflow-auto">
                    <img 
                      src={helpDeskVsServiceDeskPath}
                      alt={language === 'ar' ? 'مقارنة مكتب المساعدة مقابل مكتب الخدمات مقابل ITSM' : 'Help Desk vs Service Desk vs ITSM Comparison'}
                      className="w-full h-auto"
                      decoding="async"
                    />
                  </DialogContent>
                </Dialog>
              </div>

              <Card className="mb-6 bg-blue-50">
                <CardContent className="p-6">
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "مكتب المساعدة يركز على حل المشاكل الفردية. مكتب الخدمات يدير الخدمات والعمليات. ITSM هو الإطار الأوسع الذي يحكم كيفية تصميم وتسليم وتحسين خدمات تكنولوجيا المعلومات. للمؤسسات، يعمل نظام إدارة مكتب الخدمات كطبقة العمليات التي تربط استراتيجية ITSM بالتنفيذ اليومي."
                      : "A help desk focuses on solving individual problems. A service desk manages services and processes across the organization. ITSM is the broader framework governing how services are designed, delivered, and improved. For enterprises, a service desk system acts as the operational layer connecting ITSM strategy with daily execution."
                    }
                  </p>
                </CardContent>
              </Card>

              {/* Service Desk Levels */}
              <h2 id="levels" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "مستويات خدمة مكتب الخدمات: نموذج الدعم من Level 0 إلى Level 4" : "Service Desk Levels Explained: Level 0 to Level 4 Support Model"}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "فهم مستويات مكتب الخدمات أمر حاسم لبناء هيكل دعم قابل للتوسع بدرجة كبيرة. يمثل كل مستوى نطاق مسؤولية محدد. النموذج الهرمي أدناه يوضح كيفية تصعيد التذاكر."
                  : "Understanding service desk levels is critical for building a scalable enterprise support structure. Each level represents a specific scope of responsibility. The escalation flow below shows how tickets move through the organization."
                }
              </p>

              {/* Escalation Flow Infographic */}
              <div className="my-8">
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer group">
                      <img 
                        src={escalationFlowPath}
                        alt={language === 'ar' ? 'تدفق التصعيد من Level 0 إلى Level 4' : 'Escalation Flow L0 to L4'}
                        className="w-full h-auto rounded-lg shadow-md group-hover:shadow-lg transition-shadow"
                        loading="lazy"
                        decoding="async"
                      />
                      <p className={`text-sm text-gray-600 mt-2 text-center ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'اضغط للتكبير' : 'Click to enlarge'}
                      </p>
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl w-full max-h-[90vh] overflow-auto">
                    <img 
                      src={escalationFlowPath}
                      alt={language === 'ar' ? 'تدفق التصعيد من Level 0 إلى Level 4' : 'Escalation Flow L0 to L4'}
                      className="w-full h-auto"
                      decoding="async"
                    />
                  </DialogContent>
                </Dialog>
              </div>

              <div className="space-y-4 mb-8">
                <Card>
                  <CardContent className="p-6">
                    <h4 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? "المستوى 0: الخدمة الذاتية والتشغيل الآلي" : "Level 0: Self-Service and Automation"}
                    </h4>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? "المستوى 0 يركز على تقليل حجم التذاكر من خلال قواعد المعرفة والأسئلة الشائعة وبوابات الطلب الذاتي والردود والسير الآلية."
                        : "Level 0 focuses on reducing ticket volume through knowledge bases, FAQs, self-service request portals, and automated responses."
                      }
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h4 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? "المستوى 1: دعم مكتب الخدمات من الخط الأول" : "Level 1: First-Line Service Desk Support"}
                    </h4>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? "فريق المستوى 1 يتعامل مع تسجيل التذاكر والتصنيف والطلبات الخدمية العامة واستكشاف الأخطاء الأساسي."
                        : "Level 1 teams handle ticket logging, categorization, common service requests, and basic troubleshooting."
                      }
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h4 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? "المستوى 2: فريق الدعم التقني" : "Level 2: Technical Support Teams"}
                    </h4>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? "دعم المستوى 2 يعالج المشاكل التقنية المعقدة والمشاكل المتكررة والتحقيقات على مستوى النظام."
                        : "Level 2 support addresses complex technical issues, recurring problems, and system-level investigations."
                      }
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h4 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? "المستوى 3: دعم متخصص وهندسي" : "Level 3: Specialist and Engineering Support"}
                    </h4>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? "المستوى 3 يتضمن متخصصي المنتجات والمطورين ومهندسي الأنظمة وتحليل السبب الجذري والإصلاحات الدائمة."
                        : "Level 3 involves product specialists, developers, engineers, root-cause analysis, and permanent fixes."
                      }
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h4 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? "المستوى 4: دعم البائع والمصادر الخارجية" : "Level 4: Vendor and External Support"}
                    </h4>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? "مشاكل معينة تتطلب التصعيد إلى بائعي البرامج أو موفري السحابة أو شركاء الأجهزة."
                        : "Certain issues require escalation to software vendors, cloud providers, or hardware partners."
                      }
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Enterprise Service Desk Ecosystem */}
              <h2 id="ecosystem" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "نظام خدمة المؤسسة الشامل" : "The Enterprise Service Desk Ecosystem"}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "نظام خدمة مكتب الخدمات الحقيقي للمؤسسات لا يقتصر على تكنولوجيا المعلومات. يجب أن يدعم الموارد البشرية والمرافق والعمليات، ويتكامل مع أنظمتك الحالية."
                  : "A true enterprise service desk system is not just about IT. It must support HR, facilities, and operations while integrating with your existing systems."
                }
              </p>

              {/* Enterprise Ecosystem Infographic */}
              <div className="my-8">
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer group">
                      <img 
                        src={ecosystemPath}
                        alt={language === 'ar' ? 'نظام خدمة المؤسسة الشامل' : 'Enterprise Service Desk Ecosystem'}
                        className="w-full h-auto rounded-lg shadow-md group-hover:shadow-lg transition-shadow"
                        loading="lazy"
                        decoding="async"
                      />
                      <p className={`text-sm text-gray-600 mt-2 text-center ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'اضغط للتكبير' : 'Click to enlarge'}
                      </p>
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl w-full max-h-[90vh] overflow-auto">
                    <img 
                      src={ecosystemPath}
                      alt={language === 'ar' ? 'نظام خدمة المؤسسة الشامل' : 'Enterprise Service Desk Ecosystem'}
                      className="w-full h-auto"
                      decoding="async"
                    />
                  </DialogContent>
                </Dialog>
              </div>

              {/* Key Features */}
              <h2 id="features" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "الميزات الأساسية لنظام إدارة مكتب الخدمات للمؤسسات" : "Key Features of an Enterprise Service Desk Management System"}
              </h2>

              <Card className="mb-6 bg-green-50">
                <CardContent className="p-6">
                  <h4 className={`font-black text-xl mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "إدارة التذاكر والطلبات المركزية" : "Centralised Ticket and Request Management"}
                  </h4>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "يجب أن تتدفق جميع طلبات الخدمة إلى نظام واحد لضمان الرؤية والتتبع والمساءلة."
                      : "All service requests should flow into one system to ensure visibility, traceability, and accountability."
                    }
                  </p>
                </CardContent>
              </Card>

              <Card className="mb-6 bg-green-50">
                <CardContent className="p-6">
                  <h4 className={`font-black text-xl mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "إدارة اتفاقية مستوى الخدمة وقواعد التصعيد" : "SLA Management and Escalation Rules"}
                  </h4>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "تحتاج المؤسسات إلى تعريفات خدمة واضحة. يجب أن يتتبع النظام تلقائياً المواعيد النهائية وينشط التصعيدات ويقرر أداء اتفاقية مستوى الخدمة."
                      : "Enterprises need clear service level definitions. The system should automatically track deadlines, trigger escalations, and report SLA performance."
                    }
                  </p>
                </CardContent>
              </Card>

              <Card className="mb-6 bg-green-50">
                <CardContent className="p-6">
                  <h4 className={`font-black text-xl mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "بوابة الخدمة الذاتية للموظفين" : "Self-Service Portal for Employees"}
                  </h4>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "الخدمة الذاتية ضرورية لتقليل حمل الدعم. تحتاج العديد من المنظمات إلى خيارات الخدمة الذاتية المرنة التي تتكيف مع احتياجاتها."
                      : "Self-service is essential for reducing support workload. Usability and flexibility matter more than brand names."
                    }
                  </p>
                </CardContent>
              </Card>

              <Card className="mb-6 bg-green-50">
                <CardContent className="p-6">
                  <h4 className={`font-black text-xl mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "التقارير والتحليلات" : "Reporting, Dashboards, and Analytics"}
                  </h4>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "يحتاج المسؤولون إلى رؤى حول أحجام التذاكر والاتجاهات وأوقات الحل وعبء فريق العمل والاختناقات العملياتية."
                      : "Decision-makers need insights into ticket volumes, resolution times, team workload, and operational bottlenecks."
                    }
                  </p>
                </CardContent>
              </Card>

              {/* Use Cases */}
              <h2 id="use-cases" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "حالات الاستخدام الواقعية لأنظمة إدارة مكتب الخدمات" : "Enterprise Use Cases of Service Desk Management Systems"}
              </h2>

              <Card className="mb-6">
                <CardContent className="p-6">
                  <h4 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "مكتب خدمات تكنولوجيا المعلومات للمؤسسات الكبيرة" : "IT Service Desk for Large Organizations"}
                  </h4>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "تعتمد فرق تكنولوجيا المعلومات على مكاتب الخدمات لإدارة أحجام التذاكر العالية عبر مواقع متعددة مع الحفاظ على جودة الخدمة."
                      : "Enterprise IT teams rely on service desks to manage high ticket volumes across multiple locations while maintaining service quality."
                    }
                  </p>
                </CardContent>
              </Card>

              <Card className="mb-6">
                <CardContent className="p-6">
                  <h4 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "مكتب خدمات الموارد البشرية ودعم الموظفين" : "HR Service Desk and Employee Support"}
                  </h4>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "تستخدم فريق الموارد البشرية مكاتب الخدمات للإدماج والطلبات السياساتية والدعم الداخلي للموظفين، مما يحسن أوقات الاستجابة والتوثيق."
                      : "HR teams use service desks for onboarding, policy requests, and internal employee support, improving response times."
                    }
                  </p>
                </CardContent>
              </Card>

              <Card className="mb-6">
                <CardContent className="p-6">
                  <h4 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "دعم المرافق والعمليات" : "Facilities and Operations Support"}
                  </h4>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "تدير فريق المرافق الصيانة وقضايا المعدات وطلبات الوصول باستخدام سير عمل مكتب خدمات منظمة."
                      : "Facilities teams manage maintenance, equipment issues, and access requests using structured service desk workflows."
                    }
                  </p>
                </CardContent>
              </Card>

              {/* Conclusion */}
              <h2 id="conclusion" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "الخاتمة: اختيار نظام إدارة مكتب الخدمات المناسب للمؤسسة" : "Conclusion: Choosing the Right Enterprise Service Desk Management System"}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "نظام إدارة مكتب الخدمات هو منصة مؤسسية أساسية، وليس مجرد أداة دعم تكنولوجيا المعلومات. يجلب هيكلاً وجودة وشفافية الأداء لعمليات الخدمة الداخلية."
                  : "A service desk management system is a core enterprise platform, not just an IT support tool. It brings structure, accountability, and performance visibility to internal service operations."
                }
              </p>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "من خلال فهم مستويات مكتب الخدمات واختيار الميزات المجهزة للمؤسسة واختيار حل يناسب سير العمل التنظيمي، يمكن للمؤسسات تحسين جودة الخدمة والكفاءة العملياتية بشكل كبير."
                  : "By understanding service desk levels, choosing enterprise-ready features, and selecting a solution that fits organizational workflows, enterprises can significantly improve service quality and operational efficiency."
                }
              </p>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "بالنسبة للمنظمات التي تحتاج إلى مرونة وقابلية التوسع والتكامل العميق مع الأنظمة، توفر تطبيقات مكتب الخدمات المخصصة من Accurates حلاً موثوقاً وجاهزاً للمستقبل."
                  : "For organizations that need flexibility, scalability, and deep system integration, Accurates enterprise service desk web applications provide a reliable and future-ready solution."
                }
              </p>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'تعرف على المزيد عن الحل ' : 'Learn more about the solution '}
                <Link to={language === 'ar' ? '/ar/custom-web-apps/enterprise-service-desk' : '/custom-web-apps/enterprise-service-desk'} className="text-primary font-semibold hover:underline">
                  {language === 'ar' ? 'هنا' : 'here'}
                </Link>
              </p>

              {/* Accurates Custom Solutions Section */}
              <h2 id="accurates" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "حل مكتب الخدمات المخصص من Accurates للمؤسسات" : "Accurates Enterprise Service Desk Web App"}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "تواجه الحلول الجاهزة القياسية قيود حقيقية: سير عمل صارمة وتكاملات محدودة وعدم المرونة. بالنسبة للمؤسسات ذات العمليات المعقدة، تصبح هذه القيود عائقاً سريعاً."
                  : "Off-the-shelf service desk software has real limitations: rigid workflows, limited integrations, and inflexibility. For enterprises with complex operations, these constraints become blockers fast."
                }
              </p>

              <Card className="mb-6 bg-green-50">
                <CardContent className="p-6">
                  <h4 className={`font-black text-xl mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "تطبيق مكتب الخدمات المخصص من Accurates" : "Accurates Custom-Built Service Desk Solutions"}
                  </h4>
                  <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "تطبيق مكتب الخدمات المخصص من Accurates هو نظام إدارة مكتب خدمات مصمم مخصصاً يتكيف مع مؤسستك، وليس العكس."
                      : "The Accurates Enterprise Service Desk Web App is a custom-built service desk management system that adapts to your organization."
                    }
                  </p>
                  <p className={`text-gray-700 font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "يساعد حل مكتب الخدمات من Accurates المؤسسات على:" : "Our enterprise service desk solution helps organizations:"}
                  </p>
                  <ul className={`space-y-2 text-gray-700 mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'تركيز جميع طلبات الخدمة الداخلية في منصة واحدة' : 'Centralise all internal service requests in one platform'}</span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'التشغيل الآلي للتوجيه والموافقات والتصعيدات' : 'Automate routing, approvals, and escalations'}</span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'تحديد ومراقبة مستويات الخدمة واتفاقيات مستوى الخدمة' : 'Define and monitor service desk levels and SLAs'}</span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'الحصول على رؤية فورية من خلال لوحات المعلومات والتقارير' : 'Gain real-time visibility through dashboards and reports'}</span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'التكامل مع ERP وCRM والأنظمة المؤسسية الأخرى' : 'Integrate with ERP, CRM, and enterprise systems'}</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* CTA */}
              <div className={`p-8 bg-gradient-to-r from-primary/5 to-primary/10 rounded-lg mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                <h3 className={`font-black text-2xl mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'جاهز لتحسين عمليات الخدمة الخاصة بك؟' : 'Ready to Improve Your Service Operations?'}
                </h3>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'اكتشف كيف يمكن لحل مكتب الخدمات المخصص من Accurates أن يحول عمليات الخدمة في مؤسستك. مصمم خصيصاً للمؤسسات في السعودية ودول مجلس التعاون الخليجي والأسواق الدولية.'
                    : 'Discover how Accurates custom service desk solution can transform your organization\'s service operations. Built for enterprises in Saudi Arabia, the GCC, and international markets.'
                  }
                </p>
                <div className={`flex gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Link to={language === 'ar' ? '/ar/custom-web-apps/enterprise-service-desk' : '/custom-web-apps/enterprise-service-desk'}>
                    <Button className="bg-primary hover:bg-primary/90 text-white">
                      {language === 'ar' ? 'استكشف الحل' : 'Explore Solution'}
                      <ChevronRight className={`w-4 h-4 ${language === 'ar' ? 'mr-2' : 'ml-2'}`} />
                    </Button>
                  </Link>
                  <Link to={language === 'ar' ? '/ar/contact' : '/contact'}>
                    <Button variant="outline">
                      {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

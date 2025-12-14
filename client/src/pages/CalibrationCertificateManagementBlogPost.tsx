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
import bannerPath from "@assets/Calibration_Certificate_Management_System_How_Enterprises_Trac_1765737209032.png";
import thumbnailPath from "@assets/Calibration_Certificate_Management_System_How_Enterprises_Trac_1765737209032.png";
import manualVsDigitalPath from "@assets/Calibration_Certificate_Manual_vs_Digital_1765737229460.png";
import lifecyclePath from "@assets/Calibration_Certificate_Lifecycle_1765737229461.png";

export default function CalibrationCertificateManagementBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "نظام إدارة شهادات المعايرة: كيف تتابع المؤسسات وتخزن وتبقى جاهزة للتدقيق"
    : "Calibration Certificate Management System: How Enterprises Track, Store, and Stay Audit-Ready";
  
  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  
  const shareViaEmail = () => {
    window.location.href = `mailto:?subject=${encodeURIComponent(blogTitle)}&body=${encodeURIComponent(`Check out this article: ${currentUrl}`)}`;
  };
  
  const shareViaLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`, '_blank');
  };
  
  const shareViaWhatsApp = () => {
    window.open(`https://wa.me/966536326303?text=${encodeURIComponent(`${blogTitle}: ${currentUrl}`)}`, '_blank');
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": blogTitle,
    "description": language === 'ar'
      ? "نظام إدارة شهادات المعايرة الشامل: دليل لتتبع وتخزين وإدارة شهادات المعايرة للمؤسسات. الامتثال ISO والجاهزية للتدقيق."
      : "Comprehensive calibration certificate management system: A guide to tracking, storing, and managing calibration certificates for enterprises. ISO compliance and audit readiness.",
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
          ? "نظام إدارة شهادات المعايرة للمؤسسات | Accurates"
          : "Calibration Certificate Management System for Enterprises | Accurates"
        }
        description={language === 'ar'
          ? "نظام إدارة شهادات المعايرة الرقمي: تتبع وتخزين وإدارة شهادات المعايرة بسهولة. الامتثال ISO والجاهزية للتدقيق. حلول Accurates المخصصة."
          : "Digital calibration certificate management: Track, store, and manage calibration certificates with ease. ISO compliance and audit readiness. Accurates custom solutions."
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
            alt={language === 'ar' ? "نظام إدارة شهادات المعايرة" : "Calibration Certificate Management System"}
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
                  {language === 'ar' ? 'إدارة الامتثال' : 'Compliance Management'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '14 ديسمبر 2025' : 'December 14, 2025'}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '10 دقائق قراءة' : '10 min read'}</span>
                </div>
              </div>
              
              <h1 className={`text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-4 leading-tight ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "نظام إدارة شهادات المعايرة: كيف تتابع المؤسسات وتخزن وتبقى جاهزة للتدقيق"
                  : "Calibration Certificate Management System: How Enterprises Track, Store, and Stay Audit-Ready"
                }
              </h1>
              
              <p className={`text-lg md:text-xl text-gray-600 mb-6 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "إدارة شهادات المعايرة بشكل احترافي وآمن. من التتبع الرقمي إلى الامتثال ISO والجاهزية للتدقيق."
                  : "Manage calibration certificates professionally and securely. From digital tracking to ISO compliance and audit readiness."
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
                        {language === 'ar' ? 'ما هو نظام إدارة شهادات المعايرة' : 'What Is a Calibration Certificate Management System'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#manual-challenges" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'تحديات الإدارة اليدوية' : 'Manual Management Challenges'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#key-features" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'الميزات الأساسية' : 'Key Features'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#iso-compliance" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'الامتثال ISO' : 'ISO Compliance'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#use-cases" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'حالات الاستخدام' : 'Industry Use Cases'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#custom-solution" className="hover:text-primary transition-colors">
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
                    ? "إدارة شهادات المعايرة هي مسؤولية حاسمة لأي مؤسسة تعتمد على معدات قياس دقيقة. عندما يتم تخزين الشهادات عبر جداول البيانات والملفات الورقية والمجلدات المختلفة، يزداد خطر الأخطاء والتجاهل والمشاكل المتعلقة بالتدقيق بشكل كبير."
                    : "Managing calibration certificates is a critical responsibility for laboratories, manufacturing units, and enterprises that rely on accurate measurement equipment. When certificates are stored across spreadsheets, folders, or paper files, the risk of errors, missed renewals, and audit issues increases significantly."
                  }
                </p>
                <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "نظام إدارة شهادات المعايرة يجلب هيكلاً وسقة وشفافية لكامل عملية المعايرة. يضمن تسجيل الشهادات وتتبعها بشكل صحيح وتوفرها عند الحاجة لأغراض التدقيق أو فحوصات الامتثال."
                    : "A calibration certificate management system helps organisations bring structure, accuracy, and visibility to the entire calibration process. It ensures certificates are properly recorded, tracked, and available whenever required for audits or compliance checks."
                  }
                </p>
              </div>

              {/* What Is Section */}
              <h2 id="what-is" className={`font-black text-3xl text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "ما هو نظام إدارة شهادات المعايرة" : "What Is a Calibration Certificate Management System"}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "نظام إدارة شهادات المعايرة هو نظام رقمي يُستخدم لتخزين وإدارة وتتبع شهادات المعايرة للمعدات والأدوات."
                  : "A calibration certificate management system is a digital system used to store, manage, and track calibration certificates for equipment and instruments."
                }
              </p>

              <Card className="mb-6 bg-blue-50">
                <CardContent className="p-6">
                  <h4 className={`font-black text-xl mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "بدلاً من الملفات الفيزيائية:" : "Instead of Physical Files:"}
                  </h4>
                  <ul className={`space-y-3 text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'تخزين آمن مركزي لجميع شهادات المعايرة' : 'Centralized secure storage of all calibration records'}</span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'كل شهادة مرتبطة بمعدتها والتاريخ والصلاحية' : 'Each certificate linked to equipment, date, and validity'}</span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'تتبع المتطلبات الامتثالية' : 'Compliance requirement tracking'}</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Manual Challenges Section */}
              <h2 id="manual-challenges" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "لماذا تفشل الإدارة اليدوية" : "Why Manual Calibration Certificate Management Fails at Scale"}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "العديد من المؤسسات تبدأ بجداول البيانات أو السجلات الورقية. قد ينجح هذا النهج في البداية، لكنه يصبح محفوفاً بالمخاطر مع نمو العمليات."
                  : "Many organisations start with spreadsheets or paper records. This approach may work initially but becomes risky as operations grow."
                }
              </p>

              {/* Manual vs Digital Comparison */}
              <div className="my-8">
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer group">
                      <img 
                        src={manualVsDigitalPath}
                        alt={language === 'ar' ? 'مقارنة الإدارة اليدوية مقابل الرقمية' : 'Manual vs Digital Calibration Certificate Management'}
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
                      src={manualVsDigitalPath}
                      alt={language === 'ar' ? 'مقارنة الإدارة اليدوية مقابل الرقمية' : 'Manual vs Digital Calibration Certificate Management'}
                      className="w-full h-auto"
                      decoding="async"
                    />
                  </DialogContent>
                </Dialog>
              </div>

              <Card className="mb-6 bg-red-50">
                <CardContent className="p-6">
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "الإدارة اليدوية تؤدي إلى صعوبة تحديد موقع الشهادات، تجاهل مواعيد انتهاء الصلاحية، تكرار السجلات، أخطاء إدخال البيانات، وعدم وجود رؤية مركزية عبر الأقسام."
                      : "Common challenges include difficulty locating certificates, missed calibration dates, duplicate records, human error, and no central visibility across departments."
                    }
                  </p>
                </CardContent>
              </Card>

              {/* Key Features Section */}
              <h2 id="key-features" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "الميزات الأساسية" : "Key Features of a Calibration Certificate Management System"}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "يجب أن يتضمن نظام إدارة شهادات المعايرة الجاهز للمؤسسات على الميزات التالية:"
                  : "An enterprise-ready calibration certificate management system should include the following capabilities."
                }
              </p>

              <Card className="mb-6 bg-green-50">
                <CardContent className="p-6">
                  <div className={`space-y-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    <div>
                      <h4 className="font-black text-lg text-gray-900 mb-2">{language === 'ar' ? "المستودع المركزي" : "Centralised Certificate Repository"}</h4>
                      <p className="text-gray-700">{language === 'ar' ? "تخزين آمن لجميع شهادات المعايرة، منظمة حسب المعدات أو الموقع أو القسم. يبسط التدقيق والمراجعات الداخلية." : "All calibration certificates stored securely in one system, organised by equipment, location, or department."}</p>
                    </div>
                    <div>
                      <h4 className="font-black text-lg text-gray-900 mb-2">{language === 'ar' ? "تتبع المعدات والمعايرة" : "Equipment and Calibration Tracking"}</h4>
                      <p className="text-gray-700">{language === 'ar' ? "كل أداة مرتبطة بسجلها التاريخي، بما فيه آخر تاريخ معايرة والتاريخ التالي والصلاحية والحالة." : "Each instrument linked to its complete calibration history and compliance status."}</p>
                    </div>
                    <div>
                      <h4 className="font-black text-lg text-gray-900 mb-2">{language === 'ar' ? "التنبيهات والتقارير" : "Alerts and Reporting"}</h4>
                      <p className="text-gray-700">{language === 'ar' ? "تنبيهات تلقائية لمواعيد المعايرة المقبلة. التقارير توفر رؤية في حالة المعايرة عبر المنظمة." : "Automated alerts for upcoming calibration dates and comprehensive reporting across the organisation."}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Calibration Lifecycle */}
              <div className="my-8">
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer group">
                      <img 
                        src={lifecyclePath}
                        alt={language === 'ar' ? 'دورة حياة شهادة المعايرة' : 'Calibration Certificate Lifecycle'}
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
                      src={lifecyclePath}
                      alt={language === 'ar' ? 'دورة حياة شهادة المعايرة' : 'Calibration Certificate Lifecycle'}
                      className="w-full h-auto"
                      decoding="async"
                    />
                  </DialogContent>
                </Dialog>
              </div>

              {/* ISO Compliance Section */}
              <h2 id="iso-compliance" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "الامتثال ISO والجاهزية للتدقيق" : "Calibration Certificate Management and ISO Compliance"}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "سجلات المعايرة تلعب دوراً كبيراً في عمليات التدقيق والامتثال. معايير مثل ISO تتطلب توثيقاً واضحاً وتتبعاً واتساقاً."
                  : "Calibration records play a major role in quality and compliance audits. Standards such as ISO require clear documentation, traceability, and consistency."
                }
              </p>

              <Card className="mb-6 bg-blue-50">
                <CardContent className="p-6">
                  <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "نظام إدارة شهادات المعايرة يساعد المؤسسات على:"
                      : "A calibration certificate management system helps organisations:"
                    }
                  </p>
                  <ul className={`space-y-3 text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'الحفاظ على سجلات معايرة منظمة' : 'Maintain structured calibration records'}</span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'ضمان اكتمال واتساق الشهادات' : 'Ensure certificates are complete and consistent'}</span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'استرجاع المستندات بسرعة أثناء التدقيق' : 'Retrieve documents quickly during audits'}</span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'إثبات التحكم في دقة القياس' : 'Demonstrate control over measurement accuracy'}</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Use Cases Section */}
              <h2 id="use-cases" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "حالات الاستخدام الصناعية" : "Industry Use Cases for Calibration Certificate Systems"}
              </h2>
              
              <div className={`grid md:grid-cols-2 gap-6 mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                <Card>
                  <CardContent className="p-6">
                    <h4 className="font-black text-lg mb-3">{language === 'ar' ? "مختبرات المعايرة" : "Calibration Laboratories"}</h4>
                    <p className="text-gray-700 text-sm">{language === 'ar' ? "تدير المختبرات كميات كبيرة من الشهادات. النظام الرقمي يحسن الكفاءة ويقلل الجهد الإداري." : "Labs manage large volumes of certificates. A digital system improves efficiency significantly."}</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <h4 className="font-black text-lg mb-3">{language === 'ar' ? "المصانع والمنشآت الصناعية" : "Manufacturing Facilities"}</h4>
                    <p className="text-gray-700 text-sm">{language === 'ar' ? "المصانع تعتمد على معدات معايرة للجودة والسلامة. الإدارة الرقمية تتجنب مخاطر الإنتاج." : "Manufacturers rely on calibrated equipment. Digital management prevents production risks."}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h4 className="font-black text-lg mb-3">{language === 'ar' ? "فرق ضمان الجودة" : "Quality Assurance Teams"}</h4>
                    <p className="text-gray-700 text-sm">{language === 'ar' ? "فرق ضمان الجودة تستفيد من الرؤية الفورية وسهولة الوصول للسجلات التاريخية." : "QA teams benefit from real-time visibility into calibration status."}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h4 className="font-black text-lg mb-3">{language === 'ar' ? "منظمات الاختبار والتفتيش" : "Testing & Inspection Organisations"}</h4>
                    <p className="text-gray-700 text-sm">{language === 'ar' ? "الامتثال والتتبع الدقيق ضروريان. النظام يوفر التوثيق الكامل." : "Precise compliance tracking is essential for inspection organisations."}</p>
                  </CardContent>
                </Card>
              </div>

              {/* Accurates Solution Section */}
              <h2 id="custom-solution" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "حل Accurates لإدارة شهادات المعايرة" : "Accurates Calibration Certificate Management System"}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "Accurates تبني أنظمة إدارة شهادات معايرة مخصصة للمؤسسات التي تتطلب دقة وامتثال وقابلية توسع طويلة المدى."
                  : "Accurates builds custom calibration certificate management systems designed for enterprises that require accuracy, compliance, and long-term scalability."
                }
              </p>

              <Card className="mb-6 bg-primary/5">
                <CardContent className="p-6">
                  <h4 className={`font-black text-lg mb-4 text-primary ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "لماذا الأنظمة المخصصة أفضل من الأنظمة القياسية:" : "Why Custom Systems Excel:"}
                  </h4>
                  <ul className={`space-y-3 text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'تركيز شهادات المعايرة بأمان' : 'Centralize calibration certificates securely'}</span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'ربط الشهادات مباشرة بالمعدات والأصول' : 'Link certificates directly to equipment and assets'}</span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'تتبع دورات المعايرة وتواريخ انتهاء الصلاحية' : 'Track calibration cycles and expiry dates'}</span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'الحفاظ على سجلات جاهزة للتدقيق في جميع الأوقات' : 'Maintain audit-ready records at all times'}</span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className={`w-5 h-5 text-primary flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <span>{language === 'ar' ? 'التكامل مع أنظمة المؤسسات الموجودة' : 'Integrate with existing enterprise systems'}</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "برامج المعايرة القياسية غالباً تأتي مع هياكل ثابتة ومرونة محدودة. كلما نمت العمليات، تحتاج المؤسسات إلى أنظمة تتكيف مع سير عملها، وليس العكس."
                  : "Generic calibration certificate software often comes with fixed structures and limited flexibility. As operations grow, organisations need systems that adapt to their workflows."
                }
              </p>

              <Card className="mb-6 bg-blue-50">
                <CardContent className="p-6">
                  <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "حل Accurates المخصص يساعد المؤسسات على تصميم سير عمل وحقول بيانات وتقارير تطابق احتياجات العمليات الفعلية. هذا يضمن التحكم والامتثال على المدى الطويل."
                      : "A custom system allows enterprises to design workflows, data fields, and reports that match real operational needs, ensuring long-term control and compliance."
                    }
                  </p>
                  <div className={`flex flex-col gap-3 ${language === 'ar' ? 'items-end' : ''}`}>
                    <Link href="/custom-web-apps/calibration-certificate-system">
                      <Button className="bg-primary hover:bg-primary/90">
                        {language === 'ar' ? 'تعرف على الحل' : 'Learn More About Our Solution'}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>

              {/* Conclusion Section */}
              <h2 id="conclusion" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "الخاتمة: بناء نظام موثوق" : "Conclusion: Building a Reliable Calibration Certificate Management System"}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "نظام إدارة شهادات المعايرة أكثر من مجرد مستودع مستندات. إنه أداة امتثال وعمليات حاسمة."
                  : "A calibration certificate management system is more than a document repository. It is a critical compliance and operational tool."
                }
              </p>
              <p className={`text-lg text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "بالانتقال من الطرق اليدوية واعتماد نظام رقمي منظم، يمكن للمؤسسات تقليل المخاطر وتحسين جاهزية التدقيق والحصول على تحكم أفضل في عمليات المعايرة."
                  : "By moving away from manual methods and adopting a structured digital system, enterprises can reduce risk, improve audit readiness, and gain better control over calibration processes."
                }
              </p>

              {/* Final CTA */}
              <div className={`mt-12 p-6 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                <h3 className="font-black text-xl mb-4">{language === 'ar' ? 'هل أنت مستعد للبدء؟' : 'Ready to Transform Your Calibration Management?'}</h3>
                <p className="text-gray-700 mb-6">{language === 'ar' ? 'اتصل بنا اليوم للتعرف على كيف يمكن Accurates مساعدتك في بناء نظام إدارة شهادات معايرة موثوق.' : 'Contact us today to learn how Accurates can help you build a reliable calibration certificate management system.'}</p>
                <div className={`flex flex-col sm:flex-row gap-3 ${language === 'ar' ? 'sm:flex-row-reverse' : ''}`}>
                  <Link href="/custom-web-apps/calibration-certificate-system">
                    <Button className="bg-primary hover:bg-primary/90">
                      {language === 'ar' ? 'استكشف الحل' : 'Explore Solution'}
                    </Button>
                  </Link>
                  <Link href="/contact">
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

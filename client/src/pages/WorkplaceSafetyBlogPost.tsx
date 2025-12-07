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
  AlertTriangle,
  CheckCircle,
  BarChart3
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useHreflang } from "@/hooks/useHreflang";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { initImageOptimizations } from "@/utils/imageOptimization";
import bannerPath from "@assets/Why_Your_Company_Needs_Workplace_Safety_Reporting_Software_Ban_1765132712476.png";
import thumbnailPath from "@assets/Why_Your_Company_Needs_Workplace_Safety_Reporting_Software_Thu_1765132714560.png";
import manualVsDigitalPath from "@assets/Manual_vs_Digital_Safety_Infographic_1765133702222.png";
import incidentFlowPath from "@assets/Digital_Safety_Incident_Flow_Infographic_1765133702223.png";
import dashboardOverview1 from "@assets/Dashboard Overview - 1_1761069876963.jpg";
import dashboardOverview2 from "@assets/Dashboard Overview - 2_1761069876964.jpg";
import liveViolationDetection from "@assets/Live Violation Detection_1761069876965.jpg";
import safetyReports from "@assets/Safety Reports_1761069876966.jpg";

export default function WorkplaceSafetyBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  useEffect(() => {
    initImageOptimizations();
  }, []);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "لماذا تحتاج شركتك إلى برنامج تقارير سلامة الموقع"
    : "Why Your Company Needs Workplace Safety Reporting Software";
  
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
      ? "برنامج تقارير سلامة الموقع الشامل: تحويل الإبلاغ عن الحوادث من ورقي إلى رقمي. زيادة الامتثال والاستجابة السريعة وثقافة السلامة."
      : "Comprehensive workplace safety reporting software: Transform incident reporting from paper-based to digital. Increase compliance, quick response, and safety culture.",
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
    "datePublished": "2025-12-07",
    "dateModified": "2025-12-07"
  };

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "لماذا تحتاج شركتك إلى برنامج تقارير سلامة الموقع | Accurates"
          : "Why Your Company Needs Workplace Safety Reporting Software | Accurates"
        }
        description={language === 'ar'
          ? "برنامج تقارير سلامة الموقع الرقمي: تحويل الإبلاغ عن الحوادث والمخاطر. ضمان الامتثال وتقليل الحوادث. دليل شامل للشركات السعودية."
          : "Digital workplace safety reporting: Transform incident and hazard reporting. Ensure compliance and reduce accidents. Complete guide for Saudi businesses."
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
            alt={language === 'ar' ? "برنامج تقارير سلامة الموقع" : "Workplace Safety Reporting Software"}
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
                  {language === 'ar' ? 'سلامة الموقع' : 'Workplace Safety'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '7 ديسمبر 2025' : 'December 7, 2025'}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '10 دقائق قراءة' : '10 min read'}</span>
                </div>
              </div>
              
              <h1 className={`text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-4 leading-tight ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "لماذا تحتاج شركتك إلى برنامج تقارير سلامة الموقع"
                  : "Why Your Company Needs Workplace Safety Reporting Software"
                }
              </h1>
              
              <p className={`text-lg md:text-xl text-gray-600 mb-6 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'تحويل الإبلاغ عن الحوادث من أوراق ممزقة إلى نظام رقمي منظم. تقليل الحوادث وضمان الامتثال وبناء ثقافة سلامة قوية.'
                  : 'Transform incident reporting from scattered papers to organized digital system. Reduce accidents, ensure compliance, and build strong safety culture.'
                }
              </p>

              <div className={`flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-8 h-8 text-gray-500" />
                </div>
                <div>
                  <h3 className="font-black text-lg">
                    Abin CI
                  </h3>
                  <p className="text-gray-600 text-sm mb-1">
                    {language === 'ar' 
                      ? 'متخصص تطبيقات الويب المخصصة / استشاري Odoo الوظيفي | أنظمة الإدارة الدقيقة'
                      : 'Custom Web App Specialist / Odoo Implementation Functional Consultant | Accurate Management Systems'
                    }
                  </p>
                  <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <a href="https://wa.me/966536326303" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/>
                      </svg>
                    </a>
                    <a href="mailto:info@accurates.com.sa" className="text-gray-600 hover:text-primary">
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Share Section */}
              <div className={`flex items-center gap-3 pb-6 border-b ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <span className="text-sm font-semibold text-gray-600">{language === 'ar' ? 'مشاركة:' : 'Share:'}</span>
                <Popover open={shareOpen} onOpenChange={setShareOpen}>
                  <PopoverTrigger asChild>
                    <Button variant="outline" size="sm" className={language === 'ar' ? 'flex-row-reverse' : ''}>
                      <Share2 className={`w-4 h-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {language === 'ar' ? 'مشاركة' : 'Share'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-48" align={language === 'ar' ? 'end' : 'start'}>
                    <div className="flex flex-col gap-2">
                      <Button variant="ghost" size="sm" onClick={shareViaTwitter} className={`justify-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Twitter className="w-4 h-4 mr-2" />
                        {language === 'ar' ? 'تويتر' : 'Twitter'}
                      </Button>
                      <Button variant="ghost" size="sm" onClick={shareViaLinkedIn} className={`justify-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Linkedin className="w-4 h-4 mr-2" />
                        {language === 'ar' ? 'لينكدإن' : 'LinkedIn'}
                      </Button>
                      <Button variant="ghost" size="sm" onClick={shareViaWhatsApp} className={`justify-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <MessageCircle className="w-4 h-4 mr-2" />
                        {language === 'ar' ? 'واتس آب' : 'WhatsApp'}
                      </Button>
                      <Button variant="ghost" size="sm" onClick={shareViaEmail} className={`justify-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Mail className="w-4 h-4 mr-2" />
                        {language === 'ar' ? 'بريد إلكتروني' : 'Email'}
                      </Button>
                      <Button variant="ghost" size="sm" onClick={handleCall} className={`justify-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Phone className="w-4 h-4 mr-2" />
                        {language === 'ar' ? 'اتصال' : 'Call'}
                      </Button>
                      <Button variant="ghost" size="sm" onClick={handleCopyLink} className={`justify-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Copy className={`w-4 h-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        {copied ? (language === 'ar' ? 'تم النسخ!' : 'Copied!') : (language === 'ar' ? 'نسخ الرابط' : 'Copy Link')}
                      </Button>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>

              {/* Table of Contents */}
              <Card className="mt-8">
                <CardContent className="p-6">
                  <h3 className={`font-black text-lg mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "محتويات المقالة" : "Table of Contents"}
                  </h3>
                  <ul className={`space-y-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#problem" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "المشكلة مع الأنظمة القديمة" : "The Problem with Old Systems"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#solution" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "الحل الرقمي" : "Digital Solution"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#benefits" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "الفوائد الرئيسية" : "Key Benefits"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#features" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "المميزات الأساسية" : "Essential Features"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#conclusion" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "الخاتمة" : "Conclusion"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#action" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "الحل في الواقع" : "Solution in Action"}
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
              <div id="introduction" className="mb-12">
                <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "في عالم اليوم سريع الخطى، سلامة الموقع ليست اختيارية. إنها ضرورية. ومع ذلك، تعتمد العديد من المنظمات على قوائم التحقق الورقية ودفاتر السجلات اليدوية والجداول الإلكترونية لتتبع الحوادث والمخاطر. هذه العملية بطيئة وعرضة للأخطاء ولا تسمح بالاستجابة السريعة."
                    : "In today's industrial, construction, and manufacturing environments, workplace safety is essential. Yet many organizations still rely on paper checklists, manual incident logs, and spreadsheets to track hazards. This process is slow, error-prone, and prevents quick response."
                  }
                </p>
                <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "هذا هو المكان الذي يأتي فيه برنامج تقارير سلامة الموقع. بدلاً من الأوراق والجداول، يمكنك رقمنة الإبلاغ عن الحوادث والمخاطر والفحوصات والعمليات التدقيقية. يحول هذا إدارة السلامة من رد الفعل إلى الوقاية. تساعد منصات السلامة الحديثة الشركات على تحديد المخاطر مبكراً والاستجابة بسرعة للحوادث وبناء ثقافة سلامة قوية عبر الفرق والمواقع."
                    : "That's where workplace safety reporting software helps. By digitizing safety reporting, hazard logging, compliance documentation, audits, and inspections, it shifts safety management from reacting to incidents to preventing them. Modern safety platforms help companies identify risks early, respond quickly to incidents, and maintain a strong safety culture across teams and sites."
                  }
                </p>
              </div>

              {/* Problem Section */}
              <h2 id="problem" className={`font-black text-3xl text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "المشكلة مع الأنظمة التقليدية" : "The Problem with Traditional Systems"}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "الاعتماد على الأوراق والجداول لإدارة السلامة يخلق فجوات كبيرة:"
                  : "Relying on paper and spreadsheets for safety management creates significant gaps:"
                }
              </p>
              
              <Card className="mb-6 bg-red-50">
                <CardContent className="p-6">
                  <ul className={`space-y-3 text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <AlertTriangle className={`w-5 h-5 text-red-500 flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <div>
                        <span className="font-semibold">{language === 'ar' ? 'تأخر في الإبلاغ:' : 'Delayed Reporting:'}</span> {language === 'ar' ? 'الحوادث لا تُسجل على الفور، مما يؤدي إلى فقدان معلومات مهمة وتأخر في الاستجابة.' : 'Incidents aren\'t logged immediately, leading to lost critical information and delayed response.'}
                      </div>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <AlertTriangle className={`w-5 h-5 text-red-500 flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <div>
                        <span className="font-semibold">{language === 'ar' ? 'نقص الرؤية:' : 'Lack of Visibility:'}</span> {language === 'ar' ? 'المديرون لا يرون ما يحدث على أرض الواقع حتى تتطور المشكلة إلى حادثة جسيمة.' : 'Managers don\'t see what\'s happening on the ground until a problem escalates.'}
                      </div>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <AlertTriangle className={`w-5 h-5 text-red-500 flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <div>
                        <span className="font-semibold">{language === 'ar' ? 'عدم الاتساق:' : 'Inconsistency:'}</span> {language === 'ar' ? 'كل موقع أو فرق يتبع عملياتها الخاصة، مما يسبب فوضى في المتابعة والامتثال.' : 'Each site or team follows its own process, creating chaos in follow-up and compliance.'}
                      </div>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <AlertTriangle className={`w-5 h-5 text-red-500 flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                      <div>
                        <span className="font-semibold">{language === 'ar' ? 'فشل امتثالي:' : 'Compliance Failure:'}</span> {language === 'ar' ? 'عند التدقيق، لا يمكنك إثبات أنك تابعت الإجراءات الصحيحة. البيانات مشتتة أو مفقودة.' : 'During audits, you can\'t prove you followed proper procedures. Data is scattered or lost.'}
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Manual vs Digital Comparison */}
              <div className="my-8">
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer group">
                      <img 
                        src={manualVsDigitalPath}
                        alt={language === 'ar' ? 'مقارنة إدارة السلامة اليدوية مقابل الرقمية' : 'Manual vs Digital Safety Management Comparison'}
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
                      alt={language === 'ar' ? 'مقارنة إدارة السلامة اليدوية مقابل الرقمية' : 'Manual vs Digital Safety Management Comparison'}
                      className="w-full h-auto"
                      decoding="async"
                    />
                  </DialogContent>
                </Dialog>
              </div>

              {/* Solution Section */}
              <h2 id="solution" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "الحل الرقمي: برنامج تقارير سلامة الموقع" : "The Digital Solution: Safety Reporting Software"}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "برنامج تقارير سلامة الموقع الشامل يوفر:"
                  : "Comprehensive safety reporting software provides:"
                }
              </p>

              {/* Incident Flow Infographic */}
              <div className="my-8">
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer group">
                      <img 
                        src={incidentFlowPath}
                        alt={language === 'ar' ? 'تدفق الحادث الرقمي: من الكشف إلى الوقاية' : 'Digital Safety Incident Flow: From Detection to Prevention'}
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
                      src={incidentFlowPath}
                      alt={language === 'ar' ? 'تدفق الحادث الرقمي: من الكشف إلى الوقاية' : 'Digital Safety Incident Flow: From Detection to Prevention'}
                      className="w-full h-auto"
                      decoding="async"
                    />
                  </DialogContent>
                </Dialog>
              </div>

              <Card className="mb-6 bg-blue-50">
                <CardContent className="p-6">
                  <h4 className={`font-black text-xl mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "الإبلاغ الفوري والموحد" : "Instant & Standardized Reporting"}
                  </h4>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "يمكن للموظفين الإبلاغ عن الحوادث أو الأخطار من أجهزة محمولة أو أجهزة سطح المكتب. البيانات الحاسمة — التاريخ والوقت والموقع والصور — تضمن الوضوح وتقلل الغموض."
                      : "Employees can report incidents or near misses via mobile devices or desktops. Critical data — date, time, location, photos — ensures clarity and reduces ambiguity."
                    }
                  </p>
                </CardContent>
              </Card>

              <Card className="mb-6 bg-green-50">
                <CardContent className="p-6">
                  <h4 className={`font-black text-xl mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "الإشعارات التلقائية ومتابعة الإجراءات" : "Automated Notifications & Action Tracking"}
                  </h4>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "بمجرد تسجيل حادث، يتلقى المشرفون تنبيهات ويمكنهم تعيين مهام المتابعة. يتتبع النظام ما إذا تمت الإجراءات، مما يضمن المساءلة."
                      : "As soon as an incident is logged, supervisors get alerts and can assign corrective tasks. The system tracks whether actions are completed, ensuring accountability."
                    }
                  </p>
                </CardContent>
              </Card>

              <Card className="mb-6 bg-amber-50">
                <CardContent className="p-6">
                  <h4 className={`font-black text-xl mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "سجلات جاهزة للتدقيق والامتثال" : "Audit-Ready Records & Documentation"}
                  </h4>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "يتم تخزين جميع الحوادث والفحوصات والعمليات التدقيقية والإجراءات التصحيحية مع الطوابع الزمنية والبيانات الوصفية — ضروري للامتثال التنظيمي والتأمين أو المراجعات الداخلية."
                      : "All incidents, inspections, audits and corrective actions are stored with timestamps and metadata — essential for regulatory compliance, insurance, or internal reviews."
                    }
                  </p>
                </CardContent>
              </Card>

              {/* Benefits Section */}
              <h2 id="benefits" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "الفوائد الرئيسية لمنظمتك" : "Key Benefits for Your Organization"}
              </h2>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <Card className="bg-gradient-to-br from-green-50 to-green-100">
                  <CardContent className="p-6">
                    <div className={`flex items-start gap-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                      <div>
                        <h4 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "تحديد المخاطر بسرعة" : "Faster Risk Identification"}
                        </h4>
                        <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "الإبلاغ الفوري يعني عدم بقاء المخاطر بدون اكتشاف — يمكن للإدارة التصرف على الفور." : "Real-time reporting means hazards don't linger undetected — management can act immediately."}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100">
                  <CardContent className="p-6">
                    <div className={`flex items-start gap-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0" />
                      <div>
                        <h4 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "تقليل الحوادث والإصابات" : "Reduced Accidents & Injuries"}
                        </h4>
                        <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "بالتقاط المخاطر والأخطار القريبة بشكل منهجي، تقلل المنظمات من احتمالية تكرار الحوادث." : "By systematically capturing hazards and near misses, organizations lower repeat incident likelihood."}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100">
                  <CardContent className="p-6">
                    <div className={`flex items-start gap-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckCircle className="w-6 h-6 text-purple-600 flex-shrink-0" />
                      <div>
                        <h4 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "ثقافة سلامة أقوى" : "Improved Safety Culture"}
                        </h4>
                        <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "عندما يمكن لجميع الموظفين الإبلاغ بسهولة، تصبح السلامة مسؤولية مشتركة وليست حكراً على ضباط السلامة." : "When all employees can easily report, safety becomes shared responsibility, not just for safety officers."}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100">
                  <CardContent className="p-6">
                    <div className={`flex items-start gap-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <BarChart3 className="w-6 h-6 text-orange-600 flex-shrink-0" />
                      <div>
                        <h4 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "اتخاذ قرارات قائمة على البيانات" : "Data-Driven Decision Making"}
                        </h4>
                        <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "تساعد البيانات المجمعة بمرور الوقت في تحديد الاتجاهات والأسباب الجذرية والمجالات التي تحتاج إلى تحسين." : "Safety data aggregated over time helps identify risk trends, root causes, and improvement areas."}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Features Section */}
              <h2 id="features" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "المميزات الأساسية لنظام السلامة الشامل" : "Essential Features of Comprehensive Safety System"}
              </h2>

              <div className="overflow-x-auto mb-8">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-orange-100">
                      <th className={`border border-gray-300 p-4 font-black ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                        {language === 'ar' ? 'الميزة' : 'Feature'}
                      </th>
                      <th className={`border border-gray-300 p-4 font-black ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                        {language === 'ar' ? 'ما تفعله' : 'What It Does'}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className={`border border-gray-300 p-4 font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'الإبلاغ عن الحوادث والمخاطر' : 'Incident & Hazard Reporting'}
                      </td>
                      <td className={`border border-gray-300 p-4 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'يمكن للموظفين تسجيل الحوادث والأخطار القريبة والظروف غير الآمنة في الوقت الفعلي.' : 'Employees log accidents, near-misses, and unsafe conditions in real-time.'}
                      </td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className={`border border-gray-300 p-4 font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'قوائم الفحص والعمليات التدقيقية' : 'Inspection Checklists & Audits'}
                      </td>
                      <td className={`border border-gray-300 p-4 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'يتم إجراء عمليات التفتيش العادية والعمليات التدقيقية رقمياً مع تتبع كامل.' : 'Regular inspections and audits conducted digitally with full tracking.'}
                      </td>
                    </tr>
                    <tr>
                      <td className={`border border-gray-300 p-4 font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'تتبع الامتثال والتوثيق' : 'Compliance Tracking & Documentation'}
                      </td>
                      <td className={`border border-gray-300 p-4 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'يتم الاحتفاظ بجميع السجلات والعمليات التدقيقية والإجراءات التصحيحية لأغراض الامتثال.' : 'All records, audits, and corrective actions maintained for compliance.'}
                      </td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className={`border border-gray-300 p-4 font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'تحليل البيانات والتقارير' : 'Data Analytics & Reporting'}
                      </td>
                      <td className={`border border-gray-300 p-4 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'تجميع بيانات الحوادث والمخاطر لتحديد الاتجاهات والأنماط المتكررة.' : 'Aggregate incident data to spot trends and recurring patterns.'}
                      </td>
                    </tr>
                    <tr>
                      <td className={`border border-gray-300 p-4 font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'الإشعارات الفورية والتنبيهات' : 'Real-Time Notifications & Alerts'}
                      </td>
                      <td className={`border border-gray-300 p-4 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'عندما يتم الإبلاغ عن حادث، يتلقى المشرفون أو ضباط السلامة تنبيهات فورية للتصرف السريع.' : 'Supervisors and safety officers get immediate alerts for quick action.'}
                      </td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className={`border border-gray-300 p-4 font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'الوصول عبر الأجهزة المحمولة والبعيدة' : 'Mobile & Remote Access Support'}
                      </td>
                      <td className={`border border-gray-300 p-4 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'بما أن مكان العمل غالباً ما يكون موزعاً، فإن القدرة على المحمول ضرورية.' : 'Field workers report from site immediately using smartphones.'}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Features in Action Section */}
              <h2 id="action" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "الحل في الواقع: المنصة في العمل" : "The Solution in Action: Platform Showcase"}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "إليك كيف تعمل منصة السلامة الشاملة:"
                  : "Here's how the comprehensive safety platform works:"
                }
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer group">
                      <img 
                        src={dashboardOverview1}
                        alt={language === 'ar' ? 'لوحة المعلومات الشاملة' : 'Comprehensive Dashboard Overview'}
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
                      src={dashboardOverview1}
                      alt={language === 'ar' ? 'لوحة المعلومات الشاملة' : 'Comprehensive Dashboard Overview'}
                      className="w-full h-auto"
                      decoding="async"
                    />
                  </DialogContent>
                </Dialog>

                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer group">
                      <img 
                        src={liveViolationDetection}
                        alt={language === 'ar' ? 'كشف الانتهاكات المباشر' : 'Real-Time Violation Detection'}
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
                      src={liveViolationDetection}
                      alt={language === 'ar' ? 'كشف الانتهاكات المباشر' : 'Real-Time Violation Detection'}
                      className="w-full h-auto"
                      decoding="async"
                    />
                  </DialogContent>
                </Dialog>

                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer group">
                      <img 
                        src={safetyReports}
                        alt={language === 'ar' ? 'تقارير السلامة المتقدمة' : 'Advanced Safety Reports'}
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
                      src={safetyReports}
                      alt={language === 'ar' ? 'تقارير السلامة المتقدمة' : 'Advanced Safety Reports'}
                      className="w-full h-auto"
                      decoding="async"
                    />
                  </DialogContent>
                </Dialog>

                <Dialog>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer group">
                      <img 
                        src={dashboardOverview2}
                        alt={language === 'ar' ? 'التحليلات والرؤى' : 'Analytics & Insights'}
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
                      src={dashboardOverview2}
                      alt={language === 'ar' ? 'التحليلات والرؤى' : 'Analytics & Insights'}
                      className="w-full h-auto"
                      decoding="async"
                    />
                  </DialogContent>
                </Dialog>
              </div>

              {/* Related Articles */}
              <div className="mb-12 p-8 bg-gray-50 rounded-lg">
                <h3 className={`font-black text-2xl text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "اقرأ المقالات ذات الصلة" : "Related Articles"}
                </h3>
                <div className={`grid md:grid-cols-2 gap-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  <Link to={language === 'ar' ? '/ar/blog/how-ai-is-transforming-site-safety' : '/blog/how-ai-is-transforming-site-safety'} className="p-4 bg-white rounded-lg hover:shadow-md transition-shadow border-l-4 border-l-primary">
                    <h4 className="font-semibold text-primary mb-2">
                      {language === 'ar' ? 'كيف يحول الذكاء الاصطناعي سلامة الموقع' : 'How AI Is Transforming Site-Safety'}
                    </h4>
                    <p className="text-gray-600 text-sm">{language === 'ar' ? 'الحماية الاستباقية والكشف الذكي عن الأخطار' : 'Proactive protection and intelligent hazard detection'}</p>
                  </Link>
                  <Link to={language === 'ar' ? '/ar/blog/7-custom-web-applications-transforming-saudi-businesses' : '/blog/7-custom-web-applications-transforming-saudi-businesses'} className="p-4 bg-white rounded-lg hover:shadow-md transition-shadow border-l-4 border-l-primary">
                    <h4 className="font-semibold text-primary mb-2">
                      {language === 'ar' ? '7 تطبيقات ويب مخصصة تحول الشركات السعودية' : '7 Custom Web Apps Transforming Saudi Businesses'}
                    </h4>
                    <p className="text-gray-600 text-sm">{language === 'ar' ? 'حلول مخصصة لتحديات الأعمال' : 'Tailored solutions for business challenges'}</p>
                  </Link>
                  <Link to={language === 'ar' ? '/ar/custom-web-apps/workplace-safety' : '/custom-web-apps/workplace-safety'} className="p-4 bg-white rounded-lg hover:shadow-md transition-shadow border-l-4 border-l-primary">
                    <h4 className="font-semibold text-primary mb-2">
                      {language === 'ar' ? 'حل سلامة الموقع' : 'Workplace Safety Solution'}
                    </h4>
                    <p className="text-gray-600 text-sm">{language === 'ar' ? 'منصة رقمية متكاملة لإدارة السلامة' : 'Integrated digital platform for safety management'}</p>
                  </Link>
                  <Link to={language === 'ar' ? '/ar/blog/custom-web-app-development-saudi-arabia' : '/blog/custom-web-app-development-saudi-arabia'} className="p-4 bg-white rounded-lg hover:shadow-md transition-shadow border-l-4 border-l-primary">
                    <h4 className="font-semibold text-primary mb-2">
                      {language === 'ar' ? 'حل التحديات مع تطبيقات الويب المخصصة' : 'Custom Web App Development Solutions'}
                    </h4>
                    <p className="text-gray-600 text-sm">{language === 'ar' ? 'تجاوز حدود البرامج العامة' : 'Go beyond generic software limitations'}</p>
                  </Link>
                </div>
              </div>

              {/* Conclusion */}
              <h2 id="conclusion" className={`font-black text-3xl text-[#000000] mb-6 mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "الخاتمة: اجعل إدارة السلامة سهلة وفعالة وموثوقة" : "Conclusion: Make Safety Management Easy, Effective & Reliable"}
              </h2>
              <p className={`text-lg text-gray-700 leading-relaxed mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "إذا كانت منظمتك لا تزال تعتمد على سجلات الأمان اليدوية والملاحظات الورقية أو جداول البيانات — الانتقال إلى برنامج تقارير سلامة الموقع الرقمي يمكن أن يكون تغييراً جذرياً."
                  : "If your organization still relies on manual safety logs, paper checklists, or spreadsheets — switching to a digital workplace safety reporting software can be a game-changer."
                }
              </p>
              <p className={`text-lg text-gray-700 leading-relaxed mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "بتحويل الإبلاغ عن الحوادث والعمليات التدقيقية والفحوصات ومتابعة الامتثال — فأنت لا تبسط سير العمل فحسب، بل تبني أيضاً ثقافة سلامة مستدامة وقائمة على البيانات. "
                  : "By digitizing incident reporting, audits, inspections, and compliance tracking — you not only simplify workflows but also build a sustainable, data-driven safety culture. "
                }
                <Link to={language === 'ar' ? '/ar/custom-web-apps/workplace-safety' : '/custom-web-apps/workplace-safety'} className="text-primary font-semibold hover:underline">
                  {language === 'ar' ? 'استكشف حل سلامة الموقع الخاص بنا' : 'Explore our Workplace Safety solution'}
                </Link>
                {language === 'ar' ? ' اليوم.' : ' today.'}
              </p>

              {/* CTA */}
              <div className={`p-8 bg-gradient-to-r from-primary/5 to-primary/10 rounded-lg mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                <h3 className={`font-black text-2xl mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'هل أنت مستعد لتحسين سلامة موقعك؟' : 'Ready to Improve Your Workplace Safety?'}
                </h3>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'توقف عن الاعتماد على الأوراق والجداول. بناء نظام منظم وفعال وقابل للتتبع.'
                    : 'Stop relying on paper and spreadsheets. Build an organized, efficient, and traceable system.'
                  }
                </p>
                <div className={`flex gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Link to={language === 'ar' ? '/ar/custom-web-apps/workplace-safety' : '/custom-web-apps/workplace-safety'}>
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

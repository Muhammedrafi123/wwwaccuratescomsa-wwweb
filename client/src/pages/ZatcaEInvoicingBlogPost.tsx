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
  Phone
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import zatcaBannerPath from "@assets/ZATCA E-Invoicing (FATOORAH) Guide 2025 for Saudi Arabia Banner_1761510035141.png";
import zatcaImplementationPlanPath from "@assets/ZATCA Compliance Implementation Plan_1761510186792.png";
import zatcaChecklistPath from "@assets/Practical Compliance Checklist for Zatca_1761510186792.png";
import zatcaOverviewPath from "@assets/Quick Overview What Zatca Requires_1761510186793.png";

export default function ZatcaEInvoicingBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "دليل فاتورة الزكاة والضريبة والجمارك 2025 للمملكة العربية السعودية"
    : "ZATCA E-Invoicing (FATOORAH) Guide 2025 for Saudi Arabia";
  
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
          ? "دليل فاتورة الزكاة والضريبة والجمارك 2025 للمملكة العربية السعودية"
          : "ZATCA E-Invoicing (FATOORAH) Guide 2025 for Saudi Arabia"
        }
        description={language === 'ar'
          ? "تستمر لائحة الفوترة الإلكترونية من هيئة الزكاة والضريبة والجمارك، والمعروفة باسم فاتورة، في عام 2025 مع موجات التكامل المستمرة للمرحلة الثانية. دليل كامل لـ XML UBL 2.1 و PDF/A-3 ورموز QR وتكامل API."
          : "ZATCA's e-invoicing mandate, known as FATOORAH, continues in 2025 with ongoing Phase Two integration waves. Complete guide to XML UBL 2.1, PDF/A-3, QR codes, and API integration."
        }
        keywords={language === 'ar'
          ? [
              "فاتورة الزكاة والضريبة",
              "فاتورة السعودية",
              "المرحلة الثانية فاتورة",
              "XML UBL 2.1",
              "الامتثال PDF/A-3",
              "متطلبات رمز QR",
              "موافقة ZATCA",
              "الفاتورة الإلكترونية السعودية",
              "تكامل أودو ZATCA",
              "موجات ZATCA 2025"
            ]
          : [
              "ZATCA e-invoicing", 
              "FATOORAH Saudi Arabia", 
              "Phase Two integration", 
              "XML UBL 2.1", 
              "PDF/A-3 compliance", 
              "QR code requirements", 
              "ZATCA clearance", 
              "Saudi e-invoice", 
              "Odoo ZATCA integration",
              "ZATCA 2025 waves"
            ]
        }
        ogType="article"
        alternateLanguages={hreflangLinks}
      />
      <main className="pb-8" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        {/* Banner */}
        <section className="relative">
          <div className="w-full h-auto">
            <img 
              src={zatcaBannerPath} 
              alt={language === 'ar' 
                ? 'دليل فاتورة الزكاة والضريبة والجمارك 2025 للمملكة العربية السعودية'
                : 'ZATCA E-Invoicing (FATOORAH) Guide 2025 for Saudi Arabia'
              }
              className="w-full h-auto object-contain"
            />
          </div>
        </section>
        
        {/* Blog Header */}
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className={`flex flex-wrap items-center gap-3 mb-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <span className="inline-block bg-primary/10 text-primary text-sm px-3 py-1 rounded-full font-black">
                  {language === 'ar' ? "المحاسبة والمالية" : "Accounting & Finance"}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? "26 أكتوبر 2025" : "October 26, 2025"}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? "12 دقيقة قراءة" : "12 min read"}</span>
                </div>
                <div className={`flex items-center ${language === 'ar' ? 'mr-auto' : 'ml-auto'}`}>
                  <Popover open={shareOpen} onOpenChange={setShareOpen}>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="rounded-full" size="sm">
                        <Share2 className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} /> 
                        {language === 'ar' ? "شارك" : "Share"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-2" side="bottom" align="end">
                      <div className="grid gap-2">
                        <div className={`flex items-center justify-between p-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                          <h4 className="font-semibold text-sm">
                            {language === 'ar' ? "شارك هذا المقال" : "Share this article"}
                          </h4>
                          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setShareOpen(false)}>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className={`flex gap-2 p-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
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
                              <path d="M17.6 6.31999C16.8669 5.58141 15.9943 4.99596 15.033 4.60351C14.0716 4.21106 13.0406 4.02053 12 4.03999C10.6089 4.03999 9.24248 4.38559 8.03279 5.04064C6.82311 5.69568 5.8086 6.63781 5.09912 7.77919C4.38965 8.92058 4.00843 10.2184 3.99232 11.5479C3.97621 12.8774 4.32582 14.1848 5.00001 15.34L4.00001 19.96L8.64001 19C9.73923 19.6408 10.9745 20.0133 12.24 20.0C14.0743 20.0289 15.8492 19.3418 17.2 18.08C18.5508 16.8181 19.3878 15.0768 19.5621 13.2243C19.7364 11.3718 19.2355 9.52079 18.1568 8.00192C17.0781 6.48304 15.4925 5.40958 13.7 5.00999" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </Button>
                          <Button onClick={handleCall} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-blue-600 hover:bg-blue-600/90 text-white">
                            <Phone className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className={`flex items-center rounded-md border p-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                          <input
                            className={`w-full flex-1 bg-transparent text-sm outline-none ${language === 'ar' ? 'text-right' : ''}`}
                            type="text"
                            value={currentUrl}
                            readOnly
                          />
                          <Button onClick={handleCopyLink} variant="ghost" size="icon" className="h-6 w-6">
                            {copied ? <span className="text-xs text-green-600">{language === 'ar' ? 'تم النسخ!' : 'Copied!'}</span> : <Copy className="h-3 w-3" />}
                          </Button>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              
              <h1 className={`text-4xl lg:text-5xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? "دليل فاتورة الزكاة والضريبة والجمارك 2025 للمملكة العربية السعودية"
                  : "ZATCA E-Invoicing (FATOORAH) Guide 2025 for Saudi Arabia"
                }
              </h1>
              
              <p className={`text-xl text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "تستمر لائحة الفوترة الإلكترونية من هيئة الزكاة والضريبة والجمارك، المعروفة باسم فاتورة، في عام 2025 مع موجات التكامل المستمرة للمرحلة الثانية التي تشمل تدريجياً فئات الإيرادات الأصغر. إذا كنت تبيع في المملكة، يجب عليك إنشاء فواتير بتنسيق إلكتروني متوافق، وللمرحلة الثانية، دمج نظامك مع هيئة الزكاة والضريبة والجمارك للموافقة والإبلاغ."
                  : "ZATCA's e-invoicing mandate, known as FATOORAH, continues in 2025 with ongoing Phase Two integration waves that progressively include smaller turnover brackets. If you sell in the Kingdom, you must generate invoices in a compliant electronic format and, for Phase Two, integrate your system with ZATCA for clearance and reporting."
                }
              </p>
              
              {/* Author Info */}
              <div className={`flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-gray-500" />
                </div>
                <div>
                  <h3 className="font-black text-lg">
                    {language === 'ar' ? "محمد روشان" : "Muhammed Roshan"}
                  </h3>
                  <p className="text-gray-600 text-sm mb-1">
                    {language === 'ar' 
                      ? "استشاري أودو الوظيفي | أنظمة الإدارة الدقيقة" 
                      : "Odoo Functional Consultant | Accurate Management Systems"
                    }
                  </p>
                  <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <a href="https://www.linkedin.com/in/mohammed-roshan-056b2bb4/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a 
                      href="mailto:roshan@accurates.com.sa" 
                      className="text-gray-600 hover:text-primary"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                    <a href="https://wa.me/966536326303" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.6 6.31999C16.8669 5.58141 15.9943 4.99596 15.033 4.60351C14.0716 4.21106 13.0406 4.02053 12 4.03999C10.6089 4.03999 9.24248 4.38559 8.03279 5.04064C6.82311 5.69568 5.8086 6.63781 5.09912 7.77919C4.38965 8.92058 4.00843 10.2184 3.99232 11.5479C3.97621 12.8774 4.32582 14.1848 5.00001 15.34L4.00001 19.96L8.64001 19C9.73923 19.6408 10.9745 20.0133 12.24 20.0C14.0743 20.0289 15.8492 19.3418 17.2 18.08C18.5508 16.8181 19.3878 15.0768 19.5621 13.2243C19.7364 11.3718 19.2355 9.52079 18.1568 8.00192C17.0781 6.48304 15.4925 5.40958 13.7 5.00999" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              
              <div className={`flex mb-4 ${language === 'ar' ? 'justify-end' : 'justify-start'}`}>
                <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-4 py-2 rounded-lg inline-flex items-center">
                  <span className={`font-black ${language === 'ar' ? 'ml-1' : 'mr-1'}`}>
                    {language === 'ar' ? "معتمد" : "Certified"}
                  </span>
                  <span className="font-black text-xl mx-1">Odoo</span>
                  <span className={`font-black ${language === 'ar' ? 'mr-1' : 'ml-1'}`}>
                    {language === 'ar' ? "شريك فضي" : "Silver Partner"}
                  </span>
                </div>
              </div>
              
              {/* Table of Contents */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <h2 className={`font-black text-lg mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "جدول المحتويات" : "Table of Contents"}
                  </h2>
                  <ul className={`space-y-2 text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#quick-overview" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "نظرة عامة سريعة: ما تتطلبه هيئة الزكاة والضريبة" : "Quick Overview: What ZATCA Requires"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#wave-updates" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "تحديثات الموجات 2025: من يجب عليه التكامل هذا العام" : "2025 Wave Updates: Who Must Integrate This Year"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#invoice-content" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "محتوى الفاتورة وتنسيقات الملفات" : "Invoice Content & File Formats"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#qr-code" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "متطلبات رمز QR في 2025" : "QR Code Requirements in 2025"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#security" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "الأمان والتوقيعات ومكافحة التلاعب" : "Security, Signatures, and Anti-Tampering"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#clearance-reporting" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "الموافقة والإبلاغ: كيف يعمل" : "Clearance and Reporting: How It Works"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#implementation-plan" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "خطة التنفيذ خطوة بخطوة" : "Step-by-Step Implementation Plan"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#compliance-checklist" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "قائمة التحقق العملية للامتثال 2025" : "Practical Compliance Checklist for 2025"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#common-pitfalls" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "الأخطاء الشائعة التي نراها" : "Common Pitfalls We See"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#faqs" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "الأسئلة الشائعة" : "FAQs"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#how-accurates-helps" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "كيف تساعدك Accurates" : "How Accurates Helps"}
                      </a>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto prose prose-lg max-w-none">
              
              {/* Quick Overview Section */}
              <div id="quick-overview" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "نظرة عامة سريعة: ما تتطلبه هيئة الزكاة والضريبة" : "Quick Overview: What ZATCA Requires"}
                </h2>
                
                <div className="mb-8">
                  <img 
                    src={zatcaOverviewPath} 
                    alt={language === 'ar' ? "نظرة عامة سريعة: ما تتطلبه هيئة الزكاة والضريبة" : "Quick Overview: What ZATCA Requires"}
                    className="w-full h-auto rounded-lg shadow-md"
                  />
                </div>

                <ul className={`list-disc ${language === 'ar' ? 'pr-6' : 'pl-6'} space-y-3 text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li>
                    <strong>{language === 'ar' ? "مرحلتان:" : "Two phases:"}</strong>{' '}
                    {language === 'ar' 
                      ? "المرحلة الأولى (الإنشاء) والمرحلة الثانية (التكامل مع هيئة الزكاة والضريبة عبر واجهات برمجة التطبيقات). بدأت المرحلة الثانية في 1 يناير 2023 ويتم طرحها على موجات."
                      : "Phase One (Generation) and Phase Two (Integration with ZATCA via APIs). Phase Two started Jan 1, 2023 and is being rolled out in waves."
                    }
                  </li>
                  <li>
                    <strong>{language === 'ar' ? "التنسيقات:" : "Formats:"}</strong>{' '}
                    {language === 'ar' 
                      ? "XML بناءً على UBL 2.1 و/أو PDF/A-3 مع XML مدمج."
                      : "XML based on UBL 2.1 and/or PDF/A-3 with embedded XML."
                    }
                  </li>
                  <li>
                    <strong>{language === 'ar' ? "رمز QR:" : "QR Code:"}</strong>{' '}
                    {language === 'ar' 
                      ? "إلزامي على الفواتير الضريبية المبسطة، وفي المرحلة الثانية، يجب أن يتضمن حمولة TLV المكونة من 9 علامات وفقًا لقواعد هيئة الزكاة والضريبة."
                      : "Mandatory on simplified tax invoices and, in Phase Two, must include the 9-tag TLV payload as per ZATCA rules."
                    }
                  </li>
                  <li>
                    <strong>{language === 'ar' ? "الأمان ومكافحة التلاعب:" : "Security & Anti-Tampering:"}</strong>{' '}
                    {language === 'ar' 
                      ? "يتم فرض UUID وتجزئة الفاتورة والختم التشفيري وغيرها من الضوابط."
                      : "UUID, invoice hash, cryptographic stamp, and other controls are enforced."
                    }
                  </li>
                  <li>
                    <strong>{language === 'ar' ? "الموافقة مقابل الإبلاغ:" : "Clearance vs Reporting:"}</strong>{' '}
                    {language === 'ar' 
                      ? "يتم اعتماد الفواتير الضريبية القياسية في الوقت الفعلي؛ يجب الإبلاغ عن الفواتير المبسطة خلال الإطار الزمني المطلوب."
                      : "Standard tax invoices are cleared in real time; simplified invoices must be reported within the required time window."
                    }
                  </li>
                </ul>
              </div>

              {/* Wave Updates Section */}
              <div id="wave-updates" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "تحديثات الموجات 2025: من يجب عليه التكامل هذا العام" : "2025 Wave Updates: Who Must Integrate This Year"}
                </h2>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "تعلن هيئة الزكاة والضريبة والجمارك عن موجات جديدة خلال عام 2025. تشمل الموجات الأخيرة البارزة:"
                    : "ZATCA is announcing new waves through 2025. Notable recent waves include:"
                  }
                </p>
                <ul className={`list-disc ${language === 'ar' ? 'pr-6' : 'pl-6'} space-y-3 text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li>
                    <strong>{language === 'ar' ? "الموجة 23" : "Wave 23"}</strong>{' '}
                    {language === 'ar'
                      ? "أُعلن عنها في 27 يونيو 2025: المقيمون الذين يتجاوز إجمالي إيراداتهم الخاضعة للضريبة 750,000 ريال سعودي في عامي 2022 أو 2023 أو 2024 مشمولون."
                      : "announced 27 June 2025: residents with taxable turnover > SAR 750,000 in 2022, 2023, or 2024 are included."
                    }
                  </li>
                  <li>
                    <strong>{language === 'ar' ? "الموجة 24" : "Wave 24"}</strong>{' '}
                    {language === 'ar'
                      ? "أُعلن عنها في 26 سبتمبر 2025: معايير إضافية أعلنتها هيئة الزكاة والضريبة للمجموعة التالية من دافعي الضرائب."
                      : "announced 26 September 2025: additional criteria announced by ZATCA for the next group of taxpayers."
                    }
                  </li>
                </ul>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "بوابة الفوترة الإلكترونية الرسمية لهيئة الزكاة والضريبة والجمارك هي مصدر الحقيقة لتحديد الموجة التي تنتمي إليها وتاريخ البدء. تحقق من \"مراحل الطرح\" والإعلانات بانتظام."
                    : "ZATCA's official e-invoicing portal is the source of truth for which wave you're in and your go-live. Check the \"Roll-out phases\" and announcements regularly."
                  }
                </p>
              </div>

              {/* Invoice Content Section */}
              <div id="invoice-content" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "محتوى الفاتورة وتنسيقات الملفات" : "Invoice Content & File Formats"}
                </h2>
                
                <h3 className={`text-2xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "الفواتير الضريبية القياسية مقابل المبسطة" : "Standard vs Simplified Tax Invoices"}
                </h3>
                <ul className={`list-disc ${language === 'ar' ? 'pr-6' : 'pl-6'} space-y-3 text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li>
                    <strong>{language === 'ar' ? "الفاتورة الضريبية القياسية (B2B):" : "Standard Tax Invoice (B2B):"}</strong>{' '}
                    {language === 'ar'
                      ? "تستخدم للعملاء من الشركات وعادة ما تتطلب موافقة هيئة الزكاة والضريبة في المرحلة الثانية."
                      : "used for business customers and typically requires ZATCA clearance in Phase Two."
                    }
                  </li>
                  <li>
                    <strong>{language === 'ar' ? "الفاتورة الضريبية المبسطة (B2C):" : "Simplified Tax Invoice (B2C):"}</strong>{' '}
                    {language === 'ar'
                      ? "يجب أن تتضمن رمز QR؛ يتم الإبلاغ عنها إلى هيئة الزكاة والضريبة حسب متطلبات المرحلة."
                      : "must include a QR code; reported to ZATCA as per Phase requirements."
                    }
                  </li>
                </ul>

                <h3 className={`text-2xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "XML UBL 2.1 و PDF/A-3" : "XML UBL 2.1 and PDF/A-3"}
                </h3>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "يجب إنشاء الفواتير الإلكترونية بتنسيق XML (UBL 2.1). إذا كنت تنتج أيضًا مستندًا يمكن قراءته بشريًا، فقم بإنشاء PDF/A-3 وتضمين XML. تعرف على المزيد حول كيفية تنفيذ ذلك في نظام أودو الخاص بك من خلال "
                    : "Electronic invoices must be generated in XML (UBL 2.1). If you also produce a human-readable document, generate a PDF/A-3 and embed the XML. Learn more about implementing this in your Odoo system through our "
                  }
                  <Link href="/services/zatca-e-invoicing" className="text-primary hover:underline">
                    {language === 'ar' ? "خدمات تكامل ZATCA" : "ZATCA integration services"}
                  </Link>
                  {language === 'ar' ? "." : "."}
                </p>
              </div>

              {/* QR Code Section */}
              <div id="qr-code" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "متطلبات رمز QR في 2025" : "QR Code Requirements in 2025"}
                </h2>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "تحدد هيئة الزكاة والضريبة والجمارك حمولة TLV (Tag-Length-Value) مشفرة بتنسيق base64 داخل رمز QR. بالنسبة للفواتير المبسطة، يجب أن يتضمن رمز QR الحقول المحددة؛ تضيف المرحلة الثانية المزيد من العلامات حتى تسع."
                    : "ZATCA prescribes a TLV (Tag-Length-Value) payload that is base64-encoded inside the QR. For simplified invoices, the QR must include prescribed fields; Phase Two adds more tags up to nine."
                  }
                </p>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "تشمل الحقول الأساسية النموذجية الموثقة من قبل هيئة الزكاة والضريبة: اسم البائع، رقم ضريبة القيمة المضافة للبائع، الطابع الزمني، المبلغ الإجمالي مع ضريبة القيمة المضافة، مبلغ ضريبة القيمة المضافة؛ في المرحلة الثانية يرتبط رمز QR بالضوابط التشفيرية. اتبع دائمًا أحدث دليل من هيئة الزكاة والضريبة للحصول على قائمة العلامات الدقيقة."
                    : "Typical core fields documented by ZATCA include: seller name, seller VAT number, time stamp, total amount with VAT, VAT amount; in Phase Two the QR is linked to cryptographic controls. Always follow the latest ZATCA guide for the exact tag list."
                  }
                </p>
              </div>

              {/* Security Section */}
              <div id="security" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "الأمان والتوقيعات ومكافحة التلاعب" : "Security, Signatures, and Anti-Tampering"}
                </h2>
                <ul className={`list-disc ${language === 'ar' ? 'pr-6' : 'pl-6'} space-y-3 text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li>
                    {language === 'ar'
                      ? "UUID وتجزئة الفاتورة وعداد الفواتير هي عناصر مطلوبة."
                      : "UUID, invoice hash, and invoice counter are required elements."
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? "تتطلب المرحلة الثانية ختمًا تشفيريًا باستخدام CSID الصادر من هيئة الزكاة والضريبة."
                      : "Phase Two requires cryptographic stamping using the ZATCA-issued CSID."
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? "تشمل الوظائف المحظورة تغيير الطوابع الزمنية أو حذف الفواتير الصادرة؛ يجب أن يحافظ نظام EGS الخاص بك على السلامة."
                      : "Prohibited functions include altering timestamps or deleting issued invoices; your EGS must preserve integrity."
                    }
                  </li>
                </ul>
              </div>

              {/* Clearance and Reporting Section */}
              <div id="clearance-reporting" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "الموافقة والإبلاغ: كيف يعمل" : "Clearance and Reporting: How It Works"}
                </h2>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "في المرحلة الثانية، تتكامل الأنظمة مع هيئة الزكاة والضريبة عبر واجهات برمجة التطبيقات للموافقة على الفواتير الضريبية القياسية والإبلاغ عن الفواتير المبسطة خلال الإطار الزمني المحدد. تحتفظ هيئة الزكاة والضريبة بمجتمع مطورين مع تحديثات API الحالية وسلاسل المشاكل المفيدة لفرق الحلول. لمزيد من المعلومات حول كيفية "
                    : "In Phase Two, systems integrate with ZATCA via APIs for clearance of standard tax invoices and reporting of simplified invoices within the set timeframe. ZATCA maintains a developer community with current API updates and issue threads that are useful to solution teams. For more on how "
                  }
                  <Link href="/blog/odoo-accounting-complete-guide" className="text-primary hover:underline">
                    {language === 'ar' ? "يتعامل نظام أودو المحاسبة مع الفواتير" : "Odoo Accounting handles invoicing"}
                  </Link>
                  {language === 'ar' 
                    ? "، راجع دليلنا الشامل."
                    : ", check out our comprehensive guide."
                  }
                </p>
              </div>

              {/* Implementation Plan Section */}
              <div id="implementation-plan" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "خطة التنفيذ خطوة بخطوة" : "Step-by-Step Implementation Plan"}
                </h2>
                
                <div className="mb-8">
                  <img 
                    src={zatcaImplementationPlanPath} 
                    alt={language === 'ar' ? "خطة تنفيذ الامتثال لـ ZATCA" : "ZATCA Compliance Implementation Plan"}
                    className="w-full h-auto rounded-lg shadow-md"
                  />
                </div>

                <ol className={`list-decimal ${language === 'ar' ? 'pr-6' : 'pl-6'} space-y-4 text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li>
                    {language === 'ar'
                      ? "حدد موجتك والموعد النهائي باستخدام إعلانات هيئة الزكاة والضريبة."
                      : "Identify your wave and deadline using ZATCA announcements."
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? "اختر أو قم بترقية نظام EGS الخاص بك لدعم XML UBL 2.1، تضمين PDF/A-3، قواعد رمز QR، UUID/hash، والختم التشفيري."
                      : "Choose or upgrade your EGS to support XML UBL 2.1, PDF/A-3 embedding, QR code rules, UUID/hash, and cryptographic stamping."
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? "التسجيل مع هيئة الزكاة والضريبة: احصل على الشهادات/CSIDs المطلوبة للتوقيع والختم."
                      : "Onboard with ZATCA: obtain the required certificates/CSIDs for signing and stamping."
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? "دمج واجهات برمجة تطبيقات الموافقة والإبلاغ: اختبر في بيئة الاختبار، ثم انتقل إلى الإنتاج. راقب أخطاء 4xx/5xx والأخطاء الوظيفية."
                      : "Integrate Clearance & Reporting APIs: test in the sandbox, then move to production. Monitor 4xx/5xx and functional errors."
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? "إنشاء رموز QR متوافقة باستخدام تنسيق TLV base64 وأحدث مواصفات العلامات التسع حيثما ينطبق. التحقق من الصحة باستخدام ZATCA SDK."
                      : "Generate compliant QR codes using the TLV base64 format and the latest nine-tag specification where applicable. Validate with ZATCA SDK."
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? "تعزيز الأمان: تعطيل الوظائف المحظورة، تنفيذ سجلات التدقيق، الحفاظ على التجزئات، وقفل عدادات الفواتير."
                      : "Harden security: disable prohibited functions, implement audit logs, preserve hashes, and lock invoice counters."
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? "تدريب فرق المالية وتكنولوجيا المعلومات على معالجة الاستثناءات: رفض الموافقة، مشاكل التسلسل، وإعادة التقديم."
                      : "Train finance & IT teams on exception handling: clearance rejections, sequence issues, and resubmissions."
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? "راقب الإعلانات عن الموجات والعقوبات والتحديثات التقنية طوال عام 2025."
                      : "Monitor announcements for waves, penalties, and technical updates throughout 2025."
                    }
                  </li>
                </ol>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "إذا كنت تخطط لـ "
                    : "If you're planning for "
                  }
                  <Link href="/blog/complete-guide-odoo-implementation" className="text-primary hover:underline">
                    {language === 'ar' ? "تنفيذ أودو بالكامل" : "full Odoo implementation"}
                  </Link>
                  {language === 'ar'
                    ? "، يمكن دمج الامتثال لـ ZATCA في مشروعك من البداية."
                    : ", ZATCA compliance can be integrated into your project from the start."
                  }
                </p>
              </div>

              {/* Compliance Checklist Section */}
              <div id="compliance-checklist" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "قائمة التحقق العملية للامتثال 2025" : "Practical Compliance Checklist for 2025"}
                </h2>
                
                <div className="mb-8">
                  <img 
                    src={zatcaChecklistPath} 
                    alt={language === 'ar' ? "قائمة التحقق العملية للامتثال لـ ZATCA 2025" : "Practical Compliance Checklist for ZATCA 2025"}
                    className="w-full h-auto rounded-lg shadow-md"
                  />
                </div>

                <ul className={`list-disc ${language === 'ar' ? 'pr-6' : 'pl-6'} space-y-3 text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li>
                    {language === 'ar'
                      ? "تأكد من إدراج موجتك وتاريخ البدء."
                      : "Confirm your wave inclusion and go-live date."
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? "نظام EGS يدعم XML UBL 2.1 و PDF/A-3 مع XML مدمج."
                      : "EGS supports XML UBL 2.1 and PDF/A-3 with embedded XML."
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? "إنشاء رمز QR بتنسيق TLV والتحقق من التوافق مع علامات المرحلة الثانية."
                      : "TLV QR code generation and validation aligned with Phase Two tags."
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? "تطبيق UUID وتجزئة الفاتورة والختم التشفيري بشكل صحيح."
                      : "UUID, invoice hash, cryptographic stamp applied correctly."
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? "موافقة في الوقت الفعلي للفواتير القياسية وإبلاغ في الوقت المحدد للفواتير المبسطة."
                      : "Real-time clearance for standard invoices and on-time reporting for simplified invoices."
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? "ضوابط مكافحة التلاعب وسجلات التدقيق في مكانها."
                      : "Anti-tampering controls and audit logs in place."
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? "إجراءات التشغيل القياسية للفريق لمعالجة الأخطاء وإعادة التقديم وتحديثات الإصدار."
                      : "Team SOPs for error handling, re-submissions, and version updates."
                    }
                  </li>
                </ul>
              </div>

              {/* Common Pitfalls Section */}
              <div id="common-pitfalls" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "الأخطاء الشائعة التي نراها" : "Common Pitfalls We See"}
                </h2>
                <ul className={`list-disc ${language === 'ar' ? 'pr-6' : 'pl-6'} space-y-3 text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li>
                    {language === 'ar'
                      ? "استخدام PDF غير متوافق فقط بدون XML مدمج."
                      : "Using non-compliant PDF only without embedded XML."
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? "حمولة رمز QR قديمة لا تلبي متطلبات العلامات التسع للمرحلة الثانية للفواتير المبسطة."
                      : "Outdated QR payload not meeting Phase Two nine-tag requirement for simplified invoices."
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? "ثغرات في التجزئة أو العداد تسبب رفض الموافقة."
                      : "Hash or counter gaps that cause clearance rejection."
                    }
                  </li>
                  <li>
                    {language === 'ar'
                      ? "فقدان التسجيل الأمني أو أخطاء في تكوين CSID."
                      : "Missing security onboarding or CSID configuration errors."
                    }
                  </li>
                </ul>
              </div>

              {/* FAQs Section */}
              <div id="faqs" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "الأسئلة الشائعة" : "FAQs"}
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className={`text-xl font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? "هل ما زلت بحاجة إلى رموز QR في 2025؟" : "Do I still need QR codes in 2025?"}
                    </h3>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? "نعم. تظل رموز QR إلزامية للفواتير الضريبية المبسطة ويجب أن تتبع تشفير TLV base64 لهيئة الزكاة والضريبة. تشير الإرشادات الأخيرة إلى ما يصل إلى تسع علامات للمرحلة الثانية."
                        : "Yes. QR codes remain mandatory for simplified tax invoices and must follow ZATCA's TLV base64 encoding. The latest guidance references up to nine tags for Phase Two."
                      }
                    </p>
                  </div>

                  <div>
                    <h3 className={`text-xl font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? "ما هو تنسيق الملف الذي تقبله هيئة الزكاة والضريبة؟" : "Which file format does ZATCA accept?"}
                    </h3>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? "XML بناءً على UBL 2.1 هو الأساس. إذا كنت ترسل PDF للعملاء، فيجب أن يكون PDF/A-3 مع XML مدمج."
                        : "XML based on UBL 2.1 is the core. If you send a PDF to customers, it should be PDF/A-3 with the XML embedded."
                      }
                    </p>
                  </div>

                  <div>
                    <h3 className={`text-xl font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? "ما الذي تغير في 2025؟" : "What changed in 2025?"}
                    </h3>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? "تواصل هيئة الزكاة والضريبة إضافة موجات إلى المرحلة الثانية، مما يوسع عدد السكان الذين يجب عليهم التكامل. شهد عام 2025 الموجة 23 في يونيو والموجة 24 في أواخر سبتمبر. تحقق دائمًا من الحدود والتواريخ الحالية على موقع هيئة الزكاة والضريبة."
                        : "ZATCA continues to add waves to Phase Two, expanding the population that must integrate. 2025 saw Wave 23 in June and Wave 24 in late September. Always verify the current thresholds and dates on the ZATCA site."
                      }
                    </p>
                  </div>

                  <div>
                    <h3 className={`text-xl font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? "كيف تختلف الموافقة والإبلاغ؟" : "How do clearance and reporting differ?"}
                    </h3>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? "يتم اعتماد الفواتير الضريبية القياسية في الوقت الفعلي من خلال واجهات برمجة تطبيقات هيئة الزكاة والضريبة قبل مشاركتها. يتم الإبلاغ عن الفواتير المبسطة خلال فترة محددة. يجب أن يتعامل نظام EGS الخاص بك مع كلا التدفقين."
                        : "Standard tax invoices are cleared in real time through ZATCA APIs before you share them. Simplified invoices are reported within a set period. Your EGS must handle both flows."
                      }
                    </p>
                  </div>
                </div>
              </div>

              {/* How Accurates Helps Section */}
              <div id="how-accurates-helps" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "كيف تساعدك Accurates" : "How Accurates Helps"}
                </h2>
                <p className={`text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "تنفذ Accurates الفوترة الإلكترونية المتوافقة مع هيئة الزكاة والضريبة في أودو وأنظمة تخطيط موارد المؤسسات الأخرى، تغطي XML/UBL 2.1، PDF/A-3، إنشاء رمز QR بتنسيق TLV، الختم التشفيري، وتكامل API قوي للموافقة والإبلاغ. نقوم أيضًا بتدريب فرق المالية وتكنولوجيا المعلومات وإعداد لوحات معلومات المراقبة لمعالجة الأخطاء."
                    : "Accurates implements ZATCA-compliant e-invoicing in Odoo and other ERPs, covering XML/UBL 2.1, PDF/A-3, TLV QR generation, cryptographic stamping, and robust API integration for clearance and reporting. We also train finance and IT teams and set up monitoring dashboards for error handling."
                  }
                </p>
                <div className={`bg-gradient-to-r from-primary/10 to-primary/5 border-l-4 border-primary p-6 rounded-lg ${language === 'ar' ? 'border-r-4 border-l-0' : ''}`}>
                  <p className={`text-gray-800 font-semibold mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "احجز استشارة للتحقق من موجتك لعام 2025، تقييم الفجوات، وإطلاق إعداد فوترة إلكترونية متوافقة بالكامل."
                      : "Book a consultation to verify your 2025 wave, assess gaps, and launch a fully compliant e-invoicing setup."
                    }
                  </p>
                  <Link href="/contact">
                    <Button className="bg-primary hover:bg-primary/90">
                      {language === 'ar' ? "اتصل بنا اليوم" : "Contact Us Today"}
                    </Button>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Related Articles */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl font-black mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "مقالات ذات صلة" : "Related Articles"}
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <Link href="/blog/odoo-accounting-complete-guide">
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h3 className="font-bold text-lg mb-2 line-clamp-2">
                        {language === 'ar' 
                          ? "تبسيط أموال عملك مع أودو المحاسبة والمالية"
                          : "Simplify Your Business Finances with Odoo Accounting and Finance"
                        }
                      </h3>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                        {language === 'ar'
                          ? "اكتشف كيف تساعد أودو المحاسبة الشركات السعودية في التعامل مع الفواتير والتسوية المصرفية والامتثال لضريبة القيمة المضافة."
                          : "Discover how Odoo Accounting helps Saudi companies handle invoicing, bank reconciliation, and VAT compliance."
                        }
                      </p>
                      <span className="text-primary text-sm font-semibold">
                        {language === 'ar' ? "اقرأ المزيد ←" : "Read More →"}
                      </span>
                    </CardContent>
                  </Card>
                </Link>
                
                <Link href="/blog/complete-guide-odoo-implementation">
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h3 className="font-bold text-lg mb-2 line-clamp-2">
                        {language === 'ar'
                          ? "دليل كامل لتنفيذ أودو ERP الناجح"
                          : "Complete Guide to Successful Odoo ERP Implementation"
                        }
                      </h3>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                        {language === 'ar'
                          ? "تعرف على الخطوات الأساسية لضمان عملية تنفيذ أودو ERP سلسة وناجحة."
                          : "Learn the key steps to ensure a smooth and successful Odoo ERP implementation process."
                        }
                      </p>
                      <span className="text-primary text-sm font-semibold">
                        {language === 'ar' ? "اقرأ المزيد ←" : "Read More →"}
                      </span>
                    </CardContent>
                  </Card>
                </Link>

                <Link href="/blog/odoo-project-example-guide">
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h3 className="font-bold text-lg mb-2 line-clamp-2">
                        {language === 'ar'
                          ? "مثال على مشروع أودو: دليل خطوة بخطوة"
                          : "Odoo Project Example: A Step-by-Step Guide"
                        }
                      </h3>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                        {language === 'ar'
                          ? "جولة عملية لتنفيذ مشروع أودو 17 مع خطوات التنفيذ التفصيلية."
                          : "A practical walkthrough of implementing an Odoo 17 project with detailed implementation steps."
                        }
                      </p>
                      <span className="text-primary text-sm font-semibold">
                        {language === 'ar' ? "اقرأ المزيد ←" : "Read More →"}
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}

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
import odooVsOracleBannerPath from "@assets/Odoo vs Oracle – Finding the Right ERP Balance for Saudi Enterprises Banner_1761512444476.png";
import odooVsOracleComparisonPath from "@assets/Odoo vs Oracle Comparison_1761512448504.png";

export default function OdooVsOracleBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "أودو مقابل Oracle - إيجاد التوازن الصحيح لنظام تخطيط موارد المؤسسات للشركات السعودية"
    : "Odoo vs Oracle – Finding the Right ERP Balance for Saudi Enterprises";
  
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
          ? "أودو مقابل Oracle - إيجاد التوازن الصحيح لنظام تخطيط موارد المؤسسات للشركات السعودية"
          : "Odoo vs Oracle – Finding the Right ERP Balance for Saudi Enterprises"
        }
        description={language === 'ar'
          ? "مقارنة تفصيلية بين أودو و Oracle ERP للمؤسسات السعودية. اكتشف الفروقات في التكلفة، السرعة، المرونة، والامتثال المحلي مع دراسة حالة توفير 90%."
          : "Detailed comparison of Odoo vs Oracle ERP for Saudi enterprises. Discover differences in cost, speed, flexibility, and local compliance with a 90% savings case study."
        }
        keywords={language === 'ar'
          ? [
              "أودو مقابل Oracle",
              "Oracle ERP البدائل",
              "نظام تخطيط موارد المؤسسات السعودية",
              "توفير تكلفة ERP",
              "أودو المملكة العربية السعودية",
              "Oracle مقابل أودو",
              "تنفيذ ERP السريع"
            ]
          : [
              "Odoo vs Oracle", 
              "Oracle ERP alternatives", 
              "ERP Saudi Arabia", 
              "ERP cost savings", 
              "Odoo Saudi Arabia", 
              "Oracle vs Odoo comparison",
              "Fast ERP implementation"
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
              src={odooVsOracleBannerPath} 
              alt={language === 'ar' 
                ? 'أودو مقابل Oracle - إيجاد التوازن الصحيح لنظام تخطيط موارد المؤسسات للشركات السعودية'
                : 'Odoo vs Oracle – Finding the Right ERP Balance for Saudi Enterprises'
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
                  {language === 'ar' ? "مقارنة ERP" : "ERP Comparison"}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? "26 أكتوبر 2025" : "October 26, 2025"}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? "9 دقائق قراءة" : "9 min read"}</span>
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
                  ? "أودو مقابل Oracle - إيجاد التوازن الصحيح لنظام تخطيط موارد المؤسسات للشركات السعودية"
                  : "Odoo vs Oracle – Finding the Right ERP Balance for Saudi Enterprises"
                }
              </h1>
              
              <p className={`text-xl text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "يمثل Oracle وأودو نهجين مختلفين لإدارة المؤسسات. Oracle ERP Cloud هو حل متميز تستخدمه الشركات العالمية ذات الميزانيات الكبيرة والعمليات المعقدة. أودو هو منصة معيارية فعالة من حيث التكلفة تفضلها الشركات التي تسعى إلى التحكم والتخصيص والنشر الأسرع."
                  : "Oracle and Odoo represent two distinct approaches to enterprise management. Oracle ERP Cloud is a premium solution used by global corporations with large budgets and complex operations. Odoo is a modular, cost-efficient platform favoured by companies seeking control, customisation, and faster deployment."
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
                      <a href="#introduction" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "المقدمة" : "Introduction"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#cost-ownership" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "التكلفة والملكية" : "Cost and Ownership"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#implementation-speed" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "التنفيذ والسرعة" : "Implementation and Speed"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#flexibility-integration" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "المرونة والتكامل" : "Flexibility and Integration"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#user-adoption" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "اعتماد المستخدم والتدريب" : "User Adoption and Training"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#localisation" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "التوطين والامتثال التنظيمي" : "Localisation and Regulatory Fit"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#case-study" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "دراسة حالة العميل" : "Client Case Study"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#comparison-table" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "جدول المقارنة" : "Comparison Table"}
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
              
              {/* Introduction Section */}
              <div id="introduction" className="mb-12 scroll-mt-20">
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "في المملكة العربية السعودية، حيث تتحول المؤسسات بسرعة إلى الرقمية، يمكن أن يؤثر الاختيار بين الاثنين ليس فقط على التخطيط المالي ولكن أيضًا على كيفية عمل الفرق يوميًا. هنا نحلل الاختلافات ونوضح كيف ساعدت Accurates عميلاً (NITI) على خفض تكاليف نظام تخطيط موارد المؤسسات بنسبة 90% بعد التحول إلى أودو."
                    : "In Saudi Arabia, where organisations are rapidly digitalising, the choice between the two can influence not only financial planning but also how teams work daily. Here we break down the differences and show how Accurates helped a client (NITI) cut ERP costs by 90 percent after switching to Odoo."
                  }
                </p>
              </div>

              {/* Cost and Ownership Section */}
              <div id="cost-ownership" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "1. التكلفة والملكية" : "1. Cost and Ownership"}
                </h2>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "يأتي Oracle ERP برسوم ترخيص وتكاليف تنفيذ ورسوم استضافة سحابية واحتفاظ بالمستشارين. يقدم ميزات مؤسسية واسعة، ولكن هذا غالبًا ما يترجم إلى تكلفة إجمالية أعلى للملكية."
                    : "Oracle ERP comes with license fees, implementation costs, cloud hosting charges, and consultant retainers. It offers extensive enterprise features, but this often translates to higher total cost of ownership."
                  }
                </p>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "يوفر أودو نموذج ترخيص معياري بدون رسوم خفية. يمكن للشركات السعودية البدء بوحدات أساسية مثل المحاسبة والمخزون، ثم إضافة الموارد البشرية والتصنيع وإدارة علاقات العملاء مع نموها."
                    : "Odoo offers a modular license model with no hidden charges. Saudi businesses can begin with essential modules like Accounting and Inventory, then add HR, Manufacturing, and CRM as they grow."
                  }
                </p>
                <div className={`bg-blue-50 border-l-4 border-blue-500 p-4 my-6 ${language === 'ar' ? 'border-r-4 border-l-0' : ''}`}>
                  <p className={`text-gray-800 font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "تظهر بيانات Accurates أن العديد من الشركات تقلل تكاليف تشغيل نظام تخطيط موارد المؤسسات بنسبة 60-90% بعد الانتقال إلى أودو."
                      : "Accurates data shows that many firms reduce ERP operating costs by 60–90 percent after migrating to Odoo."
                    }
                  </p>
                </div>
              </div>

              {/* Implementation Section */}
              <div id="implementation-speed" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "2. التنفيذ والسرعة" : "2. Implementation and Speed"}
                </h2>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "تتطلب عمليات نشر Oracle إدارة مشاريع منظمة وتتضمن فرق كبيرة. يمكن أن يمتد متوسط وقت التنفيذ إلى 12-18 شهرًا للمؤسسات المعقدة."
                    : "Oracle deployments require structured project management and involve large teams. Average implementation time can stretch to 12–18 months for complex organisations."
                  }
                </p>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "يمكن أن يبدأ تنفيذ أودو في غضون 6-12 أسبوعًا للمؤسسات متوسطة الحجم، مما يجعله مناسبًا للصناعات السعودية الديناميكية مثل اللوجستيات والبيع بالتجزئة والبناء. تعرف على المزيد حول "
                    : "Odoo implementations can go live within 6–12 weeks for mid-sized enterprises, making it suitable for dynamic Saudi industries like logistics, retail, and construction. Learn more about "
                  }
                  <Link href="/services/odoo-implementation" className="text-primary hover:underline">
                    {language === 'ar' ? "خدمات تنفيذ أودو" : "Odoo implementation services"}
                  </Link>
                  {language === 'ar' ? "." : "."}
                </p>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "الفرق في النشر المرحلي. يتيح لك أودو البدء صغيرًا والاختبار والتوسع - مما يساعد الفرق على التعلم أثناء اعتماد وحدات جديدة. يتطلب Oracle طرح النظام الكامل وإدارة التغيير من اليوم الأول."
                    : "The difference is in phased deployment. Odoo lets you start small, test, and expand—helping teams learn as they adopt new modules. Oracle requires full-system rollout and change-management from day one."
                  }
                </p>
              </div>

              {/* Flexibility Section */}
              <div id="flexibility-integration" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "3. المرونة والتكامل" : "3. Flexibility and Integration"}
                </h2>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "Oracle مثالي للبيئات المؤسسية الموحدة مع الحد الأدنى من تدفقات العمل المخصصة. ومع ذلك، فإن أي تخصيص يعني إشراك مطورين معتمدين من Oracle ودفع ثمن طلبات التغيير."
                    : "Oracle is ideal for standardised corporate environments with minimal custom workflows. However, any customisation means involving Oracle-certified developers and paying for change requests."
                  }
                </p>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "يزدهر أودو في التخصيص. باستخدام واجهات برمجة التطبيقات المفتوحة وإطار Python، يمكن للشركات في المملكة العربية السعودية ربط تطبيقات الطرف الثالث ووحدات امتثال ZATCA والبوابات ثنائية اللغة. يتكامل بشكل جيد مع Microsoft 365 و Google Workspace وبوابات الدفع مثل STC Pay أو HyperPay. اكتشف "
                    : "Odoo thrives on customisation. Using its open APIs and Python framework, businesses in Saudi can connect third-party apps, ZATCA compliance modules, and bilingual portals. It integrates well with Microsoft 365, Google Workspace, and payment gateways like STC Pay or HyperPay. Discover "
                  }
                  <Link href="/services/odoo-customization" className="text-primary hover:underline">
                    {language === 'ar' ? "خدمات تخصيص أودو" : "Odoo customization services"}
                  </Link>
                  {language === 'ar' ? "." : "."}
                </p>
              </div>

              {/* User Adoption Section */}
              <div id="user-adoption" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "4. اعتماد المستخدم والتدريب" : "4. User Adoption and Training"}
                </h2>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "يعتمد نجاح نظام تخطيط موارد المؤسسات على مدى راحة الموظفين في استخدامه. واجهة Oracle قوية لكنها كثيفة، وتتطلب التدريب والأدلة."
                    : "ERP success depends on how comfortably staff use it. Oracle's interface is powerful but dense, requiring training and manuals."
                  }
                </p>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "واجهة مستخدم أودو بديهية ومتسقة عبر التطبيقات - يتعلم الموظفون بسرعة ويتطلبون وقتًا أقل للتدريب. عادةً ما تكمل Accurates تدريب أودو للعملاء في غضون أسبوعين."
                    : "Odoo's UI is intuitive and consistent across apps—staff learn quickly and require less training time. Accurates typically completes Odoo training for clients within two weeks."
                  }
                </p>
              </div>

              {/* Localisation Section */}
              <div id="localisation" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "5. التوطين والامتثال التنظيمي في المملكة العربية السعودية" : "5. Localisation and Regulatory Fit in Saudi Arabia"}
                </h2>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "يدعم Oracle عدة دول لكن توطينه لضريبة القيمة المضافة السعودية وZATCA يمكن أن يكون مكلفًا."
                    : "Oracle supports multiple countries but its localisation for Saudi VAT and ZATCA can be costly."
                  }
                </p>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "يحتوي أودو بالفعل على وحدة توطين سعودية مخصصة مع واجهة عربية وفواتير إلكترونية ZATCA وقوالب ضريبة القيمة المضافة يتم صيانتها بواسطة شركاء محليين مثل Accurates. هذا يمنح أودو ميزة واضحة للشركات التي يجب أن تمتثل للوائح السعودية مع الحفاظ على الميزانيات تحت السيطرة. تعرف على "
                    : "Odoo already has a dedicated Saudi localisation module with Arabic interface, ZATCA e-invoicing, and VAT templates maintained by local partners like Accurates. This gives Odoo a clear advantage for businesses that must comply with Saudi regulations while keeping budgets controlled. Learn about "
                  }
                  <Link href="/blog/zatca-e-invoicing-fatoorah-guide-2025" className="text-primary hover:underline">
                    {language === 'ar' ? "امتثال ZATCA مع أودو" : "ZATCA compliance with Odoo"}
                  </Link>
                  {language === 'ar' ? "." : "."}
                </p>
              </div>

              {/* Case Study Section */}
              <div id="case-study" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "دراسة حالة العميل: NITI (مؤسسة سعودية)" : "Client Spotlight: NITI (Saudi Enterprise)"}
                </h2>
                
                <div className="bg-gradient-to-r from-primary/5 to-primary/10 border-l-4 border-primary p-6 rounded-lg mb-6">
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? "الإعداد السابق:" : "Previous Setup:"}
                      </p>
                      <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? "نظام ERP قديم بهندسة معمارية شبيهة بـ Oracle" : "Legacy ERP with Oracle-style architecture"}
                      </p>
                    </div>
                    <div>
                      <p className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? "التحديات:" : "Challenges:"}
                      </p>
                      <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? "تكلفة ترخيص عالية، تحديثات بطيئة، رؤية محدودة للإدارة" : "High license cost, slow updates, limited visibility for management"}
                      </p>
                    </div>
                  </div>
                  
                  <h3 className={`font-bold text-lg text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "بعد الانتقال إلى أودو بواسطة Accurates:" : "After Migration to Odoo by Accurates:"}
                  </h3>
                  <ul className={`space-y-2 text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">💸</span>
                      <span className="font-bold">
                        {language === 'ar' ? "توفير التكاليف: 1 مليون ريال سعودي ← 100,000 ريال سعودي" : "Cost Savings: 1M SAR → 100K SAR"}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">📉</span>
                      <span className="font-bold">
                        {language === 'ar' ? "انخفاض بنسبة 90% في تكاليف نظام تخطيط موارد المؤسسات" : "90% reduction in ERP costs"}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">⚙️</span>
                      <span>{language === 'ar' ? "تدريب وتكامل شامل" : "End-to-end training and integration"}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">🌍</span>
                      <span>{language === 'ar' ? "حل مستدام وقابل للتوسع جاهز للنمو المستقبلي" : "Sustainable and scalable solution ready for future growth"}</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Comparison Table Section */}
              <div id="comparison-table" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "6. جدول المقارنة: أودو مقابل Oracle" : "6. Comparative Table: Odoo vs Oracle"}
                </h2>
                
                <div className="mb-8">
                  <img 
                    src={odooVsOracleComparisonPath} 
                    alt={language === 'ar' ? "مقارنة Oracle مقابل أودو" : "Oracle vs. Odoo Comparison"}
                    className="w-full h-auto rounded-lg shadow-md"
                  />
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className={`border border-gray-300 p-3 font-bold ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                          {language === 'ar' ? "الميزة" : "Feature"}
                        </th>
                        <th className={`border border-gray-300 p-3 font-bold ${language === 'ar' ? 'text-right' : 'text-left'}`}>Oracle ERP</th>
                        <th className={`border border-gray-300 p-3 font-bold ${language === 'ar' ? 'text-right' : 'text-left'}`}>Odoo ERP</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "وقت التنفيذ" : "Implementation Time"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "12-18 شهرًا" : "12–18 months"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "6-12 أسبوعًا" : "6–12 weeks"}
                        </td>
                      </tr>
                      <tr>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "التكلفة الأولية" : "Initial Cost"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "مرتفعة جدًا" : "Very high"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "اشتراك منخفض" : "Low subscription"}
                        </td>
                      </tr>
                      <tr>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "المرونة" : "Flexibility"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "تخصيص محدود" : "Limited customisation"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "قابل للتخصيص بشكل كبير" : "Highly customisable"}
                        </td>
                      </tr>
                      <tr>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "التدريب" : "Training"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "مكثف" : "Intensive"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "منحنى تعليمي سريع" : "Quick learning curve"}
                        </td>
                      </tr>
                      <tr>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "الامتثال المحلي" : "Local Compliance"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "يتطلب إضافات" : "Requires add-ons"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "توطين سعودي أصلي" : "Native Saudi localisation"}
                        </td>
                      </tr>
                      <tr>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "قابلية التوسع" : "Scalability"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "على مستوى المؤسسة" : "Enterprise grade"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "نمو معياري" : "Modular growth"}
                        </td>
                      </tr>
                      <tr>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "النشر السحابي" : "Cloud Deployment"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "سحابي فقط" : "Cloud-only"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "سحابي أو محلي" : "Cloud or On-premise"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Summary Section */}
              <div className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "الخلاصة" : "Summary"}
                </h2>
                <p className={`text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "يقدم كل من Oracle وأودو وظائف قوية لنظام تخطيط موارد المؤسسات، ولكن مساراتهما تختلف في التكلفة والسرعة والمرونة. بالنسبة لمعظم الشركات السعودية أقل من حجم المؤسسة، يوفر أودو خيارًا أبسط وأسرع وأكثر اقتصادية دون التضحية بالميزات الأساسية أو الامتثال. يبقى Oracle مثاليًا للشركات الكبيرة ذات موارد تكنولوجيا المعلومات العميقة والعمليات الموحدة."
                    : "Both Oracle and Odoo deliver robust ERP functionality, but their paths diverge in cost, speed, and flexibility. For most Saudi firms below enterprise scale, Odoo provides a simpler, faster, and more economical option without sacrificing core features or compliance. Oracle remains ideal for large corporates with deep IT resources and standardised processes."
                  }
                </p>
                <div className={`bg-gradient-to-r from-primary/10 to-primary/5 border-l-4 border-primary p-6 rounded-lg ${language === 'ar' ? 'border-r-4 border-l-0' : ''}`}>
                  <p className={`text-gray-800 font-semibold mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "هل تفكر في الانتقال من Oracle إلى أودو أو تنفيذ حل ERP جديد؟ تواصل مع Accurates للحصول على استشارة مخصصة."
                      : "Considering migrating from Oracle to Odoo or implementing a new ERP solution? Contact Accurates for a personalized consultation."
                    }
                  </p>
                  <Link href="/contact">
                    <Button className="bg-primary hover:bg-primary/90">
                      {language === 'ar' ? "احجز استشارة" : "Book a Consultation"}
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
                <Link href="/blog/odoo-vs-sap-2025">
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h3 className="font-bold text-lg mb-2 line-clamp-2">
                        {language === 'ar' 
                          ? "أودو مقابل SAP - أي نظام تخطيط موارد المؤسسات يناسب الشركات السعودية"
                          : "Odoo vs SAP – Which ERP Makes Sense for Saudi Businesses"
                        }
                      </h3>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                        {language === 'ar'
                          ? "مقارنة شاملة بين أودو و SAP للشركات السعودية في 2025."
                          : "Comprehensive comparison of Odoo vs SAP for Saudi businesses in 2025."
                        }
                      </p>
                      <span className="text-primary text-sm font-semibold">
                        {language === 'ar' ? "اقرأ المزيد ←" : "Read More →"}
                      </span>
                    </CardContent>
                  </Card>
                </Link>
                
                <Link href="/blog/odoo-vs-erpnext-comparison">
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h3 className="font-bold text-lg mb-2 line-clamp-2">
                        {language === 'ar'
                          ? "أودو مقابل ERPNext: أي حل ERP مناسب لعملك"
                          : "Odoo vs ERPNext: Which ERP Solution is Right for Your Business"
                        }
                      </h3>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                        {language === 'ar'
                          ? "مقارنة تفصيلية بين منصتي ERP مفتوحتي المصدر الرائدتين."
                          : "A detailed comparison of the two leading open-source ERP platforms."
                        }
                      </p>
                      <span className="text-primary text-sm font-semibold">
                        {language === 'ar' ? "اقرأ المزيد ←" : "Read More →"}
                      </span>
                    </CardContent>
                  </Card>
                </Link>

                <Link href="/blog/zatca-e-invoicing-fatoorah-guide-2025">
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h3 className="font-bold text-lg mb-2 line-clamp-2">
                        {language === 'ar'
                          ? "دليل فاتورة الزكاة والضريبة والجمارك 2025"
                          : "ZATCA E-Invoicing (FATOORAH) Guide 2025"
                        }
                      </h3>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                        {language === 'ar'
                          ? "دليل كامل لامتثال فاتورة مع أودو في المملكة العربية السعودية."
                          : "Complete guide to FATOORAH compliance with Odoo in Saudi Arabia."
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

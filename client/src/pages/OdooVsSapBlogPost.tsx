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
import odooVsSapBannerPath from "@assets/Odoo vs SAP – Which ERP Makes Sense for Saudi Businesses in 2025 Banner_1761511709251.png";
import odooVsSapComparisonPath from "@assets/Odoo vs SAP Comparion_1761511715257.png";

export default function OdooVsSapBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "أودو مقابل SAP - أي نظام تخطيط موارد المؤسسات يناسب الشركات السعودية في 2025؟"
    : "Odoo vs SAP – Which ERP Makes Sense for Saudi Businesses in 2025?";
  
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
          ? "أودو مقابل SAP - أي نظام تخطيط موارد المؤسسات يناسب الشركات السعودية في 2025؟"
          : "Odoo vs SAP – Which ERP Makes Sense for Saudi Businesses in 2025?"
        }
        description={language === 'ar'
          ? "مقارنة شاملة بين أودو و SAP للشركات السعودية في 2025. اكتشف الفروقات في التكلفة، التنفيذ، المرونة، والامتثال المحلي مع دراسة حالة حقيقية."
          : "Comprehensive comparison of Odoo vs SAP for Saudi businesses in 2025. Discover differences in cost, implementation, flexibility, and local compliance with a real case study."
        }
        keywords={language === 'ar'
          ? [
              "أودو مقابل SAP",
              "نظام تخطيط موارد المؤسسات السعودية",
              "مقارنة ERP",
              "تكلفة أودو SAP",
              "تنفيذ ERP",
              "أودو المملكة العربية السعودية",
              "SAP البدائل",
              "نظام تخطيط موارد المؤسسات للشركات الصغيرة والمتوسطة"
            ]
          : [
              "Odoo vs SAP", 
              "ERP Saudi Arabia", 
              "ERP comparison", 
              "Odoo SAP cost", 
              "ERP implementation", 
              "Odoo Saudi Arabia", 
              "SAP alternatives",
              "SME ERP system"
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
              src={odooVsSapBannerPath} 
              alt={language === 'ar' 
                ? 'أودو مقابل SAP - أي نظام تخطيط موارد المؤسسات يناسب الشركات السعودية في 2025؟'
                : 'Odoo vs SAP – Which ERP Makes Sense for Saudi Businesses in 2025?'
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
                  <span>{language === 'ar' ? "10 دقائق قراءة" : "10 min read"}</span>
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
                  ? "أودو مقابل SAP - أي نظام تخطيط موارد المؤسسات يناسب الشركات السعودية في 2025؟"
                  : "Odoo vs SAP – Which ERP Makes Sense for Saudi Businesses in 2025?"
                }
              </h1>
              
              <p className={`text-xl text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "اختيار نظام تخطيط موارد المؤسسات لم يعد مجرد تحول رقمي - بل يتعلق بمدى قدرة عملك على التكيف والتوسع والتحكم في التكاليف. في المملكة العربية السعودية، حيث تدفع رؤية 2030 الأتمتة وتكامل البيانات، هناك اسمان غالبًا ما يهيمنان على نقاش أنظمة تخطيط موارد المؤسسات: SAP وأودو."
                  : "Choosing an ERP system is no longer just about digital transformation—it's about how well your business can adapt, scale, and control costs. In Saudi Arabia, where Vision 2030 is driving automation and data integration, two names often dominate the ERP discussion: SAP and Odoo."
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
                      <a href="#cost-licensing" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "التكلفة والترخيص" : "Cost and Licensing"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#implementation" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "وقت التنفيذ والتعقيد" : "Implementation Time and Complexity"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#flexibility" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "المرونة والتخصيص" : "Flexibility and Customisation"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#integration" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "التكامل وتجربة المستخدم" : "Integration and User Experience"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      <a href="#local-relevance" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "الأهمية في السوق المحلي" : "Local Market Relevance"}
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
                      <a href="#when-to-choose" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "متى تختار SAP ومتى تختار أودو" : "When to Choose SAP vs Odoo"}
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
                    ? "SAP هو عملاق عالمي موروث معروف بميزات المؤسسات العميقة. من ناحية أخرى، أودو هو نظام تخطيط موارد المؤسسات مفتوح المصدر سريع الارتفاع الذي يعيد تعريف القدرة على تحمل التكاليف والبساطة والتخصيص."
                    : "SAP is a global legacy giant known for deep enterprise features. Odoo, on the other hand, is the fast-rising open-source ERP redefining affordability, simplicity, and customisation."
                  }
                </p>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "يقارن هذا المقال كلا المنصتين بالتفصيل، مع التركيز على التكلفة والمرونة وقابلية التوسع والتنفيذ العملي للشركات السعودية. ويختتم بدراسة حالة حقيقية من Accurates توضح كيف أن الانتقال من SAP إلى أودو حوّل شركة مقاولات محلية عملاقة."
                    : "This blog compares both platforms in detail, focusing on cost, flexibility, scalability, and practical implementation for Saudi companies. It concludes with a real-life Accurates case study that shows how moving from SAP to Odoo transformed a local contracting giant."
                  }
                </p>
              </div>

              {/* Cost and Licensing Section */}
              <div id="cost-licensing" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "1. التكلفة والترخيص: واقع الميزانية" : "1. Cost and Licensing: The Budget Reality"}
                </h2>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "يتبع SAP نموذج ترخيص تقليدي قائم على الوحدات. كل مكون - المالية، الموارد البشرية، المشتريات، التصنيع - يحمل ترخيصه الخاص وصيانة سنوية وتكاليف استشارية. بالنسبة للمؤسسات الكبيرة، قد يكون هذا مقبولاً، ولكن بالنسبة للشركات الصغيرة والمتوسطة في المملكة العربية السعودية، غالبًا ما يعني نفقات رأسمالية ثقيلة."
                    : "SAP follows a traditional, module-based licensing model. Each component—finance, HR, procurement, manufacturing—carries its own license, annual maintenance, and consulting costs. For large enterprises, this might be acceptable, but for SMEs and mid-market firms in Saudi Arabia, it often means heavy capital expenditure."
                  }
                </p>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "على العكس من ذلك، يوفر أودو نموذجًا قائمًا على الاشتراك حيث تدفع فقط مقابل ما تستخدمه. مع Odoo Enterprise أو حتى إصدار Community، يمكنك البدء بتطبيق واحد (على سبيل المثال، المحاسبة أو CRM) وإضافة وحدات مع نمو عملك. يقلل هيكل الدفع مع النمو هذا بشكل كبير من التكلفة الأولية."
                    : "Odoo, conversely, provides a subscription-based model where you only pay for what you use. With Odoo Enterprise or even the Community version, you can begin with one app (for instance, accounting or CRM) and add modules as your business grows. This pay-as-you-grow structure drastically reduces upfront cost."
                  }
                </p>
                <div className={`bg-blue-50 border-l-4 border-blue-500 p-4 my-6 ${language === 'ar' ? 'border-r-4 border-l-0' : ''}`}>
                  <p className={`text-gray-800 font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "نظرة محلية: العديد من الشركات السعودية التي هاجرت من SAP إلى أودو تبلغ عن انخفاض يصل إلى 70% في إجمالي تكلفة نظام تخطيط موارد المؤسسات خلال السنة الأولى من التنفيذ."
                      : "Local insight: many Saudi firms that migrated from SAP to Odoo report up to 70% reduction in total ERP cost during the first year of implementation."
                    }
                  </p>
                </div>
              </div>

              {/* Implementation Section */}
              <div id="implementation" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "2. وقت التنفيذ والتعقيد" : "2. Implementation Time and Complexity"}
                </h2>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "يمكن أن تستغرق عمليات تنفيذ SAP شهورًا - أو سنوات - بسبب حجم وعمق وحداتها. يجب تخصيص كل عملية واختبارها ودمجها، وغالبًا ما تتضمن مستشارين دوليين. هذا يناسب التكتلات ولكن يمكن أن يبطئ القطاعات سريعة الحركة مثل البناء أو التوزيع أو التجزئة."
                    : "SAP implementations can take months—or years—due to the size and depth of its modules. Each process must be customised, tested, and integrated, often involving international consultants. This suits conglomerates but can slow down fast-moving sectors such as construction, distribution, or retail."
                  }
                </p>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "يسمح البناء المعياري لأودو بالتنفيذ على مراحل. يمكنك البدء بالوحدات الأساسية (المبيعات، المخزون، الفواتير) في غضون أسابيع، ثم إضافة التصنيع أو الموارد البشرية لاحقًا. هذا يقصر الوقت للقيمة، مما يتيح عائد استثمار أسرع وتعطيل أقل للعمليات. تعرف على المزيد حول "
                    : "Odoo's modular build allows phased implementation. You can go live with core modules (sales, inventory, invoicing) in weeks, then add manufacturing or HR later. This shortens the time to value, enabling faster ROI and less disruption to operations. Learn more about "
                  }
                  <Link href="/services/odoo-implementation" className="text-primary hover:underline">
                    {language === 'ar' ? "خدمات تنفيذ أودو" : "Odoo implementation services"}
                  </Link>
                  {language === 'ar' ? "." : "."}
                </p>
              </div>

              {/* Flexibility Section */}
              <div id="flexibility" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "3. المرونة والتخصيص" : "3. Flexibility and Customisation"}
                </h2>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "SAP قوي ولكنه جامد. يجب أن تتناسب التخصيصات مع إطار SAP الخاص، مما يؤدي غالبًا إلى دورات تطوير طويلة."
                    : "SAP is robust but rigid. Customisations must fit within SAP's proprietary framework, often leading to long development cycles."
                  }
                </p>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "تم بناء أودو على إطار Python مفتوح المصدر، مما يسمح بالتخصيص المباشر على مستوى الكود من قبل شركاء معتمدين مثل Accurates. يمكن للشركات إضافة حقول وتصميم تدفقات عمل جديدة وربط أنظمة خارجية مثل فواتير ZATCA الإلكترونية أو تكامل WhatsApp أو تتبع اللوجستيات - دون المساس بالهيكل الأساسي."
                    : "Odoo is built on an open-source Python framework, allowing direct code-level customisation by certified partners like Accurates. Businesses can add fields, design new workflows, and connect external systems such as ZATCA e-invoicing, WhatsApp integration, or logistics tracking—without compromising the core structure."
                  }
                </p>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "بالنسبة للشركات السعودية التي تتطلب واجهة مستخدم عربية وتقارير ثنائية اللغة والامتثال لقواعد ضريبة القيمة المضافة وهيئة الزكاة والضريبة والجمارك، يوفر أودو مرونة أكبر بكثير في التوطين. اكتشف كيف يعمل "
                    : "For Saudi businesses that require Arabic UI, bilingual reports, and compliance with VAT and ZATCA rules, Odoo provides far more localisation agility. Discover how "
                  }
                  <Link href="/services/odoo-customization" className="text-primary hover:underline">
                    {language === 'ar' ? "تخصيص أودو" : "Odoo customization"}
                  </Link>
                  {language === 'ar' 
                    ? " يمكن أن يساعد عملك."
                    : " can help your business."
                  }
                </p>
              </div>

              {/* Integration Section */}
              <div id="integration" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "4. التكامل وتجربة المستخدم" : "4. Integration and User Experience"}
                </h2>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "يتكامل SAP بعمق مع نظامه البيئي الخاص، لكن التكامل المتبادل مع أدوات الطرف الثالث قد يتطلب برمجيات وسيطة متخصصة. يستخدم أودو واجهات برمجة تطبيقات مفتوحة ومكونات إضافية، مما يجعل من السهل الاتصال بمنصات التجارة الإلكترونية أو نقاط البيع أو المحاسبة أو التسويق."
                    : "SAP integrates deeply with its own ecosystem, but cross-integration with third-party tools may require specialised middleware. Odoo uses open APIs and plug-ins, making it easy to connect with e-commerce, POS, accounting, or marketing platforms."
                  }
                </p>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "تجربة المستخدم هي نقطة فارقة أخرى. لوحة معلومات أودو حديثة ومتجاوبة وصديقة للهواتف المحمولة - مما يجعل اعتمادها بين الفرق السعودية أكثر سلاسة مقارنة بواجهة SAP الكثيفة."
                    : "User experience is another differentiator. Odoo's dashboard is modern, responsive, and mobile-friendly—making adoption among Saudi teams smoother compared to the dense SAP interface."
                  }
                </p>
              </div>

              {/* Local Relevance Section */}
              <div id="local-relevance" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "5. الأهمية في السوق المحلي في المملكة العربية السعودية" : "5. Local Market Relevance in Saudi Arabia"}
                </h2>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "يتطور سوق أنظمة تخطيط موارد المؤسسات في المملكة بسرعة، حيث تقود الشركات الصغيرة والمتوسطة النمو في قطاعات مثل المقاولات والتجارة والتصنيع."
                    : "The Kingdom's ERP market is evolving rapidly, with SMEs driving growth in sectors like contracting, trading, and manufacturing."
                  }
                </p>
                <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "بينما يظل SAP شائعًا بين المؤسسات الضخمة، فإن القدرة على تحمل تكاليف أودو والدعم العربي يجعله مناسبًا طبيعيًا لمعظم الشركات السعودية التي تسعى إلى القيمة والسرعة. يضمن شركاء التنفيذ المحليون مثل Accurates الامتثال الكامل للوائح ZATCA وضريبة القيمة المضافة السعودية مع تقديم تدريب ودعم مخصصين."
                    : "While SAP remains popular among mega enterprises, Odoo's affordability and Arabic support make it a natural fit for most Saudi businesses seeking value and speed. Local implementation partners such as Accurates ensure full compliance with ZATCA and Saudi VAT regulations while offering custom training and support."
                  }
                </p>
              </div>

              {/* Case Study Section */}
              <div id="case-study" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "دراسة حالة العميل: مقاولو مجلس التعاون الخليجي" : "Client Spotlight: GCC Contractors"}
                </h2>
                
                <div className="bg-gradient-to-r from-primary/5 to-primary/10 border-l-4 border-primary p-6 rounded-lg mb-6">
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? "القطاع:" : "Sector:"}
                      </p>
                      <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? "البناء / البنية التحتية" : "Construction / Infrastructure"}
                      </p>
                    </div>
                    <div>
                      <p className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? "النظام السابق:" : "Previous System:"}
                      </p>
                      <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>SAP Business One</p>
                    </div>
                  </div>
                  
                  <h3 className={`font-bold text-lg text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "التحديات:" : "Challenges:"}
                  </h3>
                  <ul className={`list-disc ${language === 'ar' ? 'pr-6' : 'pl-6'} space-y-2 text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    <li>{language === 'ar' ? "دورات قرار بطيئة ورؤية محدودة في الوقت الفعلي" : "Slow decision cycles and limited real-time visibility"}</li>
                    <li>{language === 'ar' ? "واجهات معقدة قللت من اعتماد المستخدم" : "Complex interfaces that reduced user adoption"}</li>
                    <li>{language === 'ar' ? "تكاليف ترخيص وصيانة عالية" : "High licensing and maintenance costs"}</li>
                  </ul>
                  
                  <h3 className={`font-bold text-lg text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "بعد الانتقال إلى أودو بواسطة Accurates:" : "After Migration to Odoo by Accurates:"}
                  </h3>
                  <ul className={`space-y-2 text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">⚡</span>
                      <span>{language === 'ar' ? "تحكم تشغيلي في الوقت الفعلي وإعداد تقارير أسرع" : "Real-time operational control and faster reporting"}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">📊</span>
                      <span>{language === 'ar' ? "تعزيز الكفاءة من خلال سير العمل الآلي" : "Efficiency boost through automated workflows"}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">💰</span>
                      <span>{language === 'ar' ? "انخفاض كبير في تكاليف الصيانة" : "Significant reduction in maintenance costs"}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">📈</span>
                      <span>{language === 'ar' ? "تجربة مستخدم مبسطة وتحسين قبول التدريب" : "Simplified user experience and better training uptake"}</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Comparison Table Section */}
              <div id="when-to-choose" className="mb-12 scroll-mt-20">
                <h2 className={`text-3xl font-black text-gray-900 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "6. متى تختار SAP ومتى تختار أودو" : "6. When to Choose SAP and When to Choose Odoo"}
                </h2>
                
                <div className="mb-8">
                  <img 
                    src={odooVsSapComparisonPath} 
                    alt={language === 'ar' ? "مقارنة SAP مقابل أودو" : "SAP vs. Odoo Comparison"}
                    className="w-full h-auto rounded-lg shadow-md"
                  />
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className={`border border-gray-300 p-3 font-bold ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                          {language === 'ar' ? "المعايير" : "Criteria"}
                        </th>
                        <th className={`border border-gray-300 p-3 font-bold ${language === 'ar' ? 'text-right' : 'text-left'}`}>SAP</th>
                        <th className={`border border-gray-300 p-3 font-bold ${language === 'ar' ? 'text-right' : 'text-left'}`}>Odoo</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "حجم الشركة" : "Company Size"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "المؤسسات الكبيرة / العمليات العالمية" : "Large Enterprise / Global Operations"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "الشركات الصغيرة والمتوسطة / السوق المتوسط / الشركات النامية" : "SMEs / Mid-Market / Growing Firms"}
                        </td>
                      </tr>
                      <tr>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "الميزانية" : "Budget"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "رسوم CapEx واستشارات عالية" : "High CapEx and Consulting Fees"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "نموذج اشتراك فعال من حيث التكلفة" : "Cost-effective subscription model"}
                        </td>
                      </tr>
                      <tr>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "سرعة التنفيذ" : "Implementation Speed"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "بطيء (6-18 شهرًا)" : "Slow (6–18 months)"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "سريع (أسابيع إلى أشهر)" : "Fast (weeks to months)"}
                        </td>
                      </tr>
                      <tr>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "الدعم المحلي السعودي" : "Local Saudi Support"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "توطين عربي محدود" : "Limited Arabic localisation"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "عربي قوي + امتثال ZATCA" : "Strong Arabic + ZATCA compliance"}
                        </td>
                      </tr>
                      <tr>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "التخصيص" : "Customisation"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "ملكية ومعقدة" : "Proprietary & complex"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "مفتوحة وصديقة للمطورين" : "Open & developer-friendly"}
                        </td>
                      </tr>
                      <tr>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "تكلفة الصيانة" : "Maintenance Cost"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "عالية" : "High"}
                        </td>
                        <td className={`border border-gray-300 p-3 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "معتدلة / منخفضة" : "Moderate / Low"}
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
                    ? "SAP هو حل هائل للشركات الكبيرة ذات احتياجات العمليات العميقة والعمليات العالمية. ومع ذلك، بالنسبة لمعظم الشركات السعودية التي تسعى إلى نشر أسرع وملكية ميسورة التكلفة وتوطين عربي، يوفر أودو توازنًا أفضل بين القوة والعملية."
                    : "SAP is a formidable solution for large corporates with deep process needs and global operations. However, for most Saudi companies seeking faster deployment, affordable ownership, and Arabic localisation, Odoo delivers better balance between power and practicality."
                  }
                </p>
                <div className={`bg-gradient-to-r from-primary/10 to-primary/5 border-l-4 border-primary p-6 rounded-lg ${language === 'ar' ? 'border-r-4 border-l-0' : ''}`}>
                  <p className={`text-gray-800 font-semibold mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "هل تفكر في الانتقال من SAP إلى أودو أو تنفيذ نظام ERP جديد؟ تواصل مع Accurates للحصول على استشارة مخصصة وخطة تنفيذ."
                      : "Considering migrating from SAP to Odoo or implementing a new ERP? Contact Accurates for a personalized consultation and implementation plan."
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
                          : "Learn the key steps to ensure a smooth and successful Odoo ERP implementation."
                        }
                      </p>
                      <span className="text-primary text-sm font-semibold">
                        {language === 'ar' ? "اقرأ المزيد ←" : "Read More →"}
                      </span>
                    </CardContent>
                  </Card>
                </Link>

                <Link href="/blog/odoo-contracting-complete-guide">
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h3 className="font-bold text-lg mb-2 line-clamp-2">
                        {language === 'ar'
                          ? "دليل شامل لأودو المقاولات وإدارة المشاريع"
                          : "Complete Guide to Odoo Contracting & Project Management"
                        }
                      </h3>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                        {language === 'ar'
                          ? "دليل شامل لأودو المقاولات مع لقطات شاشة حقيقية وحالات استخدام عملية."
                          : "Comprehensive guide to Odoo Contracting with real screenshots and use cases."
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

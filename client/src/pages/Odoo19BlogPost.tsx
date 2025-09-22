import { useState } from "react";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/contexts/LanguageContext";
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
  Smartphone,
  Zap,
  ShieldCheck,
  TrendingUp,
  Settings,
  FileText,
  Users,
  Globe
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export default function Odoo19BlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  const currentUrl = typeof window !== 'undefined' ? `https://accurates.com.sa${window.location.pathname}` : 'https://accurates.com.sa/blog/odoo-19-saudi-arabia';
  const blogTitle = language === 'ar' 
    ? "أودو 19 هنا: ما يجب أن تعرفه الشركات في المملكة العربية السعودية" 
    : "Odoo 19 is Here: What Businesses in Saudi Arabia Should Know";
  
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy link:', error);
      try {
        const textArea = document.createElement('textarea');
        textArea.value = currentUrl;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (fallbackError) {
        console.error('Fallback copy also failed:', fallbackError);
        alert('Unable to copy link. Please copy manually from the address bar.');
      }
    }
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
  
  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "أودو 19 هنا: ما يجب أن تعرفه الشركات في المملكة العربية السعودية"
          : "Odoo 19 is Here: What Businesses in Saudi Arabia Should Know"
        }
        description={language === 'ar'
          ? "اكتشف أحدث ميزات أودو 19 وما يعنيه للشركات في المملكة العربية السعودية. تحسينات في الامتثال لضريبة القيمة المضافة، تجربة المستخدم، والأدوات الجديدة المخصصة للصناعات."
          : "Discover the latest Odoo 19 features and what they mean for businesses in Saudi Arabia. Improvements in VAT compliance, user experience, and industry-specific tools."
        }
        keywords={language === 'ar'
          ? [
              "أودو 19",
              "أودو السعودية",
              "نظام إدارة الموارد المؤسسية",
              "ضريبة القيمة المضافة",
              "أودو KSA",
              "شريك أودو الرسمي",
              "أنظمة الإدارة الدقيقة",
              "تحديث أودو",
              "امتثال ضريبي",
              "إدارة الشركات"
            ]
          : [
              "Odoo 19", 
              "Odoo Saudi Arabia", 
              "ERP system KSA", 
              "VAT compliance", 
              "Odoo KSA", 
              "Official Odoo Partner", 
              "Accurate Management Systems", 
              "Odoo upgrade",
              "Tax compliance",
              "Business management",
              "Odoo Experience 2025",
              "Odoo latest version"
            ]
        }
        ogType="article"
        alternateLanguages={[
          {
            hrefLang: "en",
            href: "https://accurates.com.sa/blog/odoo-19-saudi-arabia"
          },
          {
            hrefLang: "ar",
            href: "https://accurates.com.sa/ar/blog/odoo-19-saudi-arabia"
          },
          {
            hrefLang: "x-default",
            href: "https://accurates.com.sa/blog/odoo-19-saudi-arabia"
          }
        ]}
      />
      
      {/* Article Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": language === 'ar' 
              ? "أودو 19 هنا: ما يجب أن تعرفه الشركات في المملكة العربية السعودية"
              : "Odoo 19 is Here: What Businesses in Saudi Arabia Should Know",
            "description": language === 'ar'
              ? "اكتشف أحدث ميزات أودو 19 وما يعنيه للشركات في المملكة العربية السعودية. تحسينات في الامتثال لضريبة القيمة المضافة، تجربة المستخدم، والأدوات الجديدة المخصصة للصناعات."
              : "Discover the latest Odoo 19 features and what they mean for businesses in Saudi Arabia. Improvements in VAT compliance, user experience, and industry-specific tools.",
            "image": "/attached_assets/odoo-19-saudi-arabia.jpg",
            "author": {
              "@type": "Person",
              "name": language === 'ar' ? "شيهاس سوباير كوتي" : "Shihas Subairkutty",
              "jobTitle": language === 'ar' 
                ? "خبير أودو التقني والوظيفي" 
                : "Odoo Techno-Functional Expert",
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
            "datePublished": "2025-09-21",
            "dateModified": "2025-09-21",
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": currentUrl
            }
          })
        }}
      />
      
      {/* Banner */}
      <section className="relative">
        <div className="w-full h-auto">
          <div className="w-full h-64 bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] flex items-center justify-center">
            <div className="text-center text-white">
              <h1 className="text-4xl font-black mb-2">Odoo 19</h1>
              <p className="text-xl opacity-90">
                {language === 'ar' ? 'الإصدار الجديد متوفر الآن' : 'Latest Version Now Available'}
              </p>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 absolute top-0 left-0 right-0 pt-4 z-10">
          <div className="max-w-6xl mx-auto">
            <Link href={language === 'ar' ? "/ar/blog" : "/blog"}>
              <Button variant="secondary" className="mb-4 rounded-full" size="sm">
                {language === 'ar' ? (
                  <>العودة إلى المدونة <ArrowLeft className="h-4 w-4 ml-2 rotate-180" /></>
                ) : (
                  <><ArrowLeft className="h-4 w-4 mr-2" /> Back to Blog</>
                )}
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
                {language === 'ar' ? 'إصدار جديد' : 'New Release'}
              </span>
              <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                <span>{language === 'ar' ? '21 سبتمبر 2025' : 'September 21, 2025'}</span>
              </div>
              <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                <span>{language === 'ar' ? '8 دقائق قراءة' : '8 min read'}</span>
              </div>
              <div className={`flex items-center ${language === 'ar' ? 'mr-auto' : 'ml-auto'}`}>
                <Popover open={shareOpen} onOpenChange={setShareOpen}>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="rounded-full" size="sm">
                      <Share2 className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} /> 
                      {language === 'ar' ? 'شارك' : 'Share'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-2" side="bottom" align="end">
                    <div className="grid gap-2">
                      <div className="flex items-center justify-between p-2">
                        <h4 className="font-semibold text-sm">
                          {language === 'ar' ? 'شارك هذا المقال' : 'Share this article'}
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
                            <path d="M17.6 6.31999C16.8669 5.58141 15.9943 4.99596 15.033 4.60351C14.0716 4.21106 13.0406 4.02053 12 4.03999C10.6089 4.03999 9.24248 4.38559 8.03279 5.04064C6.82311 5.69568 5.8086 6.63781 5.09912 7.77919C4.38965 8.92058 4.00843 10.2184 3.99232 11.5479C3.97621 12.8774 4.32582 14.1848 5.00001 15.34L4.00001 19.96L8.64001 19C9.73923 19.6408 10.9745 20.0133 12.24 20.0C14.0743 20.0289 15.8492 19.3418 17.2 18.08C18.5508 16.8181 19.3878 15.0768 19.5621 13.2243C19.7364 11.3718 19.2355 9.52079 18.1568 8.00192C17.0781 6.48304 15.4925 5.40958 13.7 5.00999" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </Button>
                      </div>
                      <div className="flex items-center rounded-md border p-2">
                        <input
                          className="w-full flex-1 bg-transparent text-sm outline-none"
                          type="text"
                          value={currentUrl}
                          readOnly
                        />
                        <Button onClick={handleCopyLink} variant="ghost" size="icon" className="h-6 w-6">
                          {copied ? <span className="text-xs text-green-600">Copied!</span> : <Copy className="h-3 w-3" />}
                        </Button>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            
            <h1 className={`text-4xl lg:text-5xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' 
                ? 'أودو 19 هنا: ما يجب أن تعرفه الشركات في المملكة العربية السعودية'
                : 'Odoo 19 is Here: What Businesses in Saudi Arabia Should Know'
              }
            </h1>
            
            <p className={`text-xl text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar'
                ? "أصدرت أودو أحدث إصداراتها، أودو 19، خلال فعالية Odoo Experience 2025 في بروكسل. يركز هذا الإصدار على جعل العمليات اليومية أبسط وأسرع وأكثر موثوقية."
                : "Odoo has released its newest version, Odoo 19, during the Odoo Experience 2025 event in Brussels. This release focuses on making daily operations simpler, faster, and more reliable."
              }
            </p>
            
            {/* Author Info */}
            <div className={`flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-gray-500" />
              </div>
              <div className={language === 'ar' ? 'text-right' : ''}>
                <h3 className="font-black text-lg">
                  {language === 'ar' ? 'شيهاس سوباير كوتي' : 'Shihas Subairkutty'}
                </h3>
                <p className="text-gray-600 text-sm mb-1">
                  {language === 'ar' 
                    ? 'خبير أودو التقني والوظيفي'
                    : 'Odoo Techno-Functional Expert'
                  }
                </p>
                <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <a href="https://www.linkedin.com/in/shihas-subairkutty-a86b2a7b/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href="mailto:info@accurates.com.sa" className="text-gray-600 hover:text-primary">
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
            
            <div className={`flex mb-6 ${language === 'ar' ? 'justify-end' : 'justify-start'}`}>
              <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-4 py-2 rounded-lg inline-flex items-center">
                <span className={`font-black ${language === 'ar' ? 'ml-1' : 'mr-1'}`}>
                  {language === 'ar' ? 'شريك أودو' : 'Official Odoo'}
                </span>
                <span className="font-black text-xl mx-1">
                  {language === 'ar' ? 'رسمي' : 'Partner'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Blog Content */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className={`max-w-5xl mx-auto prose prose-lg prose-h2:mt-8 prose-h2:mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
            
            <div className="mb-8">
              <p className="text-lg text-gray-700 leading-relaxed">
                {language === 'ar'
                  ? "كشريك أودو رسمي، أنظمة الإدارة الدقيقة هنا لتوضيح ما يعنيه هذا التحديث لعملك وكيف يمكن أن يساعدك في إدارة العمل بشكل أكثر فعالية."
                  : "As an official Odoo partner, Accurates is here to explain what this upgrade means for your business and how it can help you manage work more effectively."
                }
              </p>
            </div>

            <h2 className="font-black text-[#000000]">
              {language === 'ar' ? 'لماذا أودو 19 مهم للشركات السعودية' : 'Why Odoo 19 Matters for Saudi Companies'}
            </h2>
            
            <div className="mb-8">
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>
                    {language === 'ar' 
                      ? 'امتثال أفضل لضريبة القيمة المضافة وضريبة الإنتاج وغيرها من اللوائح السعودية'
                      : 'Better compliance with VAT, excise tax, and other Saudi regulations'
                    }
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>
                    {language === 'ar' 
                      ? 'تجربة مستخدم أكثر سلاسة مع نماذج وتنقل أسرع'
                      : 'Smoother user experience with faster forms and navigation'
                    }
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>
                    {language === 'ar' 
                      ? 'وصول محسن للهاتف المحمول للفرق التي تعمل أثناء التنقل'
                      : 'Improved mobile access for teams working on the go'
                    }
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>
                    {language === 'ar' 
                      ? 'المزيد من الأدوات الجاهزة للاستخدام للصناعات مثل التجزئة والتصنيع والخدمات'
                      : 'More ready-made tools for industries like retail, manufacturing, and services'
                    }
                  </span>
                </li>
              </ul>
            </div>

            <h2 className="font-black text-[#000000]">
              {language === 'ar' ? 'النقاط البارزة الرئيسية في أودو 19' : 'Key Highlights in Odoo 19'}
            </h2>
            
            <div className="mb-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                {language === 'ar'
                  ? "مع الذكاء الاصطناعي في متناول يدك، وعملية تسعير جديدة تماماً لكسب العملاء في دقائق، ومنشئ تقارير المراجعة القوي، وإعدادات نقاط البيع المسبقة، وتصاميم مواقع ويب جديدة، وتحسين SEO، وإدارة مشتريات أكثر سلاسة، وعشرات من خيارات الجداول الجديدة، و100 صناعة جديدة، وحتى تطبيق جديد تماماً... أودو 19 يأخذ الأمور إلى المستوى التالي."
                  : "With AI at your fingertips, a brand-new quoting process to win clients in minutes, a powerful audit report creator, POS presets, fresh website designs, better SEO, smoother purchase management, dozens of new spreadsheet options, 100 new industries, and even a brand-new app... Odoo 19 takes things to the next level."
                }
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Smartphone className="w-5 h-5 text-blue-600" />
                    </div>
                    <h3 className="font-black text-lg">
                      {language === 'ar' ? 'أسهل في الاستخدام' : 'Easier to Use'}
                    </h3>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• {language === 'ar' ? 'إكمال العناوين التلقائي' : 'Address autocomplete'}</li>
                    <li>• {language === 'ar' ? 'لوحات كانبان السحب والإفلات' : 'Drag-and-drop Kanban boards'}</li>
                    <li>• {language === 'ar' ? 'تغيير حجم الأعمدة السريع في عرض القائمة' : 'Quick column resizing in list views'}</li>
                    <li>• {language === 'ar' ? 'اسحب للتحديث على الهاتف المحمول' : 'Pull-to-refresh on mobile'}</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                    </div>
                    <h3 className="font-black text-lg">
                      {language === 'ar' ? 'المبيعات ونقاط البيع والمخزون' : 'Sales, POS and Inventory'}
                    </h3>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• {language === 'ar' ? 'الوضع المظلم لنقاط البيع' : 'Dark mode for POS'}</li>
                    <li>• {language === 'ar' ? 'مؤشرات توفر المخزون أكثر وضوحاً' : 'Clearer stock availability indicators'}</li>
                    <li>• {language === 'ar' ? 'أرقام دفعة وتسلسل مخصصة' : 'Custom lot and serial numbers'}</li>
                    <li>• {language === 'ar' ? 'تعبئة موحدة ووحدة قياس' : 'Unified packaging and UoM'}</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-purple-600" />
                    </div>
                    <h3 className="font-black text-lg">
                      {language === 'ar' ? 'المحاسبة والمالية' : 'Accounting and Finance'}
                    </h3>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• {language === 'ar' ? 'تسوية مصرفية أسرع' : 'Faster bank reconciliation'}</li>
                    <li>• {language === 'ar' ? 'تدفقات فواتير وتقارير أكثر وضوحاً' : 'Clearer invoice and reporting flows'}</li>
                    <li>• {language === 'ar' ? 'المزيد من قوالب التصدير' : 'More export templates'}</li>
                    <li>• {language === 'ar' ? 'دعم ضريبة الإنتاج' : 'Support for excise tax'}</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Settings className="w-5 h-5 text-orange-600" />
                    </div>
                    <h3 className="font-black text-lg">
                      {language === 'ar' ? 'أدوات خاصة بالصناعة' : 'Industry-Specific Tools'}
                    </h3>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• {language === 'ar' ? 'إدارة العضوية والضمان' : 'Membership and warranty management'}</li>
                    <li>• {language === 'ar' ? 'إعدادات مُعدة مسبقاً للتشغيل السريع' : 'Pre-configured setups for faster go-live'}</li>
                    <li>• {language === 'ar' ? 'أدوات جديدة لمنتجات الإنتاج' : 'New tools for excise products'}</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <h2 className="font-black text-[#000000]">
              {language === 'ar' ? 'ميزات الذكاء الاصطناعي الجديدة' : 'New AI-Powered Features'}
            </h2>
            
            <div className="mb-8">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-blue-600" />
                      </div>
                      <h3 className="font-black text-lg">
                        {language === 'ar' ? 'إدارة العملاء المحتملين بالذكاء الاصطناعي' : 'AI-Powered Lead Management'}
                      </h3>
                    </div>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• {language === 'ar' ? 'مسح بطاقات العمل لإنشاء عملاء محتملين تلقائياً' : 'Scan business cards to create leads automatically'}</li>
                      <li>• {language === 'ar' ? 'حاسبة الاحتمالية لتحسين فرص الإغلاق' : 'Probability calculator to boost closing chances'}</li>
                      <li>• {language === 'ar' ? 'تلخيص المحادثات السابقة بالذكاء الاصطناعي' : 'AI summarizes past conversations'}</li>
                      <li>• {language === 'ar' ? 'مساعدة في صياغة الردود المثالية' : 'Help crafting perfect replies'}</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-green-600" />
                      </div>
                      <h3 className="font-black text-lg">
                        {language === 'ar' ? 'إدارة المستندات الذكية' : 'Smart Document Management'}
                      </h3>
                    </div>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• {language === 'ar' ? 'فرز المستندات تلقائياً بالذكاء الاصطناعي' : 'AI automatically sorts documents'}</li>
                      <li>• {language === 'ar' ? 'تحويل الفواتير المرسلة بالبريد إلى PDF فوراً' : 'Email invoices instantly converted to PDFs'}</li>
                      <li>• {language === 'ar' ? 'معاينة أي نوع ملف مباشرة في أودو' : 'Preview any file type directly in Odoo'}</li>
                      <li>• {language === 'ar' ? 'تعيين الأشخاص المناسبين تلقائياً' : 'Automatically assign right people'}</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>

            <h2 className="font-black text-[#000000]">
              {language === 'ar' ? 'منشئ عروض الأسعار الجديد' : 'New Quote Creator'}
            </h2>
            
            <div className="mb-8">
              <div className="p-6 bg-blue-50 rounded-lg border border-blue-200 mb-6">
                <h3 className="font-black text-lg mb-4 text-blue-800">
                  {language === 'ar' ? 'اربح العملاء في دقائق' : 'Win Clients in Minutes'}
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>
                      {language === 'ar' 
                        ? 'تنظيم المقترحات في أقسام وأقسام فرعية'
                        : 'Organize proposals into sections and subsections'
                      }
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>
                      {language === 'ar' 
                        ? 'إخفاء التفاصيل غير الضرورية'
                        : 'Hide unnecessary details'
                      }
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>
                      {language === 'ar' 
                        ? 'حساب تكاليف الشحن تلقائياً'
                        : 'Automatically calculate shipping costs'
                      }
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>
                      {language === 'ar' 
                        ? 'تأكيد العملاء الفوري عبر البوابة مع دفعات مقدمة عبر الإنترنت'
                        : 'Clients confirm instantly through portal with online down payments'
                      }
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <h2 className="font-black text-[#000000]">
              {language === 'ar' ? 'ميزات جديدة للصناعات المختلفة' : 'New Industry-Specific Features'}
            </h2>
            
            <div className="mb-8">
              <div className="p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border mb-6">
                <h3 className="font-black text-lg mb-4">
                  {language === 'ar' ? 'أكثر من 100 وحدة خاصة بالصناعة' : 'Over 100 Industry-Specific Modules'}
                </h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-white rounded-lg">
                    <h4 className="font-semibold mb-2">
                      {language === 'ar' ? 'المطاعم وتجارة التجزئة' : 'Restaurants & Retail'}
                    </h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• {language === 'ar' ? 'إعدادات نقاط البيع المسبقة' : 'POS presets'}</li>
                      <li>• {language === 'ar' ? 'قوائم QR للهواتف المحمولة' : 'QR mobile menus'}</li>
                      <li>• {language === 'ar' ? 'إدارة الدورات التدريبية' : 'Course management'}</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-white rounded-lg">
                    <h4 className="font-semibold mb-2">
                      {language === 'ar' ? 'العقارات والخدمات' : 'Real Estate & Services'}
                    </h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• {language === 'ar' ? 'إدارة وكالات العقارات' : 'Real estate agency management'}</li>
                      <li>• {language === 'ar' ? 'أندية اللياقة البدنية' : 'Fitness clubs'}</li>
                      <li>• {language === 'ar' ? 'متاجر الألعاب' : 'Toy shops'}</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-white rounded-lg">
                    <h4 className="font-semibold mb-2">
                      {language === 'ar' ? 'البيئة والامتثال' : 'Environment & Compliance'}
                    </h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• {language === 'ar' ? 'تطبيق ESG الجديد' : 'New ESG app'}</li>
                      <li>• {language === 'ar' ? 'تتبع البصمة الكربونية' : 'Carbon footprint tracking'}</li>
                      <li>• {language === 'ar' ? 'الامتثال للوائح الاتحاد الأوروبي' : 'EU regulation compliance'}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <h2 className="font-black text-[#000000]">
              {language === 'ar' ? 'تطبيق ESG الجديد: تتبع البصمة الكربونية' : 'New ESG App: Carbon Footprint Tracking'}
            </h2>
            
            <Alert className="mb-8 border-green-200 bg-green-50">
              <AlertDescription className={`text-base ${language === 'ar' ? 'text-right' : ''}`}>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-black text-lg mb-2 text-green-800">
                      {language === 'ar' ? 'الاستعداد للوائح البصمة الكربونية الجديدة' : 'Get Ready for New Carbon Footprint Regulations'}
                    </h3>
                    <p className="mb-3">
                      {language === 'ar' 
                        ? 'تطبيق ESG الجديد يساعدك على تتبع والإبلاغ عن البصمة الكربونية لشركتك في الوقت الفعلي، باستخدام قواعد البيانات الدولية.'
                        : 'The brand-new ESG app lets you track and report your company\'s carbon footprint in real time, using international databases.'
                      }
                    </p>
                    <p className="text-sm font-semibold">
                      {language === 'ar' 
                        ? 'مهم بشكل خاص للشركات السعودية التي تتطلع للتوسع دولياً أو العمل مع شركاء أوروبيين.'
                        : 'Especially important for Saudi companies looking to expand internationally or work with European partners.'
                      }
                    </p>
                  </div>
                </div>
              </AlertDescription>
            </Alert>

            <h2 className="font-black text-[#000000]">
              {language === 'ar' ? 'ميزات الاتصالات المحسنة' : 'Enhanced Communication Features'}
            </h2>
            
            <div className="mb-8">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Settings className="w-5 h-5 text-purple-600" />
                      </div>
                      <h3 className="font-black text-lg">
                        {language === 'ar' ? 'واجهة VOIP الجديدة' : 'New VOIP Interface'}
                      </h3>
                    </div>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• {language === 'ar' ? 'إدارة المكالمات بوضوح أكبر' : 'Clearer call management'}</li>
                      <li>• {language === 'ar' ? 'ميزات التحويل والانتظار والتسجيل' : 'Transfer, hold, and recording features'}</li>
                      <li>• {language === 'ar' ? 'نسخ الصوت في الوقت الفعلي' : 'Real-time voice transcription'}</li>
                      <li>• {language === 'ar' ? 'ترجمة وتلخيص المكالمات بالذكاء الاصطناعي' : 'AI call translation and summarization'}</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-orange-600" />
                      </div>
                      <h3 className="font-black text-lg">
                        {language === 'ar' ? 'واجهة التوقيع الجديدة' : 'New Signing Interface'}
                      </h3>
                    </div>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• {language === 'ar' ? 'إضافة موقعين متعددين بسهولة' : 'Easily add multiple signers'}</li>
                      <li>• {language === 'ar' ? 'نسخ الحقول بنقرة واحدة' : 'Copy fields with one click'}</li>
                      <li>• {language === 'ar' ? 'إرسال كل شيء في مغلف واحد' : 'Send everything in one envelope'}</li>
                      <li>• {language === 'ar' ? 'مراجعة وتوقيع متعدد العقود دفعة واحدة' : 'Review and sign multiple contracts at once'}</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>

            <h2 className="font-black text-[#000000]">
              {language === 'ar' ? 'تحسينات التجارة الإلكترونية والموقع الإلكتروني' : 'eCommerce and Website Enhancements'}
            </h2>
            
            <div className="mb-8">
              <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border mb-6">
                <h3 className="font-black text-lg mb-4 text-purple-800">
                  {language === 'ar' ? 'تصميمات جديدة للمتاجر الإلكترونية' : 'Fresh Online Store Designs'}
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3 text-purple-700">
                      {language === 'ar' ? 'قوالب محدثة' : 'Updated Templates'}
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• {language === 'ar' ? 'قوالب جديدة للكتالوجات' : 'New catalog templates'}</li>
                      <li>• {language === 'ar' ? 'صفحات منتجات محسنة' : 'Enhanced product pages'}</li>
                      <li>• {language === 'ar' ? 'عروض متجر محدثة' : 'Updated shop views'}</li>
                      <li>• {language === 'ar' ? 'تصميمات تبدو احترافية من اليوم الأول' : 'Professional designs from day one'}</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 text-purple-700">
                      {language === 'ar' ? 'ميزات متقدمة للعملاء' : 'Advanced Customer Features'}
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• {language === 'ar' ? 'معاينة خصائص المنتج من الكتالوج' : 'Preview product attributes from catalog'}</li>
                      <li>• {language === 'ar' ? 'صور المتغيرات للوضوح الإضافي' : 'Variant images for extra clarity'}</li>
                      <li>• {language === 'ar' ? 'تكامل Google Merchant Center' : 'Google Merchant Center integration'}</li>
                      <li>• {language === 'ar' ? 'اكتشاف المنتجات عبر Google' : 'Product discovery through Google'}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <h2 className="font-black text-[#000000]">
              {language === 'ar' ? 'تحسينات نقاط البيع للمطاعم والتجزئة' : 'POS Improvements for Restaurants & Retail'}
            </h2>
            
            <div className="mb-8">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="p-6 bg-yellow-50 rounded-lg border border-yellow-200">
                  <h3 className="font-black text-lg mb-4 text-yellow-800">
                    {language === 'ar' ? 'ميزات المطاعم' : 'Restaurant Features'}
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">
                        {language === 'ar' 
                          ? 'خيارات جاهزة: تناول في المكان، تيك أواي، أو توصيل'
                          : 'Ready-made options: dine-in, takeout, or delivery'
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">
                        {language === 'ar' 
                          ? 'إرسال الدورات إلى المطبخ بالترتيب الصحيح'
                          : 'Send courses to kitchen in the right order'
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">
                        {language === 'ar' 
                          ? 'طلاب يعملون بحقوق وصول محدودة'
                          : 'Students work with limited access rights'
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">
                        {language === 'ar' 
                          ? 'العملاء يضعون الطلبات من رموز QR المجانية'
                          : 'Customers place orders from free QR codes'
                        }
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                  <h3 className="font-black text-lg mb-4 text-blue-800">
                    {language === 'ar' ? 'ميزات التجزئة' : 'Retail Features'}
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">
                        {language === 'ar' 
                          ? 'إعدادات نقاط البيع توفر الوقت'
                          : 'POS presets save time'
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">
                        {language === 'ar' 
                          ? 'تكوينات جاهزة للاستخدام'
                          : 'Ready-made configurations'
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">
                        {language === 'ar' 
                          ? 'إعداد كل شيء بنقرة واحدة'
                          : 'Set up everything with one click'
                        }
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">
                        {language === 'ar' 
                          ? 'قوائم هاتف محمول تفتح من رموز QR'
                          : 'Mobile menus open from QR codes'
                        }
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <h2 className="font-black text-[#000000]">
              {language === 'ar' ? 'منشئ تقارير المراجعة المخصصة' : 'Customized Audit Report Creator'}
            </h2>
            
            <div className="mb-8">
              <div className="p-6 bg-green-50 rounded-lg border border-green-200 mb-6">
                <h3 className="font-black text-lg mb-4 text-green-800">
                  {language === 'ar' ? 'تقديم التقارير السنوية أصبح أسرع' : 'Annual Report Submission Made Faster'}
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">
                      {language === 'ar' ? 'ميزات التقارير' : 'Report Features'}
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• {language === 'ar' ? 'نصوص قانونية جاهزة' : 'Pre-made legal texts'}</li>
                      <li>• {language === 'ar' ? 'حقول ديناميكية' : 'Dynamic fields'}</li>
                      <li>• {language === 'ar' ? 'قوالب المرفقات' : 'Annex templates'}</li>
                      <li>• {language === 'ar' ? 'إعداد تقارير مخصصة في وقت قصير' : 'Prepare custom reports quickly'}</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">
                      {language === 'ar' ? 'ميزات الضرائب' : 'Tax Features'}
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• {language === 'ar' ? 'نظرة عامة واضحة على المبالغ القابلة للخصم' : 'Clear overview of deductible amounts'}</li>
                      <li>• {language === 'ar' ? 'قسم مخصص للضرائب غير القابلة للخصم' : 'Dedicated section for non-deductible taxes'}</li>
                      <li>• {language === 'ar' ? 'إجماليات مقسمة تلقائياً' : 'Automatically broken down totals'}</li>
                      <li>• {language === 'ar' ? 'مواضع مالية أسهل في التكوين' : 'Easier fiscal position configuration'}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <h2 className="font-black text-[#000000]">
              {language === 'ar' ? 'إدارة المشاريع المحسنة' : 'Enhanced Project Management'}
            </h2>
            
            <div className="mb-8">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="p-6 bg-purple-50 rounded-lg border border-purple-200">
                  <h3 className="font-black text-lg mb-3 text-purple-800">
                    {language === 'ar' ? 'قوالب المشاريع' : 'Project Templates'}
                  </h3>
                  <p className="text-gray-700 mb-3">
                    {language === 'ar' 
                      ? 'قوالب المشاريع تملأ مسبقاً المراحل والمهام والمعينين، لذا يستغرق الإعداد ثوانٍ.'
                      : 'Project templates now pre-fill stages, tasks, and assignees, so setup takes seconds.'
                    }
                  </p>
                  <p className="text-gray-700">
                    {language === 'ar' 
                      ? 'تحتاج لنقل الأشياء؟ فقط اسحب وأفلت في عرض التقويم.'
                      : 'Need to move things around? Just drag and drop in the calendar view.'
                    }
                  </p>
                </div>

                <div className="p-6 bg-orange-50 rounded-lg border border-orange-200">
                  <h3 className="font-black text-lg mb-3 text-orange-800">
                    {language === 'ar' ? 'أتمتة الذكاء الاصطناعي' : 'AI Automations'}
                  </h3>
                  <p className="text-gray-700 mb-3">
                    {language === 'ar' 
                      ? 'مع أتمتة الذكاء الاصطناعي، تختفي الأشياء المتكررة.'
                      : 'With AI automations, the repetitive stuff disappears.'
                    }
                  </p>
                  <p className="text-gray-700">
                    {language === 'ar' 
                      ? 'التعيينات والتوجيه وسير العمل: أودو يهتم بذلك.'
                      : 'Assignments, routing, workflows: Odoo takes care of it.'
                    }
                  </p>
                </div>
              </div>
            </div>

            <h2 className="font-black text-[#000000]">
              {language === 'ar' ? 'أودو 18 مقابل أودو 19 - ما الذي تغير؟' : 'Odoo 18 vs Odoo 19 – What\'s Changed?'}
            </h2>
            
            <div className="overflow-x-auto mb-8">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-300 p-3 text-left font-black">
                      {language === 'ar' ? 'منطقة الميزة' : 'Feature Area'}
                    </th>
                    <th className="border border-gray-300 p-3 text-left font-black">
                      {language === 'ar' ? 'أودو 18' : 'Odoo 18'}
                    </th>
                    <th className="border border-gray-300 p-3 text-left font-black">
                      {language === 'ar' ? 'أودو 19' : 'Odoo 19'}
                    </th>
                    <th className="border border-gray-300 p-3 text-left font-black">
                      {language === 'ar' ? 'الفائدة' : 'Benefit'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 p-3 font-semibold">
                      {language === 'ar' ? 'واجهة المستخدم' : 'User Interface'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'عروض قياسية' : 'Standard views'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'السحب والإفلات، اسحب للتحديث' : 'Drag-and-drop, pull-to-refresh'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'أسهل في إدارة السجلات' : 'Easier to manage records'}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 p-3 font-semibold">
                      {language === 'ar' ? 'إدخال العنوان' : 'Address Entry'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'إدخال يدوي' : 'Manual input'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'إكمال تلقائي مع Google Places' : 'Autocomplete with Google Places'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'أخطاء أقل' : 'Fewer errors'}
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-3 font-semibold">
                      {language === 'ar' ? 'نقاط البيع' : 'POS'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'الوضع الفاتح' : 'Light mode'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'خيار الوضع المظلم' : 'Dark mode option'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'تجربة دفع أفضل' : 'Better checkout experience'}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 p-3 font-semibold">
                      {language === 'ar' ? 'المحاسبة' : 'Accounting'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'دعم ضريبة القيمة المضافة' : 'VAT support'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'تسوية أسرع، دعم ضريبة الإنتاج، منشئ تقارير المراجعة' : 'Faster reconciliation, excise tax support, audit report creator'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'امتثال أقوى وتقارير أسرع' : 'Stronger compliance and faster reporting'}
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-3 font-semibold">
                      {language === 'ar' ? 'الذكاء الاصطناعي' : 'Artificial Intelligence'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'ميزات ذكية محدودة' : 'Limited smart features'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'مسح بطاقات العمل، تلخيص المحادثات، فرز المستندات، صياغة الردود' : 'Business card scanning, conversation summaries, document sorting, reply crafting'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'أتمتة المهام وتوفير الوقت' : 'Task automation and time savings'}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 p-3 font-semibold">
                      {language === 'ar' ? 'منشئ عروض الأسعار' : 'Quote Creator'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'عروض أسعار أساسية' : 'Basic quotations'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'أقسام وأقسام فرعية، حساب الشحن التلقائي، تأكيد فوري' : 'Sections & subsections, automatic shipping calculation, instant confirmation'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'كسب العملاء في دقائق' : 'Win clients in minutes'}
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-3 font-semibold">
                      {language === 'ar' ? 'التجارة الإلكترونية' : 'eCommerce'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'قوالب أساسية' : 'Basic templates'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'قوالب جديدة، معاينة المنتجات، تكامل Google Merchant، ترجمة بالذكاء الاصطناعي' : 'New templates, product preview, Google Merchant integration, AI translation'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'متاجر أكثر احترافية وعالمية' : 'More professional and global stores'}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 p-3 font-semibold">
                      {language === 'ar' ? 'الاتصالات' : 'Communications'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'مكالمات أساسية' : 'Basic calls'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'واجهة VOIP جديدة، تسجيل المكالمات، نسخ الصوت، ترجمة فورية' : 'New VOIP interface, call recording, voice transcription, real-time translation'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'اتصالات أكثر ذكاءً وشمولية' : 'Smarter and more comprehensive communications'}
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-3 font-semibold">
                      {language === 'ar' ? 'إدارة المستندات' : 'Document Management'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'تخزين أساسي' : 'Basic storage'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'فرز ذكي بالذكاء الاصطناعي، تحويل PDF تلقائي، معاينة أي نوع ملف' : 'AI smart sorting, automatic PDF conversion, preview any file type'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'تنظيم تلقائي وكفاءة أكبر' : 'Automatic organization and greater efficiency'}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 p-3 font-semibold">
                      {language === 'ar' ? 'إدارة المشاريع' : 'Project Management'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'إعداد يدوي' : 'Manual setup'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'قوالب جاهزة، سحب وإفلات في التقويم، أتمتة ذكية' : 'Ready templates, calendar drag-and-drop, smart automation'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'إعداد في ثوانٍ وأتمتة المهام' : 'Setup in seconds and task automation'}
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-3 font-semibold">
                      {language === 'ar' ? 'واجهة التوقيع' : 'Signing Interface'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'توقيع أساسي' : 'Basic signing'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'موقعين متعددين، نسخ الحقول، مغلف واحد، مراجعة مجمعة' : 'Multiple signers, field copying, single envelope, batch review'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'إغلاق الصفقات أسرع' : 'Faster deal closing'}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 p-3 font-semibold">
                      {language === 'ar' ? 'الامتثال البيئي' : 'Environmental Compliance'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'غير متوفر' : 'Not available'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'تطبيق ESG جديد، تتبع البصمة الكربونية، امتثال الاتحاد الأوروبي' : 'New ESG app, carbon footprint tracking, EU compliance'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'الاستعداد للوائح الجديدة' : 'Preparation for new regulations'}
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-3 font-semibold">
                      {language === 'ar' ? 'الوحدات الصناعية' : 'Industry Modules'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'وحدات محدودة' : 'Limited modules'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'أكثر من 100 وحدة جديدة للمطاعم والعقارات وأندية اللياقة وغيرها' : '100+ new modules for restaurants, real estate, fitness clubs, and more'}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {language === 'ar' ? 'حلول مخصصة لكل صناعة' : 'Tailored solutions for every industry'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="font-black text-[#000000]">
              {language === 'ar' ? 'أشياء يجب مراعاتها قبل الترقية' : 'Things to Consider Before Upgrading'}
            </h2>
            
            <Alert className="mb-8 border-orange-200 bg-orange-50">
              <AlertDescription className={`text-base ${language === 'ar' ? 'text-right' : ''}`}>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      {language === 'ar' 
                        ? 'تحقق من توافق الوحدات المخصصة'
                        : 'Check compatibility of custom modules'
                      }
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      {language === 'ar' 
                        ? 'اختبر الترحيل في بيئة التدريج'
                        : 'Test migration in a staging environment'
                      }
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      {language === 'ar' 
                        ? 'احتفظ بنسخة احتياطية من البيانات قبل الترحيل'
                        : 'Back up data before migrating'
                      }
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      {language === 'ar' 
                        ? 'درب المستخدمين على الميزات الجديدة'
                        : 'Train users on new features'
                      }
                    </span>
                  </li>
                </ul>
              </AlertDescription>
            </Alert>

            <h2 className="font-black text-[#000000]">
              {language === 'ar' ? 'تحسينات الأداء والموثوقية' : 'Performance and Reliability Improvements'}
            </h2>
            
            <div className="mb-8">
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                        <Zap className="w-5 h-5 text-red-600" />
                      </div>
                      <h3 className="font-black text-lg">
                        {language === 'ar' ? 'بيانات مخزنة مؤقتاً' : 'Cached Data'}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600">
                      {language === 'ar' 
                        ? 'البيانات المجلبة أثناء التصفح تُخزن في ذاكرة التخزين المؤقت للتحميل الأسرع في الزيارات اللاحقة'
                        : 'Data fetched during browsing is stored in cache for faster loading on subsequent visits'
                      }
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Globe className="w-5 h-5 text-green-600" />
                      </div>
                      <h3 className="font-black text-lg">
                        {language === 'ar' ? 'إكمال العناوين التلقائي' : 'Address Autocomplete'}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600">
                      {language === 'ar' 
                        ? 'فحص وملء العناوين باستخدام Google Places API للدقة الأعلى'
                        : 'Check and fill addresses using Google Places API for greater accuracy'
                      }
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Smartphone className="w-5 h-5 text-blue-600" />
                      </div>
                      <h3 className="font-black text-lg">
                        {language === 'ar' ? 'تحسينات الهاتف المحمول' : 'Mobile Enhancements'}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600">
                      {language === 'ar' 
                        ? 'تطبيق PWA محسن مع ميزة السحب للتحديث وتحديد جميع السجلات'
                        : 'Enhanced PWA with pull-to-refresh and select all records functionality'
                      }
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            <h2 className="font-black text-[#000000]">
              {language === 'ar' ? 'تحسينات مستندات العملاء' : 'Customer Document Enhancements'}
            </h2>
            
            <div className="mb-8">
              <div className="p-6 bg-indigo-50 rounded-lg border border-indigo-200 mb-6">
                <h3 className="font-black text-lg mb-4 text-indigo-800">
                  {language === 'ar' ? 'أقسام وأقسام فرعية جديدة' : 'New Sections and Sub-sections'}
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">
                      {language === 'ar' ? 'ميزات التنظيم' : 'Organization Features'}
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• {language === 'ar' ? 'إعادة تنظيم الأقسام بسهولة' : 'Easily reorganize sections'}</li>
                      <li>• {language === 'ar' ? 'حذف أو تكرار الأقسام' : 'Delete or duplicate sections'}</li>
                      <li>• {language === 'ar' ? 'إخفاء الأسعار والضرائب' : 'Hide prices and taxes'}</li>
                      <li>• {language === 'ar' ? 'إخفاء محتوى القسم بالكامل' : 'Completely hide section content'}</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">
                      {language === 'ar' ? 'المستندات المدعومة' : 'Supported Documents'}
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• {language === 'ar' ? 'عروض الأسعار' : 'Quotations'}</li>
                      <li>• {language === 'ar' ? 'أوامر البيع' : 'Sale orders'}</li>
                      <li>• {language === 'ar' ? 'الفواتير' : 'Invoices'}</li>
                      <li>• {language === 'ar' ? 'جميع مستندات العملاء' : 'All customer documents'}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <h2 className="font-black text-[#000000]">
              {language === 'ar' ? 'حزم صناعية جديدة' : 'New Industry Packages'}
            </h2>
            
            <div className="mb-8">
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="p-6 bg-yellow-50 rounded-lg border border-yellow-200">
                  <h3 className="font-black text-lg mb-3 text-yellow-800">
                    {language === 'ar' ? 'شركات المحاسبة' : 'Accounting Firms'}
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• {language === 'ar' ? 'إدارة العملاء المحتملين' : 'Prospective client management'}</li>
                    <li>• {language === 'ar' ? 'إدارة المستندات' : 'Document management'}</li>
                    <li>• {language === 'ar' ? 'حسابات العملاء' : 'Client accounts'}</li>
                    <li>• {language === 'ar' ? 'نظام الفوترة' : 'Billing system'}</li>
                  </ul>
                </div>

                <div className="p-6 bg-pink-50 rounded-lg border border-pink-200">
                  <h3 className="font-black text-lg mb-3 text-pink-800">
                    {language === 'ar' ? 'المخابز' : 'Bakeries'}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    {language === 'ar' 
                      ? 'حزمة صناعية جديدة للمخابز التي تقدم مجموعة متنوعة من المخبوزات'
                      : 'New industry package for bakeries offering a variety of baked goods'
                    }
                  </p>
                  <p className="text-xs text-gray-500">
                    {language === 'ar' ? 'متوفر من أودو 18.0' : 'Available from Odoo 18.0'}
                  </p>
                </div>

                <div className="p-6 bg-green-50 rounded-lg border border-green-200">
                  <h3 className="font-black text-lg mb-3 text-green-800">
                    {language === 'ar' ? 'موزعو المشروبات' : 'Beverage Distributors'}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {language === 'ar' 
                      ? 'حلول مخصصة لشركات توزيع المشروبات وإدارة سلسلة التوريد'
                      : 'Specialized solutions for beverage distribution companies and supply chain management'
                    }
                  </p>
                </div>
              </div>
            </div>

            <h2 className="font-black text-[#000000]">
              {language === 'ar' ? 'تحسينات تقنية متقدمة' : 'Advanced Technical Improvements'}
            </h2>
            
            <div className="mb-8">
              <div className="p-6 bg-gray-50 rounded-lg border mb-6">
                <h3 className="font-black text-lg mb-4">
                  {language === 'ar' ? 'تحسينات الواجهة والاستخدام' : 'Interface and Usability Improvements'}
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">
                      {language === 'ar' ? 'تحسينات عرض Gantt' : 'Gantt View Improvements'}
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• {language === 'ar' ? 'تراجع عن التغييرات عند إعادة الجدولة' : 'Undo changes when rescheduling'}</li>
                      <li>• {language === 'ar' ? 'تكبير ذكي على أساس المقياس' : 'Smart zoom based on scale'}</li>
                      <li>• {language === 'ar' ? 'تواريخ البداية والنهاية المرئية أثناء السحب والإفلات' : 'Visible start and end dates during drag-and-drop'}</li>
                      <li>• {language === 'ar' ? 'طي الساعات خارج العمل لتوسيع المساحة القابلة للاستخدام' : 'Fold off-hours to maximize usable space'}</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">
                      {language === 'ar' ? 'تحسينات عرض القائمة' : 'List View Improvements'}
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• {language === 'ar' ? 'سحب وإفلات السجلات بين المجموعات' : 'Drag and drop records between groups'}</li>
                      <li>• {language === 'ar' ? 'النقر المزدوج لإعادة حساب عرض الأعمدة' : 'Double-click to recompute column width'}</li>
                      <li>• {language === 'ar' ? 'تحديد جميع السجلات على الأجهزة المحمولة' : 'Select all records on mobile devices'}</li>
                      <li>• {language === 'ar' ? 'تحرير مجمع للحقول الرقمية' : 'Incremental mass edit for numeric fields'}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <h2 className="font-black text-[#000000]">
              {language === 'ar' ? 'كيف يمكن لـ Accurates المساعدة' : 'How Accurates Can Help'}
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center gap-3 mb-3">
                  <ShieldCheck className="w-6 h-6 text-blue-600" />
                  <h3 className="font-black text-lg">
                    {language === 'ar' ? 'تقييم' : 'Assessment'}
                  </h3>
                </div>
                <p className="text-gray-700">
                  {language === 'ar' 
                    ? 'مراجعة ما إذا كان أودو 19 مناسب لعملك الآن'
                    : 'Review if Odoo 19 is right for your business now'
                  }
                </p>
              </div>

              <div className="p-6 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-3 mb-3">
                  <Zap className="w-6 h-6 text-green-600" />
                  <h3 className="font-black text-lg">
                    {language === 'ar' ? 'الترحيل' : 'Migration'}
                  </h3>
                </div>
                <p className="text-gray-700">
                  {language === 'ar' 
                    ? 'التعامل مع الترحيل مع الحد الأدنى من وقت التوقف'
                    : 'Handle migration with minimal downtime'
                  }
                </p>
              </div>

              <div className="p-6 bg-purple-50 rounded-lg border border-purple-200">
                <div className="flex items-center gap-3 mb-3">
                  <Settings className="w-6 h-6 text-purple-600" />
                  <h3 className="font-black text-lg">
                    {language === 'ar' ? 'التوطين' : 'Localization'}
                  </h3>
                </div>
                <p className="text-gray-700">
                  {language === 'ar' 
                    ? 'توطين أودو لضريبة القيمة المضافة والعربية'
                    : 'Localize Odoo for VAT and Arabic'
                  }
                </p>
              </div>

              <div className="p-6 bg-orange-50 rounded-lg border border-orange-200">
                <div className="flex items-center gap-3 mb-3">
                  <Users className="w-6 h-6 text-orange-600" />
                  <h3 className="font-black text-lg">
                    {language === 'ar' ? 'التدريب' : 'Training'}
                  </h3>
                </div>
                <p className="text-gray-700">
                  {language === 'ar' 
                    ? 'تدريب موظفيك للاعتماد السلس'
                    : 'Train your staff for smooth adoption'
                  }
                </p>
              </div>
            </div>

            <h2 className="font-black text-[#000000]">
              {language === 'ar' ? 'جاهز لاستكشاف أودو 19؟' : 'Ready to Explore Odoo 19?'}
            </h2>
            
            <div className="mb-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                {language === 'ar'
                  ? "أودو 19 مبني لمساعدة الشركات على النمو مع عقبات أقل. إذا كنت تستخدم أودو بالفعل، فإن هذا الإصدار يجلب تحسينات قيمة. إذا كنت جديداً على أودو، فإن البدء بالإصدار 19 يمنحك أحدث الأدوات من اليوم الأول."
                  : "Odoo 19 is built to help businesses grow with fewer obstacles. If you are already using Odoo, this version brings valuable improvements. If you are new to Odoo, starting with version 19 gives you the most advanced tools from day one."
                }
              </p>
              
              <div className="p-6 bg-primary/5 border border-primary/20 rounded-lg">
                <div className="text-center">
                  <h3 className="font-black text-xl mb-3 text-primary">
                    {language === 'ar' ? 'تواصل مع Accurates اليوم' : 'Contact Accurates Today'}
                  </h3>
                  <p className="mb-4 text-gray-700">
                    {language === 'ar' 
                      ? 'وانظر كيف يمكننا مساعدتك في الحصول على أفضل ما في أودو 19'
                      : 'and see how we can help you get the best out of Odoo 19'
                    }
                  </p>
                  <Link href="/contact">
                    <Button size="lg" className="rounded-full">
                      {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                      <ArrowRight className={`w-4 h-4 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
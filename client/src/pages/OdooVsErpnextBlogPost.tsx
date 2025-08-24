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
  CheckCircle2,
  XCircle,
  Minus,
  Phone
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import OdooVsErpnextBlogBanner from "@/assets/svg/OdooVsErpnextBlogBanner";
import erpnextBannerImagePath from "@assets/Odoo Project Example A Step-by-Step Guide with Odoo 17 (1)_1751451430983.png";
import coreOdooModulesImagePath from "@assets/Core Odoo Modules and Imapct_1756068711911.png";
import erpnextVsOdooComparisonImagePath from "@assets/erpnext vs odoo_1756068711911.png";

export default function OdooVsErpnextBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' ? "أودو مقابل ERPNext: مقارنة 2025 للشركات السعودية" : "Odoo vs ERPNext (2025): Pricing, Features & KSA Guide";
  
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
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Article",
                "headline": language === 'ar' 
                  ? "أودو مقابل ERPNext: مقارنة 2025 للشركات السعودية"
                  : "Odoo vs ERPNext: 2025 Comparison for Saudi Businesses",
                "description": language === 'ar'
                  ? "مقارنة شاملة بين أودو وERPNext لعام 2025 - الأسعار، الميزات، ضريبة القيمة المضافة السعودية/فاتورة، الاستضافة وقابلية التوسع."
                  : "Compare Odoo vs ERPNext for 2025—pricing, features, KSA VAT/ZATCA, hosting & scalability.",
                "author": {
                  "@type": "Person",
                  "name": "Mohammed Roshan",
                  "jobTitle": "Odoo Functional Consultant",
                  "worksFor": {
                    "@type": "Organization",
                    "name": "Accurate Management Systems"
                  }
                },
                "publisher": {
                  "@type": "Organization",
                  "name": "Accurate Management Systems",
                  "url": "https://accurates.com.sa"
                },
                "datePublished": "2025-08-24",
                "dateModified": "2025-08-24",
                "wordCount": 2200,
                "image": erpnextBannerImagePath,
                "mainEntityOfPage": {
                  "@type": "WebPage",
                  "@id": currentUrl
                }
              },
              {
                "@type": "FAQPage",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": language === 'ar' ? "هل ERPNext مجاني حقاً؟" : "Is ERPNext really free?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": language === 'ar'
                        ? "نعم، ERPNext مجاني بالكامل ومفتوح المصدر. لكن قد تحتاج إلى دفع تكاليف الاستضافة، التنفيذ، والدعم."
                        : "Yes, ERPNext is completely free and open-source. However, you'll still need to pay for hosting, implementation, and support services."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": language === 'ar' ? "هل أودو مجاني؟" : "Is Odoo free?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": language === 'ar'
                        ? "أودو لديه إصدار مجتمعي مجاني بميزات محدودة، وإصدار مؤسسي مدفوع بميزات متقدمة."
                        : "Odoo has a free Community Edition with limited features, and a paid Enterprise Edition with advanced functionality."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": language === 'ar' ? "أيهما أفضل للشركات الصغيرة في المملكة؟" : "Which is better for SMEs in KSA?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": language === 'ar'
                        ? "للشركات الصغيرة في المملكة، ننصح بأودو لجاهزيته لمتطلبات زاتكا وضريبة القيمة المضافة."
                        : "For Saudi SMEs, we recommend Odoo due to its superior ZATCA and VAT compliance readiness."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": language === 'ar' ? "هل يدعم أودو زاتكا؟" : "Does Odoo support ZATCA e-invoicing?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": language === 'ar'
                        ? "نعم، أودو يدعم زاتكا من خلال شركاء معتمدين وحلول تكامل جاهزة."
                        : "Yes, Odoo supports ZATCA through certified partners and ready-made integration solutions."
                    }
                  }
                ]
              },
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": language === 'ar' ? "الرئيسية" : "Home",
                    "item": "https://accurates.com.sa"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": language === 'ar' ? "المدونة" : "Blog",
                    "item": "https://accurates.com.sa/blog"
                  },
                  {
                    "@type": "ListItem",
                    "position": 3,
                    "name": language === 'ar' ? "أودو مقابل ERPNext" : "Odoo vs ERPNext",
                    "item": currentUrl
                  }
                ]
              }
            ]
          })
        }}
      />
      <SEO
        title={language === 'ar' 
          ? "أودو مقابل ERPNext: مقارنة 2025 للشركات السعودية"
          : "Odoo vs ERPNext (2025): Pricing, Features & KSA Guide"
        }
        description={language === 'ar'
          ? "مقارنة شاملة بين أودو وERPNext لعام 2025 - الأسعار، الميزات، ضريبة القيمة المضافة السعودية/فاتورة، الاستضافة وقابلية التوسع. احصل على عرض تقديمي محلي ثنائي اللغة من شريك أودو الفضي."
          : "Compare Odoo vs ERPNext for 2025—pricing, features, KSA VAT/ZATCA, hosting & scalability. Get a local, bilingual demo from an Odoo Silver Partner."
        }
        keywords={language === 'ar'
          ? [
              "أودو مقابل ERPNext",
              "مقارنة تخطيط موارد المؤسسات",
              "تخطيط موارد المؤسسات مفتوح المصدر",
              "مقارنة برامج تخطيط موارد المؤسسات",
              "ميزات أودو مقابل ERPNext",
              "حلول تخطيط موارد المؤسسات للأعمال",
              "مقارنة تكلفة تخطيط موارد المؤسسات",
              "خيارات تخصيص تخطيط موارد المؤسسات",
              "برنامج تخطيط موارد المؤسسات",
              "اختلافات أودو وERPNext"
            ]
          : [
              "Odoo vs ERPNext", 
              "ERP comparison", 
              "Open source ERP", 
              "ERP software comparison", 
              "Odoo features vs ERPNext", 
              "Business ERP solutions", 
              "ERP cost comparison", 
              "ERP customization options", 
              "Enterprise resource planning software",
              "Odoo ERPNext differences"
            ]
        }
        ogType="article"
        alternateLanguages={hreflangLinks?.map(link => ({
          hrefLang: link.lang,
          href: link.url
        })) || []}
      />
      <main className="pb-8">
        {/* Hero Section */}
        {/* Banner */}
        <section className="relative">
          <div className="w-full h-auto">
            <img 
              src={erpnextBannerImagePath} 
              alt="Odoo vs ERPNext: Which ERP Solution is Right for Your Business?" 
              className="w-full h-auto object-contain"
            />
          </div>
          <div className="container mx-auto px-4 absolute top-0 left-0 right-0 pt-4 z-10">
            <div className="max-w-6xl mx-auto">
              <Link href="/blog">
                <Button variant="secondary" className="mb-4 rounded-full" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" /> Back to Blog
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
                  {language === 'ar' ? "مقارنة تخطيط موارد المؤسسات" : "ERP Comparison"}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? "محدث: أغسطس 2025" : "Updated: August 2025"}</span>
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
                        {language === 'ar' ? "مشاركة" : "Share"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-2" side="bottom" align="end">
                      <div className="grid gap-2">
                        <div className="flex items-center justify-between p-2">
                          <h4 className="font-semibold text-sm">Share this article</h4>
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
                          <Button onClick={handleCall} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-blue-600 hover:bg-blue-600/90 text-white">
                            <Phone className="h-4 w-4" />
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
                  ? "أودو مقابل ERPNext: مقارنة 2025 للشركات السعودية"
                  : "Odoo vs ERPNext: 2025 Comparison for Saudi Businesses"
                }
              </h1>
              
              <p className={`text-xl text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "عندما يتعلق الأمر بحلول تخطيط موارد المؤسسات (ERP)، فإن أودو وERPNext هما خياران رائدان مفتوحا المصدر. هذه المقارنة الشاملة لعام 2025 سترشدك في اختيار المنصة المناسبة لأعمالك في المملكة العربية السعودية."
                  : "When it comes to Enterprise Resource Planning (ERP) solutions, Odoo and ERPNext are two leading open-source options. This comprehensive 2025 comparison will guide you in choosing the right platform for your Saudi Arabian business."
                }
              </p>
              
              {/* TL;DR Verdict Block */}
              <Card className="mb-8 border-l-4 border-l-primary bg-gradient-to-r from-blue-50 to-green-50">
                <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className="font-black text-xl text-[#000000] mb-4 flex items-center">
                    <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-black mr-2">
                      {language === 'ar' ? 'الخلاصة السريعة' : 'TL;DR VERDICT'}
                    </span>
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white p-4 rounded-lg border border-green-200">
                      <h4 className="font-black text-green-800 mb-2 flex items-center">
                        <CheckCircle2 className="h-5 w-5 mr-2" />
                        {language === 'ar' ? 'اختر أودو إذا...' : 'Choose Odoo if…'}
                      </h4>
                      <p className="text-gray-700 text-sm">
                        {language === 'ar'
                          ? 'تريد وحدات شاملة، تطبيقات متجر إلكتروني، وخيارات استضافة جاهزة للتوسع.'
                          : 'you want broad modules, marketplace apps, and scale-ready hosting options.'
                        }
                      </p>
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-blue-200">
                      <h4 className="font-black text-blue-800 mb-2 flex items-center">
                        <CheckCircle2 className="h-5 w-5 mr-2" />
                        {language === 'ar' ? 'اختر ERPNext إذا...' : 'Choose ERPNext if…'}
                      </h4>
                      <p className="text-gray-700 text-sm">
                        {language === 'ar'
                          ? 'تفضل مصدر مفتوح بالكامل، عمليات بسيطة، وتكلفة إجمالية أقل للفرق الصغيرة.'
                          : 'you prefer fully open-source, simpler out-of-box flows, and lower TCO for small teams.'
                        }
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Quick Comparison Table */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <h3 className={`font-black text-xl text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'مقارنة سريعة: أودو مقابل ERPNext' : 'Quick Comparison: Odoo vs ERPNext'}
                  </h3>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="font-black">{language === 'ar' ? 'المعيار' : 'Criteria'}</TableHead>
                          <TableHead className="font-black text-center">Odoo</TableHead>
                          <TableHead className="font-black text-center">ERPNext</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-semibold">{language === 'ar' ? 'الاستضافة' : 'Hosting'}</TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center">
                              <CheckCircle2 className="h-4 w-4 text-green-600 mr-1" />
                              <span className="text-sm">{language === 'ar' ? 'متعدد' : 'Multiple options'}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center">
                              <Minus className="h-4 w-4 text-yellow-600 mr-1" />
                              <span className="text-sm">{language === 'ar' ? 'محدود' : 'Limited'}</span>
                            </div>
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-semibold">{language === 'ar' ? 'نموذج التسعير' : 'Pricing Model'}</TableCell>
                          <TableCell className="text-center">
                            <span className="text-sm">{language === 'ar' ? 'مجاني + مدفوع' : 'Free + Paid'}</span>
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center">
                              <CheckCircle2 className="h-4 w-4 text-green-600 mr-1" />
                              <span className="text-sm">{language === 'ar' ? 'مجاني بالكامل' : 'Fully Free'}</span>
                            </div>
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-semibold">{language === 'ar' ? 'النظام البيئي/التطبيقات' : 'Ecosystem/Apps'}</TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center">
                              <CheckCircle2 className="h-4 w-4 text-green-600 mr-1" />
                              <span className="text-sm">{language === 'ar' ? 'ألاف التطبيقات' : 'Thousands'}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center">
                              <Minus className="h-4 w-4 text-yellow-600 mr-1" />
                              <span className="text-sm">{language === 'ar' ? 'محدود' : 'Limited'}</span>
                            </div>
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-semibold">{language === 'ar' ? 'جاهزية ضريبة القيمة المضافة/زاتكا' : 'KSA VAT/ZATCA Readiness'}</TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center">
                              <CheckCircle2 className="h-4 w-4 text-green-600 mr-1" />
                              <span className="text-sm">{language === 'ar' ? 'جاهز' : 'Ready'}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center">
                              <Minus className="h-4 w-4 text-yellow-600 mr-1" />
                              <span className="text-sm">{language === 'ar' ? 'يحتاج تخصيص' : 'Needs customization'}</span>
                            </div>
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-semibold">{language === 'ar' ? 'المجتمع' : 'Community'}</TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center">
                              <CheckCircle2 className="h-4 w-4 text-green-600 mr-1" />
                              <span className="text-sm">{language === 'ar' ? 'كبير' : 'Large'}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-center">
                            <span className="text-sm">{language === 'ar' ? 'متوسط' : 'Medium'}</span>
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-semibold">{language === 'ar' ? 'قابلية التوسع' : 'Scalability'}</TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center">
                              <CheckCircle2 className="h-4 w-4 text-green-600 mr-1" />
                              <span className="text-sm">{language === 'ar' ? 'ممتاز' : 'Excellent'}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-center">
                            <span className="text-sm">{language === 'ar' ? 'جيد' : 'Good'}</span>
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-semibold">{language === 'ar' ? 'مسار التخصيص' : 'Customization Path'}</TableCell>
                          <TableCell className="text-center">
                            <span className="text-sm">{language === 'ar' ? 'متعدد الطبقات' : 'Multi-tier'}</span>
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center">
                              <CheckCircle2 className="h-4 w-4 text-green-600 mr-1" />
                              <span className="text-sm">{language === 'ar' ? 'مرون' : 'Flexible'}</span>
                            </div>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
              
              {/* Author Info */}
              <div className={`flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-gray-500" />
                </div>
                <div>
                  <h3 className="font-black text-lg">
                    {language === 'ar' ? "محمد روشان" : "Mohammed Roshan"}
                  </h3>
                  <p className="text-gray-600 text-sm mb-1">
                    {language === 'ar' 
                      ? "مستشار أودو الوظيفي | أنظمة الإدارة الدقيقة"
                      : "Odoo Functional Consultant | Accurate Management Systems"
                    }
                  </p>
                  <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <a href="https://www.linkedin.com/in/mohammed-roshan-056b2bb4/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a href="mailto:info@accurates.com.sa" className="text-gray-600 hover:text-primary">
                      <Mail className="w-4 h-4" />
                    </a>
                    <a href="https://wa.me/966536326303" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.6 6.31999C16.8669 5.58141 15.9943 4.99596 15.033 4.60351C14.0716 4.21106 13.0406 4.02053 12 4.03999C10.6089 4.03999 9.24248 4.38559 8.03279 5.04064C6.82311 5.69568 5.8086 6.63781 5.09912 7.77919C4.38965 8.92058 4.00843 10.2184 3.99232 11.5479C3.97621 12.8774 4.32582 14.1848 5.00001 15.34L4.00001 19.96L8.64001 19C9.73923 19.6408 10.9745 20.0133 12.24 20.0C14.0743 20.0289 15.8492 19.3418 17.2 18.08C18.5508 16.8181 19.3878 15.0768 19.5621 13.2243C19.7364 11.3718 19.2355 9.52079 18.1568 8.00192C17.0781 6.48304 15.4925 5.40958 13.7 5.00999" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M14.5 14.05C14.17 14.15 13.79 14.22 13.36 14.27C12.93 14.32 12.5 14.34 12.06 14.34C11.3827 14.332 10.7092 14.2496 10.06 14.09C9.40243 13.9561 8.75759 13.7576 8.14001 13.5C7.59252 13.2677 7.0765 12.9621 6.60001 12.59C5.81124 11.9574 5.14845 11.1645 4.65001 10.26C4.36055 9.7868 4.16166 9.26251 4.06001 8.71C3.97304 8.21985 3.97304 7.72015 4.06001 7.23C4.1437 6.76081 4.31907 6.31145 4.57553 5.90625C4.83198 5.50105 5.16564 5.14883 5.56001 4.87C5.77404 4.7313 6.01253 4.63317 6.26001 4.58C6.36127 4.56226 6.46512 4.56561 6.56444 4.58986C6.66376 4.61411 6.75611 4.65865 6.83569 4.72021C6.91527 4.78177 6.98026 4.85877 7.02656 4.94593C7.07287 5.0331 7.09946 5.12844 7.10439 5.22686C7.10933 5.32527 7.09252 5.42339 7.05501 5.51412C7.0175 5.60486 6.96021 5.68624 6.88657 5.75331C6.81293 5.82038 6.72474 5.87162 6.62739 5.90405C6.53004 5.93648 6.42546 5.94935 6.32001 5.94C6.00001 5.94 5.85001 6.05 5.85001 6.3C5.85001 6.55 6.00001 7.14 7.33001 8.9C8.66001 10.66 9.89001 11.16 10.23 11.16C10.57 11.16 10.65 10.98 10.66 10.61C10.6681 10.4427 10.6214 10.2784 10.53 10.14C10.4344 10.0045 10.3171 9.88519 10.18 9.79C10.0222 9.68583 9.84557 9.61823 9.66001 9.59C9.54079 9.57475 9.42871 9.52711 9.33755 9.45369C9.24639 9.38027 9.18037 9.28415 9.14802 9.17682C9.11566 9.06949 9.11837 8.9555 9.15576 8.84968C9.19315 8.74387 9.26351 8.65054 9.35791 8.58077C9.4523 8.51099 9.5661 8.46786 9.68655 8.45659C9.80699 8.44533 9.92806 8.46642 10.0369 8.51745C10.1458 8.56847 10.2381 8.6477 10.304 8.74728C10.3699 8.84685 10.4068 8.96245 10.41 9.08C10.41 9.61 10.78 10.06 11.31 10.06C11.84 10.06 12.59 9.7 13.15 9.19C13.71 8.68 13.87 8.15 13.67 7.95C13.47 7.75 13.26 7.91 13.1 8.02C12.94 8.13 12.83 8.21 12.76 8.16C12.6876 8.11321 12.6319 8.04981 12.5992 7.9759C12.5664 7.90198 12.5579 7.82076 12.5746 7.74192C12.5913 7.66308 12.6327 7.5901 12.6933 7.5305C12.7539 7.4709 12.8307 7.42727 12.91 7.4C13.37 7.4 13.97 7.52 14.25 7.93C14.53 8.34 14.57 9.23 14.25 10.03C13.93 10.83 13.06 11.7 12.06 12.07C11.06 12.44 10.26 12.07 9.95001 11.67C9.64001 11.27 9.55001 10.08 9.89001 8.95V8.94C9.89001 8.83 9.77001 8.77 9.66001 8.83C9.55001 8.89 7.99001 9.92 7.95001 12.08C7.93202 12.6172 8.0359 13.1518 8.25665 13.6408C8.47739 14.1298 8.80896 14.5599 9.22541 14.9002C9.64186 15.2404 10.1323 15.483 10.6606 15.6102C11.189 15.7374 11.7414 15.7462 12.2733 15.6358C12.8052 15.5254 13.3024 15.2986 13.729 14.9721C14.1556 14.6455 14.5002 14.2271 14.7356 13.7466C14.971 13.2661 15.1013 12.7366 15.1165 12.1978C15.1317 11.6591 15.0313 11.1236 14.82 10.63C14.5 10.63 14.25 10.27 14.25 9.83C14.25 9.39 14.64 9.02 15.12 9.02C15.6 9.02 15.75 9.44 15.82 9.84C15.89 10.24 16.27 11.6 14.5 14.05Z" fill="currentColor"/>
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
                <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className="font-black text-lg mb-4">
                    {language === 'ar' ? "جدول المحتويات" : "Table of Contents"}
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#introduction" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "المقدمة" : "Introduction"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#pricing-tco" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "1. الأسعار وإجمالي تكلفة الملكية" : "1. Pricing & TCO"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#ksa-features" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "2. الميزات المهمة في المملكة" : "2. Features that Matter in KSA"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#ecosystem-scalability" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "3. النظام البيئي وقابلية التوسع" : "3. Ecosystem & Scalability"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#customization-reality" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "4. واقع التخصيص" : "4. Customization Reality"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#migration-paths" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "5. مسارات الهجرة" : "5. Migration Paths"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#decision-guide" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "6. دليل اتخاذ القرار" : "6. Decision Guide"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#real-examples" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "7. أمثلة حقيقية" : "7. Real Examples"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#faq" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "8. الأسئلة الشائعة" : "8. FAQ"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#conclusion" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "الخلاصة" : "Conclusion"}
                      </a>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
        
        {/* Blog Content */}
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className={`prose prose-lg prose-teal max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 id="introduction" className={`scroll-mt-20 font-black text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "المقدمة" : "Introduction"}
                </h2>
                <p>
                  {language === 'ar'
                    ? "عندما يتعلق الأمر بحلول تخطيط موارد المؤسسات (ERP)، فإن أودو وERPNext هما خياران رائدان مفتوحا المصدر اكتسبا شعبية كبيرة بين الشركات من جميع الأحجام. كلا المنصتين تقدمان حزم شاملة من تطبيقات الأعمال، لكنهما يختلفان في جوانب حاسمة يمكن أن تؤثر على قرارك."
                    : "When it comes to Enterprise Resource Planning (ERP) solutions, Odoo and ERPNext are two leading open-source options that have gained significant popularity among businesses of all sizes. Both platforms offer comprehensive suites of business applications, but they differ in critical aspects that could influence your decision."
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? "مع نمو الشركات وازدياد تعقيد العمليات، يصبح تنفيذ نظام تخطيط موارد المؤسسات أمراً ضرورياً لتبسيط العمليات وتحسين الكفاءة وتمكين اتخاذ القرارات المدعومة بالبيانات. ومع ذلك، فإن اختيار حل تخطيط موارد المؤسسات المناسب قرار مهم يتطلب تقييماً دقيقاً لعوامل مختلفة، بما في ذلك التكلفة والميزات وقابلية التوسع والدعم."
                    : "As businesses grow and operations become more complex, implementing an ERP system becomes essential for streamlining processes, improving efficiency, and enabling data-driven decision-making. However, choosing the right ERP solution is a significant decision that requires careful evaluation of various factors, including cost, features, scalability, and support."
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? "ستقوم هذه المقارنة الشاملة بتحليل أودو وERPNext عبر أبعاد رئيسية لمساعدتك في تحديد أي منصة تتماشى بشكل أفضل مع متطلبات عملك وأهدافك المحددة."
                    : "This comprehensive comparison will analyze Odoo and ERPNext across key dimensions to help you determine which platform better aligns with your specific business requirements and objectives."
                  }
                </p>
                
                <h2 id="licensing-cost" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "1. التراخيص والتكلفة" : "1. Licensing and Cost"}
                </h2>
                <p>
                  {language === 'ar'
                    ? "اعتبارات التكلفة هي عادة عامل أساسي في قرارات اختيار تخطيط موارد المؤسسات. دعونا نفحص كيف يقارن أودو وERPNext من حيث نماذج الترخيص وهياكل التكلفة الإجمالية:"
                    : "Cost considerations are typically a primary factor in ERP selection decisions. Let's examine how Odoo and ERPNext compare in terms of licensing models and overall cost structures:"
                  }
                </p>
                
                <h3 className={`font-bold text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "ERPNext:" : "ERPNext:"}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "مفتوح المصدر بالكامل:" : "Completely open-source:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "يُقدم ERPNext تحت رخصة GNU General Public License v3، مما يجعله مجانياً للاستخدام بدون رسوم ترخيص. يمكن للشركات تعديل وتخصيص كود المصدر بحرية."
                        : "ERPNext is offered under the GNU General Public License v3, making it free to use without licensing fees. Businesses can freely modify and customize the source code."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "خيارات الاستضافة الذاتية:" : "Self-hosting options:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "يمكنك نشر ERPNext على خوادمك الخاصة بدون تكلفة إضافية. هذا يوفر تحكماً كاملاً لكنه يتطلب خبرة تقنية للإعداد والصيانة."
                        : "You can deploy ERPNext on your own servers without additional cost. This offers full control but requires technical expertise for setup and maintenance."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "تكاليف الاستضافة السحابية:" : "Cloud hosting costs:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "إذا كنت تفضل الاستضافة السحابية، يقدم ERPNext خطط اشتراك تبدأ من حوالي 10 دولار لكل مستخدم شهرياً، والتي تشمل الاستضافة والدعم الأساسي."
                        : "If you prefer cloud hosting, ERPNext offers subscription plans starting from approximately $10 per user per month, which includes hosting and basic support."
                      }
                    </div>
                  </li>
                </ul>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "أودو:" : "Odoo:"}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "نموذج الإصدار المزدوج:" : "Dual edition model:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "يقدم أودو إصدارين Community (مجاني) وEnterprise (مدفوع). إصدار Community مفتوح المصدر ومجاني للاستخدام لكنه يفتقر إلى العديد من الميزات المتقدمة المتاحة في إصدار Enterprise."
                        : "Odoo offers both Community (free) and Enterprise (paid) editions. The Community edition is open-source and free to use but lacks many advanced features available in the Enterprise version."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "ترخيص Enterprise:" : "Enterprise licensing:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تبدأ أسعار إصدار Enterprise من حوالي 20-28 دولار لكل مستخدم شهرياً (مدفوعة سنوياً) اعتماداً على عدد المستخدمين والتطبيقات المطلوبة. قد تتكبد الوحدات الإضافية تكاليف إضافية."
                        : "Enterprise edition pricing starts at approximately $20-28 per user per month (billed annually) depending on the number of users and apps required. Additional modules may incur extra costs."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "تكاليف التنفيذ والدعم:" : "Implementation and support costs:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "في حين أن التنفيذ الذاتي ممكن، تعمل معظم الشركات مع شركاء أودو للتنفيذ والتخصيص والدعم، مما يضيف إلى التكلفة الإجمالية للملكية."
                        : "While self-implementation is possible, most businesses work with Odoo partners for implementation, customization, and support, which adds to the total cost of ownership."
                      }
                    </div>
                  </li>
                </ul>
                
                {/* Cost Comparison Table */}
                <div className="overflow-x-auto my-8">
                  <Table>
                    <TableCaption>
                      {language === 'ar' ? "مقارنة التكلفة بين أودو وERPNext" : "Cost Comparison Between Odoo and ERPNext"}
                    </TableCaption>
                    <TableHeader className="bg-primary/10">
                      <TableRow>
                        <TableHead className={`w-[200px] font-bold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "عامل التكلفة" : "Cost Factor"}
                        </TableHead>
                        <TableHead className={`font-bold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "أودو" : "Odoo"}
                        </TableHead>
                        <TableHead className={`font-bold ${language === 'ar' ? 'text-right' : ''}`}>
                          ERPNext
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className={`font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "الترخيص" : "Licensing"}
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          {language === 'ar' 
                            ? "Community: مجاني<br/>Enterprise: 20-28 دولار/مستخدم/شهر"
                            : "Community: Free<br/>Enterprise: $20-28/user/month"
                          }
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          {language === 'ar' ? "مجاني (مفتوح المصدر)" : "Free (open-source)"}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className={`font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "الاستضافة السحابية" : "Cloud Hosting"}
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          {language === 'ar' 
                            ? "مشمولة مع Odoo.sh أو خطط SaaS"
                            : "Included with Odoo.sh or SaaS plans"
                          }
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          {language === 'ar' ? "~10 دولار/مستخدم/شهر" : "~$10/user/month"}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className={`font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "خدمات التنفيذ" : "Implementation Services"}
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          {language === 'ar' 
                            ? "10,000 - 100,000+ دولار<br/>(حسب التعقيد)"
                            : "$10,000 - $100,000+<br/>(depending on complexity)"
                          }
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          {language === 'ar' 
                            ? "5,000 - 50,000+ دولار<br/>(حسب التعقيد)"
                            : "$5,000 - $50,000+<br/>(depending on complexity)"
                          }
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className={`font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "الدعم السنوي" : "Annual Support"}
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          {language === 'ar' 
                            ? "15-25% من تكلفة الترخيص<br/>(مع دعم الشريك)"
                            : "15-25% of license cost<br/>(with partner support)"
                          }
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          {language === 'ar' ? "اختياري (يختلف حسب المقدم)" : "Optional (varies by provider)"}
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
                
                <h2 id="customization-flexibility" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "2. التخصيص والمرونة" : "2. Customization and Flexibility"}
                </h2>
                <p>
                  {language === 'ar'
                    ? "كلا نظامي تخطيط موارد المؤسسات يقدمان قدرات تخصيص، لكن هناك اختلافات مهمة في منهجياتهما ومرونتهما:"
                    : "Both ERP systems offer customization capabilities, but there are important differences in their approaches and flexibility:"
                  }
                </p>
                
                <h3 className={`font-bold text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "ERPNext:" : "ERPNext:"}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "مبني على إطار عمل Frappe:" : "Built on Frappe framework:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "يسمح إطار عمل Frappe المبني على Python في ERPNext للمستخدمين بإنشاء تطبيقات مخصصة دون تعديل الكود الأساسي، مما يجعل التخصيصات أكثر قابلية للصيانة عبر التحديثات."
                        : "ERPNext's Python-based Frappe framework allows users to create custom apps without modifying the core code, making customizations more maintainable across upgrades."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "أدوات التخصيص:" : "Customization tools:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "يقدم أدوات تخصيص مدمجة لإنشاء حقول وأشكال وتقارير وسير عمل مخصصة دون الحاجة لمعرفة البرمجة."
                        : "Offers built-in customization tools for creating custom fields, forms, reports, and workflows without coding knowledge."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <Minus className={`h-5 w-5 text-gray-400 mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "تعقيد التطوير:" : "Development complexity:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "رغم قوته، فإن إطار عمل Frappe له منحنى تعلم أكثر انحداراً للمطورين مقارنة بهندسة أودو."
                        : "While powerful, the Frappe framework has a steeper learning curve for developers compared to Odoo's architecture."
                      }
                    </div>
                  </li>
                </ul>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "أودو:" : "Odoo:"}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "الهندسة المعيارية:" : "Modular architecture:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تجعل الهندسة المرنة لأودو من الأسهل تطوير وحدات مخصصة تمدد أو تعدل الوظائف الموجودة دون تغيير الوحدات الأساسية."
                        : "Odoo's flexible architecture makes it easier to develop custom modules that extend or modify existing functionality without altering core modules."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "أداة Studio:" : "Studio tool:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "يتضمن أودو Enterprise أداة Studio، وهي أداة السحب والإفلات التي تسمح للمستخدمين غير التقنيين بتخصيص العروض وسير العمل ومنطق الأعمال دون برمجة."
                        : "Odoo Enterprise includes Studio, a drag-and-drop tool that allows non-technical users to customize views, workflows, and business logic without coding."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "مناسب للمطورين:" : "Developer-friendly:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "يجعل إطار عمل Python/JavaScript والوثائق الشاملة لأودو منه أكثر سهولة للمطورين لإنشاء حلول مخصصة."
                        : "Odoo's Python/JavaScript framework and extensive documentation make it more accessible for developers to create custom solutions."
                      }
                    </div>
                  </li>
                </ul>
                
                <h2 id="modules" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "3. وحدات أودو الأساسية وتأثيرها" : "3. Core Odoo ERP Modules and Their Impact"}
                </h2>
                <p>
                  {language === 'ar'
                    ? "كلا المنصتين تقدمان مجموعة شاملة من تطبيقات الأعمال، لكن هناك اختلافات في نضج الوحدات والتغطية والتكامل:"
                    : "Both platforms offer a comprehensive set of business applications, but there are differences in module maturity, coverage, and integration:"
                  }
                </p>
                
                {/* Image for Odoo Modules */}
                <div className="my-8 text-center">
                  <img 
                    src={coreOdooModulesImagePath} 
                    alt={language === 'ar' ? "وحدات أودو الأساسية وتأثيرها على الأعمال" : "Core Odoo ERP Modules and Their Impact"} 
                    title={language === 'ar' ? "وحدات إدارة الأعمال وتأثيراتها - المبيعات، المخزون، CRM، المحاسبة، والمشاريع" : "Business Management Modules and Their Impacts - Sales, Inventory, CRM, Accounting, and Project"}
                    className="mx-auto max-w-full rounded-lg shadow-lg" 
                  />
                  <p className={`text-sm text-gray-500 mt-2 ${language === 'ar' ? 'text-center' : ''}`}>
                    {language === 'ar' ? "وحدات إدارة الأعمال وتأثيراتها - أودو" : "Business Management Modules and Their Impacts - Odoo"}
                  </p>
                </div>
                
                <h3 className={`font-bold text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "مقارنة الوحدات:" : "Module Comparison:"}
                </h3>
                <div className="overflow-x-auto my-8">
                  <Table>
                    <TableCaption>
                      {language === 'ar' ? "مقارنة الوحدات بين أودو وERPNext" : "Module Comparison Between Odoo and ERPNext"}
                    </TableCaption>
                    <TableHeader className="bg-primary/10">
                      <TableRow>
                        <TableHead className={`w-[150px] font-bold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "الوحدة" : "Module"}
                        </TableHead>
                        <TableHead className={`font-bold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "أودو" : "Odoo"}
                        </TableHead>
                        <TableHead className={`font-bold ${language === 'ar' ? 'text-right' : ''}`}>
                          ERPNext
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className={`font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "المحاسبة" : "Accounting"}
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                            <CheckCircle2 className={`text-green-600 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                            <span>
                              {language === 'ar' 
                                ? "شامل، متعدد العملات، أتمتة الضرائب، امتثال كامل للعديد من البلدان"
                                : "Comprehensive, multi-currency, tax automation, full compliance for many countries"
                              }
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                            <CheckCircle2 className={`text-green-600 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                            <span>
                              {language === 'ar' 
                                ? "وظائف قوية لكنها أقل أتمتة وخيارات توطين أقل"
                                : "Solid functionality but less automated and fewer localization options"
                              }
                            </span>
                          </div>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className={`font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "المخزون" : "Inventory"}
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                            <CheckCircle2 className={`text-green-600 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                            <span>
                              {language === 'ar' 
                                ? "متقدم مع مسح الباركود، متعدد المستودعات، تتبع الدفعات/الأرقام التسلسلية"
                                : "Advanced with barcode scanning, multi-warehouse, lot/serial tracking"
                              }
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                            <CheckCircle2 className={`text-green-600 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                            <span>
                              {language === 'ar' 
                                ? "وظائف أساسية جيدة لكن ميزات متقدمة أقل"
                                : "Good core functionality but fewer advanced features"
                              }
                            </span>
                          </div>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className={`font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "المبيعات وإدارة علاقات العملاء" : "Sales & CRM"}
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                            <CheckCircle2 className={`text-green-600 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                            <span>
                              {language === 'ar' 
                                ? "قوي مع إدارة خط الأنابيب، أتمتة التسويق، تكامل الموقع الإلكتروني"
                                : "Robust with pipeline management, marketing automation, website integration"
                              }
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                            <Minus className={`text-yellow-600 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                            <span>
                              {language === 'ar' 
                                ? "وظائف أساسية، أقل شمولية من أودو"
                                : "Basic functionality, less comprehensive than Odoo"
                              }
                            </span>
                          </div>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className={`font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "التصنيع" : "Manufacturing"}
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                            <CheckCircle2 className={`text-green-600 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                            <span>
                              {language === 'ar' 
                                ? "شامل مع MRP، PLM، مراقبة الجودة، الصيانة"
                                : "Comprehensive with MRP, PLM, quality control, maintenance"
                              }
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                            <CheckCircle2 className={`text-green-600 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                            <span>
                              {language === 'ar' 
                                ? "قدرات تصنيع جيدة مع BOM وأوامر العمل"
                                : "Good manufacturing capabilities with BOM and work orders"
                              }
                            </span>
                          </div>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className={`font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "الموارد البشرية والمرتبات" : "HR & Payroll"}
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                            <CheckCircle2 className={`text-green-600 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                            <span>
                              {language === 'ar' 
                                ? "شامل مع التوظيف، التقييمات، تتبع الوقت، المصروفات"
                                : "Comprehensive with recruitment, appraisals, time tracking, expenses"
                              }
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                            <Minus className={`text-yellow-600 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                            <span>
                              {language === 'ar' 
                                ? "وظائف موارد بشرية أساسية، قدرات مرتبات محدودة"
                                : "Basic HR functionality, limited payroll capabilities"
                              }
                            </span>
                          </div>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className={`font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "التجارة الإلكترونية" : "E-commerce"}
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                            <CheckCircle2 className={`text-green-600 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                            <span>
                              {language === 'ar' 
                                ? "غني بالميزات مع خيارات القوالب، بوابات الدفع، أدوات التسويق"
                                : "Feature-rich with theme options, payment gateways, marketing tools"
                              }
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                            <XCircle className={`text-red-500 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                            <span>
                              {language === 'ar' 
                                ? "قدرات تجارة إلكترونية محلية محدودة، تتطلب تكامل طرف ثالث"
                                : "Limited native e-commerce capabilities, requires third-party integration"
                              }
                            </span>
                          </div>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className={`font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "إدارة المشاريع" : "Project Management"}
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                            <CheckCircle2 className={`text-green-600 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                            <span>
                              {language === 'ar' 
                                ? "متقدم مع مخططات غانت، جداول زمنية، وضع الميزانية، التنبؤ"
                                : "Advanced with Gantt charts, timesheets, budgeting, forecasting"
                              }
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>
                          <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                            <CheckCircle2 className={`text-green-600 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                            <span>
                              {language === 'ar' 
                                ? "إدارة مشاريع قوية مع مخططات غانت وتتبع الجداول الزمنية"
                                : "Solid project management with Gantt charts and timesheet tracking"
                              }
                            </span>
                          </div>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
                
                <h2 id="scalability" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "4. قابلية التوسع والأداء" : "4. Scalability and Performance"}
                </h2>
                <p>
                  {language === 'ar'
                    ? "مع نمو عملك، يجب أن يكون نظام تخطيط موارد المؤسسات قادراً على التعامل مع الحمل المتزايد بكفاءة:"
                    : "As your business grows, your ERP system must be able to handle increased load efficiently:"
                  }
                </p>
                
                <h3 className={`font-bold text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "ERPNext:" : "ERPNext:"}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "قابلية التوسع:" : "Scalability:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "يؤدي بشكل جيد للشركات الصغيرة إلى المتوسطة لكن قد يتطلب تحسينات كبيرة للمؤسسات الكبيرة."
                        : "Performs well for small to mid-sized businesses but may require significant optimization for large enterprises."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <Minus className={`h-5 w-5 text-gray-400 mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "الأداء:" : "Performance:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "يقدم واجهة نظيفة وخفيفة مع أداء جيد لعمليات الأعمال النموذجية، رغم أن بعض المستخدمين يبلغون عن مشاكل أداء مع مجموعات البيانات الكبيرة."
                        : "Offers a clean, lightweight interface with good performance for typical business operations, though some users report performance issues with large datasets."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <Minus className={`h-5 w-5 text-gray-400 mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "المتطلبات التقنية:" : "Technical requirements:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "يمكن أن يجعل تعقيد هندسة ERPNext التوسع أكثر تحدياً، وغالباً ما يتطلب خبرة تقنية متخصصة."
                        : "The complexity of ERPNext's architecture can make scaling more challenging, often requiring specialized technical expertise."
                      }
                    </div>
                  </li>
                </ul>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "أودو:" : "Odoo:"}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "قابلية توسع مثبتة:" : "Proven scalability:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "تم تنفيذ أودو في مؤسسات كبيرة مع آلاف المستخدمين، مما يظهر قدرته على التوسع بفعالية."
                        : "Odoo has been implemented in large enterprises with thousands of users, demonstrating its ability to scale effectively."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "تحسين الأداء:" : "Performance optimization:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "يتضمن إصدار Enterprise تحسينات الأداء وآليات التخزين المؤقت التي تعزز السرعة والاستجابة."
                        : "The Enterprise edition includes performance optimizations and caching mechanisms that enhance speed and responsiveness."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "البنية التحتية السحابية:" : "Cloud infrastructure:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "يقدم Odoo.sh (حل PaaS من أودو) توسعاً تلقائياً بناءً على الطلب، مما يبسط إدارة البنية التحتية للشركات النامية."
                        : "Odoo.sh (Odoo's PaaS solution) offers automatic scaling based on demand, simplifying infrastructure management for growing businesses."
                      }
                    </div>
                  </li>
                </ul>
                
                <h2 id="integrations" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "5. التكاملات والقابلية للتوسع" : "5. Integrations and Extensibility"}
                </h2>
                <p>
                  {language === 'ar'
                    ? "غالباً ما تحتاج الشركات الحديثة إلى دمج نظام تخطيط موارد المؤسسات مع برمجيات ومنصات أخرى:"
                    : "Modern businesses often need their ERP system to integrate with other software and platforms:"
                  }
                </p>
                
                <h3 className={`font-bold text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "ERPNext:" : "ERPNext:"}
                </h3>
                <ul className={`space-y-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? "قدرات التكامل:" : "Integration capabilities:"}
                      </strong>{" "}
                      {language === 'ar'
                        ? "يقدم وصول REST API للتكاملات مع تطبيقات الطرف الثالث، رغم وجود موصلات جاهزة أقل من أودو."
                        : "Offers REST API access for integrations with third-party applications, though with fewer out-of-the-box connectors than Odoo."
                      }
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Minus className="h-5 w-5 text-gray-400 mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Marketplace:</strong> Has a smaller ecosystem of third-party apps and extensions compared to Odoo.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Development flexibility:</strong> Being fully open-source allows for extensive customization and integration possibilities for developers.
                    </div>
                  </li>
                </ul>
                
                <h3 className="font-bold text-[#000000] mt-4">Odoo:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Extensive integration options:</strong> Offers REST and XML-RPC APIs, webhooks, and numerous pre-built connectors for popular platforms (Shopify, Amazon, eBay, etc.).
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">App store:</strong> Features thousands of community and official modules that extend functionality without custom development.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">IoT capabilities:</strong> Odoo Enterprise includes IoT features for integration with hardware devices, scanners, and other physical equipment.
                    </div>
                  </li>
                </ul>
                
                <h2 id="community" className="scroll-mt-20 font-black text-[#000000] mt-8">6. Community and Support</h2>
                <p>
                  Access to support resources and community assistance can significantly impact your ERP implementation success:
                </p>
                
                {/* Community Support Comparison Image */}
                <div className="my-8 text-center">
                  <img 
                    src={erpnextVsOdooComparisonImagePath} 
                    alt={language === 'ar' ? "مقارنة المجتمع والدعم بين أودو وERPNext" : "ERPNext vs Odoo Community and Support Comparison"} 
                    title={language === 'ar' ? "مقارنة شاملة بين ERPNext وأودو - دعم المجتمع، الدعم الرسمي، التوثيق، ودعم المؤسسات" : "Comprehensive ERPNext vs Odoo comparison - Community Support, Official Support, Documentation, and Enterprise Support"}
                    className="mx-auto max-w-full rounded-lg shadow-lg" 
                  />
                  <p className={`text-sm text-gray-500 mt-2 ${language === 'ar' ? 'text-center' : ''}`}>
                    {language === 'ar' ? "مقارنة شاملة بين أودو وERPNext - المجتمع والدعم" : "Comprehensive comparison: ERPNext vs Odoo - Community and Support"}
                  </p>
                </div>
                
                <h3 className="font-bold text-[#000000]">ERPNext:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Community support:</strong> Has a smaller but active community offering support through forums, GitHub, and Telegram groups.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Minus className="h-5 w-5 text-gray-400 mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Official support:</strong> Official support services from ERPNext and service partners are available but with more limited global coverage compared to Odoo.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Minus className="h-5 w-5 text-gray-400 mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Documentation:</strong> Documentation is comprehensive but may have gaps and is not always up-to-date with the latest features.
                    </div>
                  </li>
                </ul>
                
                <h3 className="font-bold text-[#000000] mt-4">Odoo:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Larger community:</strong> Benefits from a larger, more established community with extensive forums, GitHub repositories, and user groups.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Global partner network:</strong> Over 4,500 certified partners worldwide provide implementation, customization, and support services.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Extensive documentation:</strong> Offers comprehensive, well-maintained documentation, including developer guides, user manuals, and certification courses.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Enterprise support:</strong> Enterprise customers receive priority support with guaranteed response times and access to migration services.
                    </div>
                  </li>
                </ul>
                
                <h2 id="which-to-choose" className="scroll-mt-20 font-black text-[#000000] mt-8">Odoo vs ERPNext: Which Should You Choose?</h2>
                <p>
                  The ideal ERP solution depends on your specific business requirements, budget constraints, and growth plans. Here's a summary to help you decide:
                </p>
                
                <h3 className="font-bold text-[#000000]">Choose ERPNext if:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">You're on a tight budget:</strong> If cost is your primary constraint and you need a free, open-source solution without recurring license fees, ERPNext offers excellent value.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">You need basic ERP functionality:</strong> For small businesses with straightforward requirements covering accounting, inventory, and basic HR needs, ERPNext provides sufficient capabilities.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">You value complete ownership:</strong> If you prefer to retain full control over your ERP system, including source code, without dependency on a commercial vendor, ERPNext's fully open-source model is ideal.
                    </div>
                  </li>
                </ul>
                
                <h3 className="font-bold text-[#000000] mt-4">Choose Odoo if:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">You need comprehensive functionality:</strong> If you require a wide range of integrated business applications, including advanced CRM, e-commerce, marketing automation, and industry-specific features, Odoo offers superior coverage.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">You want scalability for growth:</strong> For medium to large enterprises or growing businesses that anticipate scaling significantly, Odoo's proven scalability and performance optimizations make it more suitable.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">You prefer professional support:</strong> If you value access to a global network of certified partners, official support services, and comprehensive documentation, Odoo's ecosystem provides more extensive resources.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">You need extensive integrations:</strong> If your business requires integration with numerous third-party systems and platforms, Odoo's broader range of connectors and more robust API capabilities offer better flexibility.
                    </div>
                  </li>
                </ul>
                
                {/* FAQ Section */}
                <h2 id="faq" className={`scroll-mt-20 font-black text-[#000000] mt-12 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
                </h2>
                
                <div className="space-y-6 my-8">
                  <Card className="border-l-4 border-l-primary">
                    <CardContent className="p-6">
                      <h3 className="font-black text-lg mb-3">
                        {language === 'ar' ? "هل ERPNext مجاني حقاً؟" : "Is ERPNext really free?"}
                      </h3>
                      <p className="text-gray-700">
                        {language === 'ar'
                          ? "نعم، ERPNext مجاني بالكامل ومفتوح المصدر. لكن قد تحتاج إلى دفع تكاليف الاستضافة، التنفيذ، والدعم."
                          : "Yes, ERPNext is completely free and open-source. However, you'll still need to pay for hosting, implementation, and support services."
                        }
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-l-4 border-l-primary">
                    <CardContent className="p-6">
                      <h3 className="font-black text-lg mb-3">
                        {language === 'ar' ? "هل أودو مجاني؟" : "Is Odoo free?"}
                      </h3>
                      <p className="text-gray-700">
                        {language === 'ar'
                          ? "أودو لديه إصدار مجتمعي مجاني بميزات محدودة، وإصدار مؤسسي مدفوع بميزات متقدمة."
                          : "Odoo has a free Community Edition with limited features, and a paid Enterprise Edition with advanced functionality."
                        }
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-l-4 border-l-primary">
                    <CardContent className="p-6">
                      <h3 className="font-black text-lg mb-3">
                        {language === 'ar' ? "أيهما أفضل للشركات الصغيرة في المملكة؟" : "Which is better for SMEs in KSA?"}
                      </h3>
                      <p className="text-gray-700">
                        {language === 'ar'
                          ? "للشركات الصغيرة في المملكة، ننصح بأودو لجاهزيته لمتطلبات زاتكا وضريبة القيمة المضافة."
                          : "For Saudi SMEs, we recommend Odoo due to its superior ZATCA and VAT compliance readiness."
                        }
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-l-4 border-l-primary">
                    <CardContent className="p-6">
                      <h3 className="font-black text-lg mb-3">
                        {language === 'ar' ? "هل يدعم أودو زاتكا؟" : "Does Odoo support ZATCA e-invoicing?"}
                      </h3>
                      <p className="text-gray-700">
                        {language === 'ar'
                          ? "نعم، أودو يدعم زاتكا من خلال شركاء معتمدين وحلول تكامل جاهزة."
                          : "Yes, Odoo supports ZATCA through certified partners and ready-made integration solutions."
                        }
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-l-4 border-l-primary">
                    <CardContent className="p-6">
                      <h3 className="font-black text-lg mb-3">
                        {language === 'ar' ? "هل يمكن لـ ERPNext التعامل مع ضريبة القيمة المضافة السعودية؟" : "Can ERPNext handle KSA VAT?"}
                      </h3>
                      <p className="text-gray-700">
                        {language === 'ar'
                          ? "ERPNext يدعم حسابات ضريبة القيمة المضافة الأساسية، لكن يحتاج إلى تخصيص لتلبية متطلبات زاتكا."
                          : "ERPNext supports basic VAT calculations but requires customization for full ZATCA compliance."
                        }
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-l-4 border-l-primary">
                    <CardContent className="p-6">
                      <h3 className="font-black text-lg mb-3">
                        {language === 'ar' ? "ما الفرق بين أودو المجتمعي مقابل المؤسسي مقابل ERPNext؟" : "Odoo Community vs Enterprise vs ERPNext—what's the difference?"}
                      </h3>
                      <p className="text-gray-700">
                        {language === 'ar'
                          ? "أودو المجتمعي: مجاني بميزات أساسية. أودو المؤسسي: مدفوع بميزات متقدمة. ERPNext: مجاني بالكامل لكن بنظام بيئي أقل."
                          : "Odoo Community: Free with basic features. Odoo Enterprise: Paid with advanced features. ERPNext: Fully free but smaller ecosystem."
                        }
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-l-4 border-l-primary">
                    <CardContent className="p-6">
                      <h3 className="font-black text-lg mb-3">
                        {language === 'ar' ? "كيف أهاجر بين أودو وERPNext؟" : "How do I migrate between Odoo and ERPNext?"}
                      </h3>
                      <p className="text-gray-700">
                        {language === 'ar'
                          ? "الهجرة تتطلب تخطيطاً دقيقاً وتحويل البيانات والتقارير والاختبار. ننصح بالعمل مع شريك معتمد."
                          : "Migration requires careful planning for data conversion, report recreation, and testing. We recommend working with a certified partner."
                        }
                      </p>
                    </CardContent>
                  </Card>
                </div>
                
                <h2 id="conclusion" className={`scroll-mt-20 font-black text-[#000000] mt-12 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "الخلاصة" : "Conclusion"}
                </h2>
                <p>
                  {language === 'ar'
                    ? "في النهاية، كلا من أودو وERPNext يقدمان حلولاً قوية لتخطيط موارد المؤسسات. للشركات السعودية في عام 2025، يقدم أودو مزايا واضحة في جاهزيته لمتطلبات زاتكا وضريبة القيمة المضافة، ودعم اللغة العربية، وشبكة شركاء محليين معتمدين."
                    : "Both Odoo and ERPNext offer powerful ERP solutions. For Saudi businesses in 2025, Odoo provides clear advantages in ZATCA and VAT readiness, Arabic language support, and a network of certified local partners."
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? "عند اتخاذ قرارك، ضع في اعتبارك ليس فقط متطلباتك الحالية، بل أيضاً خطط نمو عملك طويلة المدى وإجمالي تكلفة الملكية عبر الوقت. كشريك أودو فضي معتمد، نتخصص في مساعدة الشركات في المملكة على تنفيذ وتحسين حلول أودو."
                    : "When making your decision, consider not just current requirements but also long-term growth plans and total cost of ownership. As a certified Odoo Silver Partner, we specialize in helping Saudi businesses implement and optimize Odoo solutions."
                  }
                </p>
                
                {/* Lead Magnet CTA */}
                <div className="bg-gradient-to-r from-primary/10 to-green-100 p-8 rounded-lg mt-10 text-center">
                  <h3 className={`font-black text-2xl text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'احصل على دليل RFP لـERP (إصدار المملكة)' : 'Get Your ERP RFP Checklist (KSA Edition)'}
                  </h3>
                  <p className={`text-lg text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'دليل شامل بصيغة PDF يغطي جميع متطلبات ومعايير اختيار نظام ERP في البيئة السعودية.'
                      : 'Comprehensive PDF guide covering all requirements and criteria for selecting an ERP system in the Saudi business environment.'
                    }
                  </p>
                  
                  {/* Social Proof */}
                  <div className={`flex items-center justify-center gap-4 mb-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-4 py-2 rounded-lg flex items-center">
                      <span className="font-black text-sm">
                        {language === 'ar' ? 'شريك فضي معتمد' : 'Certified Silver Partner'}
                      </span>
                      <span className="font-black text-lg mx-2">Odoo</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      {language === 'ar' ? '50+ مشروع ناجح في المملكة' : '50+ Successful Projects in KSA'}
                    </div>
                  </div>
                  
                  <div className={`flex flex-wrap justify-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <Link href="/contact">
                      <Button className="rounded-full bg-primary hover:bg-primary/90 px-8 py-3">
                        {language === 'ar' ? 'احصل على الدليل مجاناً' : 'Get Free RFP Guide'}
                      </Button>
                    </Link>
                    <Link href="/services/odoo-implementation">
                      <Button variant="outline" className="rounded-full px-6 py-3">
                        {language === 'ar' ? 'عرض تقديمي شخصي' : 'Book Demo'}
                      </Button>
                    </Link>
                  </div>
                  
                  {/* Sticky CTA Button */}
                  <div className="fixed bottom-6 right-6 z-50">
                    <Link href="/contact">
                      <Button className="rounded-full shadow-lg bg-green-600 hover:bg-green-700 text-white px-6 py-3">
                        {language === 'ar' ? 'عرض تقديمي جاهز للمملكة' : 'Get KSA-ready Demo'}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
              
              {/* Related Articles */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className="font-black text-2xl text-[#000000] mb-6">Related Articles</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="shadow-md hover:shadow-xl transition-shadow duration-300">
                    <CardContent className="p-6">
                      <h4 className="font-black text-lg text-[#000000] mb-2">
                        <Link href="/blog/odoo-erp-implementation-costs" className="hover:text-primary">
                          Comprehensive Breakdown of Odoo ERP Implementation Costs
                        </Link>
                      </h4>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        Understanding the factors that influence Odoo ERP implementation costs and how to budget effectively for your digital transformation project.
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">January 15, 2024</span>
                        <Link href="/blog/odoo-erp-implementation-costs" className="text-primary text-sm font-semibold flex items-center hover:underline">
                          Read More <ArrowRight className="ml-1 h-3 w-3" />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="shadow-md hover:shadow-xl transition-shadow duration-300">
                    <CardContent className="p-6">
                      <h4 className="font-black text-lg text-[#000000] mb-2">
                        <Link href="/blog/erp-implementation-approaches" className="hover:text-primary">
                          ERP Implementation Approaches: Choosing the Best Strategy
                        </Link>
                      </h4>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        Explore different ERP implementation strategies and methodologies to determine which approach aligns best with your organization's goals and resources.
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">March 22, 2024</span>
                        <Link href="/blog/erp-implementation-approaches" className="text-primary text-sm font-semibold flex items-center hover:underline">
                          Read More <ArrowRight className="ml-1 h-3 w-3" />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Call to Action */}
        <section className={`py-12 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee] ${language === 'ar' ? 'text-right' : ''}`}>
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar'
                ? "هل أنت مستعد لتحويل عملك بنظام ERP المناسب؟"
                : "Ready to Transform Your Business with the Right ERP?"
              }
            </h2>
            <p className={`text-lg text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar'
                ? "فريقنا من خبراء أودو يمكنه مساعدتك في تقييم خياراتك، وتطوير استراتيجية التنفيذ، وضمان نشر ناجح لنظام ERP يقود نمو الأعمال."
                : "Our team of Odoo experts can help you evaluate your options, develop an implementation strategy, and ensure a successful ERP deployment that drives business growth."
              }
            </p>
            <div className={`flex flex-wrap justify-center gap-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <Link href="/contact">
                <Button className="rounded-full" size="lg">
                  {language === 'ar' ? "احجز استشارة مجانية" : "Schedule a Free Consultation"}
                </Button>
              </Link>
              <Link href="/services/odoo-implementation">
                <Button variant="outline" className="rounded-full" size="lg">
                  {language === 'ar' ? "استكشف خدمات أودو" : "Explore Our Odoo Services"}
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
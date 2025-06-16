import { useState } from "react";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
  Check
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import InventoryValuationBlogBanner from "@/assets/svg/InventoryValuationBlogBanner";

export default function InventoryValuationBlogPost() {
  const { language } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = "Inventory Valuation in Odoo 14: Understanding Your Stock Value";
  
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
  
  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "تقييم المخزون في أودو 14: فهم قيمة مخزونك"
          : "Inventory Valuation in Odoo 14: Understanding Your Stock Value"
        }
        description={language === 'ar'
          ? "تعرف على كيفية عمل تقييم المخزون في أودو 14، بما في ذلك طرق التقييم، والمحاسبة في الوقت الفعلي، وخيارات التقارير لتتبع وإدارة قيمة مخزونك بدقة."
          : "Learn how inventory valuation works in Odoo 14, including valuation methods, real-time accounting, and reporting options to track and manage your stock value accurately."
        }
        keywords={language === 'ar'
          ? [
              "تقييم مخزون أودو",
              "طرق تقييم المخزون أودو",
              "إدارة مخزون أودو 14",
              "تقييم المخزون في الوقت الفعلي",
              "الوارد أولا يصرف أولا مقابل متوسط التكلفة أودو",
              "تقارير تقييم المخزون أودو",
              "تقارير تقييم أودو",
              "محاسبة مخزون أودو 14",
              "تقييم المخزون الآلي"
            ]
          : [
              "Odoo inventory valuation", 
              "Stock valuation methods Odoo", 
              "Odoo 14 inventory management", 
              "Real-time inventory valuation", 
              "FIFO vs average costing Odoo", 
              "Odoo stock valuation reporting", 
              "Odoo valuation reports", 
              "Odoo 14 stock accounting",
              "Automated inventory valuation"
            ]
        }
        ogType="article"
      />
      <main className="pb-8">
        {/* Hero Section */}
        {/* Banner */}
        <section className="relative">
          <div className="w-full h-auto">
            <InventoryValuationBlogBanner className="w-full" />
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
                  {language === 'ar' ? 'إدارة المخزون' : 'Inventory Management'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '20 فبراير 2024' : 'February 20, 2024'}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '7 دقائق قراءة' : '7 min read'}</span>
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
                  ? 'تقييم المخزون في أودو 14: فهم قيمة مخزونك'
                  : 'Inventory Valuation in Odoo 14: Understanding Your Stock Value'
                }
              </h1>
              
              <p className={`text-xl text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'اكتشف كيف يتعامل أودو 14 مع تقييم المخزون، وطرق التقييم المختلفة المتاحة، وكيفية تكوينها واستخدامها لتتبع وإدارة قيمة مخزونك بدقة.'
                  : 'Discover how Odoo 14 handles inventory valuation, the different valuation methods available, and how to configure and use them to accurately track and manage your stock value.'
                }
              </p>
              
              {/* Author Info */}
              <div className={`flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-gray-500" />
                </div>
                <div>
                  <h3 className="font-black text-lg">
                    {language === 'ar' ? 'محمد روشان' : 'Mohammed Roshan'}
                  </h3>
                  <p className="text-gray-600 text-sm mb-1">
                    {language === 'ar' 
                      ? 'مستشار أودو الوظيفي | أنظمة الإدارة الدقيقة'
                      : 'Odoo Functional Consultant | Accurate Management Systems'
                    }
                  </p>
                  <div className="flex items-center gap-3">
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
                    {language === 'ar' ? 'معتمد' : 'Certified'}
                  </span>
                  <span className="font-black text-xl mx-1">Odoo</span>
                  <span className={`font-black ${language === 'ar' ? 'mr-1' : 'ml-1'}`}>
                    {language === 'ar' ? 'شريك فضي' : 'Silver Partner'}
                  </span>
                </div>
              </div>
              
              {/* Table of Contents */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <h3 className={`font-black text-lg mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'جدول المحتويات' : 'Table of Contents'}
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#introduction" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'مقدمة في تقييم المخزون' : 'Introduction to Inventory Valuation'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#valuation-methods" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'طرق تقييم المخزون في أودو 14' : 'Inventory Valuation Methods in Odoo 14'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#configuration" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'تكوين تقييم المخزون في أودو' : 'Configuring Inventory Valuation in Odoo'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#reporting" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'تقارير تقييم المخزون' : 'Inventory Valuation Reports'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#realtime" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'تقييم المخزون في الوقت الفعلي' : 'Real-time Inventory Valuation'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#advantages" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'مزايا تقييم المخزون في أودو' : 'Advantages of Odoo\'s Inventory Valuation'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#common-issues" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'المشاكل الشائعة والحلول' : 'Common Issues and Solutions'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#conclusion" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'الخلاصة' : 'Conclusion'}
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
              <div className="prose prose-lg prose-teal max-w-none">
                <h2 id="introduction" className={`scroll-mt-20 font-black text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'مقدمة في تقييم المخزون' : 'Introduction to Inventory Valuation'}
                </h2>
                <p>
                  {language === 'ar'
                    ? "تقييم المخزون جانب حيوي من إدارة الأعمال، خاصة للشركات التي تتعامل مع المنتجات المادية. يشير إلى عملية تخصيص قيم نقدية لعناصر المخزون وتحديد القيمة الإجمالية للمخزون في نقطة زمنية محددة. تقييم المخزون الدقيق ضروري للتقارير المالية والامتثال الضريبي واتخاذ قرارات أعمال مدروسة."
                    : "Inventory valuation is a critical aspect of business management, especially for companies that deal with physical products. It refers to the process of assigning monetary values to inventory items and determining the total value of inventory at a specific point in time. Accurate inventory valuation is essential for financial reporting, tax compliance, and making informed business decisions."
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? "في أودو 14، تقييم المخزون متكامل بإحكام مع المحاسبة، مما يوفر للأعمال رؤى في الوقت الفعلي حول قيمة مخزونها. هذا التكامل يضمن أن سجلات المخزون الخاصة بك دائماً متزامنة مع بياناتك المالية، مما يلغي الحاجة للمطابقة اليدوية ويقلل مخاطر الأخطاء."
                    : "In Odoo 14, inventory valuation is tightly integrated with accounting, providing businesses with real-time insights into their stock value. This integration ensures that your inventory records are always in sync with your financial statements, eliminating the need for manual reconciliation and reducing the risk of errors."
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? "سيستكشف هذا المقال كيف يعمل تقييم المخزون في أودو 14، وطرق التقييم المختلفة المتاحة، وكيفية تكوينها، وكيفية استخدام أدوات التقارير في أودو للحصول على رؤى قيمة حول قيمة مخزونك."
                    : "This article will explore how inventory valuation works in Odoo 14, the different valuation methods available, how to configure them, and how to use Odoo's reporting tools to gain valuable insights into your inventory value."
                  }
                </p>
                
                <h2 id="valuation-methods" className="scroll-mt-20 font-black text-[#000000] mt-8">Inventory Valuation Methods in Odoo 14</h2>
                <p>
                  Odoo 14 supports three primary inventory valuation methods, each with its own advantages and use cases:
                </p>
                
                <h3 className="font-bold text-[#000000]">1. Standard Price (Manual)</h3>
                <p>
                  The standard price method, also known as manual valuation, assigns a fixed value to each inventory item. This value is set manually and remains constant until it is manually updated.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">How it works:</strong> In this method, you define a fixed cost for each product. Whenever inventory transactions occur, Odoo uses this fixed cost to calculate the total value.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Best for:</strong> Companies with stable product costs, small businesses with simple inventory needs, or businesses that prefer manual control over product costs.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Limitations:</strong> Does not reflect actual cost fluctuations and requires manual updates when costs change, which can be time-consuming for businesses with many products or frequent price changes.
                    </div>
                  </li>
                </ul>
                
                <h3 className="font-bold text-[#000000] mt-4">2. FIFO (First In, First Out)</h3>
                <p>
                  The FIFO method assumes that the first items received in inventory are the first ones to be sold or used. This method closely tracks the actual flow of goods and provides a more accurate reflection of current market values.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">How it works:</strong> Odoo maintains detailed records of each inventory receipt with its specific cost. When products are sold or consumed, the system uses the cost of the oldest items in stock first.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Best for:</strong> Businesses with products that have fluctuating costs, companies in industries with price volatility, or businesses required to maintain detailed cost records for compliance reasons.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Advantages:</strong> Provides a more accurate representation of inventory costs, especially in inflationary markets, and aligns well with the physical flow of goods for many businesses.
                    </div>
                  </li>
                </ul>
                
                <h3 className="font-bold text-[#000000] mt-4">3. Average Cost (AVCO)</h3>
                <p>
                  The average cost method calculates the value of inventory based on the weighted average of all units available for sale during the period.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">How it works:</strong> Odoo recalculates the average cost of each product whenever new stock is received. This updated average cost is then used for all subsequent outgoing movements until the next receipt.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Best for:</strong> Businesses with homogeneous products, companies wanting to smooth out price fluctuations, or businesses with high-volume transactions where individual tracking is impractical.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Advantages:</strong> Simplifies inventory valuation by using a single cost for each product, reduces the impact of price spikes or dips, and often aligns well with actual business operations.
                    </div>
                  </li>
                </ul>
                
                {/* Comparison Image */}
                <div className="my-8 bg-gray-100 p-4 rounded-md text-center">
                  <img 
                    src="/valuation-methods-comparison.png" 
                    alt="Comparison of Inventory Valuation Methods" 
                    className="mx-auto max-w-full h-auto"
                  />
                  <p className="text-sm text-gray-500 mt-2">Comparison of Standard Price, FIFO, and Average Cost valuation methods</p>
                </div>
                
                <h2 id="configuration" className="scroll-mt-20 font-black text-[#000000] mt-8">Configuring Inventory Valuation in Odoo</h2>
                <p>
                  Setting up inventory valuation in Odoo 14 involves several steps and configurations:
                </p>
                
                <h3 className="font-bold text-[#000000]">1. Enable Inventory Valuation</h3>
                <p>
                  First, you need to enable inventory valuation and configure the accounting integration:
                </p>
                <ol className="space-y-2 list-decimal pl-5">
                  <li>Go to <strong>Inventory {'->'} Configuration {'->'} Settings</strong></li>
                  <li>Under the <strong>Valuation</strong> section, enable <strong>"Inventory Valuation"</strong></li>
                  <li>Select the desired <strong>"Costing Method"</strong> (Standard Price, FIFO, or Average Cost)</li>
                  <li>Enable <strong>"Automated Valuation Entries"</strong> to automatically create accounting entries</li>
                  <li>Configure the appropriate accounts for stock valuation, stock input, and stock output</li>
                  <li>Save the settings</li>
                </ol>
                
                <h3 className="font-bold text-[#000000] mt-4">2. Product Category Configuration</h3>
                <p>
                  In Odoo, inventory valuation settings are primarily configured at the product category level:
                </p>
                <ol className="space-y-2 list-decimal pl-5">
                  <li>Go to <strong>Inventory {'->'} Configuration {'->'} Product Categories</strong></li>
                  <li>Select a product category or create a new one</li>
                  <li>On the <strong>"Inventory Valuation"</strong> tab, configure the following:
                    <ul className="space-y-1 list-disc pl-5 mt-2">
                      <li><strong>Costing Method:</strong> Choose between Standard Price, FIFO, or Average</li>
                      <li><strong>Inventory Valuation:</strong> Select between Automated or Manual</li>
                      <li>Configure the appropriate stock accounts for this category</li>
                    </ul>
                  </li>
                  <li>Save the configuration</li>
                </ol>
                <p>
                  It's important to note that these settings are inherited by all products in the category, so organize your product categories strategically based on valuation and accounting needs.
                </p>
                
                <h3 className="font-bold text-[#000000] mt-4">3. Product Cost Configuration</h3>
                <p>
                  Finally, you need to configure the costs for individual products:
                </p>
                <ol className="space-y-2 list-decimal pl-5">
                  <li>Go to <strong>Inventory {'->'} Products {'->'} Products</strong></li>
                  <li>Select a product or create a new one</li>
                  <li>In the <strong>"Cost"</strong> field, enter the standard cost of the product</li>
                  <li>For products using Standard Price valuation, this will be the fixed cost used for all transactions</li>
                  <li>For products using FIFO or Average valuation, this will be the initial cost, which will be updated automatically as transactions occur</li>
                  <li>Save the product</li>
                </ol>
                
                <h2 id="reporting" className="scroll-mt-20 font-black text-[#000000] mt-8">Inventory Valuation Reports</h2>
                <p>
                  Odoo 14 provides several reports to help you monitor and analyze your inventory valuation:
                </p>
                
                <h3 className="font-bold text-[#000000]">1. Inventory Valuation Report</h3>
                <p>
                  This is the primary report for reviewing your inventory value:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Access:</strong> Go to <strong>Inventory {'->'} Reporting {'->'} Inventory Valuation</strong>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Features:</strong> Shows the current quantity and value of each product in stock, with filtering options by location, product category, and more.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Usage:</strong> Use this report for period-end valuation, financial reporting, and auditing purposes.
                    </div>
                  </li>
                </ul>
                
                <h3 className="font-bold text-[#000000] mt-4">2. Stock Move Valuation Report</h3>
                <p>
                  This report provides a detailed history of all stock movements with their associated values:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Access:</strong> Go to <strong>Inventory {'->'} Reporting {'->'} Stock Moves</strong> and enable the valuation columns
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Features:</strong> Shows each inventory movement with its date, quantity, unit cost, and total value
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Usage:</strong> Use this report to analyze historical cost changes, investigate valuation discrepancies, and track the value of goods received or shipped.
                    </div>
                  </li>
                </ul>
                
                <h3 className="font-bold text-[#000000] mt-4">3. Accounting Reports</h3>
                <p>
                  Several accounting reports also provide inventory valuation insights:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Balance Sheet:</strong> Shows the total inventory value as an asset
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">General Ledger:</strong> Provides details of all transactions affecting inventory accounts
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Trial Balance:</strong> Shows the balance of inventory accounts at a specific date
                    </div>
                  </li>
                </ul>
                
                {/* Report Example Image */}
                <div className="my-8 bg-gray-100 p-4 rounded-md text-center">
                  <img 
                    src="/inventory-valuation-report-example.png" 
                    alt="Inventory Valuation Report Example" 
                    className="mx-auto max-w-full h-auto"
                  />
                  <p className="text-sm text-gray-500 mt-2">Example of Odoo's Inventory Valuation Report showing product costs and total stock value</p>
                </div>
                
                <h2 id="realtime" className="scroll-mt-20 font-black text-[#000000] mt-8">Real-time Inventory Valuation</h2>
                <p>
                  One of the key advantages of Odoo 14's inventory valuation system is its real-time nature:
                </p>
                
                <h3 className="font-bold text-[#000000]">How Real-time Valuation Works</h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Immediate Updates:</strong> Every inventory movement (receipt, delivery, adjustment) immediately updates both the physical quantity and the financial value of your inventory.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Automated Accounting Entries:</strong> When automated valuation is enabled, Odoo automatically generates the appropriate accounting entries for each inventory transaction.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Up-to-date Reporting:</strong> All inventory valuation reports reflect the current state of your inventory, including the latest transactions.
                    </div>
                  </li>
                </ul>
                
                <h3 className="font-bold text-[#000000] mt-4">Benefits of Real-time Valuation</h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Reduced Period-end Workload:</strong> Eliminates the need for manual inventory valuation adjustments at the end of accounting periods.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Improved Decision-Making:</strong> Provides up-to-date information on inventory costs and values for making timely business decisions.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Accounting Accuracy:</strong> Ensures that your financial statements always reflect the accurate value of your inventory assets.
                    </div>
                  </li>
                </ul>
                
                <h2 id="advantages" className="scroll-mt-20 font-black text-[#000000] mt-8">Advantages of Odoo's Inventory Valuation</h2>
                <p>
                  Odoo 14's inventory valuation system offers several advantages over traditional inventory valuation methods:
                </p>
                
                <h3 className="font-bold text-[#000000]">Integration</h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Seamless Accounting Integration:</strong> Inventory operations automatically create the appropriate accounting entries, eliminating the need for manual journal entries.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Procurement Connection:</strong> Inventory valuation is linked to purchase orders, providing accurate landed cost calculations.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Sales Integration:</strong> Cost of goods sold is automatically calculated based on the valuation method when products are sold.
                    </div>
                  </li>
                </ul>
                
                <h3 className="font-bold text-[#000000] mt-4">Flexibility</h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Multiple Valuation Methods:</strong> Different product categories can use different valuation methods based on business needs.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Multi-location Support:</strong> Inventory valuation can be tracked across multiple warehouses and locations.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Multi-currency Handling:</strong> Odoo properly handles inventory valuation in different currencies, converting values appropriately.
                    </div>
                  </li>
                </ul>
                
                <h3 className="font-bold text-[#000000] mt-4">Automation</h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Automated Cost Updates:</strong> For FIFO and Average methods, product costs are automatically updated with each receipt.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Landed Cost Distribution:</strong> Additional costs (shipping, customs, etc.) can be automatically distributed across received products.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Valuation Adjustments:</strong> Inventory adjustments automatically create the appropriate valuation entries.
                    </div>
                  </li>
                </ul>
                
                <h2 id="common-issues" className="scroll-mt-20 font-black text-[#000000] mt-8">Common Issues and Solutions</h2>
                <p>
                  While Odoo's inventory valuation system is robust, you may encounter some challenges. Here are common issues and their solutions:
                </p>
                
                <h3 className="font-bold text-[#000000]">Valuation Discrepancies</h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Issue:</strong> Differences between inventory valuation reports and accounting records.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Solution:</strong> Run the "Stock Valuation" report and compare it with the balance in your inventory account. Investigate any unprocessed inventory movements or accounting entries. If necessary, perform an inventory adjustment and reconcile the accounting entries.
                    </div>
                  </li>
                </ul>
                
                <h3 className="font-bold text-[#000000] mt-4">Initial Setup Challenges</h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Issue:</strong> Difficulty setting up the initial inventory with the correct valuation.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Solution:</strong> Use inventory adjustments to set the initial stock levels, ensuring that each product has the correct cost set before performing the adjustment. Verify that the appropriate accounting entries are created for the initial stock.
                    </div>
                  </li>
                </ul>
                
                <h3 className="font-bold text-[#000000] mt-4">FIFO Complexity</h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Issue:</strong> FIFO valuation can be complex to track and understand, especially with numerous inventory movements.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Solution:</strong> Use the "Inventory Valuation" report with the "Group by Layer" option to see the different FIFO layers for each product. For detailed analysis, review the stock move valuation lines to track how specific cost layers were consumed.
                    </div>
                  </li>
                </ul>
                
                <h3 className="font-bold text-[#000000] mt-4">Performance Issues</h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Issue:</strong> Slow performance when running inventory valuation reports for large inventories.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary mt-1 mr-2 flex-shrink-0" />
                    <div>
                      <strong className="text-black">Solution:</strong> Apply filters to limit the report scope, such as focusing on specific product categories or locations. Schedule resource-intensive reports to run during off-peak hours. Consider database optimization if performance issues persist.
                    </div>
                  </li>
                </ul>
                
                <h2 id="conclusion" className="scroll-mt-20 font-black text-[#000000] mt-8">Conclusion</h2>
                <p>
                  Inventory valuation in Odoo 14 offers a comprehensive solution for tracking and managing the financial value of your inventory. The system's real-time integration with accounting, flexible valuation methods, and detailed reporting capabilities provide businesses with the tools needed to maintain accurate inventory records and make informed decisions.
                </p>
                <p>
                  When implementing inventory valuation in Odoo, it's important to carefully consider which valuation method best suits your business needs and to configure the system properly from the start. With the right setup and regular monitoring, Odoo's inventory valuation system can significantly streamline your inventory management processes and enhance financial accuracy.
                </p>
                <p>
                  As a certified Odoo Silver Partner, Accurate Management Systems has extensive experience implementing and optimizing inventory valuation in Odoo for businesses across various industries in Saudi Arabia. Our team of experts can help you configure the appropriate valuation method for your business, ensure proper accounting integration, and train your team to effectively use Odoo's inventory valuation tools.
                </p>
                
                <div className="bg-gray-50 p-6 rounded-lg mt-10">
                  <h3 className="font-black text-lg text-[#000000] mb-4">Need Help with Odoo Inventory Valuation?</h3>
                  <p className="mb-4">
                    Contact our expert team today to discuss your specific inventory management needs and discover how we can help you implement an efficient and accurate inventory valuation system in Odoo.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link href="/contact">
                      <Button className="rounded-full">
                        Contact Us
                      </Button>
                    </Link>
                    <Link href="/services/odoo-implementation">
                      <Button variant="outline" className="rounded-full">
                        Learn About Our Implementation Services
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
                        <Link href="/blog/odoo-implementation-steps-guide" className="hover:text-primary">
                          Streamlined Odoo ERP Implementation: Your Complete Guide
                        </Link>
                      </h4>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        A comprehensive guide to implementing Odoo ERP in your organization, from preparation to go-live and beyond.
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">March 10, 2024</span>
                        <Link href="/blog/odoo-implementation-steps-guide" className="text-primary text-sm font-semibold flex items-center hover:underline">
                          Read More <ArrowRight className="ml-1 h-3 w-3" />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="shadow-md hover:shadow-xl transition-shadow duration-300">
                    <CardContent className="p-6">
                      <h4 className="font-black text-lg text-[#000000] mb-2">
                        <Link href="/blog/benefits-odoo-implementation-saudi-arabia" className="hover:text-primary">
                          Benefits of Odoo ERP Implementation Services in Saudi Arabia
                        </Link>
                      </h4>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        Discover how Odoo ERP implementation can improve efficiency, streamline operations, and drive growth for businesses in Saudi Arabia.
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">November 15, 2023</span>
                        <Link href="/blog/benefits-odoo-implementation-saudi-arabia" className="text-primary text-sm font-semibold flex items-center hover:underline">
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
        <section className="py-12 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="text-3xl font-black text-[#000000] mb-4">Optimize Your Inventory Management with Odoo</h2>
            <p className="text-lg text-gray-700 mb-6">
              Our team of Odoo experts can help you implement the right inventory valuation method for your business and ensure proper integration with your accounting system.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <Button className="rounded-full" size="lg">
                  Get a Free Consultation
                </Button>
              </Link>
              <Link href="/services/odoo-implementation">
                <Button variant="outline" className="rounded-full" size="lg">
                  Explore Our Services
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
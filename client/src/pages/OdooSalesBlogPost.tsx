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
  X
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// Import banner
import salesBannerPath from "@assets/Improve Your Sales Operations in Saudi Arabia with Odoo Sales - 1_1760299238657.png";

export default function OdooSalesBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "تحسين عمليات المبيعات في المملكة العربية السعودية مع أودو المبيعات"
    : "Improve Your Sales Operations in Saudi Arabia with Odoo Sales";
  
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
          ? 'أودو المبيعات السعودية | تبسيط عروض الأسعار والطلبات والفواتير'
          : 'Odoo Sales Saudi Arabia | Simplify Quotations, Orders, and Invoicing'
        }
        description={language === 'ar'
          ? 'تعلم كيف يساعد أودو المبيعات الشركات السعودية في إدارة عروض الأسعار والتسعير والفواتير في نظام واحد. مصمم للامتثال لضريبة القيمة المضافة وهيئة الزكاة والضريبة والجمارك المحلية.'
          : 'Learn how Odoo Sales helps Saudi businesses manage quotations, pricing, and invoicing in one system. Designed for local VAT and ZATCA compliance.'
        }
        keywords={language === 'ar'
          ? [
              'أودو المبيعات السعودية',
              'نظام المبيعات أودو',
              'إدارة عروض الأسعار أودو',
              'أودو التسعير',
              'إدارة الطلبات السعودية',
              'نظام المبيعات المملكة',
              'فواتير المبيعات أودو',
              'أودو CRM المبيعات'
            ]
          : [
              'Odoo Sales Saudi Arabia',
              'Odoo sales system',
              'Odoo quotation management',
              'Odoo pricing',
              'Saudi order management',
              'Sales system KSA',
              'Odoo sales invoicing',
              'Odoo CRM sales'
            ]
        }
        ogType="article"
      />
      
      {/* Banner */}
      <section className="relative">
        <div className="w-full h-auto">
          <img 
            src={salesBannerPath} 
            alt={language === 'ar' ? 'تحسين عمليات المبيعات في المملكة العربية السعودية مع أودو المبيعات' : 'Improve Your Sales Operations in Saudi Arabia with Odoo Sales'} 
            className="w-full h-auto object-contain"
          />
        </div>
        <div className="container mx-auto px-4 absolute top-0 left-0 right-0 pt-4 z-10">
          <div className="max-w-6xl mx-auto">
            <Link href={language === 'ar' ? "/ar/blog" : "/blog"}>
              <Button variant="secondary" className="mb-4 rounded-full" size="sm" data-testid="button-back-to-blog">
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
      
      <main className={`pb-8 ${language === 'ar' ? 'rtl' : 'ltr'}`}>
        
        {/* Blog Header */}
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className={`flex flex-wrap items-center gap-3 mb-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <span className="inline-block bg-primary/10 text-primary text-sm px-3 py-1 rounded-full font-black" data-testid="text-category">
                  {language === 'ar' ? 'المبيعات' : 'Sales'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span data-testid="text-date">{language === 'ar' ? '13 أكتوبر 2025' : 'October 13, 2025'}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span data-testid="text-read-time">{language === 'ar' ? '8 دقائق قراءة' : '8 min read'}</span>
                </div>
                <div className={`flex items-center ${language === 'ar' ? 'mr-auto' : 'ml-auto'}`}>
                  <Popover open={shareOpen} onOpenChange={setShareOpen}>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="rounded-full" size="sm" data-testid="button-share">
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
                          <Button onClick={shareViaTwitter} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-[#1DA1F2] hover:bg-[#1DA1F2]/90 text-white" data-testid="button-share-twitter">
                            <Twitter className="h-4 w-4" />
                          </Button>
                          <Button onClick={shareViaLinkedIn} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-[#0A66C2] hover:bg-[#0A66C2]/90 text-white" data-testid="button-share-linkedin">
                            <Linkedin className="h-4 w-4" />
                          </Button>
                          <Button onClick={shareViaEmail} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-gray-700 hover:bg-gray-700/90 text-white" data-testid="button-share-email">
                            <Mail className="h-4 w-4" />
                          </Button>
                          <Button onClick={shareViaWhatsApp} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-[#25D366] hover:bg-[#25D366]/90 text-white" data-testid="button-share-whatsapp">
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
                            data-testid="input-share-url"
                          />
                          <Button onClick={handleCopyLink} variant="ghost" size="icon" className="h-6 w-6" data-testid="button-copy-link">
                            {copied ? <span className="text-xs text-green-600">Copied!</span> : <Copy className="h-3 w-3" />}
                          </Button>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              
              <h1 className={`text-4xl lg:text-5xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`} data-testid="text-title">
                {language === 'ar' 
                  ? 'تحسين عمليات المبيعات في المملكة العربية السعودية مع أودو المبيعات'
                  : 'Improve Your Sales Operations in Saudi Arabia with Odoo Sales'
                }
              </h1>
              
              <p className={`text-xl text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`} data-testid="text-description">
                {language === 'ar'
                  ? 'تعلم كيف يساعد أودو المبيعات الشركات السعودية في إدارة عروض الأسعار والتسعير والفواتير في نظام واحد. مصمم للامتثال لضريبة القيمة المضافة وهيئة الزكاة والضريبة والجمارك المحلية.'
                  : 'Learn how Odoo Sales helps Saudi businesses manage quotations, pricing, and invoicing in one system. Designed for local VAT and ZATCA compliance.'
                }
              </p>
              
              {/* Author Info */}
              <div className={`flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-gray-500" />
                </div>
                <div className={language === 'ar' ? 'text-right' : ''}>
                  <h3 className="font-black text-lg" data-testid="text-author-name">
                    {language === 'ar' ? 'أبين سي آي' : 'Abin C I'}
                  </h3>
                  <p className="text-gray-600 text-sm mb-1" data-testid="text-author-title">
                    {language === 'ar' 
                      ? 'خبير أودو التقني والوظيفي'
                      : 'Odoo Techno-Functional Expert'
                    }
                  </p>
                  <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <a href="https://www.linkedin.com/in/abinc/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary" data-testid="link-author-linkedin">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a href="mailto:info@accurates.com.sa" className="text-gray-600 hover:text-primary" data-testid="link-author-email">
                      <Mail className="w-4 h-4" />
                    </a>
                    <a href="https://wa.me/966536326303" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary" data-testid="link-author-whatsapp">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.6 6.31999C16.8669 5.58141 15.9943 4.99596 15.033 4.60351C14.0716 4.21106 13.0406 4.02053 12 4.03999C10.6089 4.03999 9.24248 4.38559 8.03279 5.04064C6.82311 5.69568 5.8086 6.63781 5.09912 7.77919C4.38965 8.92058 4.00843 10.2184 3.99232 11.5479C3.97621 12.8774 4.32582 14.1848 5.00001 15.34L4.00001 19.96L8.64001 19C9.73923 19.6408 10.9745 20.0133 12.24 20.0C14.0743 20.0289 15.8492 19.3418 17.2 18.08C18.5508 16.8181 19.3878 15.0768 19.5621 13.2243C19.7364 11.3718 19.2355 9.52079 18.1568 8.00192C17.0781 6.48304 15.4925 5.40958 13.7 5.00999" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              
              <div className={`flex mb-6 ${language === 'ar' ? 'justify-end' : 'justify-start'}`}>
                <div className={`bg-gradient-to-r from-purple-600 to-purple-800 text-white px-4 py-2 rounded-lg inline-flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`} data-testid="text-partner-badge">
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
                <CardContent className={`p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className="font-black text-lg mb-4" data-testid="text-toc-title">
                    {language === 'ar' ? 'جدول المحتويات' : 'Table of Contents'}
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#introduction" className="hover:text-primary transition-colors" data-testid="link-toc-introduction">
                        {language === 'ar' ? 'مقدمة' : 'Introduction'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#quotation-process" className="hover:text-primary transition-colors" data-testid="link-toc-quotation">
                        {language === 'ar' ? 'تبسيط عملية عرض الأسعار إلى الطلب' : 'Streamline Your Quotation to Order Process'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#pricing" className="hover:text-primary transition-colors" data-testid="link-toc-pricing">
                        {language === 'ar' ? 'التسعير المرن وإدارة المنتجات' : 'Flexible Pricing and Product Management'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#mobile" className="hover:text-primary transition-colors" data-testid="link-toc-mobile">
                        {language === 'ar' ? 'إدارة المبيعات أثناء التنقل' : 'Manage Sales on the Go'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#integration" className="hover:text-primary transition-colors" data-testid="link-toc-integration">
                        {language === 'ar' ? 'التكامل مع CRM والمخزون والمحاسبة' : 'Integration with CRM, Inventory, and Accounting'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#saudi-market" className="hover:text-primary transition-colors" data-testid="link-toc-saudi">
                        {language === 'ar' ? 'لماذا يناسب أودو المبيعات السوق السعودي' : 'Why Odoo Sales Fits the Saudi Market'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#get-started" className="hover:text-primary transition-colors" data-testid="link-toc-started">
                        {language === 'ar' ? 'كيف تبدأ' : 'How to Get Started'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#conclusion" className="hover:text-primary transition-colors" data-testid="link-toc-conclusion">
                        {language === 'ar' ? 'الخاتمة' : 'Conclusion'}
                      </a>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <article className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''}`}>

                {/* Introduction */}
                <h2 id="introduction" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-introduction-title">
                  {language === 'ar' ? 'مقدمة' : 'Introduction'}
                </h2>
                <p data-testid="text-introduction-content">
                  {language === 'ar'
                    ? 'يصبح مشهد الأعمال في المملكة العربية السعودية أكثر تنافسية كل عام. تبحث الشركات في تجارة التجزئة والجملة والبناء والتصنيع عن طرق أفضل لإدارة عمليات المبيعات الخاصة بها. لا يزال الكثيرون يعتمدون على جداول البيانات أو رسائل البريد الإلكتروني أو الأدوات المنفصلة، مما يجعل التتبع والتواصل صعباً.'
                    : 'The Saudi Arabian business landscape is becoming more competitive every year. Companies in retail, wholesale, construction, and manufacturing are all looking for better ways to manage their sales processes. Many still rely on spreadsheets, emails, or disconnected tools, which makes tracking and communication difficult.'
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? 'أودو المبيعات هو نظام واحد سهل الاستخدام يساعدك على إدارة عروض الأسعار وأوامر المبيعات والتسعير والفواتير في مكان واحد. يربط أنشطة المبيعات الخاصة بك مع المخزون والمحاسبة وإدارة العملاء، مما يساعدك على إغلاق الصفقات بشكل أسرع وخدمة العملاء بشكل أكثر فعالية.'
                    : 'Odoo Sales is a single, user-friendly system that helps you manage quotations, sales orders, pricing, and invoicing in one place. It connects your sales activities with inventory, accounting, and customer management, helping you close deals faster and serve customers more effectively.'
                  }
                </p>

                {/* Section 1 */}
                <h2 id="quotation-process" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-quotation-title">
                  {language === 'ar' ? '1. تبسيط عملية عرض الأسعار إلى الطلب' : '1. Streamline Your Quotation to Order Process'}
                </h2>
                
                <p data-testid="text-quotation-content">
                  {language === 'ar'
                    ? 'مع أودو المبيعات، يكون إنشاء وإدارة عروض الأسعار سريعاً وبسيطاً. يمكنك تحويل عرض الأسعار إلى طلب مبيعات مؤكد ثم إنشاء فاتورة بنقرات قليلة فقط.'
                    : 'With Odoo Sales, creating and managing quotations is quick and simple. You can turn a quotation into a confirmed sales order and then generate an invoice with just a few clicks.'
                  }
                </p>
                
                <p>
                  {language === 'ar'
                    ? 'بالنسبة للشركات السعودية، هذا يعني تأخيرات أقل وعمل يدوي أقل ورحلة أكثر سلاسة من استفسار العميل إلى الدفع.'
                    : 'For Saudi companies, this means fewer delays, less manual work, and a smoother journey from customer inquiry to payment.'
                  }
                </p>

                {/* Section 2 */}
                <h2 id="pricing" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-pricing-title">
                  {language === 'ar' ? '2. التسعير المرن وإدارة المنتجات' : '2. Flexible Pricing and Product Management'}
                </h2>

                <p data-testid="text-pricing-content">
                  {language === 'ar'
                    ? 'يسمح لك أودو بإعداد قوائم أسعار متعددة وإدارة الخصومات وتكوين متغيرات المنتج مثل الحجم أو اللون أو النوع. يمكنك أيضاً إنشاء خيارات بيع إضافي أو إضافات ضمن نفس عرض الأسعار.'
                    : 'Odoo allows you to set up multiple price lists, manage discounts, and configure product variants like size, color, or type. You can also create upsell or add-on options within the same quotation.'
                  }
                </p>
                
                <p>
                  {language === 'ar'
                    ? 'هذا مفيد بشكل خاص في المملكة العربية السعودية، حيث غالباً ما يطلب العملاء تسعيراً مخصصاً أو طلبات بالجملة. وجود هذه الخيارات مدمجة في نظامك يضمن أوقات استجابة أسرع وتحكماً أفضل في الأسعار.'
                    : 'This is especially helpful in Saudi Arabia, where customers often request customized pricing or bulk orders. Having these options built into your system ensures faster response times and better pricing control.'
                  }
                </p>

                {/* Section 3 */}
                <h2 id="mobile" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-mobile-title">
                  {language === 'ar' ? '3. إدارة المبيعات أثناء التنقل' : '3. Manage Sales on the Go'}
                </h2>

                <p data-testid="text-mobile-content">
                  {language === 'ar'
                    ? 'غالباً ما تلتقي فرق المبيعات في المملكة العربية السعودية بالعملاء عبر مدن أو مناطق مختلفة. تتيح واجهة أودو للهاتف المحمول لفريقك إنشاء عروض الأسعار ومراجعة تفاصيل العملاء والتقاط التوقيعات الرقمية مباشرة من هواتفهم أو أجهزتهم اللوحية.'
                    : 'Sales teams in Saudi Arabia often meet clients across different cities or regions. Odoo\'s mobile interface lets your team create quotes, review customer details, and capture digital signatures directly from their phones or tablets.'
                  }
                </p>
                
                <p>
                  {language === 'ar'
                    ? 'تساعد هذه الميزة فريقك على البقاء منتجاً سواء كانوا في المكتب أو في موقع العميل أو يزورون مشروع بناء.'
                    : 'This feature helps your team stay productive whether they are in the office, at a client site, or visiting a construction project.'
                  }
                </p>

                {/* Section 4 */}
                <h2 id="integration" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-integration-title">
                  {language === 'ar' ? '4. التكامل مع CRM والمخزون والمحاسبة' : '4. Integration with CRM, Inventory, and Accounting'}
                </h2>

                <p data-testid="text-integration-content">
                  {language === 'ar'
                    ? 'تتصل وحدة أودو المبيعات بأدوات الأعمال الرئيسية الأخرى مثل CRM والمخزون والمحاسبة. عندما يتم تأكيد عرض الأسعار، يتم تحديث توفر المنتج تلقائياً وإنشاء فاتورة وتسجيل البيع في تقاريرك المالية.'
                    : 'The Odoo Sales module connects with other key business tools like CRM, Inventory, and Accounting. When a quotation is confirmed, it automatically updates product availability, creates an invoice, and records the sale in your financial reports.'
                  }
                </p>
                
                <p>
                  {language === 'ar'
                    ? 'هذا يوفر الوقت ويمنع الإدخال المزدوج ويضمن بيانات دقيقة عبر شركتك بالكامل. بالنسبة للشركات السعودية، هذا يعني تسليماً أسرع وتنسيقاً أفضل بين الأقسام.'
                    : 'This saves time, prevents double entry, and ensures accurate data across your entire company. For Saudi businesses, this means faster delivery and better coordination between departments.'
                  }
                </p>

                {/* Section 5 */}
                <h2 id="saudi-market" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-saudi-title">
                  {language === 'ar' ? '5. لماذا يناسب أودو المبيعات السوق السعودي' : '5. Why Odoo Sales Fits the Saudi Market'}
                </h2>
                
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'متاح باللغة العربية ويدعم تخطيط من اليمين إلى اليسار.' : 'Available in Arabic and supports right-to-left layout.'}</li>
                  <li>{language === 'ar' ? 'متوافق تماماً مع متطلبات ضريبة القيمة المضافة السعودية وهيئة الزكاة والضريبة والجمارك للفواتير الإلكترونية.' : 'Fully compatible with Saudi VAT and ZATCA e-invoicing requirements.'}</li>
                  <li>{language === 'ar' ? 'يتوسع بسهولة للشركات الصغيرة أو المتوسطة أو الكبيرة.' : 'Scales easily for small, medium, or large companies.'}</li>
                  <li>{language === 'ar' ? 'يعمل بشكل جيد للصناعات مثل المقاولات والتجارة والتصنيع.' : 'Works well for industries like contracting, trading, and manufacturing.'}</li>
                  <li>{language === 'ar' ? 'يوفر رؤية كاملة من عرض الأسعار إلى الدفع.' : 'Provides full visibility from quotation to payment.'}</li>
                </ul>

                <p>
                  {language === 'ar'
                    ? 'باختيار أودو، يمكن للشركات في المملكة العربية السعودية إدارة عملية المبيعات بالكامل في نظام موثوق واحد يتبع القوانين والمعايير المحلية.'
                    : 'By choosing Odoo, companies in Saudi Arabia can manage their entire sales process in one reliable system that follows local laws and standards.'
                  }
                </p>

                {/* Section 6 */}
                <h2 id="get-started" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-started-title">
                  {language === 'ar' ? '6. كيف تبدأ' : '6. How to Get Started'}
                </h2>
                
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'حدد تدفق المبيعات الخاص بك: عميل محتمل ← عرض أسعار ← طلب ← فاتورة ← تسليم.' : 'Define your sales flow: Lead → Quotation → Order → Invoice → Delivery.'}</li>
                  <li>{language === 'ar' ? 'قم بإعداد منتجاتك ومتغيراتها وقوائم الأسعار قبل الإطلاق.' : 'Set up your products, variants, and price lists before launch.'}</li>
                  <li>{language === 'ar' ? 'درب فريق المبيعات الخاص بك على استخدام النظام على سطح المكتب والهاتف المحمول.' : 'Train your sales team to use the system on desktop and mobile.'}</li>
                  <li>{language === 'ar' ? 'قم بدمج المخزون لتتبع المخزون تلقائياً.' : 'Integrate Inventory to track stock automatically.'}</li>
                  <li>{language === 'ar' ? 'اربط المحاسبة لإنشاء فواتير متوافقة على الفور.' : 'Connect Accounting to generate compliant invoices instantly.'}</li>
                  <li>{language === 'ar' ? 'راقب المقاييس الرئيسية مثل معدل التحويل ووقت دورة المبيعات.' : 'Monitor key metrics like conversion rate and sales cycle time.'}</li>
                </ul>

                {/* Conclusion */}
                <h2 id="conclusion" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-conclusion-title">
                  {language === 'ar' ? 'الخاتمة' : 'Conclusion'}
                </h2>
                
                <p data-testid="text-conclusion-content">
                  {language === 'ar'
                    ? 'إذا كانت شركتك في المملكة العربية السعودية لا تزال تتعامل مع المبيعات من خلال رسائل البريد الإلكتروني أو جداول البيانات، فقد حان الوقت لتحديث عمليتك. يمنحك أودو المبيعات كل ما تحتاجه لإدارة خط أنابيب المبيعات وعروض الأسعار وعلاقات العملاء في مكان واحد.'
                    : 'If your company in Saudi Arabia is still handling sales through emails or spreadsheets, it is time to modernize your process. Odoo Sales gives you everything you need to manage your sales pipeline, quotations, and customer relationships in one place.'
                  }
                </p>
                
                <p>
                  {language === 'ar'
                    ? 'يساعدك على توفير الوقت وتقليل الأخطاء وتحسين رضا العملاء. سواء كنت تدير شركة تجارية صغيرة أو مؤسسة كبيرة، يجعل أودو المبيعات العمليات اليومية أبسط وأسرع وأكثر شفافية.'
                    : 'It helps you save time, reduce mistakes, and improve customer satisfaction. Whether you run a small trading company or a large enterprise, Odoo Sales makes daily operations simpler, faster, and more transparent.'
                  }
                </p>

              </article>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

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
import accountingBannerPath from "@assets/Simplify Your Business Finances with Odoo Accounting and Finance 1_1760298444353.png";

export default function OdooAccountingBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "تبسيط أموال عملك مع أودو المحاسبة والمالية"
    : "Simplify Your Business Finances with Odoo Accounting and Finance";
  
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
          ? 'أودو المحاسبة السعودية | إدارة الفواتير وضريبة القيمة المضافة والمالية بسهولة'
          : 'Odoo Accounting Saudi Arabia | Manage Invoices, VAT, and Finances Easily'
        }
        description={language === 'ar'
          ? 'اكتشف كيف تساعد أودو المحاسبة الشركات السعودية في التعامل مع الفواتير والتسوية المصرفية والامتثال لضريبة القيمة المضافة بنظام بسيط واحد.'
          : 'Discover how Odoo Accounting helps Saudi companies handle invoicing, bank reconciliation, and VAT compliance with one simple system.'
        }
        keywords={language === 'ar'
          ? [
              'أودو المحاسبة السعودية',
              'نظام المحاسبة أودو',
              'إدارة الفواتير أودو',
              'ضريبة القيمة المضافة أودو',
              'امتثال هيئة الزكاة والضريبة والجمارك',
              'الفواتير الإلكترونية السعودية',
              'التسوية المصرفية أودو',
              'التقارير المالية'
            ]
          : [
              'Odoo Accounting Saudi Arabia',
              'Odoo accounting system',
              'Odoo invoice management',
              'Odoo VAT compliance',
              'ZATCA compliance',
              'Saudi e-invoicing',
              'Odoo bank reconciliation',
              'Financial reporting'
            ]
        }
        ogType="article"
      />
      
      {/* Banner */}
      <section className="relative">
        <div className="w-full h-auto">
          <img 
            src={accountingBannerPath} 
            alt={language === 'ar' ? 'تبسيط أموال عملك مع أودو المحاسبة والمالية' : 'Simplify Your Business Finances with Odoo Accounting and Finance'} 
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
                  {language === 'ar' ? 'المحاسبة والمالية' : 'Accounting & Finance'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span data-testid="text-date">{language === 'ar' ? '13 أكتوبر 2025' : 'October 13, 2025'}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span data-testid="text-read-time">{language === 'ar' ? '10 دقائق قراءة' : '10 min read'}</span>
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
                  ? 'تبسيط أموال عملك مع أودو المحاسبة والمالية'
                  : 'Simplify Your Business Finances with Odoo Accounting and Finance'
                }
              </h1>
              
              <p className={`text-xl text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`} data-testid="text-description">
                {language === 'ar'
                  ? 'اكتشف كيف تساعد أودو المحاسبة الشركات السعودية في التعامل مع الفواتير والتسوية المصرفية والامتثال لضريبة القيمة المضافة بنظام بسيط واحد.'
                  : 'Discover how Odoo Accounting helps Saudi companies handle invoicing, bank reconciliation, and VAT compliance with one simple system.'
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
                      <a href="#all-in-one" className="hover:text-primary transition-colors" data-testid="link-toc-all-in-one">
                        {language === 'ar' ? 'إدارة مالية شاملة' : 'All-in-One Financial Management'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#invoicing" className="hover:text-primary transition-colors" data-testid="link-toc-invoicing">
                        {language === 'ar' ? 'الفواتير والمدفوعات الآلية' : 'Automated Invoicing and Payments'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#bank-sync" className="hover:text-primary transition-colors" data-testid="link-toc-bank">
                        {language === 'ar' ? 'التزامن والتسوية المصرفية' : 'Bank Synchronization and Reconciliation'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#vat-compliance" className="hover:text-primary transition-colors" data-testid="link-toc-vat">
                        {language === 'ar' ? 'امتثال ضريبة القيمة المضافة وهيئة الزكاة والضريبة والجمارك' : 'VAT and ZATCA Compliance'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#reporting" className="hover:text-primary transition-colors" data-testid="link-toc-reporting">
                        {language === 'ar' ? 'التقارير المالية الفورية' : 'Real-Time Financial Reporting'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#integration" className="hover:text-primary transition-colors" data-testid="link-toc-integration">
                        {language === 'ar' ? 'التكامل مع وحدات أودو الأخرى' : 'Integration with Other Odoo Modules'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#why-choose" className="hover:text-primary transition-colors" data-testid="link-toc-why">
                        {language === 'ar' ? 'لماذا تختار أودو المحاسبة' : 'Why Choose Odoo Accounting'}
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
                    ? 'في عالم الأعمال سريع الحركة اليوم، يعد الحفاظ على تنظيم أموالك أمراً ضرورياً. تواجه الشركات في المملكة العربية السعودية متطلبات متزايدة للدقة والامتثال والسرعة في إدارة حساباتها. لا يزال الكثيرون يعتمدون على جداول البيانات اليدوية أو الأنظمة المنفصلة، والتي يمكن أن تؤدي إلى تأخيرات وأخطاء.'
                    : 'In today\'s fast-moving business world, keeping your finances organized is essential. Companies in Saudi Arabia face growing demands for accuracy, compliance, and speed in managing their accounts. Many still rely on manual spreadsheets or disconnected systems, which can lead to delays and errors.'
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? 'توفر أودو المحاسبة والمالية نظاماً كاملاً وسهل الاستخدام يتعامل مع كل شيء من الفواتير والمصروفات إلى التسوية المصرفية والتقارير المالية. يساعد الشركات على الامتثال لقوانين ضريبة القيمة المضافة السعودية وإدارة أموالها بكفاءة أكبر.'
                    : 'Odoo Accounting and Finance provides a complete, easy-to-use system that handles everything from invoices and expenses to bank reconciliation and financial reporting. It helps businesses stay compliant with Saudi VAT laws and manage their finances more efficiently.'
                  }
                </p>

                {/* Section 1: All-in-One Financial Management */}
                <h2 id="all-in-one" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-all-in-one-title">
                  {language === 'ar' ? '1. إدارة مالية شاملة' : '1. All-in-One Financial Management'}
                </h2>
                
                <p data-testid="text-all-in-one-content">
                  {language === 'ar'
                    ? 'يجمع أودو جميع الأنشطة المالية في منصة واحدة. يمكنك إدارة الفواتير والمصروفات والمعاملات المصرفية والتقارير دون التبديل بين الأدوات. سواء كنت تدير متجر بيع بالتجزئة أو شركة بناء أو أعمال تجارية، يمنحك أودو صورة واضحة عن أدائك المالي في الوقت الفعلي.'
                    : 'Odoo brings all financial activities into one platform. You can manage invoicing, expenses, bank transactions, and reports without switching between tools. Whether you run a retail store, construction company, or trading business, Odoo gives you a clear picture of your financial performance in real time.'
                  }
                </p>
                
                <h3 className="font-black text-[#000000]">
                  {language === 'ar' ? 'الميزات الرئيسية:' : 'Key Features:'}
                </h3>
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'إدارة دفاتر المبيعات والمشتريات والمصروفات في مكان واحد.' : 'Manage sales, purchase, and expense journals in one place.'}</li>
                  <li>{language === 'ar' ? 'تسجيل وتتبع كل معاملة بدقة.' : 'Record and track every transaction accurately.'}</li>
                  <li>{language === 'ar' ? 'التكامل مع وحدات أودو الأخرى مثل المبيعات والمخزون والمشاريع.' : 'Integrate with other Odoo modules such as Sales, Inventory, and Projects.'}</li>
                </ul>

                {/* Section 2: Automated Invoicing and Payments */}
                <h2 id="invoicing" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-invoicing-title">
                  {language === 'ar' ? '2. الفواتير والمدفوعات الآلية' : '2. Automated Invoicing and Payments'}
                </h2>

                <p data-testid="text-invoicing-content">
                  {language === 'ar'
                    ? 'يجعل أودو الفوترة بسيطة وسريعة. يمكنك إنشاء فواتير مباشرة من أوامر المبيعات وتتبع حالة الدفع وتعيين تذكيرات تلقائية للفواتير غير المدفوعة.'
                    : 'Odoo makes invoicing simple and fast. You can create invoices directly from sales orders, track payment status, and set automatic reminders for unpaid invoices.'
                  }
                </p>
                
                <h3 className="font-black text-[#000000]">
                  {language === 'ar' ? 'الفوائد للشركات السعودية:' : 'Benefits for Saudi Businesses:'}
                </h3>
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'فوترة أسرع مع حساب دقيق لضريبة القيمة المضافة.' : 'Faster invoicing with accurate VAT calculation.'}</li>
                  <li>{language === 'ar' ? 'دعم عملات متعددة وشركات متعددة.' : 'Support for multiple currencies and multiple companies.'}</li>
                  <li>{language === 'ar' ? 'التكامل مع بوابات الدفع لتحصيل سلس عبر الإنترنت.' : 'Integration with payment gateways for smooth online collections.'}</li>
                </ul>

                <p>
                  {language === 'ar'
                    ? 'يساعد هذا الشركات في الحفاظ على تدفق نقدي أفضل وتجنب تأخيرات الدفع.'
                    : 'This helps companies maintain better cash flow and avoid payment delays.'
                  }
                </p>

                {/* Section 3: Bank Synchronization and Reconciliation */}
                <h2 id="bank-sync" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-bank-title">
                  {language === 'ar' ? '3. التزامن والتسوية المصرفية' : '3. Bank Synchronization and Reconciliation'}
                </h2>

                <p data-testid="text-bank-content">
                  {language === 'ar'
                    ? 'يتصل أودو بحساباتك المصرفية لاستيراد المعاملات تلقائياً. يجعل التسوية سهلة من خلال مطابقة مدفوعاتك ومصروفاتك بسرعة ودقة.'
                    : 'Odoo connects with your bank accounts to import transactions automatically. It makes reconciliation easy by matching your payments and expenses quickly and accurately.'
                  }
                </p>
                
                <h3 className="font-black text-[#000000]">
                  {language === 'ar' ? 'الميزات:' : 'Features:'}
                </h3>
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'مزامنة تلقائية لتغذية البنك.' : 'Automatic bank feed synchronization.'}</li>
                  <li>{language === 'ar' ? 'اقتراحات تسوية ذكية.' : 'Smart reconciliation suggestions.'}</li>
                  <li>{language === 'ar' ? 'عرض لوحة المعلومات لجميع المعاملات الواردة والصادرة.' : 'Dashboard view of all incoming and outgoing transactions.'}</li>
                </ul>

                <p>
                  {language === 'ar'
                    ? 'بالنسبة للشركات في المملكة العربية السعودية التي تتعامل مع حسابات متعددة، توفر هذه الميزة الوقت وتقلل من أخطاء الإدخال اليدوي.'
                    : 'For companies in Saudi Arabia handling multiple accounts, this feature saves time and reduces manual entry errors.'
                  }
                </p>

                {/* Section 4: VAT and ZATCA Compliance */}
                <h2 id="vat-compliance" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-vat-title">
                  {language === 'ar' ? '4. امتثال ضريبة القيمة المضافة وهيئة الزكاة والضريبة والجمارك للمملكة العربية السعودية' : '4. VAT and ZATCA Compliance for Saudi Arabia'}
                </h2>

                <p data-testid="text-vat-content">
                  {language === 'ar'
                    ? 'أودو المحاسبة محلية بالكامل للمملكة العربية السعودية. يضمن الامتثال الكامل لضريبة القيمة المضافة وتكامل الفواتير الإلكترونية لهيئة الزكاة والضريبة والجمارك. يمكنك إنشاء فواتير تلبي المعايير السعودية وتتبع جميع التقارير الضريبية بسهولة.'
                    : 'Odoo Accounting is fully localized for Saudi Arabia. It ensures complete VAT compliance and ZATCA e-invoicing integration. You can generate invoices that meet Saudi standards and keep track of all tax reports easily.'
                  }
                </p>
                
                <h3 className="font-black text-[#000000]">
                  {language === 'ar' ? 'الفوائد المحلية:' : 'Local Benefits:'}
                </h3>
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'حساب تلقائي لضريبة القيمة المضافة بنسبة 15٪ على المعاملات.' : 'Automatic calculation of 15% VAT on transactions.'}</li>
                  <li>{language === 'ar' ? 'تنسيق الفواتير الإلكترونية المعتمد من قبل هيئة الزكاة والضريبة والجمارك المرحلة الثانية.' : 'E-invoicing format approved by ZATCA Phase 2.'}</li>
                  <li>{language === 'ar' ? 'قوالب فواتير باللغتين العربية والإنجليزية متاحة.' : 'Arabic and English invoice templates available.'}</li>
                </ul>

                <p>
                  {language === 'ar'
                    ? 'يضمن ذلك أن عملك يلبي جميع اللوائح الحكومية دون جهد إضافي.'
                    : 'This ensures that your business meets all government regulations without additional effort.'
                  }
                </p>

                {/* Section 5: Real-Time Financial Reporting */}
                <h2 id="reporting" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-reporting-title">
                  {language === 'ar' ? '5. التقارير المالية الفورية' : '5. Real-Time Financial Reporting'}
                </h2>
                
                <p data-testid="text-reporting-content">
                  {language === 'ar'
                    ? 'يوفر أودو تقارير مالية مفصلة محدثة دائماً. يمكنك عرض الأرباح والخسائر والميزانية العمومية وتقارير التدفق النقدي في ثوانٍ. تساعد هذه التقارير أصحاب الأعمال والمديرين على اتخاذ قرارات واثقة بناءً على بيانات دقيقة.'
                    : 'Odoo provides detailed financial reports that are always up to date. You can view profit and loss, balance sheets, and cash flow reports in seconds. These reports help business owners and managers make confident decisions based on accurate data.'
                  }
                </p>
                
                <h3 className="font-black text-[#000000]">
                  {language === 'ar' ? 'المزايا:' : 'Advantages:'}
                </h3>
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'وصول فوري إلى ملخصات مالية.' : 'Instant access to financial summaries.'}</li>
                  <li>{language === 'ar' ? 'تتبع الربحية حسب القسم.' : 'Department-wise profitability tracking.'}</li>
                  <li>{language === 'ar' ? 'تصدير التقارير إلى Excel أو PDF للاجتماعات أو عمليات التدقيق.' : 'Export reports to Excel or PDF for meetings or audits.'}</li>
                </ul>

                {/* Section 6: Integration with Other Odoo Modules */}
                <h2 id="integration" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-integration-title">
                  {language === 'ar' ? '6. التكامل مع وحدات أودو الأخرى' : '6. Integration with Other Odoo Modules'}
                </h2>

                <p data-testid="text-integration-content">
                  {language === 'ar'
                    ? 'تعمل وحدة المحاسبة والمالية مع تطبيقات أودو الأخرى مثل المبيعات والمخزون والمشاريع والموارد البشرية. كل معاملة مالية من هذه الأقسام تحدث حساباتك تلقائياً، مما يضمن الدقة الكاملة.'
                    : 'The Accounting and Finance module works with other Odoo applications such as Sales, Inventory, Projects, and HR. Every financial transaction from these departments automatically updates your accounts, ensuring complete accuracy.'
                  }
                </p>
                
                <h3 className="font-black text-[#000000]">
                  {language === 'ar' ? 'أمثلة:' : 'Examples:'}
                </h3>
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'يُنشئ أمر مبيعات مؤكد فاتورة تلقائياً.' : 'A confirmed sales order creates an invoice automatically.'}</li>
                  <li>{language === 'ar' ? 'تحدث المشتريات كلاً من المخزون وحسابات المصروفات.' : 'Purchases update both inventory and expense accounts.'}</li>
                  <li>{language === 'ar' ? 'تضاف سجلات الرواتب من الموارد البشرية مباشرة إلى دفاترك المالية.' : 'Payroll records from HR are added directly to your financial books.'}</li>
                </ul>

                <p>
                  {language === 'ar'
                    ? 'يمنحك هذا التكامل رؤية كاملة لأداء شركتك دون عمل يدوي إضافي.'
                    : 'This integration gives you a full view of your company\'s performance without extra manual work.'
                  }
                </p>

                {/* Section 7: Why Choose Odoo Accounting */}
                <h2 id="why-choose" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-why-title">
                  {language === 'ar' ? '7. لماذا تختار أودو المحاسبة' : '7. Why Choose Odoo Accounting'}
                </h2>
                
                <p data-testid="text-why-content">
                  {language === 'ar'
                    ? 'يساعد أودو الشركات السعودية على تبسيط المحاسبة وتقليل الأخطاء اليدوية والبقاء ملتزمة باللوائح. إنه مثالي للشركات الصغيرة والكبيرة التي تريد نظام محاسبة موثوق وحديث وسهل الإدارة.'
                    : 'Odoo helps Saudi businesses simplify accounting, reduce manual errors, and stay compliant with regulations. It is ideal for both small and large companies that want a reliable, modern, and easy-to-manage accounting system.'
                  }
                </p>
                
                <h3 className="font-black text-[#000000]">
                  {language === 'ar' ? 'باختصار:' : 'In summary:'}
                </h3>
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'لوحة معلومات بسيطة وبديهية.' : 'Simple and intuitive dashboard.'}</li>
                  <li>{language === 'ar' ? 'محلية بالكامل لضريبة القيمة المضافة السعودية وهيئة الزكاة والضريبة والجمارك.' : 'Fully localized for Saudi VAT and ZATCA.'}</li>
                  <li>{language === 'ar' ? 'رؤية مالية في الوقت الفعلي.' : 'Real-time financial visibility.'}</li>
                  <li>{language === 'ar' ? 'يعمل بسلاسة مع وحدات الأعمال الأخرى.' : 'Works smoothly with other business modules.'}</li>
                </ul>

                {/* Conclusion */}
                <h2 id="conclusion" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-conclusion-title">
                  {language === 'ar' ? 'الخاتمة' : 'Conclusion'}
                </h2>
                
                <p data-testid="text-conclusion-content">
                  {language === 'ar'
                    ? 'تمنح أودو المحاسبة والمالية الشركات السعودية السيطرة الكاملة على أموالها. يساعد في إدارة الفوترة والمدفوعات والامتثال الضريبي بكفاءة، مع تقليل الوقت المستغرق في العمل اليدوي.'
                    : 'Odoo Accounting and Finance gives Saudi companies complete control over their finances. It helps manage billing, payments, and tax compliance efficiently, while reducing the time spent on manual work.'
                  }
                </p>
                
                <p>
                  {language === 'ar'
                    ? 'إذا كان عملك لا يزال يعتمد على مسك الدفاتر التقليدي أو أنظمة متعددة، فهذا هو الوقت المناسب للانتقال إلى حل محاسبي حديث وموثوق. مع أودو، يمكنك إدارة كل شيء في مكان واحد والتركيز أكثر على تنمية عملك.'
                    : 'If your business still relies on traditional bookkeeping or multiple systems, this is the right time to move to a modern and reliable accounting solution. With Odoo, you can manage everything in one place and focus more on growing your business.'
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

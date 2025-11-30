import { useState } from "react";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useHreflang } from "@/hooks/useHreflang";
import { Link } from "wouter";
import { 
  Phone,
  User,
  Mail,
  Linkedin,
  ArrowLeft,
  Calendar,
  Clock,
  Share2,
  X,
  Twitter
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import bannerPath from "@assets/Finding the Right Odoo ERP Partner in Saudi Arabia Key Factors for Success Banner_1764529079730.png";
import thumbnailPath from "@assets/Finding the Right Odoo ERP Partner in Saudi Arabia Key Factors for Success Thumbnail_1764530272323.png";
import implementationJourneyPath from "@assets/Odoo Implementation Journey_1764529739652.png";
import partnerChecklistPath from "@assets/Odoo Partner Checklist_1764529782938.png";

export default function FindingRightOdooPartnerBlogPost() {
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar'
    ? "أفضل شريك Odoo ERP في المملكة العربية السعودية - دليل الاختيار"
    : "Finding the Right Odoo ERP Partner in Saudi Arabia – Key Factors for Success";
  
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
          ? "أفضل شريك Odoo ERP في المملكة العربية السعودية - دليل الاختيار"
          : "Best Odoo ERP Partner in Saudi Arabia – Selection Guide"}
        description={language === 'ar'
          ? "تعرف على كيفية تقييم واختيار أفضل شريك Odoo ERP في المملكة العربية السعودية لنجاح التطبيق والدعم والامتثال المحلي."
          : "Learn how to evaluate and select the best Odoo ERP partner in KSA for successful implementation, support, and local compliance."}
        ogImage={thumbnailPath}
        hreflangLinks={hreflangLinks}
      />

      <main className="pb-8">
        {/* Banner Section */}
        <section className="relative">
          <div className="w-full h-auto">
            <img 
              src={bannerPath} 
              alt={blogTitle}
              className="w-full h-auto object-contain"
            />
          </div>
          <div className="container mx-auto px-4 absolute top-0 left-0 right-0 pt-4 z-10">
            <div className="max-w-6xl mx-auto">
              <Link href={language === 'ar' ? "/ar/blog" : "/blog"}>
                <Button variant="secondary" className="rounded-full" size="sm">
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
                  {language === 'ar' ? 'شركاء أودو' : 'Odoo Partners'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '30 نوفمبر 2025' : 'November 30, 2025'}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '10 دقيقة قراءة' : '10 min read'}</span>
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
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/>
                            </svg>
                          </Button>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              
              <h1 className={`text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-4 leading-tight ${language === 'ar' ? 'text-right' : ''}`}>
                {blogTitle}
              </h1>
              
              <p className={`text-lg md:text-xl text-gray-600 mb-6 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'تعلم كيفية تقييم واختيار أفضل شريك Odoo ERP في المملكة العربية السعودية. استكشف المعايير الأساسية والخبرة المطلوبة والمنهجية المنظمة لنجاح التطبيق والامتثال المحلي.'
                  : 'Learn how to evaluate and select the best Odoo ERP partner in KSA. Discover the key criteria, required expertise, and structured methodology for successful implementation and local compliance.'
                }
              </p>

              {/* Author Info */}
              <div className={`flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-8 h-8 text-gray-500" />
                </div>
                <div>
                  <h3 className="font-black text-lg">
                    {language === 'ar' ? 'محمد روشان' : 'Muhammed Roshan'}
                  </h3>
                  <p className="text-gray-600 text-sm mb-1">
                    {language === 'ar' 
                      ? 'مستشار أودو الوظيفي | أنظمة الإدارة الدقيقة'
                      : 'Odoo Functional Consultant | Accurate Management Systems'
                    }
                  </p>
                  <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <a href="https://www.linkedin.com/in/muhammed-roshan/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a href="mailto:info@accurates.com.sa" className="text-gray-600 hover:text-primary">
                      <Mail className="w-4 h-4" />
                    </a>
                    <a href="https://wa.me/966536326303" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {/* Introduction */}
              <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''} mb-12`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? 'مقدمة' : 'Introduction'}
                </h2>
                
                <p className="text-lg leading-relaxed text-gray-700 mb-4">
                  {language === 'ar'
                    ? 'يتسارع التحول الرقمي في المملكة العربية السعودية بوتيرة لم تشهدها من قبل. مع دفع رؤية 2030 للشركات الصغيرة والمتوسطة والمؤسسات الكبرى نحو تحديث العمليات وتقليل العمليات اليدوية وتطبيق أسلوب عمل أذكى، أصبح نظام Odoo أحد أكثر منصات ERP المفضلة في المملكة.'
                    : 'Digital transformation in Saudi Arabia is accelerating faster than ever before. With Vision 2030 pushing SMEs and large enterprises to modernize operations, reduce manual processes, and implement smarter workflows, Odoo has become one of the most preferred ERP platforms across the Kingdom.'
                  }
                </p>

                <p className="text-lg leading-relaxed text-gray-700 mb-4">
                  {language === 'ar'
                    ? 'لكن اختيار شريك Odoo ERP في المملكة العربية السعودية ليس مجرد قرار شراء - إنه اختيار حليف تكنولوجي طويل الأمد سيشكل طريقة عمل عملك لسنوات. الخيار الخاطئ يمكن أن يسبب انقطاعات في سير العمل وأخطاء في المحاسبة وعدم الامتثال والمشاريع المتأخرة والاستثمارات المهدرة.'
                    : 'But selecting an Odoo ERP partner in Saudi Arabia is not just a purchase decision—it\'s choosing a long-term technology ally who will shape how your business runs for years. A wrong choice can cause workflow breakdowns, accounting errors, non-compliance, delayed projects, and wasted investment.'
                  }
                </p>

                <p className="text-lg leading-relaxed text-gray-700">
                  {language === 'ar'
                    ? 'يساعدك هذا الدليل الشامل على تقييم الشركاء بذكاء واختيار الشريك الذي يمكنه توفير حلول Odoo قابلة للتوسع وممتثلة وجاهزة للعمل.'
                    : 'This detailed guide helps Saudi businesses evaluate partners intelligently and select the one who can deliver scalable, compliant, and business-ready Odoo solutions.'
                  }
                </p>
              </div>

              {/* Section 1: Understanding Local Saudi Business Requirements */}
              <div className={`prose prose-lg max-w-none mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? '1. فهم متطلبات الأعمال المحلية السعودية' : '1. Understanding Local Saudi Business Requirements'}
                </h2>
                
                <p className="text-gray-700 mb-4">
                  {language === 'ar'
                    ? 'الشركات السعودية لها هياكل تشغيلية تختلف بشكل كبير عن المناطق الأخرى. يجب على شريك Odoo القادر أن يفهم:'
                    : 'Saudi businesses have operational structures that differ significantly from other regions. A capable Odoo partner must understand:'
                  }
                </p>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {language === 'ar' ? '✔ سير عمل المقاولات' : '✔ Contracting workflows'}
                    </h3>
                    <p className="text-gray-700 mb-3">
                      {language === 'ar'
                        ? 'تعتمد شركات المقاولات السعودية بشكل كبير على:'
                        : 'Saudi contracting companies rely heavily on:'
                      }
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                      <li>{language === 'ar' ? 'جداول الكميات والأسعار (BOQ)' : 'BOQs'}</li>
                      <li>{language === 'ar' ? 'الفواتير التدريجية' : 'Progressive billing'}</li>
                      <li>{language === 'ar' ? 'الاحتفاظ (الضمانات)' : 'Retention'}</li>
                      <li>{language === 'ar' ? 'طلبات المواد' : 'Material requisitions'}</li>
                      <li>{language === 'ar' ? 'تكاليف المشروع' : 'Project costing'}</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {language === 'ar' ? '✔ التجارة والجملة' : '✔ Trading & wholesale'}
                    </h3>
                    <p className="text-gray-700 mb-3">
                      {language === 'ar'
                        ? 'يجب على الشركاء فهم:'
                        : 'Partners must understand:'
                      }
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                      <li>{language === 'ar' ? 'المستودعات متعددة الفروع' : 'Multi-branch warehousing'}</li>
                      <li>{language === 'ar' ? 'تتبع الدفعات والمسلسلات' : 'Serial/batch tracking'}</li>
                      <li>{language === 'ar' ? 'المشتريات المستندة على العطاءات' : 'Tender-based procurement'}</li>
                      <li>{language === 'ar' ? 'قوائم الأسعار بالريال السعودي' : 'Price lists in SAR'}</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {language === 'ar' ? '✔ البيع بالتجزئة ونقاط البيع' : '✔ Retail & POS'}
                    </h3>
                    <p className="text-gray-700 mb-3">
                      {language === 'ar'
                        ? 'يجب أن يتكامل Odoo مع:'
                        : 'Odoo must integrate with:'
                      }
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                      <li>{language === 'ar' ? 'بوابات الدفع المحلية' : 'Local payment gateways'}</li>
                      <li>{language === 'ar' ? 'خيارات CAF/Knet' : 'CAF/Knet options'}</li>
                      <li>{language === 'ar' ? 'الباركود و RFID' : 'Barcode/RFID'}</li>
                      <li>{language === 'ar' ? 'سير عمل الكاشير' : 'Cashier workflows'}</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {language === 'ar' ? '✔ المحاسبة المستندة على ZATCA' : '✔ ZATCA-based accounting'}
                    </h3>
                    <p className="text-gray-700 mb-3">
                      {language === 'ar'
                        ? 'قوانين المحاسبة السعودية صارمة. يجب أن يعرف الشريك:'
                        : 'Saudi accounting rules are strict. The partner must know:'
                      }
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                      <li>{language === 'ar' ? 'الفواتير الإلكترونية المرحلة الثانية' : 'Phase 2 e-invoicing'}</li>
                      <li>{language === 'ar' ? 'أختام QR/MR' : 'QR/MR stamps'}</li>
                      <li>{language === 'ar' ? 'مخططات XML' : 'XML schemas'}</li>
                      <li>{language === 'ar' ? 'سجلات التدقيق' : 'Audit logs'}</li>
                    </ul>
                  </div>
                </div>

                <p className="text-gray-700 mt-6 font-semibold">
                  {language === 'ar'
                    ? 'إذا لم يفهم الشريك العمليات السعودية، سيفشل ERP - بغض النظر عن جودة Odoo.'
                    : 'If the partner does not understand Saudi operations, the ERP will fail—no matter how good Odoo is.'
                  }
                </p>
              </div>

              {/* Section 2: Proven Track Record */}
              <div className={`prose prose-lg max-w-none mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? '2. سجل تطبيق مثبت في المملكة' : '2. Proven KSA Implementation Track Record'}
                </h2>
                
                <p className="text-gray-700 mb-4 font-semibold">
                  {language === 'ar'
                    ? 'الخبرة تخبرك بكل شيء. يجب أن يُظهر الشريك القوي:'
                    : 'Experience tells everything. A strong partner will show:'
                  }
                </p>

                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>{language === 'ar' ? 'دراسات حالة سعودية حقيقية' : 'real Saudi case studies'}</li>
                  <li>{language === 'ar' ? 'لوحات معلومات مخصصة بنيت بالفعل' : 'custom dashboards they have built'}</li>
                  <li>{language === 'ar' ? 'عينات فواتير معتمدة من ZATCA' : 'ZATCA-approved invoice samples'}</li>
                  <li>{language === 'ar' ? 'إعدادات POS والبيع بالتجزئة' : 'POS and retail setups'}</li>
                  <li>{language === 'ar' ? 'نشر متعدد الفروع' : 'multi-branch deployments'}</li>
                  <li>{language === 'ar' ? 'سير عمل التصنيع أو اللوجستيات' : 'manufacturing or logistic workflows'}</li>
                </ul>

                <p className="text-gray-700 mt-6">
                  {language === 'ar'
                    ? 'هذا يدل على أنهم حلوا مشاكل حقيقية، وليس مجرد التجريب.'
                    : 'This shows they have solved real problems, not just experimented.'
                  }
                </p>
              </div>

              {/* Section 3: Technical Team */}
              <div className={`prose prose-lg max-w-none mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? '3. فريق تقني-وظيفي قوي' : '3. Strong Technical–Functional Team Composition'}
                </h2>
                
                <p className="text-gray-700 mb-6">
                  {language === 'ar'
                    ? 'تطبيقات ERP الناجحة تحتاج إلى الوضوح الوظيفي والعمق التقني معاً.'
                    : 'Successful ERP implementations need both functional clarity and technical depth.'
                  }
                </p>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {language === 'ar' ? 'المستشارون الوظيفيون' : 'Functional consultants'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar'
                        ? 'يترجمون احتياجات عملك إلى سير عمل.'
                        : 'They translate your business needs into workflows.'
                      }
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {language === 'ar' ? 'المطورون التقنيون' : 'Technical developers'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar'
                        ? 'يصممون التطبيقات المخصصة والواجهات البرمجية والأتمتة.'
                        : 'They code custom apps, APIs, and automation.'
                      }
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {language === 'ar' ? 'فنيو ضمان الجودة' : 'QA testers'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar'
                        ? 'يضمنون أن نظامك موثوق وخالي من الأخطاء.'
                        : 'They ensure your system is reliable and bug-free.'
                      }
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {language === 'ar' ? 'مهندسو الدعم والصيانة' : 'Support & maintenance engineers'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar'
                        ? 'يحافظون على تشغيل ERP بسلاسة بعد الانطلاق.'
                        : 'They keep your ERP running smoothly after go-live.'
                      }
                    </p>
                  </div>
                </div>

                <p className="text-gray-700 mt-6 font-semibold">
                  {language === 'ar'
                    ? 'الشريك الجيد يمتلك جميع الأعمدة الأربعة.'
                    : 'A good partner has all four pillars.'
                  }
                </p>
              </div>

              {/* Section 4: ZATCA Mastery */}
              <div className={`prose prose-lg max-w-none mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? '4. إتقان امتثال ZATCA المرحلة الثانية' : '4. Mastery of ZATCA Phase 2 Compliance'}
                </h2>
                
                <p className="text-gray-700 mb-4 font-semibold">
                  {language === 'ar'
                    ? 'ZATCA هي أكبر دفعة رقمنة في المملكة. يجب على شريك Odoo الخبير التعامل مع:'
                    : 'ZATCA is the largest digitization push in KSA. An expert Odoo partner must handle:'
                  }
                </p>

                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>{language === 'ar' ? 'الختم التشفيري للأجهزة' : 'Device cryptographic sealing'}</li>
                  <li>{language === 'ar' ? 'توليد فواتير XML' : 'XML invoice generation'}</li>
                  <li>{language === 'ar' ? 'تضمين رموز QR' : 'QR code embedding'}</li>
                  <li>{language === 'ar' ? 'واجهات برمجية التخليص والتقرير' : 'Clearance & reporting APIs'}</li>
                  <li>{language === 'ar' ? 'تكامل CSP' : 'CSP integration'}</li>
                  <li>{language === 'ar' ? 'قواعد الأرشفة' : 'Archiving rules'}</li>
                  <li>{language === 'ar' ? 'معالجة الأخطاء بناءً على سجلات اختبار ZATCA' : 'Error-handling based on ZATCA test logs'}</li>
                </ul>

                <p className="text-gray-700 mt-6 font-semibold">
                  {language === 'ar'
                    ? 'خطأ واحد يمكن أن يسبب عقوبات. هذا وحده يزيل 80% من البائعين عديمي الخبرة.'
                    : 'One mistake can cause penalties. This alone filters 80% of inexperienced vendors.'
                  }
                </p>
              </div>

              {/* Section 5: Implementation Methodology */}
              <div className={`prose prose-lg max-w-none mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? '5. منهجية منظمة وشفافة' : '5. Clear & Transparent Implementation Methodology'}
                </h2>
                
                <p className="text-gray-700 mb-6">
                  {language === 'ar'
                    ? 'الشركاء الأفضل يتبعون عملية متوقعة ومنظمة:'
                    : 'Top partners follow a predictable, structured process:'
                  }
                </p>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {language === 'ar' ? 'الخطوة 1: تحليل المتطلبات' : 'Step 1: Requirement Analysis'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar' ? 'ورش عمل مع جميع الأقسام.' : 'Workshops with all departments.'}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {language === 'ar' ? 'الخطوة 2: وثيقة المخطط' : 'Step 2: Blueprint Documentation'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar' ? 'وثيقة مفصلة توضح سير العمل بالضبط.' : 'Detailed document showing exact workflows.'}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {language === 'ar' ? 'الخطوة 3: تكوين النظام' : 'Step 3: System Configuration'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar' ? 'إعداد الوحدات والأذونات والخطة المحاسبية.' : 'Setting up modules, permissions, and chart of accounts.'}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {language === 'ar' ? 'الخطوة 4: التطوير والتكاملات' : 'Step 4: Development & Integrations'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar' ? 'وحدات مخصصة وأتمتة ولوحات معلومات.' : 'Custom modules, automation, dashboards.'}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {language === 'ar' ? 'الخطوة 5: تدريب الموظفين' : 'Step 5: Staff Training'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar' ? 'جلسات عملية للمستخدمين.' : 'Hands-on sessions for users.'}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {language === 'ar' ? 'الخطوة 6: اختبار المستخدمين' : 'Step 6: UAT Testing'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar' ? 'تتحقق العمليات من كل عملية.' : 'Business verifies every process.'}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {language === 'ar' ? 'الخطوة 7: الانطلاق' : 'Step 7: Go-Live'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar' ? 'التبديل من سير العمل اليدوي إلى الرقمي.' : 'Switch from manual to digital workflow.'}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {language === 'ar' ? 'الخطوة 8: الدعم المستمر' : 'Step 8: Ongoing Support'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar' ? 'إصلاح الأخطاء والتحسينات الصغيرة والتقارير الجديدة.' : 'Bug fixes, small enhancements, new reports.'}
                    </p>
                  </div>
                </div>

                <p className="text-gray-700 mt-6 font-semibold">
                  {language === 'ar'
                    ? 'مع هذا الانضباط، ينطلق معظم الشركات الصغيرة والمتوسطة السعودية في 45-90 يوماً.'
                    : 'With this discipline, most SMEs in Saudi go live in 45–90 days.'
                  }
                </p>
              </div>

              {/* Implementation Journey Infographic */}
              <div className="mb-12">
                <Card className="bg-gradient-to-br from-primary/5 to-transparent border-primary/20 overflow-hidden">
                  <CardContent className="p-0">
                    <img 
                      src={implementationJourneyPath}
                      alt={language === 'ar' ? 'رحلة تطبيق Odoo' : 'Odoo Implementation Journey'}
                      className="w-full h-auto object-contain"
                    />
                  </CardContent>
                </Card>
                <p className={`text-sm text-gray-600 mt-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تتبع معظم الشركات السعودية عملية منظمة تضمن تحويل ناجح وسلس من الأنظمة اليدوية إلى Odoo.'
                    : 'Most Saudi companies follow a structured journey from requirements through support, ensuring smooth transformation.'
                  }
                </p>
              </div>

              {/* Section 6: Long-Term Support */}
              <div className={`prose prose-lg max-w-none mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? '6. الدعم طويل الأمد والموثوقية' : '6. Long-Term Support & Reliability'}
                </h2>
                
                <p className="text-gray-700 mb-4 font-semibold">
                  {language === 'ar'
                    ? 'ERP ليس مشروع أسبوع واحد. يجب على شريكك الالتزام بـ:'
                    : 'ERP is not a one-week job. Your partner must commit to:'
                  }
                </p>

                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>{language === 'ar' ? 'اتفاقيات مستويات الخدمة (SLAs)' : 'SLAs'}</li>
                  <li>{language === 'ar' ? 'مورد دعم مخصص' : 'dedicated support resource'}</li>
                  <li>{language === 'ar' ? 'WhatsApp + تذاكر الدعم' : 'WhatsApp + Ticketing'}</li>
                  <li>{language === 'ar' ? 'أوقات استجابة سريعة' : 'fast response times'}</li>
                  <li>{language === 'ar' ? 'مساعدة في الترقية' : 'upgrade assistance'}</li>
                  <li>{language === 'ar' ? 'إضافة ميزات جديدة مع نمو عملك' : 'adding new features as you grow'}</li>
                </ul>

                <p className="text-gray-700 mt-6">
                  {language === 'ar'
                    ? 'الشركاء الجيدون يصبحون مستشاري التحول الرقمي طويل الأمد.'
                    : 'Good partners become long-term digital transformation advisors.'
                  }
                </p>
              </div>

              {/* Partner Checklist Infographic */}
              <div className="mb-12">
                <Card className="bg-gradient-to-br from-primary/5 to-transparent border-primary/20 overflow-hidden">
                  <CardContent className="p-0">
                    <img 
                      src={partnerChecklistPath}
                      alt={language === 'ar' ? 'قائمة فحص اختيار شريك Odoo' : 'Odoo Partner Selection Checklist'}
                      className="w-full h-auto object-contain"
                    />
                  </CardContent>
                </Card>
                <p className={`text-sm text-gray-600 mt-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'هذه القائمة توضح جميع العناصر الحاسمة التي يجب أن يمتلكها شريك Odoo القوي لضمان نجاح التطبيق في المملكة.'
                    : 'This checklist covers all critical factors to evaluate before selecting your Odoo partner for KSA implementation.'
                  }
                </p>
              </div>

              {/* Conclusion */}
              <div className={`prose prose-lg max-w-none mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? 'الخلاصة' : 'Conclusion'}
                </h2>
                
                <p className="text-lg leading-relaxed text-gray-700">
                  {language === 'ar'
                    ? 'اختيار شريك Odoo ERP المناسب في المملكة العربية السعودية هو أساس رحلتك الرقمية. عندما تختار شريكاً لديه خبرة سعودية، وإتقان ZATCA، وخبرة مثبتة، ومنهجية قوية، يصبح نظام Odoo الخاص بك أصلاً - وليس صداعاً. استثمر الوقت في تقييم الشركاء بعناية، وستحصد الفوائد لسنوات قادمة.'
                    : 'Choosing the right Odoo ERP partner in KSA is the foundation of your digital journey. When you select a partner with Saudi expertise, ZATCA mastery, proven experience, and a strong methodology, your ERP becomes an asset—not a headache. Invest time in evaluating partners carefully, and you will reap the benefits for years to come.'
                  }
                </p>
              </div>

              {/* CTA Section */}
              <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-8 text-center mb-12">
                <h2 className={`text-2xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'هل أنت مستعد لاختيار الشريك المناسب؟' : 'Ready to Choose the Right Odoo Partner?'}
                </h2>
                <p className={`text-lg text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? (
                      <>
                        اتصل بنا اليوم للحصول على <Link href="/ar/services/odoo-consultation" className="text-primary hover:underline font-semibold">استشارة مجانية</Link> واكتشف كيف يمكن لأنظمة الإدارة الدقيقة أن تكون شريكك الموثوق به في Odoo.
                      </>
                    )
                    : (
                      <>
                        Contact us today for a <Link href="/services/odoo-consultation" className="text-primary hover:underline font-semibold">free consultation</Link> and discover how Accurate Management Systems can be your trusted Odoo partner.
                      </>
                    )
                  }
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button onClick={handleCall} className="bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-3 rounded-lg">
                    <Phone className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    {language === 'ar' ? 'احجز استشارة' : 'Schedule Consultation'}
                  </Button>
                  <Link href={language === 'ar' ? "/ar/contact" : "/contact"}>
                    <Button variant="outline" className="font-semibold px-6 py-3 rounded-lg">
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

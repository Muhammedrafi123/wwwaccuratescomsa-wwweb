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
  Phone
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import odooImplementationBannerPath from "@assets/Odoo Implementation Services in Saudi Arabia – Driving Digital Transformation banner_1763243176346.png";
import odooJourneyPath from "@assets/Your Odoo ERP Journey_1763243278602.png";
import erpChallengesPath from "@assets/ERP implementation Challenges_1763243285716.png";

export default function OdooImplementationDrivingTransformationBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  console.log('Blog post language:', language);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar' 
    ? "خدمات تنفيذ Odoo في المملكة العربية السعودية - قيادة التحول الرقمي"
    : "Odoo Implementation Services in Saudi Arabia – Driving Digital Transformation";
  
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
          ? "خدمات تنفيذ Odoo في المملكة العربية السعودية - قيادة التحول الرقمي"
          : "Odoo Implementation Services in Saudi Arabia – Driving Digital Transformation"
        }
        description={language === 'ar'
          ? "اكتشف كيف يمكن لخدمات تنفيذ Odoo ERP أن تقود التحول الرقمي لأعمالك في المملكة العربية السعودية. تنفيذ احترافي وتخصيص ودعم من أكيوريتس."
          : "Discover how Odoo ERP implementation services can drive digital transformation for your business in Saudi Arabia. Expert implementation, customization, and support from Accurates."
        }
        keywords={[
          "Odoo implementation Saudi Arabia",
          "Odoo ERP services",
          "Digital transformation KSA",
          "ERP implementation",
          "Odoo customization",
          "Business automation Saudi Arabia",
          "Odoo partner KSA",
          "Enterprise resource planning"
        ]}
        ogType="article"
        alternateLanguages={hreflangLinks.map(link => ({ hrefLang: link.lang, href: link.url }))}
      />
      <main className="pb-8">
        {/* Hero Section */}
        {/* Banner */}
        <section className="relative">
          <div className="w-full h-auto">
            <img 
              src={odooImplementationBannerPath} 
              alt={language === 'ar'
                ? "خدمات تنفيذ Odoo في المملكة العربية السعودية - قيادة التحول الرقمي"
                : "Odoo Implementation Services in Saudi Arabia – Driving Digital Transformation"
              }
              className="w-full h-auto object-contain"
            />
          </div>
          <div className="container mx-auto px-4 absolute top-0 left-0 right-0 pt-4 z-10">
            <div className="max-w-6xl mx-auto">
              <Link href={language === 'ar' ? "/ar/blog" : "/blog"}>
                <Button variant="secondary" className="mb-4 rounded-full" size="sm" data-testid="button-back-to-blog">
                  <ArrowLeft className="h-4 w-4 mr-2" /> 
                  {language === 'ar' ? "العودة للمدونة" : "Back to Blog"}
                </Button>
              </Link>
            </div>
          </div>
        </section>
        
        {/* Blog Header */}
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="inline-block bg-primary/10 text-primary text-sm px-3 py-1 rounded-full font-black">
                  {language === 'ar' ? "تنفيذ ERP" : "ERP Implementation"}
                </span>
                <div className="flex items-center text-gray-500 text-sm">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>{language === 'ar' ? "١٥ نوفمبر ٢٠٢٥" : "November 15, 2025"}</span>
                </div>
                <div className="flex items-center text-gray-500 text-sm">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{language === 'ar' ? "٨ دقائق قراءة" : "8 min read"}</span>
                </div>
                <div className="flex items-center ml-auto">
                  <Popover open={shareOpen} onOpenChange={setShareOpen}>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="rounded-full" size="sm" data-testid="button-share">
                        <Share2 className="h-4 w-4 mr-2" /> 
                        {language === 'ar' ? "مشاركة" : "Share"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-2" side="bottom" align="end">
                      <div className="grid gap-2">
                        <div className="flex items-center justify-between p-2">
                          <h4 className="font-semibold text-sm">{language === 'ar' ? "مشاركة المقال" : "Share this article"}</h4>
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
                          />
                          <Button onClick={handleCopyLink} variant="ghost" size="icon" className="h-6 w-6" data-testid="button-copy-link">
                            {copied ? 
                              <span className="text-xs text-green-600">Copied!</span> 
                              : <Copy className="h-3 w-3" />
                            }
                          </Button>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-black text-[#000000] mb-4">
                {language === 'ar' 
                  ? "خدمات تنفيذ Odoo في المملكة العربية السعودية - قيادة التحول الرقمي"
                  : "Odoo Implementation Services in Saudi Arabia – Driving Digital Transformation"
                }
              </h1>
              
              <p className="text-xl text-gray-700 mb-6">
                {language === 'ar'
                  ? "في المشهد التجاري المتطور في المملكة العربية السعودية، أصبح اعتماد الأنظمة الحديثة أولوية. اكتشف كيف يمكن لتنفيذ Odoo ERP تحويل أعمالك مع الخدمات الخبيرة من أكيوريتس."
                  : "In Saudi Arabia's evolving business landscape, adopting modern systems is becoming a priority. Discover how Odoo ERP implementation can transform your business with expert services from Accurates."
                }
              </p>
              
              {/* Author Info */}
              <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-gray-500" />
                </div>
                <div>
                  <h3 className="font-black text-lg">
                    {language === 'ar' ? "محمد روشان" : "Muhammed Roshan"}
                  </h3>
                  <p className="text-gray-600 text-sm mb-1">
                    {language === 'ar'
                      ? "مستشار Odoo الوظيفي | أنظمة الإدارة الدقيقة"
                      : "Odoo Functional Consultant | Accurate Management Systems"
                    }
                  </p>
                  <div className="flex items-center gap-3">
                    <a href="https://www.linkedin.com/company/accurate-management-systems/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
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
              
              <div className="flex justify-start mb-4">
                <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-4 py-2 rounded-lg inline-flex items-center">
                  {language === 'ar' ? (
                    <>
                      <span className="ml-1 font-black">شريك</span>
                      <span className="font-black text-xl mx-1">Odoo</span>
                      <span className="mr-1 font-black">فضي معتمد</span>
                    </>
                  ) : (
                    <>
                      <span className="mr-1 font-black">Certified</span>
                      <span className="font-black text-xl mx-1">Odoo</span>
                      <span className="ml-1 font-black">Silver Partner</span>
                    </>
                  )}
                </div>
              </div>
              
              {/* Table of Contents */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <h3 className="font-black text-lg mb-4">
                    {language === 'ar' ? "جدول المحتويات" : "Table of Contents"}
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center">
                      <ChevronRight className="w-4 h-4 mr-2 text-primary" />
                      <a href="#introduction" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "المقدمة" : "Introduction"}
                      </a>
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="w-4 h-4 mr-2 text-primary" />
                      <a href="#why-choose-odoo" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "لماذا تختار Odoo ERP في المملكة العربية السعودية؟" : "Why Choose Odoo ERP in Saudi Arabia?"}
                      </a>
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="w-4 h-4 mr-2 text-primary" />
                      <a href="#implementation-services" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "ما تتضمنه خدمات تنفيذ Odoo الاحترافية" : "What Professional Odoo Implementation Services Include"}
                      </a>
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="w-4 h-4 mr-2 text-primary" />
                      <a href="#challenges" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "معالجة تحديات ERP الشائعة" : "Addressing Common ERP Challenges"}
                      </a>
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="w-4 h-4 mr-2 text-primary" />
                      <a href="#accurates" className="hover:text-primary transition-colors">
                        {language === 'ar' ? "أكيوريتس: أكثر من ١٢ عامًا من تنفيذ Odoo" : "Accurates: 12+ Years of Odoo Implementation"}
                      </a>
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="w-4 h-4 mr-2 text-primary" />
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
              <div className="prose prose-lg prose-teal max-w-none">
                <h2 id="introduction" className="scroll-mt-20 font-black text-[#000000]">
                  {language === 'ar' ? "المقدمة" : "Introduction"}
                </h2>
                <p>
                  {language === 'ar'
                    ? "في المشهد التجاري المتطور في المملكة العربية السعودية، أصبح اعتماد الأنظمة الحديثة أولوية. تتجه المزيد من الشركات إلى تخطيط موارد المؤسسات (ERP) لتبسيط العمليات والبقاء في المقدمة. من المتوقع أن يصل سوق ERP في المملكة العربية السعودية إلى 111 مليون دولار بحلول عام 2025 ويصل إلى ما يقرب من 469 مليون دولار بحلول عام 2030، بدعم من دفعة رؤية 2030 للابتكار. ضمن هذا النمو، اكتسب Odoo ERP اهتمامًا لكونه مرنًا وفعالاً من حيث التكلفة ومناسبًا تمامًا للمتطلبات المحلية."
                    : "In Saudi Arabia's evolving business landscape, adopting modern systems is becoming a priority. More companies are turning to Enterprise Resource Planning (ERP) to simplify operations and stay ahead. The ERP market in Saudi Arabia is expected to hit $111 million by 2025 and reach nearly $469 million by 2030, supported by Vision 2030's push for innovation. Within this growth, Odoo ERP has gained attention for being flexible, cost-effective, and well-suited to local requirements."
                  }
                </p>
                
                <h2 id="why-choose-odoo" className="scroll-mt-20 font-black text-[#000000] mt-8">
                  {language === 'ar' ? "لماذا تختار Odoo ERP في المملكة العربية السعودية؟" : "Why Choose Odoo ERP in Saudi Arabia?"}
                </h2>
                <p>
                  {language === 'ar' ? "يوفر Odoo مزايا واضحة للشركات في المملكة:" : "Odoo offers clear advantages for businesses in the Kingdom:"}
                </p>
                
                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "شامل ومعياري" : "Comprehensive Yet Modular"}
                </h3>
                <p>
                  {language === 'ar' ? (
                    <>يوفر Odoo أكثر من 30 تطبيقًا (<Link href={language === 'ar' ? "/ar/blog/odoo-accounting-complete-guide" : "/blog/odoo-accounting-complete-guide"} className="text-primary hover:underline">المحاسبة</Link>، المخزون، <Link href={language === 'ar' ? "/ar/blog/odoo-crm-complete-guide" : "/blog/odoo-crm-complete-guide"} className="text-primary hover:underline">إدارة علاقات العملاء</Link>، <Link href={language === 'ar' ? "/ar/blog/odoo-hrms-complete-guide" : "/blog/odoo-hrms-complete-guide"} className="text-primary hover:underline">الموارد البشرية</Link>، إلخ)، وتحتاج فقط إلى تنفيذ ما يناسب عملك. هذا يحافظ على انخفاض التكاليف ويضمن عدم إثقالك بميزات غير مستخدمة. مع نمو شركتك، يمكنك إضافة المزيد من التطبيقات حسب الحاجة.</>
                  ) : (
                    <>Odoo provides over 30 apps (<Link href="/blog/odoo-accounting-complete-guide" className="text-primary hover:underline">accounting</Link>, inventory, <Link href="/blog/odoo-crm-complete-guide" className="text-primary hover:underline">CRM</Link>, <Link href="/blog/odoo-hrms-complete-guide" className="text-primary hover:underline">HR</Link>, etc.), and you only need to implement what suits your business. This keeps costs low and ensures you're not burdened by unused features. As your company grows, you can add more apps as needed.</>
                  )}
                </p>
                
                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "فعال من حيث التكلفة" : "Cost-Effective"}
                </h3>
                <p>
                  {language === 'ar' ? (
                    <>مقارنة بأنظمة مثل <Link href={language === 'ar' ? "/ar/blog/odoo-vs-sap-2025" : "/blog/odoo-vs-sap-2025"} className="text-primary hover:underline">SAP</Link> أو <Link href={language === 'ar' ? "/ar/blog/odoo-vs-oracle-2025" : "/blog/odoo-vs-oracle-2025"} className="text-primary hover:underline">Oracle</Link>، يعد Odoo أكثر بأسعار معقولة بكثير. لديه نموذج تسعير شفاف، والإصدار مفتوح المصدر مجاني. تدفع مقابل ما تستخدمه، مما يجعله خيارًا ذكيًا للشركات الصغيرة والمتوسطة. اعرف المزيد عن <Link href={language === 'ar' ? "/ar/blog/odoo-erp-implementation-costs" : "/blog/odoo-erp-implementation-costs"} className="text-primary hover:underline">تكاليف تنفيذ Odoo ERP</Link>.</>
                  ) : (
                    <>Compared to systems like <Link href="/blog/odoo-vs-sap-2025" className="text-primary hover:underline">SAP</Link> or <Link href="/blog/odoo-vs-oracle-2025" className="text-primary hover:underline">Oracle</Link>, Odoo is much more affordable. It has a transparent pricing model, and the open-source version is even free. You pay for what you use, which makes it a smart choice for small and mid-sized businesses. Learn more about <Link href="/blog/odoo-erp-implementation-costs" className="text-primary hover:underline">Odoo ERP implementation costs</Link>.</>
                  )}
                </p>
                
                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "قابل للتخصيص وسهل التكامل" : "Customizable and Easy to Integrate"}
                </h3>
                <p>
                  {language === 'ar' ? (
                    <>غالبًا ما تكون لدى الشركات السعودية احتياجات محددة - دعم اللغة العربية، الفواتير الإلكترونية المحلية، أو <Link href={language === 'ar' ? "/ar/blog/odoo-integrations-accurates" : "/blog/odoo-integrations-accurates"} className="text-primary hover:underline">التكامل مع المنصات</Link> مثل مدى. تجعل بنية Odoo من السهل على المطورين تكييف النظام دون تعقيد كبير. يمكن تخصيصه ليناسب عملياتك حقًا.</>
                  ) : (
                    <>Saudi businesses often have specific needs – Arabic support, local e-invoicing, or <Link href="/blog/odoo-integrations-accurates" className="text-primary hover:underline">integration with platforms</Link> like Mada. Odoo's architecture makes it easy for developers to adapt the system without too much complexity. It can be customized to truly fit your processes.</>
                  )}
                </p>
                
                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "محلي ومتوافق" : "Localized and Compliant"}
                </h3>
                <p>
                  {language === 'ar' ? (
                    <>يدعم Odoo اللغة العربية، ويتضمن ميزات لضريبة القيمة المضافة والتأمينات الاجتماعية، ويتصل بمنصات مثل سداد. يساعدك على الالتزام باللوائح المحلية، مثل <Link href={language === 'ar' ? "/ar/blog/zatca-e-invoicing-fatoorah-guide-2025" : "/blog/zatca-e-invoicing-fatoorah-guide-2025"} className="text-primary hover:underline">الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك</Link>. إنه جاهز للعمل ضمن بيئة الأعمال السعودية من اليوم الأول.</>
                  ) : (
                    <>Odoo supports Arabic, includes features for VAT, GOSI, and connects with platforms like SADAD. It helps you stay compliant with local regulations, such as <Link href="/blog/zatca-e-invoicing-fatoorah-guide-2025" className="text-primary hover:underline">ZATCA e-invoicing</Link>. It's ready to work within the Saudi business environment from day one.</>
                  )}
                </p>
                
                <h3 className="font-bold text-[#000000]">
                  {language === 'ar' ? "سهل الاستخدام" : "User-Friendly"}
                </h3>
                <p>
                  {language === 'ar'
                    ? "السبب الشائع لفشل أنظمة ERP هو أن الموظفين يجدونها صعبة الاستخدام. يحتوي Odoo على واجهة نظيفة وحديثة يمكن للموظفين تعلمها بسرعة. مع التدريب المناسب، يمكن لفريقك البدء في استخدام النظام بثقة."
                    : "A common reason ERP systems fail is that employees find them hard to use. Odoo has a clean, modern interface that staff can quickly learn. With proper training, your team can begin using the system with confidence."
                  }
                </p>
                
                <h2 id="implementation-services" className="scroll-mt-20 font-black text-[#000000] mt-8">What Professional Odoo Implementation Services Include</h2>
                <p>
                  A successful ERP rollout goes beyond just installing software. Here's what you can expect from <Link href="/blog/odoo-implementation-services-saudi-arabia" className="text-primary hover:underline">professional implementation services</Link> in Saudi Arabia:
                </p>
                
                {/* Infographic 1: Your Odoo ERP Journey */}
                <figure className="my-8">
                  <img 
                    src={odooJourneyPath} 
                    alt="Your Odoo ERP Journey - Implementation Steps"
                    className="w-full rounded-lg shadow-lg"
                  />
                  <figcaption className="text-center text-sm text-gray-600 mt-2">
                    Your Odoo ERP Journey: From Assessment to Ongoing Support
                  </figcaption>
                </figure>
                
                <h3 className="font-bold text-[#000000]">Business Process Review</h3>
                <p>
                  Specialists collaborate with your team to understand how each department operates. This ensures the system aligns with your workflows and supports any process changes you want to make. Local requirements like accounting standards or currency support are also factored in.
                </p>
                
                <h3 className="font-bold text-[#000000]">Custom Deployment Plan</h3>
                <p>
                  No two companies are alike. Your implementation team will build a plan tailored to your needs. A retail business might use POS and eCommerce apps, while a <Link href="/blog/odoo-manufacturing-complete-guide" className="text-primary hover:underline">manufacturer</Link> might focus on <Link href="/blog/inventory-valuation-odoo-14" className="text-primary hover:underline">inventory</Link> and quality control. The plan will include data migration, app selection, and necessary customizations. Check out our <Link href="/blog/odoo-implementation-steps-guide" className="text-primary hover:underline">step-by-step implementation guide</Link>.
                </p>
                
                <h3 className="font-bold text-[#000000]">Data Migration and Integration</h3>
                <p>
                  Transferring data from older systems can be tricky. Implementation experts use tools to clean, migrate, and test your data before go-live. They can also connect Odoo to other systems you use so everything works together.
                </p>
                
                <h3 className="font-bold text-[#000000]">Training and Change Management</h3>
                <p>
                  Training is a major part of successful ERP use. Implementation teams will guide your staff in both English and Arabic. They also help manage the change within your company, offering resources and support that reduce confusion and mistakes.
                </p>
                
                <h3 className="font-bold text-[#000000]">Go-Live and Ongoing Support</h3>
                <p>
                  During the launch, the team is there to make sure everything runs smoothly and to resolve any issues. Support continues after launch, helping with updates, improvements, or future changes. Since Odoo updates every year, they'll also help keep customizations working with new versions.
                </p>
                
                <h2 id="challenges" className="scroll-mt-20 font-black text-[#000000] mt-8">Addressing Common ERP Challenges</h2>
                <p>
                  <Link href="/blog/erp-implementation-approaches" className="text-primary hover:underline">ERP implementation</Link> comes with potential roadblocks. Here are a few, and how to handle them:
                </p>
                
                {/* Infographic 2: ERP Implementation Challenges */}
                <figure className="my-8">
                  <img 
                    src={erpChallengesPath} 
                    alt="ERP Implementation Challenges in Saudi Arabia"
                    className="w-full rounded-lg shadow-lg"
                  />
                  <figcaption className="text-center text-sm text-gray-600 mt-2">
                    Common ERP Implementation Challenges and How to Overcome Them
                  </figcaption>
                </figure>
                
                <h3 className="font-bold text-[#000000]">Data Issues</h3>
                <p>
                  Combining data from spreadsheets or older systems can lead to errors. Cleaning and standardizing your data before migration helps ensure accurate reports and operations.
                </p>
                
                <h3 className="font-bold text-[#000000]">Resistance to Change</h3>
                <p>
                  People may hesitate to adopt new systems. Involving them early and showing how the new system helps their daily work can ease this. Share early wins and success stories to build support.
                </p>
                
                <h3 className="font-bold text-[#000000]">Too Much or Too Little Customization</h3>
                <p>
                  Too many changes can cause future problems, while too few might not meet your needs. Work with experienced consultants to decide what customizations truly add value. Around 90% of companies tailor their ERP systems to some extent.
                </p>
                
                <h3 className="font-bold text-[#000000]">Scope and Budget Creep</h3>
                <p>
                  Without clear goals, projects can grow beyond the original plan. A phased rollout helps manage this. Start with core modules like <Link href="/blog/odoo-accounting-complete-guide" className="text-primary hover:underline">Accounting</Link>, then expand to areas like <Link href="/blog/odoo-hrms-complete-guide" className="text-primary hover:underline">HR</Link> and <Link href="/blog/odoo-crm-complete-guide" className="text-primary hover:underline">CRM</Link> as the team gets comfortable.
                </p>
                
                <h2 id="accurates" className="scroll-mt-20 font-black text-[#000000] mt-8">Accurates: 12+ Years of Odoo Implementation in Saudi Arabia</h2>
                <p>
                  <Link href="/blog/choosing-odoo-partner-saudi-arabia" className="text-primary hover:underline">Choosing a partner</Link> that knows the local market makes all the difference. Accurates has over 12 years of experience and has delivered 120+ Odoo projects in Saudi Arabia. With 130+ satisfied clients, we understand the unique needs of businesses across the Kingdom.
                </p>
                
                <h3 className="font-bold text-[#000000]">What You Get with Accurates</h3>
                <ul>
                  <li>
                    <strong>Local Understanding:</strong> We know Saudi tax laws, labor regulations, and training needs. We've worked in Riyadh, Jeddah, Dammam, and more.
                  </li>
                  <li>
                    <strong>Proven Process:</strong> Our implementation method focuses on planning and testing to avoid delays and problems.
                  </li>
                  <li>
                    <strong>Advanced Skills:</strong> Our in-house team can build custom modules, integrate with other systems, and ensure everything works well together.
                  </li>
                  <li>
                    <strong>Ongoing Support:</strong> From training new employees to system updates, we're here to help long after the system goes live.
                  </li>
                </ul>
                
                <p>
                  We've helped businesses speed up order processing, track inventory in real time, and close financial reports faster – all by implementing Odoo correctly.
                </p>
                
                <h2 id="conclusion" className="scroll-mt-20 font-black text-[#000000] mt-8">Conclusion</h2>
                <p>
                  Odoo ERP can bring <Link href="/blog/benefits-odoo-implementation-saudi-arabia" className="text-primary hover:underline">major benefits</Link> to your business, especially in a fast-changing environment like Saudi Arabia. But how you implement it makes all the difference. A trusted local partner like Accurates ensures you get a solution that fits your goals, processes, and regulations.
                </p>
                <p>
                  If you're thinking about ERP, let's talk. Accurates is ready to guide you from first steps to a smooth, successful rollout. We'll help you get real results from your Odoo investment.
                </p>
                <p className="font-bold">
                  Interested in Odoo for your business? <Link href="/contact" className="text-primary hover:underline">Contact Accurates</Link> for a consultation and see what we can build together.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        {/* Call to Action */}
        <section className="py-12 bg-gradient-to-br from-primary to-primary/80">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                Ready to Transform Your Business with Odoo?
              </h2>
              <p className="text-lg text-white/90 mb-8">
                Get in touch with our Odoo implementation experts today and discover how we can help you achieve your business goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button size="lg" variant="secondary" className="rounded-full font-bold" data-testid="button-get-started">
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="rounded-full font-bold bg-white text-primary hover:bg-white/90"
                  onClick={handleCall}
                  data-testid="button-call-now"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Call Now
                </Button>
              </div>
            </div>
          </div>
        </section>
        
        {/* Related Articles */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-black mb-8">Related Articles</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <Link href="/blog/odoo-implementation-steps-guide">
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <CardContent className="p-6">
                      <h3 className="font-bold text-lg mb-2">Odoo Implementation Steps Guide</h3>
                      <p className="text-gray-600 text-sm mb-4">
                        A comprehensive guide to implementing Odoo ERP successfully in your organization.
                      </p>
                      <div className="flex items-center text-primary font-semibold text-sm">
                        Read More <ArrowRight className="ml-1 h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
                
                <Link href="/blog/choosing-odoo-partner-saudi-arabia">
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <CardContent className="p-6">
                      <h3 className="font-bold text-lg mb-2">Choosing the Right Odoo Partner in Saudi Arabia</h3>
                      <p className="text-gray-600 text-sm mb-4">
                        Learn what to look for when selecting an Odoo implementation partner.
                      </p>
                      <div className="flex items-center text-primary font-semibold text-sm">
                        Read More <ArrowRight className="ml-1 h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
                
                <Link href="/blog/odoo-erp-implementation-costs">
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <CardContent className="p-6">
                      <h3 className="font-bold text-lg mb-2">Odoo ERP Implementation Costs</h3>
                      <p className="text-gray-600 text-sm mb-4">
                        Understand the pricing and costs involved in implementing Odoo ERP.
                      </p>
                      <div className="flex items-center text-primary font-semibold text-sm">
                        Read More <ArrowRight className="ml-1 h-4 w-4" />
                      </div>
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

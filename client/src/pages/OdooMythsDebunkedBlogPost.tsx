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
import bannerPath from "@assets/Top 5 Myths About Odoo ERP Services in Saudi Arabia (Debunked) Banner_1764530696602.png";
import thumbnailPath from "@assets/Top 5 Myths About Odoo ERP Services in Saudi Arabia (Debunked) Thumbnail_1764530694927.png";
import mythVsRealityPath from "@assets/Odoo Myth vs Reality_1764530833815.png";
import costSavingsPath from "@assets/How Odoo helps businesses save cost_1764530841455.png";

export default function OdooMythsDebunkedBlogPost() {
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar'
    ? "أفضل 5 أساطير حول خدمات Odoo ERP في المملكة العربية السعودية - مفندة"
    : "Top 5 Myths About Odoo ERP Services in Saudi Arabia – Debunked";
  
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
          ? "أفضل 5 أساطير حول خدمات Odoo ERP في المملكة العربية السعودية - مفندة"
          : "Odoo ERP Services Myths vs. Reality in Saudi Arabia"}
        description={language === 'ar'
          ? "فند الأساطير الشائعة حول Odoo ERP في المملكة العربية السعودية. تعرف على الحقيقة حول قابلية التوسع والامتثال والتكاليف."
          : "Debunk common myths about Odoo ERP in Saudi Arabia. Learn the truth about scalability, Arabic support, compliance and more."}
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
                  {language === 'ar' ? 'خدمات أودو' : 'Odoo Services'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '30 نوفمبر 2025' : 'November 30, 2025'}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '8 دقيقة قراءة' : '8 min read'}</span>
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
                  ? 'افضح الأساطير الشائعة حول Odoo ERP التي تعيق الشركات السعودية عن المضي قدماً. اكتشف الحقيقة حول الميزات والامتثال والتكاليف والمرونة والدعم.'
                  : 'Expose the common myths about Odoo ERP holding Saudi companies back. Discover the truth about capabilities, compliance, costs, flexibility, and support.'}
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
                
                <p className="text-lg leading-relaxed text-gray-700">
                  {language === 'ar'
                    ? 'أصبح Odoo ERP أحد أقوى منصات الأعمال للشركات الصغيرة والمتوسطة السعودية، لكن المعلومات الخاطئة موجودة في كل مكان. تتردد العديد من الشركات بسبب افتراضات خاطئة أنشأتها بائعون منخفضو الجودة ومقارنات قديمة وسوء فهم لإمكانيات Odoo. يزيل هذا المقال الالتباس بكشف أفضل 5 أساطير تعيق الشركات السعودية.'
                    : 'Odoo ERP has become one of the most powerful business platforms for Saudi SMEs, yet misinformation is everywhere. Many companies hesitate because of false assumptions created by low-quality vendors, outdated comparisons, and misunderstandings about Odoo\'s capabilities. This blog eliminates confusion by exposing the top 5 myths holding Saudi companies back.'
                  }
                </p>
              </div>

              {/* Myth 1 */}
              <div className={`prose prose-lg max-w-none mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? 'الأسطورة 1: "Odoo أداة محاسبة فقط"' : 'Myth 1: "Odoo is only an accounting tool."'}
                </h2>
                
                <h3 className="text-xl font-bold text-teal-600 mb-3">
                  {language === 'ar' ? 'الحقيقة: Odoo هو نظام تشغيل أعمال كامل.' : 'Reality: Odoo is a complete business operating system.'}
                </h3>

                <p className="text-gray-700 mb-4">
                  {language === 'ar'
                    ? 'نعم، Odoo لديه محاسبة عالمية الجودة، لكن ذلك واحد فقط من أكثر من 40 وحدة. يغطي Odoo:'
                    : 'Yes, Odoo has world-class accounting, but that is only 1 of its 40+ modules. Odoo covers:'
                  }
                </p>

                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>CRM</li>
                  <li>{language === 'ar' ? 'المبيعات' : 'Sales'}</li>
                  <li>{language === 'ar' ? 'المخزون والمستودعات' : 'Inventory & Warehouse'}</li>
                  <li>{language === 'ar' ? 'الشراء' : 'Procurement'}</li>
                  <li>{language === 'ar' ? 'إدارة المشاريع' : 'Project Management'}</li>
                  <li>{language === 'ar' ? 'الموارد البشرية والرواتب والتقييمات' : 'HR, Payroll, Appraisals'}</li>
                  <li>{language === 'ar' ? 'التصنيع' : 'Manufacturing'}</li>
                  <li>POS {language === 'ar' ? 'للبيع بالتجزئة' : 'for retail'}</li>
                  <li>B2B {language === 'ar' ? 'بوابات' : 'portals'}</li>
                  <li>{language === 'ar' ? 'دعم العملاء' : 'Customer support'}</li>
                </ul>

                <p className="text-gray-700 mt-6">
                  {language === 'ar'
                    ? 'تستخدم الشركات السعودية من قطاعات الخدمات اللوجستية والبيع بالتجزئة والمقاولات والتجارة والطب Odoo لتشغيل جميع الأقسام على نظام واحد متكامل.'
                    : 'Saudi companies from logistics, retail, contracting, trading, and medical sectors use Odoo to run all departments on one integrated system.'
                  }
                </p>
              </div>

              {/* Myth 2 */}
              <div className={`prose prose-lg max-w-none mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? 'الأسطورة 2: "Odoo غير متوافق مع ZATCA"' : 'Myth 2: "Odoo is not ZATCA compliant."'}
                </h2>
                
                <h3 className="text-xl font-bold text-teal-600 mb-3">
                  {language === 'ar' ? 'الحقيقة: Odoo متوافق بالكامل عند تكوينه بواسطة شريك خبير.' : 'Reality: Odoo is fully compliant when configured by an expert partner.'}
                </h3>

                <p className="text-gray-700 mb-4">
                  {language === 'ar'
                    ? 'تتطلب ZATCA المرحلة الثانية:'
                    : 'ZATCA Phase 2 requires:'
                  }
                </p>

                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>{language === 'ar' ? 'فواتير XML' : 'XML invoices'}</li>
                  <li>{language === 'ar' ? 'أختام التشفير' : 'Cryptographic stamps'}</li>
                  <li>QR {language === 'ar' ? 'رمز' : 'code'}</li>
                  <li>{language === 'ar' ? 'واجهة برمجية التخليص' : 'Clearance API'}</li>
                  <li>{language === 'ar' ? 'التقارير الدورية' : 'Periodic reporting'}</li>
                  <li>{language === 'ar' ? 'التكامل مع CSP' : 'Integration with CSP'}</li>
                  <li>{language === 'ar' ? 'الأرشفة' : 'Archiving'}</li>
                </ul>

                <p className="text-gray-700 mt-6">
                  {language === 'ar'
                    ? 'يدعم Odoo كل هذه الميزات عند التطبيق بشكل صحيح. الأسطورة موجودة لأن البائعين عديمي الخبرة فشلوا أثناء التدقيق. تحقق من مقالنا على '
                    : 'Odoo supports all of these features when implemented correctly. The myth exists because inexperienced vendors failed during audits. Learn more in our '
                  }
                  <Link href={language === 'ar' ? '/ar/blog/zatca-e-invoicing-fatoorah-guide-2025' : '/blog/zatca-e-invoicing-fatoorah-guide-2025'} className="text-primary hover:underline font-semibold">
                    {language === 'ar' ? 'دليل ZATCA الشامل' : 'comprehensive ZATCA guide'}
                  </Link>
                  {language === 'ar' ? '.' : '.'}
                </p>
              </div>

              {/* Myth vs Reality Infographic */}
              <div className="mb-12">
                <Card className="bg-gradient-to-br from-primary/5 to-transparent border-primary/20 overflow-hidden">
                  <CardContent className="p-0">
                    <img 
                      src={mythVsRealityPath}
                      alt={language === 'ar' ? 'الأسطورة مقابل الواقع' : 'Myth vs Reality'}
                      className="w-full h-auto object-contain"
                    />
                  </CardContent>
                </Card>
                <p className={`text-sm text-gray-600 mt-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'رؤية واضحة لأساطير Odoo الشائعة والحقائق التي تدحضها.'
                    : 'A clear view of common Odoo myths and the facts that debunk them.'
                  }
                </p>
              </div>

              {/* Myth 3 */}
              <div className={`prose prose-lg max-w-none mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? 'الأسطورة 3: "تطبيق Odoo يستغرق وقتاً طويلاً"' : 'Myth 3: "Odoo takes a long time to implement."'}
                </h2>
                
                <h3 className="text-xl font-bold text-teal-600 mb-3">
                  {language === 'ar' ? 'الحقيقة: نشر سريع ممكن مع التخطيط الصحيح.' : 'Reality: Fast deployments are possible with proper planning.'}
                </h3>

                <p className="text-gray-700 mb-4">
                  {language === 'ar'
                    ? 'يستغرق مشروع Odoo المنظم بشكل جيد في المملكة:'
                    : 'A well-structured Odoo project in KSA takes:'
                  }
                </p>

                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>{language === 'ar' ? 'الشركة الصغيرة: 30 إلى 45 يوماً' : 'Small business: 30-45 days'}</li>
                  <li>{language === 'ar' ? 'الحجم المتوسط: 60 إلى 90 يوماً' : 'Mid-size: 60-90 days'}</li>
                  <li>{language === 'ar' ? 'المشروع الكبير: 90 إلى 150 يوماً' : 'Large enterprise: 90-150 days'}</li>
                </ul>

                <p className="text-gray-700 mt-6 mb-4">
                  {language === 'ar' ? 'التأخيرات تحدث فقط عندما:' : 'Delays happen only when:'}
                </p>

                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>{language === 'ar' ? 'المتطلبات غير واضحة' : 'requirements are unclear'}</li>
                  <li>{language === 'ar' ? 'المخطط مفقود' : 'blueprint is missing'}</li>
                  <li>{language === 'ar' ? 'البائع يفتقر إلى الخبرة' : 'vendor lacks experience'}</li>
                  <li>{language === 'ar' ? 'التخصيصات غير مدارة' : 'customizations are unmanaged'}</li>
                </ul>

                <p className="text-gray-700 mt-6">
                  {language === 'ar'
                    ? 'التصميم المعياري لـ Odoo يمكنه في الواقع تمكين عمليات نشر أسرع من SAP أو Oracle. تحقق من '
                    : 'Odoo\'s modular design actually enables faster rollouts than SAP or Oracle. Learn more about our '
                  }
                  <Link href={language === 'ar' ? '/ar/services/odoo-implementation' : '/services/odoo-implementation'} className="text-primary hover:underline font-semibold">
                    {language === 'ar' ? 'خدمات التطبيق' : 'implementation services'}
                  </Link>
                  {language === 'ar' ? '.' : '.'}
                </p>
              </div>

              {/* Myth 4 */}
              <div className={`prose prose-lg max-w-none mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? 'الأسطورة 4: "Odoo لا يمكنه التعامل مع العمليات على مستوى المؤسسة"' : 'Myth 4: "Odoo cannot handle enterprise-level operations."'}
                </h2>
                
                <h3 className="text-xl font-bold text-teal-600 mb-3">
                  {language === 'ar' ? 'الحقيقة: Odoo يشغل المؤسسات العالمية.' : 'Reality: Odoo powers global enterprises.'}
                </h3>

                <p className="text-gray-700 mb-4">
                  {language === 'ar' ? 'يستخدم Odoo من قبل:' : 'Odoo is used by:'}
                </p>

                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>Toyota</li>
                  <li>Danone</li>
                  <li>WWF</li>
                  <li>Sodexo</li>
                  <li>Hyundai</li>
                  <li>Jumia</li>
                </ul>

                <p className="text-gray-700 mt-6 mb-4">
                  {language === 'ar' ? 'يدعم:' : 'It supports:'}
                </p>

                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>{language === 'ar' ? 'آلاف المستخدمين المتزامنين' : 'thousands of concurrent users'}</li>
                  <li>{language === 'ar' ? 'عمليات معقدة متعددة الفروع' : 'complex multi-branch operations'}</li>
                  <li>{language === 'ar' ? 'عملات متعددة وأنظمة مستودع' : 'multi-currency, multi-warehouse'}</li>
                  <li>{language === 'ar' ? 'التصنيع المتقدم وعناصر تحكم الجودة' : 'advanced manufacturing and quality controls'}</li>
                </ul>

                <p className="text-gray-700 mt-6">
                  {language === 'ar'
                    ? 'الشركات السعودية الكبيرة تشغل Odoo بنجاح مع التطبيقات المخصصة والتكاملات. اكتشف كيف يمكننا المساعدة في '
                    : 'Saudi companies with large teams successfully run Odoo with custom apps and integrations. Discover how we can help with '
                  }
                  <Link href={language === 'ar' ? '/ar/services/odoo-customization' : '/services/odoo-customization'} className="text-primary hover:underline font-semibold">
                    {language === 'ar' ? 'خدمات التخصيص' : 'customization services'}
                  </Link>
                  {language === 'ar' ? '.' : '.'}
                </p>
              </div>

              {/* Myth 5 */}
              <div className={`prose prose-lg max-w-none mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? 'الأسطورة 5: "Odoo رخيص لأنه محدود"' : 'Myth 5: "Odoo is cheap because it is limited."'}
                </h2>
                
                <h3 className="text-xl font-bold text-teal-600 mb-3">
                  {language === 'ar' ? 'الحقيقة: Odoo بأسعار معقولة لأنه مفتوح المصدر ومعياري.' : 'Reality: Odoo is affordable because it is open-source and modular.'}
                </h3>

                <p className="text-gray-700 mb-4">
                  {language === 'ar'
                    ? 'هذا يقلل التكاليف بشكل كبير:'
                    : 'This reduces cost dramatically:'
                  }
                </p>

                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>{language === 'ar' ? 'لا توجد تراخيص باهظة الثمن' : 'No expensive licensing'}</li>
                  <li>{language === 'ar' ? 'لا توجد وحدات مفروضة' : 'No forced modules'}</li>
                  <li>{language === 'ar' ? 'لا يوجد قفل بائع سنوي' : 'No annual vendor lock-in'}</li>
                  <li>{language === 'ar' ? 'تخصيصات صغيرة ممكنة' : 'Small customizations possible'}</li>
                  <li>{language === 'ar' ? 'تكاملات سهلة' : 'Easy integrations'}</li>
                </ul>

                <p className="text-gray-700 mt-6">
                  {language === 'ar'
                    ? 'الشركات الصغيرة والمتوسطة السعودية توفر 40 إلى 60 في المائة سنويا مقارنة بأنظمة ERP التقليدية.'
                    : 'Saudi SMEs save 40% to 60% annually compared to traditional ERP systems.'
                  }
                </p>
              </div>

              {/* Cost Savings Infographic */}
              <div className="mb-12">
                <Card className="bg-gradient-to-br from-primary/5 to-transparent border-primary/20 overflow-hidden">
                  <CardContent className="p-0">
                    <img 
                      src={costSavingsPath}
                      alt={language === 'ar' ? 'كيف يساعد Odoo الشركات على توفير التكاليف' : 'How Odoo Helps Businesses Save Cost'}
                      className="w-full h-auto object-contain"
                    />
                  </CardContent>
                </Card>
                <p className={`text-sm text-gray-600 mt-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'كيف يمكن لـ Odoo أن يساعد الشركات السعودية على توفير 40 إلى 60 في المائة على تكاليف ERP.'
                    : 'How Odoo helps Saudi businesses save 40-60% on ERP costs.'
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
                    ? 'هذه الأساطير تمنع الشركات من اعتماد حلول ERP مرنة وقابلة للتوسع وجاهزة للسعودية. مع شريك تطبيق مناسب، يصبح Odoo أساساً قوياً للأتمتة والامتثال والنمو.'
                    : 'These myths prevent businesses from adopting highly flexible, scalable, and Saudi-ready ERP solutions. With the right implementation partner, Odoo becomes a powerful foundation for automation, compliance, and growth.'
                  }
                </p>
              </div>

              {/* CTA Section */}
              <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-8 text-center mb-12">
                <h2 className={`text-2xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'هل أنت مستعد لاكتشاف الحقيقة عن Odoo؟' : 'Ready to Discover the Truth About Odoo?'}
                </h2>
                <p className={`text-lg text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? (
                      <>
                        اتصل بنا اليوم للحصول على <Link href="/ar/services/odoo-consultation" className="text-primary hover:underline font-semibold">استشارة مجانية</Link> واكتشف كيف يمكن لـ Odoo أن يتحول عملك.
                      </>
                    )
                    : (
                      <>
                        Contact us today for a <Link href="/services/odoo-consultation" className="text-primary hover:underline font-semibold">free consultation</Link> and discover how Odoo can transform your business.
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

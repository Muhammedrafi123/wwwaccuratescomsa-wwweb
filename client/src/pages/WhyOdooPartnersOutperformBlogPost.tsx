import { useState } from "react";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useHreflang } from "@/hooks/useHreflang";
import { Link } from "wouter";
import { 
  ArrowLeft,
  Calendar,
  Clock,
  Share2,
  Mail,
  Linkedin,
  Twitter,
  X,
  User,
  CheckCircle2
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import bannerPath from "@assets/Why Odoo Partners in KSA Outperform Generic ERP Vendors Banner_1764531880575.png";
import thumbnailPath from "@assets/Why Odoo Partners in KSA Outperform Generic ERP Vendors Thumbnail_1764531883061.png";
import comparisonChartPath from "@assets/Odoo Partners vs Generic ERP Vendors_1764531786257.png";
import whySaudiPreferPath from "@assets/Why Saudi Businesses Prefer Odoo_1764531732399.png";

export default function WhyOdooPartnersOutperformBlogPost() {
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  const [shareOpen, setShareOpen] = useState(false);
  
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const blogTitle = language === 'ar'
    ? "لماذا شركاء Odoo في المملكة العربية السعودية يتفوقون على بائعي ERP العام"
    : "Why Odoo Partners in KSA Outperform Generic ERP Vendors";
  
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
          ? "شركاء Odoo المعتمدون في المملكة العربية السعودية - ما يميزهم"
          : "Top Odoo Partners in Saudi Arabia – What Sets Them Apart"
        }
        description={language === 'ar'
          ? "اكتشف كيف يوفر شركاء Odoo المعتمدون في المملكة العربية السعودية التطبيق المحلي والامتثال لـ VAT والعائد على الاستثمار الأسرع مقارنة ببائعي ERP العام."
          : "Explore how certified Odoo partners in Saudi Arabia provide localized implementation, VAT compliance, and faster ROI than generic ERP vendors."
        }
        keywords={language === 'ar'
          ? [
              "شركاء Odoo في السعودية",
              "Odoo ERP المحلي",
              "تطبيق Odoo",
              "شركاء Odoo المعتمدون",
              "ERP مقابل Odoo",
              "دعم Odoo",
              "استشاري Odoo"
            ]
          : [
              "Odoo Partners Saudi Arabia",
              "Odoo ERP Implementation",
              "Certified Odoo Partner",
              "Odoo vs Generic ERP",
              "Odoo Implementation KSA",
              "Odoo Support",
              "Odoo Consultant"
            ]
        }
        ogImage={thumbnailPath}
        ogType="article"
        alternateLanguages={hreflangLinks.map(link => ({ hrefLang: link.lang, href: link.url }))}
      />

      <main className="pb-8">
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
                  <span>{language === 'ar' ? '9 دقيقة قراءة' : '9 min read'}</span>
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
                  ? 'اكتشف السبب وراء اختيار الشركات السعودية لشركاء Odoo المعتمدين على بائعي ERP العام. تعرف على الخبرة المحلية والتطبيق الأسرع والدعم المحسّن والامتثال المضمون.'
                  : 'Discover why Saudi companies choose certified Odoo partners over generic ERP vendors. Learn about local expertise, faster implementation, enhanced support, and guaranteed compliance.'
                }
              </p>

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

        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className={`prose prose-lg max-w-none mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? 'مقدمة' : 'Introduction'}
                </h2>
                
                <p className="text-lg leading-relaxed text-gray-700 mb-4">
                  {language === 'ar'
                    ? 'يتطور المشهد التجاري في المملكة العربية السعودية بسرعة. تريد الشركات أنظمة مرنة وفعالة من حيث التكلفة وجاهزة للسحابة وممتثلة لـ ZATCA يمكنها التوسع. بينما يعد بائعو ERP العام بحلول، يتفوق شركاء Odoo باستمرار عليهم - وهناك أسباب قوية لذلك.'
                    : 'Saudi Arabia\'s business landscape is evolving rapidly. Companies want flexible, cost-efficient, cloud-ready, and ZATCA-compliant systems that can scale. While generic ERP vendors promise solutions, Odoo partners consistently outperform them—and there are strong reasons why.'
                  }
                </p>
                
                <p className="text-lg leading-relaxed text-gray-700">
                  {language === 'ar'
                    ? 'دعنا نستكشف ما يجعل شركاء Odoo الخيار المفضل للتحول الرقمي في المملكة.'
                    : 'Let\'s explore what makes Odoo partners the preferred choice for digital transformation in the Kingdom.'
                  }
                </p>
              </div>

              <div className={`prose prose-lg max-w-none mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? '1. فهم عميق لاللوائح السوق السعودية' : '1. Deep Understanding of Saudi Market Regulations'}
                </h2>
                
                <p className="text-gray-700 mb-4">
                  {language === 'ar'
                    ? 'تتضمن العمليات السعودية متطلبات تنظيمية فريدة يتجاهلها بائعو ERP العام كثيراً.'
                    : 'Saudi operations include unique regulatory requirements that generic ERP vendors often overlook.'
                  }
                </p>

                <p className="text-gray-700 mb-4">
                  {language === 'ar' ? 'يفهم شركاء Odoo:' : 'Odoo partners understand:'}
                </p>

                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>{language === 'ar' ? 'تحويل الفواتير الإلكترونية - المرحلة الثانية من ZATCA' : 'ZATCA Phase 2 e-invoicing'}</li>
                  <li>{language === 'ar' ? 'قواعد GOSI' : 'GOSI rules'}</li>
                  <li>{language === 'ar' ? 'حماية الأجور - WPS' : 'WPS wage protection'}</li>
                  <li>{language === 'ar' ? 'الدليل السعودي للحسابات' : 'Saudi chart of accounts'}</li>
                  <li>{language === 'ar' ? 'سير عمل المقاولات والفواتير المرحلية' : 'Contracting & project billing'}</li>
                  <li>{language === 'ar' ? 'سير عمل نقاط البيع بالتجزئة' : 'Retail POS workflows'}</li>
                  <li>{language === 'ar' ? 'قواعد ضريبة القيمة المضافة 15%' : 'VAT 15% rules'}</li>
                </ul>

                <p className="text-gray-700 mt-4">
                  {language === 'ar'
                    ? 'تسمح هذه الذكاء المحلي لهم بتصميم سير عمل دقيق بدون تخمين.'
                    : 'This local intelligence allows them to design accurate workflows without guesswork.'
                  }
                </p>
              </div>

              <div className={`prose prose-lg max-w-none mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? '2. التطبيق الأسرع مع القوالب السعودية المدمجة' : '2. Faster Implementation With Pre-Built Saudi Templates'}
                </h2>
                
                <p className="text-gray-700 mb-4">
                  {language === 'ar'
                    ? 'يحافظ شركاء Odoo عادة على قوالب KSA جاهزة للنشر للصناعات مثل:'
                    : 'Odoo partners typically maintain ready-to-deploy KSA templates for industries like:'
                  }
                </p>
                
                <p className="text-gray-700 mb-4">
                  {language === 'ar'
                    ? <Link href="/ar/services/odoo-implementation" className="text-primary hover:underline font-semibold">خدمات تطبيق Odoo</Link>
                    : <Link href="/services/odoo-implementation" className="text-primary hover:underline font-semibold">Odoo implementation services</Link>
                  } {language === 'ar'
                    ? 'يمكنها تسريع دورة النشر بشكل كبير للشركات السعودية.'
                    : 'can significantly accelerate the deployment cycle for Saudi companies.'
                  }
                </p>

                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>{language === 'ar' ? 'المقاولات' : 'Contracting'}</li>
                  <li>{language === 'ar' ? 'التجارة' : 'Trading'}</li>
                  <li>{language === 'ar' ? 'الخدمات اللوجستية' : 'Logistics'}</li>
                  <li>{language === 'ar' ? 'البيع بالتجزئة' : 'Retail'}</li>
                  <li>{language === 'ar' ? 'الخدمات' : 'Services'}</li>
                </ul>

                <p className="text-gray-700 mt-4 mb-4">
                  {language === 'ar' ? 'تقلل هذه القوالب وقت التطبيق بنسبة:' : 'These templates reduce implementation time by:'}
                </p>

                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>{language === 'ar' ? '30-50٪ في معظم الحالات' : '30–50% in most cases'}</li>
                  <li>{language === 'ar' ? '70٪ عند الحاجة إلى تخصيصات بسيطة' : '70% when minimal customizations are needed'}</li>
                </ul>

                <p className="text-gray-700 mt-4">
                  {language === 'ar'
                    ? 'عادة ما يبني بائعو ERP العام كل شيء من البداية.'
                    : 'Generic ERP vendors usually build everything from scratch.'
                  }
                </p>
              </div>

              <div className={`prose prose-lg max-w-none mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? '3. الميزة المالية لمنشآت القطاع الصغير والمتوسط السعودية' : '3. Cost Advantage for Saudi SMEs'}
                </h2>
                
                <p className="text-gray-700 mb-4">
                  {language === 'ar' ? 'يوفر شركاء Odoo:' : 'Odoo partners offer:'}
                </p>

                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>{language === 'ar' ? 'تكلفة تطبيق أقل' : 'Lower implementation cost'}</li>
                  <li>{language === 'ar' ? 'تسعير معياري' : 'Modular pricing'}</li>
                  <li>{language === 'ar' ? 'تطوير مخصص بأسعار معقولة' : 'Affordable custom development'}</li>
                  <li>{language === 'ar' ? 'بدون ترخيص للإصدار المجتمعي' : 'Zero licensing for community version'}</li>
                  <li>{language === 'ar' ? 'خطط دفع مرنة' : 'Flexible payment plans'}</li>
                </ul>

                <p className="text-gray-700 mt-4 mb-4">
                  {language === 'ar' ? 'يتقاضى بائعو ERP العام:' : 'Generic ERPs charge:'}
                </p>

                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>{language === 'ar' ? 'ترخيص لكل مستخدم' : 'Per-user licensing'}</li>
                  <li>{language === 'ar' ? 'رسوم الصيانة السنوية الثقيلة' : 'Heavy annual AMC'}</li>
                  <li>{language === 'ar' ? 'تحديثات باهظة الثمن' : 'Expensive updates'}</li>
                </ul>

                <p className="text-gray-700 mt-4">
                  {language === 'ar'
                    ? 'يخلق هذا الفرق المالي توفيراً ضخماً لمنشآت القطاع الصغير والمتوسط السعودية.'
                    : 'This cost difference creates massive savings for Saudi SMEs.'
                  }
                </p>
              </div>

              <div className={`my-12`}>
                <img 
                  src={comparisonChartPath}
                  alt={language === 'ar' ? 'مقارنة شركاء Odoo مقابل بائعي ERP العام' : 'Odoo Partners vs Generic ERP Vendors'}
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </div>

              <div className={`prose prose-lg max-w-none mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? '4. القدرة على تخصيص كل سير عمل' : '4. Ability to Customize Every Workflow'}
                </h2>
                
                <p className="text-gray-700 mb-4">
                  {language === 'ar' ? 'يمكن لشركاء Odoo تخصيص بسهولة:' : 'Odoo partners can easily tailor:'}
                </p>
                
                <p className="text-gray-700 mb-4">
                  {language === 'ar'
                    ? <Link href="/ar/services/odoo-customization" className="text-primary hover:underline font-semibold">خدمات تخصيص Odoo</Link>
                    : <Link href="/services/odoo-customization" className="text-primary hover:underline font-semibold">Odoo customization services</Link>
                  } {language === 'ar'
                    ? 'توفر الحل الكامل لتكييف العمليات المعقدة مع متطلبات عملك الفريدة.'
                    : 'provide the complete solution for adapting complex processes to your unique business requirements.'
                  }
                </p>

                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>{language === 'ar' ? 'هياكل الموافقة' : 'Approval hierarchies'}</li>
                  <li>{language === 'ar' ? 'صلاحيات على مستوى الفرع' : 'Branch-level permissions'}</li>
                  <li>{language === 'ar' ? 'لوحات معلومات خاصة بالقسم' : 'Department-specific dashboards'}</li>
                  <li>{language === 'ar' ? 'التقارير المؤتمتة' : 'Automated reports'}</li>
                  <li>{language === 'ar' ? 'سياسات الموارد البشرية' : 'HR policies'}</li>
                  <li>{language === 'ar' ? 'سير عمل ضريبة القيمة المضافة' : 'VAT workflows'}</li>
                  <li>{language === 'ar' ? 'اتصالات API' : 'API connections'}</li>
                </ul>

                <p className="text-gray-700 mt-4">
                  {language === 'ar'
                    ? 'يوفر بائعو ERP العام هياكل صارمة تحد من الإبداع التشغيلي.'
                    : 'Generic ERPs offer rigid structures that limit operational creativity.'
                  }
                </p>
              </div>

              <div className={`prose prose-lg max-w-none mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? '5. دعم أفضل بعد البدء' : '5. Better Post-Go-Live Support'}
                </h2>
                
                <p className="text-gray-700 mb-4">
                  {language === 'ar' ? 'يوفر أفضل شركاء Odoo في المملكة العربية السعودية:' : 'Top Odoo partners in KSA offer:'}
                </p>
                
                <p className="text-gray-700 mb-4">
                  {language === 'ar'
                    ? 'برامج تدريب شاملة وإدارة مستمرة للعمليات. '
                    : 'Comprehensive training programs and continuous operational management. '
                  }
                  <Link href={language === 'ar' ? "/ar/services/odoo-training-support" : "/services/odoo-training-support"} className="text-primary hover:underline font-semibold">
                    {language === 'ar' ? 'خدمات التدريب والدعم' : 'Training and support services'}
                  </Link> {language === 'ar'
                    ? 'تضمن نجاح طويل الأجل ورضا مستخدمي Odoo.'
                    : 'ensure long-term success and user satisfaction with Odoo.'
                  }
                </p>

                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>{language === 'ar' ? 'مديرو دعم مخصصون' : 'Dedicated support managers'}</li>
                  <li>{language === 'ar' ? 'أوقات رد مدعومة بـ SLA' : 'SLA-backed response times'}</li>
                  <li>{language === 'ar' ? 'دعم عبر WhatsApp' : 'WhatsApp-based support'}</li>
                  <li>{language === 'ar' ? 'دورات إصلاح الأخطاء' : 'Bug fix cycles'}</li>
                  <li>{language === 'ar' ? 'بوابة تذاكر الدعم' : 'Ticketing portal'}</li>
                  <li>{language === 'ar' ? 'مقاطع فيديو تدريبية UAT' : 'UAT training videos'}</li>
                </ul>

                <p className="text-gray-700 mt-4">
                  {language === 'ar'
                    ? 'غالباً ما يستعين بائعو ERP العام بمقدمي الدعم بالخارج، مما يسبب تأخيرات وسوء فهم.'
                    : 'Generic vendors often outsource support overseas, causing delays and misunderstandings.'
                  }
                </p>
              </div>

              <div className={`prose prose-lg max-w-none mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? '6. ميزة نظام التكامل' : '6. Integration Ecosystem Advantage'}
                </h2>
                
                <p className="text-gray-700 mb-4">
                  {language === 'ar' ? 'لدى شركاء Odoo خبرة في التكامل مع:' : 'Odoo partners have experience integrating with:'}
                </p>

                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>{language === 'ar' ? 'مزودي خدمات ZATCA' : 'ZATCA CSPs'}</li>
                  <li>{language === 'ar' ? 'بوابات الدفع' : 'Payment gateways'}</li>
                  <li>{language === 'ar' ? 'مجمعات التسليم' : 'Delivery aggregators'}</li>
                  <li>{language === 'ar' ? 'Shopify/WooCommerce' : 'Shopify/WooCommerce'}</li>
                  <li>{language === 'ar' ? 'أدوات HRMS' : 'HRMS tools'}</li>
                  <li>{language === 'ar' ? 'أنظمة المحاسبة القديمة' : 'Legacy accounting systems'}</li>
                </ul>

                <p className="text-gray-700 mt-4">
                  {language === 'ar'
                    ? 'يساعد هذا الشركات على توحيد جميع عملياتها تحت مظلة واحدة.'
                    : 'This helps companies unify all their operations under one umbrella.'
                  }
                </p>
              </div>

              <div className={`my-12`}>
                <img 
                  src={whySaudiPreferPath}
                  alt={language === 'ar' ? 'لماذا تفضل الشركات السعودية Odoo ERP' : 'Why Saudi Businesses Prefer Odoo ERP'}
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </div>

              <div className={`prose prose-lg max-w-none mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? '7. المنهجية الشفافة والتوثيق' : '7. Transparent Methodology and Documentation'}
                </h2>
                
                <p className="text-gray-700 mb-4">
                  {language === 'ar' ? 'يحافظ شركاء Odoo على:' : 'Odoo partners maintain:'}
                </p>

                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>{language === 'ar' ? 'وثائق متطلبات العمل' : 'Business requirement documents'}</li>
                  <li>{language === 'ar' ? 'قوائم فحص UAT' : 'UAT checklists'}</li>
                  <li>{language === 'ar' ? 'سجلات النشر' : 'Deployment logs'}</li>
                  <li>{language === 'ar' ? 'أدلة التدريب' : 'Training manuals'}</li>
                  <li>{language === 'ar' ? 'مستودعات الأكواد' : 'Code repositories'}</li>
                  <li>{language === 'ar' ? 'التحكم بالإصدارات' : 'Version control'}</li>
                </ul>

                <p className="text-gray-700 mt-4">
                  {language === 'ar'
                    ? 'غالباً ما يتخطى بائعو ERP العام التوثيق، مما يسبب الاعتماد عليهم.'
                    : 'Generic ERP vendors often skip documentation, causing dependency on them.'
                  }
                </p>
              </div>

              <div className={`prose prose-lg max-w-none mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? 'الخلاصة' : 'Conclusion'}
                </h2>
                
                <p className="text-lg leading-relaxed text-gray-700 mb-6">
                  {language === 'ar'
                    ? 'يتفوق شركاء Odoo في المملكة العربية السعودية على بائعي ERP العام نتيجة خبرتهم المحلية وقدرات التطبيق الأسرع والخيارات التخصيص الواسعة والدعم القوي بعد البدء. بالنسبة للشركات التي تسعى للتحول المتوافق مع رؤية 2030، يوفر شركاء Odoo خياراً أذكى وقابلاً للتوسع وثابتاً للمستقبل.'
                    : 'Odoo partners in Saudi Arabia outperform generic ERP vendors due to their local expertise, faster implementation capabilities, extensive customization options, and strong post-go-live support. For businesses seeking transformation aligned with Vision 2030, Odoo partners offer a smarter, scalable, and future-proof choice.'
                  }
                </p>
                
                <p className="text-lg leading-relaxed text-gray-700">
                  {language === 'ar'
                    ? 'ابدأ رحلتك نحو التحول الرقمي اليوم. '
                    : 'Begin your digital transformation journey today. '
                  }
                  <Link href={language === 'ar' ? "/ar/services/odoo-consultation" : "/services/odoo-consultation"} className="text-primary hover:underline font-semibold">
                    {language === 'ar' ? 'احصل على استشارة مجانية' : 'Get a free consultation'}
                  </Link> {language === 'ar'
                    ? 'مع شركاء Odoo المعتمدين في المملكة العربية السعودية.'
                    : 'with certified Odoo partners in Saudi Arabia.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
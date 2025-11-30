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
  Linkedin
} from "lucide-react";
import bannerPath from "@assets/Top 5 Myths About Odoo ERP Services in Saudi Arabia (Debunked) Banner_1764530696602.png";
import thumbnailPath from "@assets/Top 5 Myths About Odoo ERP Services in Saudi Arabia (Debunked) Thumbnail_1764530694927.png";
import mythVsRealityPath from "@assets/Odoo Myth vs Reality_1764530833815.png";
import costSavingsPath from "@assets/How Odoo helps businesses save cost_1764530841455.png";

export default function OdooMythsDebunkedBlogPost() {
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  const handleCall = () => {
    window.location.href = 'tel:+966536326303';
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
        ogTitle={language === 'ar' 
          ? "أفضل 5 أساطير حول خدمات Odoo ERP في المملكة العربية السعودية - مفندة"
          : "Odoo ERP Services Myths vs. Reality in Saudi Arabia"}
        ogDescription={language === 'ar'
          ? "فند الأساطير الشائعة حول Odoo ERP في المملكة العربية السعودية. تعرف على الحقيقة حول قابلية التوسع والامتثال والتكاليف."
          : "Debunk common myths about Odoo ERP in Saudi Arabia. Learn the truth about scalability, Arabic support, compliance and more."}
        hreflangLinks={hreflangLinks}
      />

      <main className="min-h-screen bg-white">
        {/* Hero Banner - Blog Banner Dimensions: 1200x630px | Thumbnail: 600x400px */}
        <section className="relative py-8 bg-gradient-to-b from-gray-50 to-white">
          <div className="w-full px-4">
            <div className="mb-6">
              <img 
                src={bannerPath}
                alt={language === 'ar' 
                  ? "أفضل 5 أساطير حول خدمات Odoo ERP في السعودية" 
                  : "Top 5 Myths About Odoo ERP Services in Saudi Arabia"}
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>

            <div className="max-w-4xl mx-auto">
              <div className={`flex mb-6 ${language === 'ar' ? 'justify-end' : 'justify-start'}`}>
                <div className="bg-gradient-to-r from-teal-600 to-teal-800 text-white px-4 py-2 rounded-lg inline-flex items-center">
                  <span className="font-black text-xl mx-1">Odoo</span>
                  <span className={`font-black ${language === 'ar' ? 'mr-1' : 'ml-1'}`}>
                    {language === 'ar' ? "شريك فضي" : "Silver Partner"}
                  </span>
                </div>
              </div>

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

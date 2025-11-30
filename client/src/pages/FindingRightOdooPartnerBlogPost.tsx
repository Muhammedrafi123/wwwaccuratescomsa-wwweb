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
  CheckCircle2,
  Briefcase,
  Shield,
  Clock,
  Users,
  FileText,
  TrendingUp,
  Award,
  Mail,
  Linkedin
} from "lucide-react";
import bannerPath from "@assets/Finding the Right Odoo ERP Partner in Saudi Arabia Key Factors for Success Banner_1764529079730.png";
import thumbnailPath from "@assets/Finding the Right Odoo ERP Partner in Saudi Arabia Key Factors for Success Thumbnail_1764529077707.png";
import implementationJourneyPath from "@assets/Odoo Implementation Journey_1764529739652.png";
import partnerChecklistPath from "@assets/Odoo Partner Checklist_1764529782938.png";

export default function FindingRightOdooPartnerBlogPost() {
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  
  const handleCall = () => {
    window.location.href = 'tel:+966536326303';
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
        url="https://accurates.com.sa/blog/finding-the-right-odoo-erp-partner-in-saudi-arabia--key-factors-for-success"
        ogImage={thumbnailPath}
        ogTitle={language === 'ar' 
          ? "أفضل شريك Odoo ERP في المملكة العربية السعودية - دليل الاختيار"
          : "Best Odoo ERP Partner in Saudi Arabia – Selection Guide"}
        ogDescription={language === 'ar'
          ? "تعرف على كيفية تقييم واختيار أفضل شريك Odoo ERP في المملكة العربية السعودية لنجاح التطبيق والدعم والامتثال المحلي."
          : "Learn how to evaluate and select the best Odoo ERP partner in KSA for successful implementation, support, and local compliance."}
        hreflangLinks={hreflangLinks}
      />

      <main className="min-h-screen bg-white">
        {/* Hero Banner */}
        <section className="relative py-8 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="mb-6">
                <img 
                  src={bannerPath}
                  alt={language === 'ar' 
                    ? "اختيار شريك Odoo ERP المناسب في السعودية" 
                    : "Finding the Right Odoo ERP Partner in Saudi Arabia"}
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </div>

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
                
                <p className="text-lg leading-relaxed text-gray-700 mb-6">
                  {language === 'ar'
                    ? 'يتسارع التحول الرقمي في المملكة العربية السعودية بوتيرة لم تشهدها من قبل. مع دفع رؤية 2030 للشركات الصغيرة والمتوسطة والمؤسسات الكبرى نحو تحديث العمليات وتقليل العمليات اليدوية وتطبيق أسلوب عمل أذكى، أصبح نظام Odoo أحد أكثر منصات ERP المفضلة في المملكة.'
                    : 'Digital transformation in Saudi Arabia is accelerating faster than ever before. With Vision 2030 pushing SMEs and large enterprises to modernize operations, reduce manual processes, and implement smarter workflows, Odoo has become one of the most preferred ERP platforms across the Kingdom.'
                  }
                </p>

                <p className="text-lg leading-relaxed text-gray-700 mb-6">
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

              {/* Key Factors */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {language === 'ar' ? 'العوامل الرئيسية لاختيار شريك Odoo' : 'Key Factors to Evaluate an Odoo Partner'}
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Briefcase className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar' ? 'فهم المتطلبات المحلية السعودية' : 'Understanding Local Saudi Business Requirements'}
                          </h3>
                          <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar'
                              ? 'يجب أن يفهم الشريك الهياكل التشغيلية الفريدة للشركات السعودية - العقود والمستودعات المتعددة والمحاسبة المحلية والمتطلبات التنظيمية.'
                              : 'A capable partner must understand unique Saudi business structures, contracting workflows, multi-branch operations, and local accounting requirements.'
                            }
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Award className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar' ? 'سجل تطبيق مثبت في السعودية' : 'Proven KSA Implementation Track Record'}
                          </h3>
                          <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar'
                              ? 'ابحث عن دراسات حالة حقيقية سعودية وعينات فواتير معتمدة من ZATCA وعمليات نشر متعددة الفروع وتصاميم POS المخصصة.'
                              : 'Look for real Saudi case studies, ZATCA-approved invoice samples, multi-branch deployments, and custom POS setups they have built.'
                            }
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Users className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar' ? 'فريق تقني وظيفي قوي' : 'Strong Technical–Functional Team'}
                          </h3>
                          <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar'
                              ? 'يحتاج التطبيق الناجح إلى مستشارين وظيفيين وأيضاً مطورين تقنيين وفنيي ضمان الجودة ومهندسي الدعم والصيانة.'
                              : 'Successful implementations need functional consultants AND technical developers, QA testers, and support engineers working together.'
                            }
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Shield className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar' ? 'تخصص امتثال ZATCA' : 'Mastery of ZATCA Phase 2 Compliance'}
                          </h3>
                          <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar'
                              ? 'يجب على الشريك الخبير في Odoo التعامل مع الختم التشفيري وتوليد الفواتير XML ودمج الـ QR وتكامل CSP والإبلاغ عن الأخطاء.'
                              : (
                                <>
                                  <Link href="/blog/zatca-e-invoicing-fatoorah-guide-2025" className="text-primary hover:underline font-semibold">ZATCA Phase 2</Link> is complex. Partner must handle cryptographic sealing, XML generation, QR embedding, and compliance reporting.
                                </>
                              )
                            }
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <FileText className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar' ? 'منهجية واضحة وشفافة' : 'Clear & Transparent Methodology'}
                          </h3>
                          <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar'
                              ? 'يتبع الشركاء الأفضل عملية منظمة ومتوقعة: التحليل والتصميم والتكوين والتطوير والتدريب واختبار المستخدمين والعرض والدعم.'
                              : 'Top partners follow a predictable, structured process with clear stages from requirement analysis through go-live and ongoing support.'
                            }
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Clock className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar' ? 'الدعم والموثوقية طويلة الأمد' : 'Long-Term Support & Reliability'}
                          </h3>
                          <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar'
                              ? 'نظام Odoo ليس مشروع أسبوع واحد. يجب أن يلتزم الشريك بـ SLAs ودعم مخصص واستجابة سريعة ومساعدة في الترقية.'
                              : 'ERP is not a one-week job. Your partner must commit to SLAs, dedicated support, fast response times, and upgrade assistance.'
                            }
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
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

              {/* Why It Matters */}
              <div className="bg-blue-50 rounded-lg p-8 mb-12">
                <h2 className={`text-2xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'لماذا الاختيار الصحيح مهم؟' : 'Why the Right Choice Matters'}
                </h2>
                
                <div className="space-y-4">
                  <div className={`flex items-start gap-4 ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700">
                      {language === 'ar'
                        ? 'شريك قوي يسرع الوقت المستغرق للعرض (الهدف: 45-90 يوماً بدلاً من 6+ شهور)'
                        : 'A strong partner accelerates time-to-live (target: 45-90 days instead of 6+ months)'
                      }
                    </p>
                  </div>
                  <div className={`flex items-start gap-4 ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700">
                      {language === 'ar'
                        ? 'يضمن الامتثال التام لـ ZATCA والقوانين السعودية دون أخطاء مكلفة'
                        : 'Ensures full ZATCA compliance without costly errors or penalties'
                      }
                    </p>
                  </div>
                  <div className={`flex items-start gap-4 ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700">
                      {language === 'ar'
                        ? 'يقلل أخطاء التنفيذ والتكاليف الخفية والمفاجآت غير السارة'
                        : 'Reduces implementation errors, hidden costs, and unpleasant surprises'
                      }
                    </p>
                  </div>
                  <div className={`flex items-start gap-4 ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700">
                      {language === 'ar'
                        ? 'يوفر الدعم المستمر والتطوير المخصص مع نمو عملك'
                        : 'Provides ongoing support and custom development as your business grows'
                      }
                    </p>
                  </div>
                </div>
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
                        اتصل بنا اليوم للحصول على <Link href="/ar/services/odoo-consultation" className="text-primary hover:underline font-semibold">استشارة مجانية</Link> وتعرف على كيفية أن تصبح أنظمة الإدارة الدقيقة شريكك في التحول الرقمي.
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

              {/* Conclusion */}
              <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? 'الخلاصة' : 'Conclusion'}
                </h2>
                
                <p className="text-lg leading-relaxed text-gray-700">
                  {language === 'ar'
                    ? 'اختيار شريك Odoo ERP المناسب في المملكة العربية السعودية هو أساس رحلتك الرقمية. عندما تختار شريكاً يمتلك الخبرة السعودية وإتقان ZATCA والخبرة المثبتة والمنهجية القوية، يصبح نظام Odoo أداة قيمة - وليس صداعاً. استثمر الوقت في تقييم الشركاء بعناية، وستجني الفوائد لسنوات قادمة.'
                    : 'Choosing the right Odoo ERP partner in KSA is the foundation of your digital journey. When you select a partner with Saudi expertise, ZATCA mastery, proven experience, and a strong methodology, your ERP becomes an asset—not a headache. Invest time in evaluating partners carefully, and you\'ll reap the benefits for years to come.'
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

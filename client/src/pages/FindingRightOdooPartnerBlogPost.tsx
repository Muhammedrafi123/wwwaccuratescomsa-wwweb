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
        {/* Hero Banner - Blog Banner Dimensions: 1200x400px | Thumbnail: 400x300px */}
        <section className="relative py-8 bg-gradient-to-b from-gray-50 to-white">
          <div className="w-full px-4">
            <div className="mb-6">
              <img 
                src={bannerPath}
                alt={language === 'ar' 
                  ? "اختيار شريك Odoo ERP المناسب في السعودية" 
                  : "Finding the Right Odoo ERP Partner in Saudi Arabia"}
                className="w-full h-auto rounded-lg shadow-lg"
              />
              </div>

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
              <div className={`prose prose-lg max-w-none mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {language === 'ar' ? 'العوامل الرئيسية لاختيار شريك Odoo' : 'Key Factors to Evaluate an Odoo Partner'}
                </h2>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-3">
                  <Briefcase className="h-5 w-5 text-primary flex-shrink-0" />
                  {language === 'ar' ? 'فهم المتطلبات المحلية السعودية' : 'Understanding Local Saudi Business Requirements'}
                </h3>
                <p className="text-gray-700 mb-6">
                  {language === 'ar'
                    ? 'يجب أن يفهم الشريك الهياكل التشغيلية الفريدة للشركات السعودية - العقود والمستودعات المتعددة والمحاسبة المحلية والمتطلبات التنظيمية. الشركات السعودية تعتمد بشكل كبير على BOQ والفواتير التدريجية والاحتفاظ بالمواد وتتبع المسلسلات والتكاليف حسب المشروع. يجب أن يفهم الشريك أيضاً المتطلبات الخاصة للبيع بالجملة والتتبع والمشتريات المستندة إلى العطاءات وقوائم الأسعار بالريال السعودي.'
                    : 'A capable partner must understand unique Saudi business structures. This includes contracting workflows with BOQs and progressive billing, multi-branch warehousing operations, local accounting practices, and government compliance requirements. They must grasp the nuances of trading, retail POS systems, and local payment integrations that are critical for Saudi operations.'
                  }
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-3">
                  <Award className="h-5 w-5 text-primary flex-shrink-0" />
                  {language === 'ar' ? 'سجل تطبيق مثبت في السعودية' : 'Proven KSA Implementation Track Record'}
                </h3>
                <p className="text-gray-700 mb-6">
                  {language === 'ar'
                    ? 'الخبرة تخبرك بكل شيء. ابحث عن دراسات حالة حقيقية سعودية وعينات فواتير معتمدة من ZATCA ولوحات معلومات مخصصة بنيت بالفعل وعمليات نشر متعددة الفروع وتصاميم POS مخصصة وسير عمل التصنيع أو اللوجستيات. هذا يدل على أنهم حلوا مشاكل حقيقية وليس مجرد التجريب.'
                    : 'Experience tells everything. A strong partner will showcase real Saudi case studies, ZATCA-approved invoice samples with QR codes, custom dashboards they have built, POS and retail setups for local payment systems, multi-branch deployments, and manufacturing or logistic workflows they have implemented. This demonstrates they have solved real problems in the Kingdom, not just experimented.'
                  }
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-3">
                  <Users className="h-5 w-5 text-primary flex-shrink-0" />
                  {language === 'ar' ? 'فريق تقني وظيفي قوي' : 'Strong Technical–Functional Team'}
                </h3>
                <p className="text-gray-700 mb-6">
                  {language === 'ar'
                    ? 'تطبيقات ERP الناجحة تحتاج إلى كل من الوضوح الوظيفي والعمق التقني. مستشارون وظيفيون يترجمون احتياجات عملك إلى سير عمل. مطورون تقنيون يبنون تطبيقات مخصصة وواجهات برمجية وأتمتة. فنيو ضمان الجودة يضمنون أن نظامك موثوق وخالي من الأخطاء. ومهندسو الدعم والصيانة يحافظون على تشغيل ERP بسلاسة بعد الانطلاق. الشريك الجيد يمتلك كل أربعة أعمدة.'
                    : 'Successful ERP implementations require both functional clarity and technical depth. Functional consultants translate business needs into workflows. Technical developers code custom modules, APIs, and automation. QA testers ensure reliability and bug-free performance. Support & maintenance engineers keep your ERP running smoothly post-go-live. A good partner has all four pillars working in harmony to deliver excellence.'
                  }
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-3">
                  <Shield className="h-5 w-5 text-primary flex-shrink-0" />
                  {language === 'ar' ? 'تخصص امتثال ZATCA' : 'Mastery of ZATCA Phase 2 Compliance'}
                </h3>
                <p className="text-gray-700 mb-6">
                  {language === 'ar'
                    ? 'ZATCA هي أكبر عملية رقمنة في المملكة العربية السعودية. يجب على شريك Odoo الخبير التعامل مع الختم التشفيري للأجهزة وتوليد فواتير XML وتضمين رموز QR ومكامل CSP وقواعد الأرشفة والإبلاغ عن الأخطاء بناءً على سجلات اختبار ZATCA. خطأ واحد يمكن أن يسبب عقوبات. وحده، هذا يزيل 80% من البائعين غير ذوي الخبرة.'
                    : (
                      <>
                        ZATCA Phase 2 is the largest compliance initiative in KSA and among the most complex. An expert Odoo partner must handle device cryptographic sealing, XML invoice generation, QR code embedding, CSP integration, archiving rules, and error-handling based on ZATCA test logs. <Link href="/blog/zatca-e-invoicing-fatoorah-guide-2025" className="text-primary hover:underline font-semibold">ZATCA Phase 2</Link> complexity alone filters out 80% of inexperienced vendors. One mistake can trigger costly penalties—this expertise is non-negotiable.
                      </>
                    )
                  }
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-3">
                  <FileText className="h-5 w-5 text-primary flex-shrink-0" />
                  {language === 'ar' ? 'منهجية واضحة وشفافة' : 'Clear & Transparent Methodology'}
                </h3>
                <p className="text-gray-700 mb-6">
                  {language === 'ar'
                    ? 'الشركاء الأفضل يتبعون عملية متوقعة ومنظمة. تبدأ برش عمل الاحتياجات مع جميع الأقسام. ثم وثيقة تصميم مفصلة توضح سير العمل بالضبط. ثم إعداد النظام والأذونات والخطة المحاسبية. ثم وحدات مخصصة وأتمتة ولوحات معلومات. ثم جلسات تدريب عملية. ثم اختبار المستخدمين الشامل. ثم الانطلاق والتبديل من اليدوي إلى الرقمي. وأخيراً الدعم المستمر وإصلاح الأخطاء والتحسينات الصغيرة. مع هذا الانضباط، ينطلق معظم الشركات الصغيرة والمتوسطة السعودية في 45-90 يوماً.'
                    : 'Top partners follow a predictable, structured implementation process. It starts with requirement analysis workshops across all departments. Then detailed blueprint documentation showing exact workflows. System configuration sets up modules, permissions, and chart of accounts. Development & integrations builds custom modules and automation. Staff training provides hands-on sessions. UAT testing allows your business to verify every process. Go-live marks the switch from manual to digital. Finally, ongoing support handles bug fixes and enhancements. With this discipline, most Saudi SMEs go live in 45–90 days instead of 6+ months.'
                  }
                </p>

                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary flex-shrink-0" />
                  {language === 'ar' ? 'الدعم والموثوقية طويلة الأمد' : 'Long-Term Support & Reliability'}
                </h3>
                <p className="text-gray-700 mb-6">
                  {language === 'ar'
                    ? 'نظام ERP ليس مشروع أسبوع واحد. يجب أن يلتزم شريكك بـ SLAs محددة واضحة ومورد دعم مخصص وWhatsApp وتذاكر الدعم مع أوقات استجابة سريعة ومساعدة في الترقية وإضافة ميزات جديدة أثناء نمو عملك. الشركاء الجيدون يصبحون مستشاري التحول الرقمي طويل الأمد.'
                    : 'ERP is not a one-week project. Your partner must commit to clear SLAs, dedicated support resources, WhatsApp and ticketing channels, fast response times, upgrade assistance, and the ability to add new features as your business grows. Good partners become your long-term digital transformation advisors, evolving alongside your business needs.'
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

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { 
  CheckIcon, 
  Users2Icon, 
  ClockIcon,
  LifeBuoyIcon,
  HeadphonesIcon
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function OdooTrainingSupport() {
  const { language } = useLanguage();

  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "خدمات دعم أودو في المملكة العربية السعودية | أكيوريت" 
          : "Odoo Support Services in Saudi Arabia | Accurate"
        }
        description={language === 'ar'
          ? "خدمات دعم أودو الشاملة في المملكة العربية السعودية. دعم فني موثوق وخدمات مستمرة لضمان تشغيل نظامك بكفاءة عالية."
          : "Comprehensive Odoo support services in Saudi Arabia. Reliable technical support and ongoing services to ensure your system runs efficiently."
        }
        keywords={language === 'ar'
          ? ["دعم أودو السعودية", "دعم فني أودو", "خدمات دعم أودو", "صيانة أودو"]
          : ["Odoo Support Saudi Arabia", "Odoo Technical Support", "Odoo Support Services", "Odoo Maintenance"]
        }
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className={`flex flex-col md:flex-row md:justify-between md:items-center ${language === 'ar' ? 'md:flex-row-reverse' : ''}`}>
            <div className={`md:w-1/2 mb-10 md:mb-0 ${language === 'ar' ? 'text-right' : ''}`}>
              <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                {language === 'ar' ? 'شريك أودو الفضي المعتمد' : 'CERTIFIED ODOO SILVER PARTNER'}
              </span>
              <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                {language === 'ar' ? 'دعم أودو' : 'Odoo Support'}
              </h1>
              <p className={`text-lg mb-6 max-w-xl ${language === 'ar' ? 'mr-0 ml-auto' : ''}`}>
                {language === 'ar' 
                  ? 'دعم مستمر وموثوق لضمان تشغيل نظام أودو الخاص بك بأقصى كفاءة وبدون انقطاع.'
                  : 'Reliable ongoing support to ensure your Odoo system operates at maximum efficiency without interruption.'}
              </p>
            </div>
            <div className={`md:w-1/2 flex ${language === 'ar' ? 'justify-start' : 'justify-center'}`}>
              <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20 max-w-md">
                <h3 className={`text-xl font-bold mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'دعم شامل لنجاحك' : 'Comprehensive Support for Your Success'}
                </h3>
                <p className={`mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'نحن نقدم خدمات دعم شاملة لضمان أن نظام أودو الخاص بك يعمل بسلاسة ويلبي احتياجات عملك المتطورة. فريق الدعم المتخصص لدينا متاح على مدار الساعة لمساعدتك.'
                    : 'We provide comprehensive support services to ensure your Odoo system runs smoothly and meets your evolving business needs. Our expert support team is available around the clock to assist you.'}
                </p>
                <Button asChild size="lg" className="w-full rounded-full bg-white text-primary hover:bg-gray-100">
                  <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                    {language === 'ar' ? 'طلب الدعم' : 'Request Support'}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Benefits Section */}
      <section id="benefits" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className={`text-3xl font-black text-center mb-4 text-gray-900 tracking-tight ${language === 'ar' ? 'rtl' : ''}`}>
            {language === 'ar' 
              ? <>الفوائد الأساسية لـ <span className="text-primary">دعم أودو</span></>
              : <>Core Benefits of <span className="text-primary">Odoo Support</span></>
            }
          </h2>
          <p className={`text-center text-gray-700 mb-12 max-w-3xl mx-auto ${language === 'ar' ? 'rtl' : ''}`}>
            {language === 'ar'
              ? 'برامج الدعم الشاملة لدينا مصممة لتعظيم عائد الاستثمار وضمان تشغيل نظامك بأفضل أداء.'
              : 'Our comprehensive support programs are designed to maximize your return on investment and ensure your system operates at peak performance.'
            }
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Benefit 1 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="bg-primary/10 p-4 rounded-lg text-primary mb-2">
                    <ClockIcon className="h-10 w-10" />
                  </div>
                  <h3 className={`text-xl font-black text-gray-900 ${language === 'ar' ? 'text-center' : ''}`}>
                    {language === 'ar' ? 'دعم متاح على مدار الساعة' : '24/7 Support Availability'}
                  </h3>
                  <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-center rtl' : ''}`}>
                    {language === 'ar'
                      ? 'وصول على مدار الساعة إلى مكتب المساعدة لدينا للحل السريع للمشاكل. فريق الدعم لدينا متاح دائماً عندما تحتاج المساعدة مع نظام أودو الخاص بك.'
                      : 'Round-the-clock access to our help desk for timely resolution of issues. Our support team is always available when you need assistance with your Odoo system.'
                    }
                  </p>
                </div>
              </div>
            </div>

            {/* Benefit 2 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="bg-primary/10 p-4 rounded-lg text-primary mb-2">
                    <LifeBuoyIcon className="h-10 w-10" />
                  </div>
                  <h3 className={`text-xl font-black text-gray-900 ${language === 'ar' ? 'text-center' : ''}`}>
                    {language === 'ar' ? 'حل المشاكل واستكشاف الأخطاء' : 'Issue Resolution and Troubleshooting'}
                  </h3>
                  <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-center rtl' : ''}`}>
                    {language === 'ar'
                      ? 'تشخيص سريع وحل للمشاكل التقنية وأخطاء النظام ومشاكل التكوين. فريق الدعم ذو الخبرة لدينا يمكنه تحديد وحل أي مشاكل بسرعة.'
                      : 'Quick diagnosis and resolution of technical issues, system bugs, and configuration problems. Our experienced support team can quickly identify and resolve any issues.'
                    }
                  </p>
                </div>
              </div>
            </div>

            {/* Benefit 3 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="bg-primary/10 p-4 rounded-lg text-primary mb-2">
                    <HeadphonesIcon className="h-10 w-10" />
                  </div>
                  <h3 className={`text-xl font-black text-gray-900 ${language === 'ar' ? 'text-center' : ''}`}>
                    {language === 'ar' ? 'مراقبة الأداء والتحسين' : 'Performance Monitoring and Optimization'}
                  </h3>
                  <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-center rtl' : ''}`}>
                    {language === 'ar'
                      ? 'مراقبة مستمرة ومراجعات أداء النظام لضمان التشغيل الأمثل. نساعد في تحديد العقد الضيقة ونوصي بتحسينات لكفاءة أفضل.'
                      : 'Continuous monitoring and system performance reviews to ensure optimal operation. We help identify bottlenecks and recommend improvements for better efficiency.'
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support Services Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <h2 className={`text-3xl font-black text-center mb-12 text-gray-900 tracking-tight ${language === 'ar' ? 'rtl' : ''}`}>
            {language === 'ar' ? 'خدمات الدعم لدينا' : 'Our Support Services'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <HeadphonesIcon className="h-6 w-6" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? 'الدعم التقني' : 'Technical Support'}
                    </h3>
                    <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'rtl' : ''}`}>
                      {language === 'ar'
                        ? 'مساعدة خبيرة لحل المشاكل التقنية وأخطاء النظام ومشاكل الأداء. فريقنا يضمن أقل انقطاع لعمليات عملك.'
                        : 'Expert assistance for resolving technical issues, system errors, and performance problems. Our team ensures minimal disruption to your business operations.'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Service 2 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <Users2Icon className="h-6 w-6" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? 'دعم المستخدمين' : 'User Support'}
                    </h3>
                    <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'rtl' : ''}`}>
                      {language === 'ar'
                        ? 'مساعدة مخصصة للمستخدمين النهائيين مع الأسئلة اليومية وإرشادات سير العمل وتوضيح الميزات. نساعد فريقك على العمل بكفاءة مع النظام.'
                        : 'Dedicated assistance for end-users with day-to-day questions, workflow guidance, and feature clarification. We help your team work efficiently with the system.'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Service 3 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <svg className="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17 7L15 20L12 17L9 20L7 7M22 10H2M22 7H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? 'التوثيق والموارد' : 'Documentation & Resources'}
                    </h3>
                    <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'rtl' : ''}`}>
                      {language === 'ar'
                        ? 'توثيق شامل وأدلة المستخدم وموارد قاعدة المعرفة المخصصة لتطبيق أودو الخاص بك، مما يساعد المستخدمين على إيجاد الحلول بشكل مستقل.'
                        : 'Comprehensive documentation, user guides, and knowledge base resources customized for your Odoo implementation, helping users find solutions independently.'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Service 4 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <svg className="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12.0004 5C7.52281 5 3.73253 7.94288 2.45825 12C3.73251 16.0571 7.52281 19 12.0005 19C16.4781 19 20.2684 16.0571 21.5426 12C20.2684 7.94291 16.4781 5 12.0004 5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? 'مراقبة النظام' : 'System Monitoring'}
                    </h3>
                    <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'rtl' : ''}`}>
                      {language === 'ar'
                        ? 'مراقبة استباقية لنظام أودو الخاص بك لتحديد ومعالجة المشاكل المحتملة قبل أن تؤثر على عمليات عملك.'
                        : 'Proactive monitoring of your Odoo system to identify and address potential issues before they impact your business operations.'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Service 5 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <svg className="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M14 8V6C14 5.46957 13.7893 4.96086 13.4142 4.58579C13.0391 4.21071 12.5304 4 12 4H5C4.46957 4 3.96086 4.21071 3.58579 4.58579C3.21071 4.96086 3 5.46957 3 6V18C3 18.5304 3.21071 19.0391 3.58579 19.4142C3.96086 19.7893 4.46957 20 5 20H12C12.5304 20 13.0391 19.7893 13.4142 19.4142C13.7893 19.0391 14 18.5304 14 18V16M7 12H21M21 12L18 9M21 12L18 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? 'تحديثات النظام' : 'System Updates'}
                    </h3>
                    <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'rtl' : ''}`}>
                      {language === 'ar'
                        ? 'تحديثات نظام منتظمة وتصحيحات أمنية وترقيات إصدارات لضمان بقاء بيئة أودو الخاصة بك آمنة ومستقرة ومحدثة.'
                        : 'Regular system updates, security patches, and version upgrades to ensure your Odoo environment remains secure, stable, and up-to-date.'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Service 6 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <svg className="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10.325 4.317C10.751 2.561 13.249 2.561 13.675 4.317C13.7389 4.5808 13.8642 4.82578 14.0407 5.032C14.2172 5.23822 14.4399 5.39985 14.6907 5.50375C14.9414 5.60764 15.2132 5.65085 15.4838 5.62987C15.7544 5.60889 16.0162 5.5243 16.248 5.383C17.791 4.443 19.558 6.209 18.618 7.753C18.4769 7.98466 18.3924 8.24634 18.3715 8.51677C18.3506 8.78721 18.3938 9.05877 18.4975 9.30938C18.6013 9.55999 18.7627 9.78258 18.9687 9.95905C19.1747 10.1355 19.4194 10.2609 19.683 10.325C21.439 10.751 21.439 13.249 19.683 13.675C19.4192 13.7389 19.1742 13.8642 18.968 14.0407C18.7618 14.2172 18.6001 14.4399 18.4963 14.6907C18.3924 14.9414 18.3491 15.2132 18.3701 15.4838C18.3911 15.7544 18.4757 16.0162 18.617 16.248C19.557 17.791 17.791 19.558 16.247 18.618C16.0153 18.4769 15.7537 18.3924 15.4832 18.3715C15.2128 18.3506 14.9412 18.3938 14.6906 18.4975C14.44 18.6013 14.2174 18.7627 14.0409 18.9687C13.8645 19.1747 13.7391 19.4194 13.675 19.683C13.249 21.439 10.751 21.439 10.325 19.683C10.2611 19.4192 10.1358 19.1742 9.95929 18.968C9.7828 18.7618 9.56011 18.6001 9.30935 18.4963C9.05859 18.3924 8.78683 18.3491 8.51621 18.3701C8.24559 18.3911 7.98375 18.4757 7.752 18.617C6.209 19.557 4.442 17.791 5.382 16.247C5.5231 16.0153 5.60755 15.7537 5.62848 15.4832C5.6494 15.2128 5.60624 14.9412 5.5025 14.6906C5.39876 14.44 5.23726 14.2174 5.03127 14.0409C4.82529 13.8645 4.58056 13.7391 4.317 13.675C2.561 13.249 2.561 10.751 4.317 10.325C4.5808 10.2611 4.82578 10.1358 5.032 9.95929C5.23822 9.7828 5.39985 9.56011 5.50375 9.30935C5.60764 9.05859 5.65085 8.78683 5.62987 8.51621C5.60889 8.24559 5.5243 7.98375 5.383 7.752C4.443 6.209 6.209 4.442 7.753 5.382C8.753 5.99 10.049 5.452 10.325 4.317Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? 'خدمات التحسين' : 'Optimization Services'}
                    </h3>
                    <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'rtl' : ''}`}>
                      {language === 'ar'
                        ? 'تقييمات أداء منتظمة وتحسينات لتحسين سرعة النظام والاستجابة والكفاءة العامة، مما يعزز تجربة المستخدم.'
                        : 'Regular performance assessments and optimizations to improve system speed, responsiveness, and overall efficiency, enhancing user experience.'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className={`text-3xl font-black text-center mb-12 text-gray-900 tracking-tight ${language === 'ar' ? 'rtl' : ''}`}>
            {language === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
          </h2>

          <div className="max-w-3xl mx-auto space-y-6">
            <div className={`bg-white rounded-lg shadow-md p-8 ${language === 'ar' ? 'border-r-4' : 'border-l-4'} border-primary relative group hover:shadow-lg transition-all duration-300`}>
              <div className={`absolute inset-0 ${language === 'ar' ? 'left-auto' : 'right-auto'} w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300`}></div>
              <h3 className={`text-xl font-black text-gray-900 mb-3 ${language === 'ar' ? 'text-right rtl' : ''}`}>
                {language === 'ar' ? 'لماذا تحتاج دعم أودو للتخطيط موارد المؤسسات؟' : 'Why do you need Odoo ERP support?'}
              </h3>
              <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right rtl' : ''}`}>
                {language === 'ar'
                  ? 'دعم أودو للتخطيط موارد المؤسسات ضروري للحفاظ على الأداء الأمثل للنظام، وحل المشاكل التقنية بسرعة، وضمان استمرار حل التخطيط موارد المؤسسات في تلبية احتياجات عملك المتطورة. يوفر التشغيل المستمر والتحديثات الأمنية والإرشاد الخبير. تواجه الشركات انقطاعات أقل وتحسين اعتماد المستخدمين وعائد أعلى على استثمار أودو مع خدمات الدعم المهنية.'
                  : 'Odoo ERP support is essential for maintaining optimal system performance, resolving technical issues quickly, and ensuring the ERP solution continues to meet your evolving business needs. It provides continuous operation, security updates, and expert guidance. Businesses experience fewer disruptions, improved user adoption, and a higher return on their Odoo investment with professional support services.'
                }
              </p>
            </div>

            <div className={`bg-white rounded-lg shadow-md p-8 ${language === 'ar' ? 'border-r-4' : 'border-l-4'} border-primary relative group hover:shadow-lg transition-all duration-300`}>
              <div className={`absolute inset-0 ${language === 'ar' ? 'left-auto' : 'right-auto'} w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300`}></div>
              <h3 className={`text-xl font-black text-gray-900 mb-3 ${language === 'ar' ? 'text-right rtl' : ''}`}>
                {language === 'ar' ? 'ما هي خدمات الدعم التي تقدمونها بعد تطبيق أودو؟' : 'What support services do you offer after Odoo implementation?'}
              </h3>
              <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right rtl' : ''}`}>
                {language === 'ar'
                  ? 'بعد التطبيق، نقدم حزمة دعم شاملة تشمل استكشاف الأخطاء التقنية، ومساعدة المستخدمين، ومراقبة النظام، والصيانة المنتظمة، وتحسين الأداء، وخدمات مكتب المساعدة. فريق الدعم لدينا متاح من خلال قنوات متعددة (الهاتف، البريد الإلكتروني، نظام التذاكر) لضمان الحل السريع لأي مشاكل تنشأ. نقدم أيضاً إرشادات مستمرة للحفاظ على كفاءة فريقك مع تطور النظام.'
                  : 'After implementation, we offer a comprehensive support package that includes technical troubleshooting, user assistance, system monitoring, regular maintenance, performance optimization, and help desk services. Our support team is available through multiple channels (phone, email, ticket system) to ensure prompt resolution of any issues that arise. We also provide ongoing guidance to keep your team proficient as the system evolves.'
                }
              </p>
            </div>

            <div className={`bg-white rounded-lg shadow-md p-8 ${language === 'ar' ? 'border-r-4' : 'border-l-4'} border-primary relative group hover:shadow-lg transition-all duration-300`}>
              <div className={`absolute inset-0 ${language === 'ar' ? 'left-auto' : 'right-auto'} w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300`}></div>
              <h3 className={`text-xl font-black text-gray-900 mb-3 ${language === 'ar' ? 'text-right rtl' : ''}`}>
                {language === 'ar' ? 'كيف نبدأ مع خدمات الدعم الخاصة بكم؟' : 'How do we get started with your support services?'}
              </h3>
              <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right rtl' : ''}`}>
                {language === 'ar'
                  ? 'للبدء، تواصل معنا على موقعنا الإلكتروني، أو أرسل طلباً من خلال حسابك، أو اتصل بنا. سيقوم فريقنا بتقييم احتياجاتك، وإنشاء خطة دعم مخصصة، والبدء في تقديم الخدمات وفقاً للجدول المتفق عليه. بعد التقييم الأولي، سنساعدك في الاختيار بين مستويات دعم مختلفة تناسب متطلباتك واحتياجات عملك بأفضل شكل.'
                  : 'To get started, contact us on our website, send a request through your account, or give us a call. Our team will assess your needs, create a tailored support plan, and begin delivering services according to the agreed schedule. After initial assessment, we will help you choose between different support tiers that best match your requirements and business needs.'
                }
              </p>
            </div>

            <div className={`bg-white rounded-lg shadow-md p-8 ${language === 'ar' ? 'border-r-4' : 'border-l-4'} border-primary relative group hover:shadow-lg transition-all duration-300`}>
              <div className={`absolute inset-0 ${language === 'ar' ? 'left-auto' : 'right-auto'} w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300`}></div>
              <h3 className={`text-xl font-black text-gray-900 mb-3 ${language === 'ar' ? 'text-right rtl' : ''}`}>
                {language === 'ar' ? 'ما هي أنواع المشاكل التي يمكن لفريق الدعم مساعدتكم بها؟' : 'What types of issues can your support team help with?'}
              </h3>
              <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right rtl' : ''}`}>
                {language === 'ar'
                  ? 'يمكن لفريق الدعم لدينا المساعدة في مجموعة واسعة من المشاكل بما في ذلك المشاكل التقنية، وأخطاء النظام، وتحسين الأداء، وأسئلة المستخدمين، وتغييرات التكوين، وتحديثات الوحدات، ودعم ترحيل البيانات، ومشاكل التكامل. نقدم أيضاً الصيانة الوقائية والمراقبة الاستباقية لتحديد وحل المشاكل المحتملة قبل أن تؤثر على عمليات عملك.'
                  : 'Our support team can assist with a wide range of issues including technical problems, system errors, performance optimization, user questions, configuration changes, module updates, data migration support, and integration issues. We also provide preventive maintenance and proactive monitoring to identify and resolve potential issues before they impact your business operations.'
                }
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="8" height="8" patternUnits="userSpaceOnUse">
                <path d="M 8 0 L 0 0 0 8" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-black mb-6 tracking-tight max-w-3xl mx-auto">
            Need assistance with your Odoo system? We're here to help!
          </h2>

          <p className="text-lg mb-10 max-w-2xl mx-auto">
            Reach out to us for reliable Odoo support services. Our team of experts is ready to ensure your system runs smoothly and efficiently at all times.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 items-center">
            <Button asChild size="lg" variant="secondary" className="rounded-full shadow-lg">
              <Link href="/contact">Contact Us</Link>
            </Button>

            <Button asChild size="lg" variant="ghost" className="rounded-full border-2 border-white text-white hover:bg-white/10">
              <Link href="/services">Explore Other Services</Link>
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-8">
            <div className="flex items-center">
              <div className="bg-white/20 rounded-full p-2 mr-3">
                <CheckIcon className="w-5 h-5" />
              </div>
              <span>Certified Odoo Experts</span>
            </div>
            <div className="flex items-center">
              <div className="bg-white/20 rounded-full p-2 mr-3">
                <CheckIcon className="w-5 h-5" />
              </div>
              <span>Comprehensive Support Services</span>
            </div>
            <div className="flex items-center">
              <div className="bg-white/20 rounded-full p-2 mr-3">
                <CheckIcon className="w-5 h-5" />
              </div>
              <span>24/7 Support Available</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import OdooLogo from "@/assets/svg/OdooLogo";
import { 
  ConsultationIcon, 
  CheckIcon, 
  CustomizationIcon,
  MigrationIcon,
  SupportIcon,
  IntegrationsIcon
} from "@/assets/svg/ServiceIcons";

export default function OdooConsultation() {
  const { t, language } = useLanguage();
  
  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "خدمات استشارات أودو | أكيوريت السعودية" 
          : "Odoo Consultation Services | Accurate Saudi Arabia"
        }
        description={language === 'ar'
          ? "استفد من قوة نظام أودو لتخطيط موارد المؤسسات إلى أقصى حد مع خدمات الاستشارة المتخصصة من أكيوريت، شريك أودو الفضي المعتمد في المملكة العربية السعودية."
          : "Leverage the power of Odoo ERP to its maximum with specialized consultation services from Accurate, Saudi Arabia's certified Odoo Silver Partner."
        }
        keywords={["Odoo Consultation", "ERP Consultation", "Odoo Saudi Arabia", "Business Process Analysis"]}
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
                {language === 'ar' ? 'استشارات أودو' : 'Odoo Consultation'}
              </h1>
              <p className={`text-lg mb-6 max-w-xl ${language === 'ar' ? 'mr-0 ml-auto' : ''}`}>
                {language === 'ar' 
                  ? 'توجيه خبير لتنفيذ وتحسين حلول أودو لتخطيط موارد المؤسسات المصممة خصيصًا لمتطلبات عملك في المملكة العربية السعودية.'
                  : 'Expert guidance for implementing and optimizing Odoo ERP solutions tailored to your business requirements in Saudi Arabia.'
                }
              </p>
            </div>
            <div className={`md:w-1/2 flex ${language === 'ar' ? 'justify-start' : 'justify-center'}`}>
              <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20 max-w-md">
                <h3 className={`text-xl font-bold mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'هل أنت جاهز لتحويل عملك؟' : 'Ready to transform your business?'}
                </h3>
                <p className={`mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' 
                    ? 'احصل على استشارة مجانية لمدة 30 دقيقة مع خبراء أودو لدينا اليوم.'
                    : 'Schedule a free 30-minute consultation with our Odoo experts today.'
                  }
                </p>
                <Button asChild size="lg" className="w-full rounded-full bg-white text-primary hover:bg-gray-100">
                  <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                    {language === 'ar' ? 'ابدأ الآن' : 'Get Started'}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className={`text-3xl font-black mb-6 text-gray-900 tracking-tight text-center ${language === 'ar' ? 'rtl' : ''}`}>
              {language === 'ar' 
                ? 'استفد من قوة نظام أودو لتخطيط موارد المؤسسات لتعظيم إمكانات عملك'
                : 'Leverage the Power of Odoo ERP to Maximize Your Business Potential'
              }
            </h2>
            <p className={`text-lg mb-4 text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar'
                ? 'أودو هو برنامج إدارة أعمال شامل يغطي مجموعة واسعة من وظائف الأعمال من المخزون والمبيعات إلى المحاسبة والتصنيع.'
                : 'Odoo is an all-in-one business management software that covers a wide range of business functions from inventory and sales to accounting and manufacturing.'
              }
            </p>
            <p className={`text-lg mb-6 text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar'
                ? <>بصفتنا <span className="font-bold text-primary">شريك أودو الفضي المعتمد في المملكة العربية السعودية</span>، نحن شريكك الموثوق في الإدارة لخدمات التحول الرقمي وأتمتة العمليات التجارية. مع أكثر من 10 سنوات من الخبرة في جميع أنحاء المملكة، ساعدنا العديد من الشركات في المملكة العربية السعودية على الوصول إلى الإمكانات الكاملة لأودو.</>
                : <>As the <span className="font-bold text-primary">Certified Odoo Silver Partner in Saudi Arabia</span>, we're your trusted management partner for digital transformation and business process automation services. With over 10 years of experience throughout the Kingdom, we've helped numerous businesses across Saudi Arabia access Odoo's full potential.</>
              }
            </p>
            <div className={`flex flex-col sm:flex-row gap-4 ${language === 'ar' ? 'justify-center sm:flex-row-reverse' : 'justify-center'}`}>
              <Button asChild size="lg" className="rounded-full shadow-lg">
                <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                  {language === 'ar' ? 'احصل على استشارة مجانية' : 'Get Free Consultation'}
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <Link href={language === 'ar' ? '/ar/services' : '/services'}>
                  {language === 'ar' ? 'خدماتنا' : 'Our Services'}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Benefits Section */}
      <section id="benefits" className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <h2 className={`text-3xl font-black text-center mb-12 text-gray-900 tracking-tight ${language === 'ar' ? 'rtl' : ''}`}>
            {language === 'ar' 
              ? 'لماذا تختار خدمات استشارات أودو لدينا؟'
              : 'Why Choose Our Odoo Consultation Services?'
            }
          </h2>
          
          <div className="grid grid-cols-1 gap-8">
            {/* Benefit 1 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0">
                    <CheckIcon className="w-8 h-8 text-primary" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' 
                        ? '١. استشاري أودو معتمد' 
                        : '1. Certified Odoo Consultant'
                      }
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? 'يتكون فريقنا من متخصصين في أودو ذوي سنوات من الخبرة. مع تطبيقات واسعة لنظام تخطيط موارد المؤسسات في مختلف الصناعات، يمكننا تقديم التوجيه المناسب لاحتياجات أعمالك المحددة.'
                        : 'Our team consists of Odoo specialists with years of experience. With extensive ERP implementations in various industries, we can provide the right guidance for your specific business needs.'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Benefit 2 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0">
                    <IntegrationsIcon className="w-8 h-8 text-primary" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' 
                        ? '٢. حلول أودو المتكاملة' 
                        : '2. End-to-End Odoo Solutions'
                      }
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? 'نقدم حلولاً شاملة بدءًا من تحليل المتطلبات وصولاً إلى التطوير وضمان الجودة والتدريب والدعم وخدمة ما بعد البيع. يضمن نهجنا الشامل تنفيذًا سلسًا.'
                        : 'We offer comprehensive solutions starting from requirements analysis to development, QA, training, support, and after-sales service. Our complete package approach ensures seamless implementation.'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Benefit 3 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0">
                    <CustomizationIcon className="w-8 h-8 text-primary" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' 
                        ? '٣. تطوير أودو المخصص' 
                        : '3. Custom Odoo Development'
                      }
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? "عندما لا تلبي الميزات القياسية احتياجات عملك المحددة، يمكن لمطورينا إنشاء وحدات مخصصة لتوسيع الوظائف وتحسين عملياتك لتحقيق أقصى قدر من الكفاءة."
                        : "When standard features don't meet your specific business needs, our developers can create custom modules to extend functionality and optimize your processes for maximum efficiency."
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Benefit 4 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0">
                    <SupportIcon className="w-8 h-8 text-primary" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' 
                        ? '٤. تدريب شامل' 
                        : '4. Comprehensive Training'
                      }
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? "نقدم تدريبًا مفصلًا لموظفيك أثناء وبعد التنفيذ. تضمن برامجنا الشاملة أن يتمكن فريقك من استخدام أودو بفعالية لزيادة الإنتاجية والعائد على الاستثمار."
                        : "We provide detailed training to your staff during and after deployment. Our comprehensive programs ensure your team can utilize Odoo effectively to maximize productivity and ROI."
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Benefit 5 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0">
                    <MigrationIcon className="w-8 h-8 text-primary" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' 
                        ? '٥. قابلية التوسع والمرونة' 
                        : '5. Scalability and Flexibility'
                      }
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? "أودو قابل للتوسع ومرن للغاية، مما يجعله مثاليًا للشركات في أي مرحلة من مراحل النمو. تساعدك استشاراتنا على التخطيط بشكل استراتيجي لضمان تطور حلولك بسلاسة مع أهداف عملك واحتياجاتك المستقبلية."
                        : "Odoo is highly scalable and flexible, making it ideal for businesses at any growth stage. Our consultation helps you plan strategically to ensure your solution evolves seamlessly with your business goals and future needs."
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
            {language === 'ar' ? 'الأسئلة المتكررة' : 'Frequently Asked Questions'}
          </h2>
          
          <div className="max-w-3xl mx-auto space-y-6">
            <div className={`bg-white rounded-lg shadow-md p-8 ${language === 'ar' ? 'border-r-4 text-right' : 'border-l-4'} border-primary relative group hover:shadow-lg transition-all duration-300`}>
              <div className={`absolute inset-0 ${language === 'ar' ? 'left-auto right-0' : 'right-auto left-0'} w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300`}></div>
              <h3 className="text-xl font-black text-gray-900 mb-3">
                {language === 'ar' 
                  ? 'ما هي الخدمات المتضمنة في استشارات أودو؟'
                  : 'What services are included in Odoo Consultation?'
                }
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {language === 'ar'
                  ? 'تشمل خدمات استشارات أودو لدينا تحليل العمليات التجارية، وتقييم الاحتياجات، وتخطيط هندسة النظام، وتوجيه اختيار الوحدات، واستراتيجيات التنفيذ، وتقدير العائد على الاستثمار، والتخطيط لعمليات التوسع المستقبلية.'
                  : 'Our Odoo consultation services include business process analysis, needs assessment, system architecture planning, module selection guidance, implementation strategies, ROI estimation, and roadmap planning for future expansions.'
                }
              </p>
            </div>
            
            <div className={`bg-white rounded-lg shadow-md p-8 ${language === 'ar' ? 'border-r-4 text-right' : 'border-l-4'} border-primary relative group hover:shadow-lg transition-all duration-300`}>
              <div className={`absolute inset-0 ${language === 'ar' ? 'left-auto right-0' : 'right-auto left-0'} w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300`}></div>
              <h3 className="text-xl font-black text-gray-900 mb-3">
                {language === 'ar' 
                  ? 'ما هي الشركات التي يمكن أن تستفيد من استشارات أودو؟'
                  : 'What businesses can benefit from Odoo Consultation?'
                }
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {language === 'ar'
                  ? 'يمكن للمؤسسات من جميع الأحجام - من الشركات الناشئة إلى الشركات على مستوى المؤسسات - الاستفادة من خدمات استشارات أودو لدينا. أودو متعدد الاستخدامات وقابل للتكيف مع احتياجات الصناعة المختلفة بما في ذلك قطاعات التصنيع والتجزئة والخدمات والتوزيع.'
                  : 'Organizations of all sizes - from startups to enterprise-level companies - can benefit from our Odoo consultation services. Odoo is versatile and adaptable to various industry needs including manufacturing, retail, services, and distribution sectors.'
                }
              </p>
            </div>
            
            <div className={`bg-white rounded-lg shadow-md p-8 ${language === 'ar' ? 'border-r-4 text-right' : 'border-l-4'} border-primary relative group hover:shadow-lg transition-all duration-300`}>
              <div className={`absolute inset-0 ${language === 'ar' ? 'left-auto right-0' : 'right-auto left-0'} w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300`}></div>
              <h3 className="text-xl font-black text-gray-900 mb-3">
                {language === 'ar' 
                  ? 'هل تقدمون الدعم بعد الاستشارة؟'
                  : 'Do you offer support after the consultation?'
                }
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {language === 'ar'
                  ? 'بالتأكيد. يمتد التزامنا إلى ما هو أبعد بكثير من مرحلة الاستشارة الأولية. نقدم خدمات دعم مستمرة تضمن تشغيل نظام أودو بسلاسة والتكيف مع تطور احتياجات عملك. يشمل ذلك المساعدة الفنية وتحديثات تدريب المستخدمين وتحسين النظام.'
                  : 'Absolutely. Our commitment extends well beyond the initial consultation phase. We offer ongoing support services that ensure your Odoo system runs smoothly and adapts as your business needs evolve. This includes technical assistance, user training updates, and system optimization.'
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
          <div className="inline-block bg-white/20 text-white px-6 py-2 rounded-full text-sm font-semibold mb-6">
            {language === 'ar' 
              ? 'موثوق به من قبل الشركات في جميع أنحاء المملكة العربية السعودية'
              : 'TRUSTED BY BUSINESSES ACROSS SAUDI ARABIA'
            }
          </div>
          
          <h2 className={`text-3xl md:text-4xl font-black mb-6 tracking-tight max-w-3xl mx-auto ${language === 'ar' ? 'rtl' : ''}`}>
            {language === 'ar'
              ? 'هل أنت مستعد لإطلاق الإمكانات الكاملة لأودو لعملك؟'
              : 'Ready to unlock the full potential of Odoo for your business?'
            }
          </h2>
          
          <p className={`text-lg mb-10 max-w-2xl mx-auto ${language === 'ar' ? 'rtl' : ''}`}>
            {language === 'ar'
              ? 'سواء كنت تستكشف خيارات تخطيط موارد المؤسسات فقط أو مستعدًا للتنفيذ، فإن فريق الاستشارات لدينا المكون من أكثر من 15 خبيرًا في أودو موجود هنا لتوجيه رحلة التحول الرقمي الخاصة بك.'
              : "Whether you're just exploring ERP options or ready to implement, our consultation team of 15+ Odoo experts is here to guide your digital transformation journey."
            }
          </p>
          
          <div className={`flex flex-col sm:flex-row justify-center gap-4 items-center ${language === 'ar' ? 'sm:flex-row-reverse' : ''}`}>
            <Button asChild size="lg" variant="secondary" className="rounded-full shadow-lg">
              <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                {language === 'ar' ? 'جدول استشارة مجانية' : 'Schedule Free Consultation'}
              </Link>
            </Button>
            
            <Button asChild size="lg" variant="ghost" className="rounded-full border-2 border-white text-white hover:bg-white/10">
              <Link href={language === 'ar' ? '/ar/services' : '/services'}>
                {language === 'ar' ? 'استكشف الخدمات' : 'Explore Services'}
              </Link>
            </Button>
          </div>
          
          <div className="mt-12 flex flex-wrap justify-center gap-8">
            <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <div className={`bg-white/20 rounded-full p-2 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}>
                <CheckIcon className="w-5 h-5" />
              </div>
              <span>{language === 'ar' ? 'الفوترة الإلكترونية المتوافقة مع هيئة الزكاة والضريبة والجمارك' : 'ZATCA Compliant E-Invoicing'}</span>
            </div>
            <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <div className={`bg-white/20 rounded-full p-2 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}>
                <CheckIcon className="w-5 h-5" />
              </div>
              <span>{language === 'ar' ? 'دعم سعودي محلي' : 'Local Saudi Support'}</span>
            </div>
            <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <div className={`bg-white/20 rounded-full p-2 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}>
                <CheckIcon className="w-5 h-5" />
              </div>
              <span>{language === 'ar' ? 'أكثر من 100 عميل سعيد' : '100+ Happy Clients'}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
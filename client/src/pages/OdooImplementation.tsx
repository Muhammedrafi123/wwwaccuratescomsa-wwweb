import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import WhatsAppLeadCapture from "@/components/shared/WhatsAppLeadCapture";
import { 
  CheckIcon, 
  BarChart3Icon, 
  BuildingIcon, 
  UsersIcon,
  ClipboardListIcon,
  ServerIcon,
  AwardIcon
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function OdooImplementation() {
  const { language } = useLanguage();
  
  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "خدمات تطبيق أودو في المملكة العربية السعودية | أكيوريت - شريك معتمد" 
          : "Odoo Implementation Services in Saudi Arabia | Accurate - Certified Partner"
        }
        description={language === 'ar'
          ? "خدمات تطبيق نظام أودو لتخطيط موارد المؤسسات بخبرة عالية في المملكة العربية السعودية. حول عمليات عملك مع عملية التطبيق الشاملة والدعم المحلي لدينا."
          : "Expert Odoo ERP implementation services in Saudi Arabia. Transform your business operations with our comprehensive implementation process and local support."
        }
        keywords={["Odoo Implementation Saudi Arabia", "Odoo ERP Implementation", "Odoo Partner Saudi", "Odoo Dammam", "Odoo Riyadh", "Odoo Jeddah", "ERP Implementation Saudi"]}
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
                {language === 'ar' ? 'عملية تطبيق أودو في المملكة العربية السعودية' : 'Odoo Implementation Process in Saudi Arabia'}
              </h1>
              <p className={`text-lg mb-6 max-w-xl ${language === 'ar' ? 'mr-0 ml-auto' : ''}`}>
                {language === 'ar' 
                  ? 'خدمات تطبيق نظام أودو السلسة المصممة للشركات في جميع أنحاء المملكة العربية السعودية، مع الدعم والخبرة المحلية.'
                  : 'Seamless Odoo ERP implementation services designed for businesses across Saudi Arabia, with local support and expertise.'
                }
              </p>
            </div>
            <div className={`md:w-1/2 flex ${language === 'ar' ? 'justify-start' : 'justify-center'}`}>
              <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20 max-w-md">
                <h3 className={`text-xl font-bold mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'تحويل الأعمال في المملكة العربية السعودية مع أودو' : 'Transforming Businesses in Saudi Arabia with Odoo'}
                </h3>
                <p className={`mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' 
                    ? 'اكتسب تطبيق نظام أودو لتخطيط موارد المؤسسات في المملكة العربية السعودية جاذبية كبيرة مع سعي الشركات للحصول على حلول شاملة وفعالة من حيث التكلفة لإدارة عملياتها، من التجزئة والتصنيع إلى الخدمات والرعاية الصحية. يلتزم فريق خبراء أودو المعتمدين لدينا بتكوين وحدات أودو المناسبة لاحتياجات عملك، مع التعريب الكامل، والامتثال لهيئة الزكاة والضريبة والجمارك، ودعم متطلبات تعدد اللغات عبر جميع قطاعات الصناعة.'
                    : 'Odoo ERP Implementation in Saudi Arabia has gained significant traction as businesses seek comprehensive and cost-effective solutions to manage their operations, from retail and manufacturing to services and healthcare. Our team of certified Odoo experts is committed to configuring the right Odoo modules for your business needs, with full Arabic localization, ZATCA compliance, and support for multi-language requirements across all industry sectors.'
                  }
                </p>
                <Button asChild size="lg" className="w-full rounded-full bg-white text-primary hover:bg-gray-100">
                  <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                    {language === 'ar' ? 'ابدأ رحلتك مع أودو' : 'Start Your Odoo Journey'}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Why Odoo in Saudi Arabia Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className={`text-3xl font-black text-center mb-12 text-gray-900 tracking-tight ${language === 'ar' ? 'text-right' : ''}`}>
            {language === 'ar' ? 'لماذا أودو في المملكة العربية السعودية؟' : 'Why Odoo in Saudi Arabia?'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 p-8 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="flex items-start gap-6">
                <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                  <BarChart3Icon className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-xl font-black mb-3 text-gray-900">
                    {language === 'ar' ? 'التحول الرقمي الفعال من حيث التكلفة' : 'Cost-Effective Digital Transformation'}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {language === 'ar'
                      ? 'أحد الأسباب الرئيسية لنجاح أودو في المملكة العربية السعودية هو الجمع بين الوظائف القوية والفعالية من حيث التكلفة. مع تأكيد رؤية المملكة العربية السعودية 2030 على التحول الرقمي وخبرة أكيوريت في الامتثال لهيئة الزكاة والضريبة والجمارك، فإنها تمثل خيارًا مثاليًا للشركات التي تسعى للنمو مع الحفاظ على الكفاءة التشغيلية.'
                      : 'One of the key reasons for Odoo\'s success in Saudi Arabia is its combination of powerful functionality with cost-effectiveness. As Saudi Arabia\'s Vision 2030 emphasizes digital transformation and Accurate\'s ZATCA compliance expertise makes it an optimal choice for businesses looking to grow while maintaining operational efficiency.'
                    }
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 p-8 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="flex items-start gap-6">
                <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                  <BuildingIcon className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-xl font-black mb-3 text-gray-900">
                    {language === 'ar' ? 'الخبرة والدعم المحلي' : 'Local Expertise & Support'}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {language === 'ar'
                      ? 'مع أكثر من 10 سنوات من الخبرة في جميع أنحاء المملكة العربية السعودية، نقدم دعمًا شاملاً للشركات في جميع أنحاء المملكة. يفهم فريقنا البيئة التنظيمية المحلية والممارسات التجارية والفروق الثقافية التي تؤثر على تطبيق تخطيط موارد المؤسسات، مما يضمن انتقالًا سلسًا ودعمًا مستمرًا مصممًا للسوق السعودي.'
                      : 'With over 10 years of experience across Saudi Arabia, we provide comprehensive support for businesses throughout the Kingdom. Our team understands the local regulatory environment, business practices, and cultural nuances that impact ERP implementation, ensuring a smooth transition and ongoing support tailored to the Saudi market.'
                    }
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 p-8 relative group hover:shadow-lg transition-all duration-300 md:col-span-2">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="flex items-start gap-6">
                <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                  <UsersIcon className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-xl font-black mb-3 text-gray-900">
                    {language === 'ar' ? 'التعريب الكامل' : 'Complete Arabic Localization'}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {language === 'ar'
                      ? 'تتميز تطبيقاتنا لأودو بدعم شامل للغة العربية في جميع أنحاء النظام. يشمل ذلك واجهة من اليمين إلى اليسار (RTL)، والتقارير باللغة العربية، والقدرات ثنائية اللغة التي تسمح للموظفين بالعمل بلغتهم المفضلة مع الحفاظ على اتساق البيانات عبر المؤسسة. كما نضمن الامتثال الكامل لمعايير المحاسبة المحلية والمتطلبات التنظيمية.'
                      : 'Our Odoo implementations feature comprehensive Arabic language support throughout the system. This includes right-to-left (RTL) interface, Arabic reporting, and bilingual capabilities that allow employees to work in their preferred language while maintaining data consistency across the organization. We also ensure full compliance with local accounting standards and regulatory requirements.'
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Implementation Process */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <h2 className={`text-3xl font-black text-center mb-12 text-gray-900 tracking-tight ${language === 'ar' ? 'text-right' : ''}`}>
            {language === 'ar' ? 'عملية تطبيق أودو لدينا' : 'Our Odoo Implementation Process'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 4C15.864 4 19 7.136 19 11C19 14.864 15.864 18 12 18C8.136 18 5 14.864 5 11C5 7.136 8.136 4 12 4ZM12 20C16.968 20 21 15.968 21 11C21 6.032 16.968 2 12 2C7.032 2 3 6.032 3 11C3 15.968 7.032 20 12 20Z" fill="currentColor"/>
                      <path d="M11 14.414L15.414 10L14 8.586L11 11.586L9.5 10.086L8.086 11.5L11 14.414Z" fill="currentColor"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '١. الاستكشاف والتخطيط' : '1. Discovery & Planning'}
                  </h3>
                </div>
                <p className="text-gray-700">
                  {language === 'ar'
                    ? 'نبدأ بفهم عمليات عملك وأهدافك ومتطلباتك. تتضمن هذه المرحلة ورش عمل مفصلة مع أصحاب المصلحة لرسم خرائط سير العمل الحالية وتحديد الفرص للتحسين.'
                    : 'We begin by understanding your business processes, goals, and requirements. This phase includes detailed workshops with stakeholders to map current workflows and identify opportunities for improvement.'
                  }
                </p>
              </div>
            </div>
            
            {/* Step 2 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 8V20.9932C21 21.5501 20.5552 22 20.0066 22H3.9934C3.44495 22 3 21.556 3 21.0082V2.9918C3 2.45531 3.4487 2 4.00221 2H14.9968L21 8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M14 2V8H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M8 17L12 13L16 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M8 13L12 17L16 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '٢. تحليل الفجوات' : '2. Gap Analysis'}
                  </h3>
                </div>
                <p className="text-gray-700">
                  {language === 'ar'
                    ? 'نقوم بتقييم الفجوة بين وظائف أودو المعياريّة ومتطلباتك المحددة، وتحديد ما يمكن معالجته بالتكوين وما قد يتطلب تخصيصًا.'
                    : 'We evaluate the gap between standard Odoo functionality and your specific requirements, determining what can be addressed with configuration and what might require customization.'
                  }
                </p>
              </div>
            </div>
            
            {/* Step 3 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 21.5L3 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M21 21.5L21 10M21 2.5L21 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M12 21.5L12 14M12 2.5L12 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M12 10C12 11.1046 11.1046 12 10 12C8.89543 12 8 11.1046 8 10C8 8.89543 8.89543 8 10 8C11.1046 8 12 8.89543 12 10Z" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M21 6C21 7.10457 20.1046 8 19 8C17.8954 8 17 7.10457 17 6C17 4.89543 17.8954 4 19 4C20.1046 4 21 4.89543 21 6Z" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M12 18C12 19.1046 11.1046 20 10 20C8.89543 20 8 19.1046 8 18C8 16.8954 8.89543 16 10 16C11.1046 16 12 16.8954 12 18Z" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '٣. تكوين النظام' : '3. System Configuration'}
                  </h3>
                </div>
                <p className="text-gray-700">
                  {language === 'ar'
                    ? 'نقوم بتكوين نظام أودو ليتوافق مع متطلبات عملك، بما في ذلك هيكل الشركة وسير العمل وحقوق الوصول للمستخدمين وميزات التعريب العربي.'
                    : 'We configure the Odoo system to match your business requirements, including company structure, workflows, user access rights, and Arabic localization features.'
                  }
                </p>
              </div>
            </div>
            
            {/* Step 4 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19 15V21M16 18H22M7 9V15M7 15H13M7 15L3 19M17 5V11M17 5H11M17 5L21 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '٤. ترحيل البيانات' : '4. Data Migration'}
                  </h3>
                </div>
                <p className="text-gray-700">
                  {language === 'ar'
                    ? 'نقوم بتطوير وتنفيذ استراتيجية شاملة لترحيل البيانات لنقل بياناتك الحالية إلى نظام أودو الجديد، مما يضمن تكامل البيانات واتساقها.'
                    : 'We develop and execute a comprehensive data migration strategy to transfer your existing data to the new Odoo system, ensuring data integrity and consistency.'
                  }
                </p>
              </div>
            </div>
            
            {/* Step 5 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 6.5V12.5L16 14.5M12 2.5C6.47715 2.5 2 6.97715 2 12.5C2 18.0228 6.47715 22.5 12 22.5C17.5228 22.5 22 18.0228 22 12.5C22 6.97715 17.5228 2.5 12 2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '٥. الاختبار والتدريب' : '5. Testing & Training'}
                  </h3>
                </div>
                <p className="text-gray-700">
                  {language === 'ar'
                    ? 'نقوم بإجراء اختبار شامل للنظام وتقديم تدريب شامل لفريقك بلغتهم المفضلة (العربية أو الإنجليزية) لضمان انتقال سلس.'
                    : 'We conduct thorough testing of the system and provide comprehensive training to your team in their preferred language (Arabic or English) to ensure a smooth transition.'
                  }
                </p>
              </div>
            </div>
            
            {/* Step 6 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9 12L11 14L15 10M12 3L4.5 10.5L4.5 20.5L19.5 20.5L19.5 10.5L12 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '٦. التشغيل والدعم' : '6. Go-Live & Support'}
                  </h3>
                </div>
                <p className="text-gray-700">
                  {language === 'ar'
                    ? 'ندير عملية التشغيل ونقدم الدعم المستمر لضمان أن تطبيق أودو الخاص بك يستمر في تلبية احتياجات عملك مع نموك.'
                    : 'We manage the go-live process and provide ongoing support to ensure that your Odoo implementation continues to meet your business needs as you grow.'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Industries Section */}
      <section id="industries" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-12 text-gray-900 tracking-tight">
            Industries Benefiting from Odoo ERP
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Industry 1 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className="flex items-center gap-4 mb-5">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <svg className="w-7 h-7 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 19.5H2M22 12.5H2M22 5.5H2M19 19.5V12.5M12 19.5V5.5M5 19.5V12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">Manufacturing</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  Odoo helps manufacturing companies in Saudi Arabia streamline production planning, inventory management, quality control, and supply chain operations, improving efficiency and reducing costs.
                </p>
              </div>
            </div>
            
            {/* Industry 2 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className="flex items-center gap-4 mb-5">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <svg className="w-7 h-7 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8 10V20M8 10L4 9.99998V20L8 20M8 10L13.1956 3.93847C13.6886 3.3633 14.4642 3.11604 15.1992 3.29977L15.2467 3.31166C16.5885 3.64711 17.1929 5.21057 16.4258 6.36135L14 9.99998H18.5604C19.8225 9.99998 20.7691 11.1546 20.5216 12.3922L19.3216 18.3922C19.1346 19.3271 18.3138 20 17.3604 20L8 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">Retail & E-Commerce</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  Integrated point-of-sale, inventory management, and e-commerce solutions help retailers synchronize online and offline sales channels with full Arabic support.
                </p>
              </div>
            </div>
            
            {/* Industry 3 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className="flex items-center gap-4 mb-5">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <svg className="w-7 h-7 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M7 9.01L7.01 8.99889" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M11 9.01L11.01 8.99889" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M7 13.01L7.01 12.9989" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M11 13.01L11.01 12.9989" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M7 17.01L7.01 16.9989" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M11 17.01L11.01 16.9989" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M15 21H9C6.79086 21 5 19.2091 5 17V7C5 4.79086 6.79086 3 9 3H15C17.2091 3 19 4.79086 19 7V17C19 19.2091 17.2091 21 15 21Z" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M19 8L5 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M19 12L5 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M19 16L5 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">Construction</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  Odoo helps construction companies manage projects, resources, subcontractors, and equipment while providing real-time financial insights and compliance with local regulations.
                </p>
              </div>
            </div>
            
            {/* Industry 4 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className="flex items-center gap-4 mb-5">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <svg className="w-7 h-7 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9.5 2L10.2 3.8C10.5 4.6 11.8 5.75 12.9 5.9L14.5 6.1C17.3 6.4 18 8.3 16 10.3L14.8 11.5C14.1 12.2 13.8 13.5 14.1 14.4L14.4 15.2C15.3 18.2 13.6 19.5 11 18L9.5 17.1C8.7 16.6 7.3 16.6 6.5 17.1L5 18C2.4 19.5 0.7 18.2 1.6 15.2L1.9 14.4C2.2 13.5 1.9 12.2 1.2 11.5L0 10.3C-2 8.3 -1.3 6.4 1.5 6.1L3.1 5.9C4.2 5.8 5.5 4.6 5.8 3.8L6.5 2C7.4 0.1 8.7 0.1 9.5 2Z" fill="currentColor"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">Professional Services</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  Service-based businesses benefit from Odoo's project management, time tracking, invoicing, and customer relationship management features, all adapted for the Saudi market.
                </p>
              </div>
            </div>
            
            {/* Industry 5 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className="flex items-center gap-4 mb-5">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <svg className="w-7 h-7 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8 15V17M16 15V17M3 8L3 18C3 19.6569 4.34315 21 6 21L18 21C19.6569 21 21 19.6569 21 18V8M3 8L21 8M3 8C3 6.34315 4.34315 5 6 5L18 5C19.6569 5 21 6.34315 21 8M12 12H12.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">Healthcare</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  Odoo supports healthcare providers with patient management, appointment scheduling, inventory control for medical supplies, and financial management with Arabic documentation.
                </p>
              </div>
            </div>
            
            {/* Industry 6 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className="flex items-center gap-4 mb-5">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <svg className="w-7 h-7 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9 7L11 7M9 15L13 15M9 11L15 11M5 21V5C5 3.89543 5.89543 3 7 3H17C18.1046 3 19 3.89543 19 5V21L15.5 19L12 21L8.5 19L5 21Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">Education</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  Educational institutions use Odoo to manage student information, course scheduling, faculty management, and financial operations with full Arabic language support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Local Support Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-black text-gray-900 mb-6 tracking-tight">
                Local Implementation Support
              </h2>
              <p className="text-gray-700 mb-4">
                Odoo Saudi Arabia is proudly delivered by Accurate, your trusted Odoo Silver Partner with local expertise and implementation experience across the Kingdom.
              </p>
              <p className="text-gray-700 mb-6">
                Our implementation projects help businesses adopt a modern ERP system with the convenience of local support. The entire process from system configuration to user training and post-go-live support is provided by our certified experts who understand Saudi Arabian business practices.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <div className="flex items-center">
                  <CheckIcon className="h-5 w-5 text-primary mr-2" />
                  <span className="text-gray-700">Offices in Dammam, Riyadh, Jeddah</span>
                </div>
                <div className="flex items-center">
                  <CheckIcon className="h-5 w-5 text-primary mr-2" />
                  <span className="text-gray-700">Arabic & English Support</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex items-center">
                  <CheckIcon className="h-5 w-5 text-primary mr-2" />
                  <span className="text-gray-700">ZATCA Compliance</span>
                </div>
                <div className="flex items-center">
                  <CheckIcon className="h-5 w-5 text-primary mr-2" />
                  <span className="text-gray-700">Local Business Knowledge</span>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 w-full max-w-md">
                <div className="flex justify-center mb-6">
                  <div className="bg-primary/10 p-4 rounded-full">
                    <ServerIcon className="h-10 w-10 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-black mb-4 text-center text-gray-900">Our Implementation Services Include</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-3 shrink-0" />
                    <span className="text-gray-700">Business process analysis and optimization</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-3 shrink-0" />
                    <span className="text-gray-700">System configuration and customization</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-3 shrink-0" />
                    <span className="text-gray-700">Data migration from legacy systems</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-3 shrink-0" />
                    <span className="text-gray-700">User training in Arabic and English</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-3 shrink-0" />
                    <span className="text-gray-700">ZATCA-compliant e-invoicing setup</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-3 shrink-0" />
                    <span className="text-gray-700">Post-implementation support and optimization</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* WhatsApp Lead Capture */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <WhatsAppLeadCapture 
              title={language === 'ar' ? "احصل على عرض سعر مجاني لتطبيق أودو" : "Get Free Odoo Implementation Quote"}
              description={language === 'ar' ? "وفر حتى 5000 ريال سعودي على تطبيق أودو" : "Save up to 5000 SAR on Odoo implementation"}
            />
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-12 text-gray-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-white rounded-lg shadow-md p-8 border-l-4 border-primary relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 right-auto w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300"></div>
              <h3 className="text-xl font-black text-gray-900 mb-3">What makes Accurate Odoo the top choice for businesses in Saudi Arabia?</h3>
              <p className="text-gray-700 leading-relaxed">
                Accurate offers a flexible, scalable solution that can be tailored to meet the unique needs of businesses in Saudi Arabia. As a certified Odoo partner with local presence across the Kingdom, we combine global ERP expertise with deep understanding of the Saudi Arabian business environment, compliance requirements, and cultural nuances to deliver solutions that drive efficiency and growth.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-8 border-l-4 border-primary relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 right-auto w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300"></div>
              <h3 className="text-xl font-black text-gray-900 mb-3">How long does an Odoo ERP implementation take?</h3>
              <p className="text-gray-700 leading-relaxed">
                Implementation timelines vary based on your business size, complexity, and specific requirements. A basic implementation for a small business can be completed in 2-3 months, while more complex implementations for larger organizations may take 4-6 months or longer. Our team works closely with you to establish a realistic timeline and ensures the implementation stays on track.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-8 border-l-4 border-primary relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 right-auto w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300"></div>
              <h3 className="text-xl font-black text-gray-900 mb-3">Does Odoo provide all the ZATCA-compliant e-invoicing features?</h3>
              <p className="text-gray-700 leading-relaxed">
                Yes, our Odoo implementation includes full ZATCA (Zakat, Tax and Customs Authority) compliance for e-invoicing. We implement and configure QR code generation, digital signatures, and XML validation in accordance with ZATCA requirements. Our team stays up-to-date with the latest regulations to ensure your business remains compliant as requirements evolve.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-8 border-l-4 border-primary relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 right-auto w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300"></div>
              <h3 className="text-xl font-black text-gray-900 mb-3">How does Accurate ensure a smooth transition to Odoo?</h3>
              <p className="text-gray-700 leading-relaxed">
                We follow a proven implementation methodology that includes thorough planning, configuration, testing, training, and post-implementation support. We work closely with your team throughout the process, providing comprehensive training in your preferred language, ensuring data migration is accurate, and offering ongoing support to address any issues that may arise during and after transition.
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
            Looking to streamline your business operations with a robust ERP system?
          </h2>
          
          <p className="text-lg mb-10 max-w-2xl mx-auto">
            Contact us today to discuss how our Odoo implementation services can transform your business. Our team of experts is ready to guide you through the process and help you achieve your business goals.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 items-center">
            <Button asChild size="lg" variant="secondary" className="rounded-full shadow-lg">
              <Link href="/contact">Get Started</Link>
            </Button>
            
            <Button asChild size="lg" variant="ghost" className="rounded-full border-2 border-white text-white hover:bg-white/10">
              <Link href="/services">Explore Other Services</Link>
            </Button>
          </div>
          
          <div className="mt-12 flex flex-wrap justify-center gap-8">
            <div className="flex items-center">
              <div className="bg-white/20 rounded-full p-2 mr-3">
                <AwardIcon className="w-5 h-5" />
              </div>
              <span>Certified Odoo Partner</span>
            </div>
            <div className="flex items-center">
              <div className="bg-white/20 rounded-full p-2 mr-3">
                <CheckIcon className="w-5 h-5" />
              </div>
              <span>100+ Happy Clients</span>
            </div>
            <div className="flex items-center">
              <div className="bg-white/20 rounded-full p-2 mr-3">
                <CheckIcon className="w-5 h-5" />
              </div>
              <span>Local Saudi Arabia Support</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
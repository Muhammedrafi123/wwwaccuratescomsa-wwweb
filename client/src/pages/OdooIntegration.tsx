import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { 
  CheckIcon, 
  LinkIcon, 
  ArrowRightLeftIcon, 
  CogIcon,
  UsersIcon,
  ClockIcon,
  SettingsIcon
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function OdooIntegration() {
  const { language } = useLanguage();
  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "خدمات تكامل أودو في المملكة العربية السعودية | أكيوريت"
          : "Odoo Integration Services in Saudi Arabia | Accurate"
        }
        description={language === 'ar'
          ? "خدمات تكامل أودو متخصصة في المملكة العربية السعودية. قم بربط نظام أودو لتخطيط موارد المؤسسات الخاص بك مع تطبيقات وأنظمة الطرف الثالث لتبسيط عمليات الأعمال."
          : "Expert Odoo integration services in Saudi Arabia. Connect your Odoo ERP with third-party applications and systems for streamlined business operations."
        }
        keywords={["Odoo Integration", "Third-Party Integration", "API Integration", "ERP Connection", "Odoo Saudi Arabia"]}
      />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className={`flex flex-col md:flex-row md:justify-between md:items-center ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`md:w-1/2 mb-10 md:mb-0 ${language === 'ar' ? 'md:order-2' : ''}`}>
              <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                {language === 'ar' ? "شريك أودو الفضي المعتمد" : "CERTIFIED ODOO SILVER PARTNER"}
              </span>
              <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                {language === 'ar' ? "تكامل أودو" : "Odoo Integration"}
              </h1>
              <p className={`text-lg mb-6 max-w-xl ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? "ربط نظام أودو لتخطيط موارد المؤسسات الخاص بك مع تطبيقات وأنظمة الطرف الثالث لتدفق بيانات سلس وعمليات أعمال محسنة."
                  : "Connect your Odoo ERP with third-party applications and systems for seamless data flow and optimized business processes."
                }
              </p>
            </div>
            <div className={`md:w-1/2 flex justify-center ${language === 'ar' ? 'md:order-1' : ''}`}>
              <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20 max-w-md">
                <h3 className={`text-xl font-bold mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "خدمات تكامل أودو مع أنظمة الطرف الثالث" : "Third-Party Odoo Integration Services"}
                </h3>
                <p className={`mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "أطلق العنان للإمكانات الكاملة لعملك من خلال دمج أودو بسلاسة مع تطبيقات ومنصات الطرف الثالث الحالية. يقوم فريقنا المتخصص بإنشاء اتصالات فعالة بين أودو والبرامج التي تعتمد عليها بالفعل، مما يحسن عمليات أعمالك ويعزز الإنتاجية في جميع أنحاء مؤسستك."
                    : "Unlock the full potential of your business by seamlessly integrating Odoo with your existing third-party applications and platforms. Our expert team creates efficient connections between Odoo and the software you already rely on, improving your business processes and enhancing productivity across your organization."
                  }
                </p>
                <Button asChild size="lg" className="w-full rounded-full bg-white text-primary hover:bg-gray-100">
                  <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                    {language === 'ar' ? "طلب تكامل" : "Request Integration"}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Key Benefits Section */}
      <section id="benefits" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-4 text-gray-900 tracking-tight">
            {language === 'ar' 
              ? <>الفوائد الرئيسية <span className="text-primary">لتكامل أودو مع أنظمة الطرف الثالث</span></>
              : <>Key Benefits of <span className="text-primary">Odoo Third-Party Integration</span></>
            }
          </h2>
          <p className={`text-center text-gray-700 mb-12 max-w-3xl mx-auto ${language === 'ar' ? 'rtl' : ''}`}>
            {language === 'ar'
              ? "دمج نظام أودو لتخطيط موارد المؤسسات مع أنظمة الأعمال الأخرى ينشئ نظامًا بيئيًا موحدًا يعزز الكفاءة ويدفع النمو."
              : "Integrating your Odoo ERP with other business systems creates a unified ecosystem that enhances efficiency and drives growth."
            }
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Benefit 1 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <ArrowRightLeftIcon className="h-7 w-7" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? "تبسيط العمليات" : "Streamlined Operations"}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? "قم بمركزة جميع عمليات نقل البيانات بين تطبيقات الأعمال المختلفة تلقائيًا. لا حاجة للعمليات اليدوية وتقليل إدخال البيانات، مما يقضي على الأخطاء ويوفر وقتًا ثمينًا."
                        : "Centralize all data transfers between different business applications automatically. No need for manual operations and reduced data entry, eliminating errors and saving valuable time."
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
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <CogIcon className="h-7 w-7" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? "سير العمل الآلي" : "Automated Workflows"}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? "قم بأتمتة المهام والعمليات المتكررة، مما يقلل بشكل كبير من الجهد اليدوي. قم بإنشاء مشغلات وشروط مخصصة، مما يحسن الكفاءة والدقة والإنتاجية في جميع أنحاء مؤسستك."
                        : "Automate repetitive tasks and processes, significantly reducing manual effort. Create custom triggers and conditions, improving efficiency, accuracy, and productivity across your organization."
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
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <ClockIcon className="h-7 w-7" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? "مزامنة البيانات في الوقت الفعلي" : "Real-Time Data Synchronization"}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? "حافظ على تحديث جميع أنظمتك مع تدفق المعلومات في الوقت الفعلي بين التطبيقات. اضمن رؤية متسقة للبيانات عبر جميع المنصات، مما يمكن من اتخاذ قرارات أفضل والاستجابة لتغييرات الأعمال."
                        : "Keep all your systems updated with real-time information flow between applications. Ensure consistent data visibility across all platforms, enabling better decision-making and response to business changes."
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
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <UsersIcon className="h-7 w-7" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? "تحسين تجربة العملاء" : "Improved Customer Experience"}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? "قدم تجربة عملاء سلسة من خلال ربط أنظمة العملاء الخاصة بك مع نظام أودو الداخلي. عزز تقديم الخدمات مع أنظمة إدارة علاقات العملاء المتكاملة وأدوات أتمتة التسويق."
                        : "Deliver a seamless customer experience by connecting your customer-facing systems with your internal Odoo system. Enhance service delivery with integrated CRM systems and marketing automation tools."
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
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <SettingsIcon className="h-7 w-7" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? "حلول تكامل مخصصة" : "Custom Integration Solutions"}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? "تكاملات مخصصة بناءً على متطلباتك الفريدة وسيناريو عملك. ننشئ تكوينات واجهة برمجة تطبيقات محددة أو سير عمل مخصص لمطابقة احتياجات وعمليات عملك بشكل مثالي."
                        : "Tailored integrations based on your unique requirements and business scenario. We create specific API configurations or custom workflows to perfectly match your business needs and processes."
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Benefit 6 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <svg className="h-7 w-7 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16 8V16M12 11V16M8 14V16M6 20H18C19.1046 20 20 19.1046 20 18V6C20 4.89543 19.1046 4 18 4H6C4.89543 4 4 4.89543 4 6V18C4 19.1046 4.89543 20 6 20Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? "ذكاء الأعمال المعزز" : "Enhanced Business Intelligence"}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? "احصل على رؤى شاملة من خلال دمج البيانات من مصادر متعددة في أنظمة تقارير موحدة. استفد من قوة التحليلات المتكاملة لاتخاذ قرارات استراتيجية أكثر استنارة."
                        : "Gain comprehensive insights by consolidating data from multiple sources into unified reporting systems. Leverage the power of integrated analytics for more informed strategic decisions."
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Integration Types Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-12 text-gray-900 tracking-tight">
            {language === 'ar' ? "خدمات التكامل لدينا" : "Our Integration Services"}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-8">
                <div className={`flex flex-col items-center text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-full mb-4">
                    <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 19V5C21 3.89543 20.1046 3 19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M8.5 10.5C9.60457 10.5 10.5 9.60457 10.5 8.5C10.5 7.39543 9.60457 6.5 8.5 6.5C7.39543 6.5 6.5 7.39543 6.5 8.5C6.5 9.60457 7.39543 10.5 8.5 10.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M21 15L16 10L5 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black mb-3 text-gray-900">
                    {language === 'ar' ? "تكامل التجارة الإلكترونية" : "E-Commerce Integration"}
                  </h3>
                  <p className="text-gray-700">
                    {language === 'ar'
                      ? "ربط نظام أودو لتخطيط موارد المؤسسات الخاص بك مع منصات التجارة الإلكترونية الشهيرة مثل Shopify وWooCommerce وMagento أو المتاجر الإلكترونية المخصصة. مزامنة المخزون والطلبات وبيانات العملاء ومعلومات المنتج بسلاسة."
                      : "Connect your Odoo ERP with popular e-commerce platforms like Shopify, WooCommerce, Magento, or custom online stores. Seamlessly synchronize inventory, orders, customer data, and product information."
                    }
                  </p>
                  <ul className={`mt-4 space-y-2 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "مزامنة المخزون في الوقت الفعلي" : "Real-time inventory synchronization"}
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "معالجة الطلبات الآلية" : "Automated order processing"}
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "مزامنة بيانات العملاء" : "Customer data synchronization"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            {/* Service 2 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-8">
                <div className={`flex flex-col items-center text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-full mb-4">
                    <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8 9H16M8 13H14M8 17H10M19 5V19C19 20.1046 18.1046 21 17 21H7C5.89543 21 5 20.1046 5 19V5C5 3.89543 5.89543 3 7 3H17C18.1046 3 19 3.89543 19 5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black mb-3 text-gray-900">
                    {language === 'ar' ? "تكامل إدارة علاقات العملاء والتسويق" : "CRM & Marketing Integration"}
                  </h3>
                  <p className="text-gray-700">
                    {language === 'ar'
                      ? "دمج أودو مع منصات إدارة علاقات العملاء مثل Salesforce وHubSpot، أو أدوات التسويق الآلي مثل Mailchimp. إنشاء عرض موحد لتفاعلات العملاء وأتمتة حملات التسويق."
                      : "Integrate Odoo with CRM platforms like Salesforce, HubSpot, or marketing automation tools like Mailchimp. Create a unified view of customer interactions and automate marketing campaigns."
                    }
                  </p>
                  <ul className={`mt-4 space-y-2 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "ملفات تعريف العملاء الموحدة" : "Unified customer profiles"}
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "التسويق عبر البريد الإلكتروني الآلي" : "Automated email marketing"}
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "مزامنة تتبع العملاء المحتملين" : "Lead tracking synchronization"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            {/* Service 3 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-8">
                <div className={`flex flex-col items-center text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-full mb-4">
                    <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 4H3C1.89543 4 1 4.89543 1 6V18C1 19.1046 1.89543 20 3 20H21C22.1046 20 23 19.1046 23 18V6C23 4.89543 22.1046 4 21 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M1 10H23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black mb-3 text-gray-900">
                    {language === 'ar' ? "تكامل بوابات الدفع" : "Payment Gateway Integration"}
                  </h3>
                  <p className="text-gray-700">
                    {language === 'ar'
                      ? "ربط أودو مع أنظمة معالجة الدفع الشهيرة مثل PayPal وStripe وبوابات الدفع السعودية المحلية وأنظمة البنوك لعمليات مالية مبسطة."
                      : "Connect Odoo with popular payment processing systems like PayPal, Stripe, local Saudi payment gateways, and banking systems for streamlined financial operations."
                    }
                  </p>
                  <ul className={`mt-4 space-y-2 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "معالجة معاملات آمنة" : "Secure transaction processing"}
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "تسوية الدفعات الآلية" : "Automated payment reconciliation"}
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "دعم متعدد العملات" : "Multi-currency support"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            {/* Service 4 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-8">
                <div className={`flex flex-col items-center text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-full mb-4">
                    <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19.5 8.25L12 15.75L4.5 8.25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black mb-3 text-gray-900">
                    {language === 'ar' ? "تكامل الخدمات اللوجستية والشحن" : "Logistics & Shipping Integration"}
                  </h3>
                  <p className="text-gray-700">
                    {language === 'ar'
                      ? "دمج أودو مع شركات الشحن مثل DHL وFedEx وأرامكس وSMSA أو مزودي الخدمات اللوجستية السعوديين المحليين لعمليات الشحن الآلية والتتبع."
                      : "Integrate Odoo with shipping carriers like DHL, FedEx, Aramex, SMSA, or local Saudi logistics providers for automated shipping processes and tracking."
                    }
                  </p>
                  <ul className={`mt-4 space-y-2 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "إنشاء تلقائي لملصقات الشحن" : "Automated shipping label generation"}
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "تتبع الشحنات في الوقت الفعلي" : "Real-time shipment tracking"}
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "حساب تكلفة الشحن" : "Shipping cost calculation"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            {/* Service 5 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-8">
                <div className={`flex flex-col items-center text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-full mb-4">
                    <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15M9 5C9 6.10457 9.89543 7 11 7H13C14.1046 7 15 6.10457 15 5M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5M12 12H15M12 16H15M9 12H9.01M9 16H9.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black mb-3 text-gray-900">
                    {language === 'ar' ? "تكامل هيئة الزكاة والضريبة والجمارك والحكومة" : "ZATCA & Government Integration"}
                  </h3>
                  <p className="text-gray-700">
                    {language === 'ar'
                      ? "ربط أودو مع أنظمة هيئة الزكاة والضريبة والجمارك للامتثال للفوترة الإلكترونية وغيرها من التكاملات الحكومية المطلوبة الخاصة بالمملكة العربية السعودية."
                      : "Connect Odoo with Zakat, Tax and Customs Authority (ZATCA) systems for e-invoicing compliance and other government-required integrations specific to Saudi Arabia."
                    }
                  </p>
                  <ul className={`mt-4 space-y-2 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "الامتثال للفوترة الإلكترونية" : "E-invoicing compliance"}
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "إعداد التقارير الضريبية الآلي" : "Automated tax reporting"}
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "الامتثال للوائح التنظيمية" : "Regulatory compliance"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            {/* Service 6 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-8">
                <div className={`flex flex-col items-center text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-full mb-4">
                    <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M2 12H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12 2C14.5013 4.73835 15.9228 8.29203 16 12C15.9228 15.708 14.5013 19.2616 12 22C9.49872 19.2616 8.07725 15.708 8 12C8.07725 8.29203 9.49872 4.73835 12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black mb-3 text-gray-900">
                    {language === 'ar' ? "تطوير واجهات برمجة التطبيقات المخصصة" : "Custom API Development"}
                  </h3>
                  <p className="text-gray-700">
                    {language === 'ar'
                      ? "تطوير واجهات برمجة التطبيقات والموصلات المخصصة لدمج أودو مع الأنظمة المملوكة أو الأنظمة القديمة الخاصة بمتطلبات عملك."
                      : "Development of custom APIs and connectors for integrating Odoo with proprietary or legacy systems specific to your business requirements."
                    }
                  </p>
                  <ul className={`mt-4 space-y-2 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "حلول تكامل مخصصة" : "Tailored integration solutions"}
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "الاتصال بالأنظمة القديمة" : "Legacy system connectivity"}
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "بروتوكولات تبادل البيانات الآمنة" : "Secure data exchange protocols"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Integration Process Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-12 text-gray-900 tracking-tight">
            {language === 'ar' ? "عملية التكامل لدينا" : "Our Integration Process"}
          </h2>
          
          <div className={`max-w-4xl mx-auto ${language === 'ar' ? 'rtl' : ''}`}>
            {/* Step 1 */}
            <div className={`relative mb-12 ${language === 'ar' ? 'pr-16' : 'pl-16'}`}>
              <div className={`absolute top-0 h-full border-2 ${language === 'ar' ? 'right-0 border-l-2' : 'left-0 border-r-2'} border-primary`}></div>
              <div className={`absolute top-0 bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold ${language === 'ar' ? 'right-0' : 'left-0'}`}>
                {language === 'ar' ? '١' : '1'}
              </div>
              <h3 className={`text-xl font-black mb-3 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "الاستكشاف وتحليل المتطلبات" : "Discovery & Requirements Analysis"}
              </h3>
              <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "نبدأ بفهم عمليات الأعمال والأنظمة الخاصة بك بشكل شامل. يتضمن ذلك:"
                  : "We begin by thoroughly understanding your business processes and systems. This involves:"
                }
              </p>
              <ul className="space-y-2">
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "تقييم الأنظمة الموجودة وهياكل البيانات" : "Evaluating existing systems and data structures"}
                  </span>
                </li>
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "تحديد نقاط التكامل ومتطلبات تدفق البيانات" : "Identifying integration points and data flow requirements"}
                  </span>
                </li>
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "توثيق قواعد الأعمال والمتطلبات المحددة" : "Documenting specific business rules and requirements"}
                  </span>
                </li>
              </ul>
            </div>
            
            {/* Step 2 */}
            <div className={`relative mb-12 ${language === 'ar' ? 'pr-16' : 'pl-16'}`}>
              <div className={`absolute top-0 h-full border-2 ${language === 'ar' ? 'right-0 border-l-2' : 'left-0 border-r-2'} border-primary`}></div>
              <div className={`absolute top-0 bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold ${language === 'ar' ? 'right-0' : 'left-0'}`}>
                {language === 'ar' ? '٢' : '2'}
              </div>
              <h3 className={`text-xl font-black mb-3 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "تصميم الحل" : "Solution Design"}
              </h3>
              <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "بناءً على نتائجنا، نقوم بتصميم حل تكامل مخصص يتضمن:"
                  : "Based on our findings, we design a customized integration solution that includes:"
                }
              </p>
              <ul className="space-y-2">
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "اختيار طرق التكامل المناسبة (واجهات برمجة التطبيقات، الخطافات الويب، إلخ)" : "Selecting appropriate integration methods (APIs, webhooks, etc.)"}
                  </span>
                </li>
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "ربط حقول البيانات بين الأنظمة" : "Mapping data fields between systems"}
                  </span>
                </li>
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "تصميم سير العمل وقواعد الأتمتة" : "Designing workflows and automation rules"}
                  </span>
                </li>
              </ul>
            </div>
            
            {/* Step 3 */}
            <div className={`relative mb-12 ${language === 'ar' ? 'pr-16' : 'pl-16'}`}>
              <div className={`absolute top-0 h-full border-2 ${language === 'ar' ? 'right-0 border-l-2' : 'left-0 border-r-2'} border-primary`}></div>
              <div className={`absolute top-0 bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold ${language === 'ar' ? 'right-0' : 'left-0'}`}>
                {language === 'ar' ? '٣' : '3'}
              </div>
              <h3 className={`text-xl font-black mb-3 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "التطوير والتكوين" : "Development & Configuration"}
              </h3>
              <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "يقوم فريقنا التقني بتنفيذ حل التكامل:"
                  : "Our technical team implements the integration solution:"
                }
              </p>
              <ul className="space-y-2">
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "تكوين الموصلات الموجودة أو تطوير موصلات مخصصة" : "Configuring existing connectors or developing custom ones"}
                  </span>
                </li>
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "إعداد قواعد تحويل البيانات" : "Setting up data transformation rules"}
                  </span>
                </li>
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "تنفيذ إجراءات الأمان والمصادقة" : "Implementing security measures and authentication"}
                  </span>
                </li>
              </ul>
            </div>
            
            {/* Step 4 */}
            <div className={`relative mb-12 ${language === 'ar' ? 'pr-16' : 'pl-16'}`}>
              <div className={`absolute top-0 h-full border-2 ${language === 'ar' ? 'right-0 border-l-2' : 'left-0 border-r-2'} border-primary`}></div>
              <div className={`absolute top-0 bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold ${language === 'ar' ? 'right-0' : 'left-0'}`}>
                {language === 'ar' ? '٤' : '4'}
              </div>
              <h3 className={`text-xl font-black mb-3 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "الاختبار وضمان الجودة" : "Testing & Quality Assurance"}
              </h3>
              <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "نقوم بإجراء اختبارات شاملة للتأكد من أن التكامل يعمل بشكل مثالي:"
                  : "We conduct thorough testing to ensure the integration works flawlessly:"
                }
              </p>
              <ul className="space-y-2">
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "اختبار دقة وسلامة نقل البيانات" : "Testing data transfer accuracy and integrity"}
                  </span>
                </li>
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "التحقق من وظائف أتمتة سير العمل" : "Verifying workflow automation functions"}
                  </span>
                </li>
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "اختبار الأداء والحمولة" : "Performance and load testing"}
                  </span>
                </li>
              </ul>
            </div>
            
            {/* Step 5 */}
            <div className={`relative mb-12 ${language === 'ar' ? 'pr-16' : 'pl-16'}`}>
              <div className={`absolute top-0 h-full border-2 ${language === 'ar' ? 'right-0 border-l-2' : 'left-0 border-r-2'} border-primary`}></div>
              <div className={`absolute top-0 bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold ${language === 'ar' ? 'right-0' : 'left-0'}`}>
                {language === 'ar' ? '٥' : '5'}
              </div>
              <h3 className={`text-xl font-black mb-3 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "النشر والتنفيذ" : "Deployment & Implementation"}
              </h3>
              <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "نقوم بنشر التكامل في بيئة الإنتاج الخاصة بك:"
                  : "We deploy the integration to your production environment:"
                }
              </p>
              <ul className="space-y-2">
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "الترحيل الحذر إلى أنظمة الإنتاج" : "Careful migration to production systems"}
                  </span>
                </li>
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "مزامنة البيانات الأولية" : "Initial data synchronization"}
                  </span>
                </li>
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "تدريب المستخدمين والتوثيق" : "User training and documentation"}
                  </span>
                </li>
              </ul>
            </div>
            
            {/* Step 6 */}
            <div className={`relative ${language === 'ar' ? 'pr-16' : 'pl-16'}`}>
              <div className={`absolute top-0 bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold ${language === 'ar' ? 'right-0' : 'left-0'}`}>
                {language === 'ar' ? '٦' : '6'}
              </div>
              <h3 className={`text-xl font-black mb-3 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "المراقبة والدعم" : "Monitoring & Support"}
              </h3>
              <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "نقدم دعمًا مستمرًا للتأكد من أن التكامل الخاص بك يستمر في العمل بشكل مثالي:"
                  : "We provide ongoing support to ensure your integration continues to function optimally:"
                }
              </p>
              <ul className="space-y-2">
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "المراقبة والصيانة المنتظمة" : "Regular monitoring and maintenance"}
                  </span>
                </li>
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "استكشاف الأخطاء وإصلاحها وحل المشاكل" : "Troubleshooting and issue resolution"}
                  </span>
                </li>
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "التحديثات والتحسينات حسب الحاجة" : "Updates and improvements as needed"}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-12 text-gray-900 tracking-tight">
            {language === 'ar' ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
          </h2>
          
          <div className={`max-w-3xl mx-auto space-y-6 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`bg-white rounded-lg shadow-md p-8 ${language === 'ar' ? 'border-r-4' : 'border-l-4'} border-primary relative group hover:shadow-lg transition-all duration-300`}>
              <div className={`absolute inset-0 w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300 ${language === 'ar' ? 'left-auto' : 'right-auto'}`}></div>
              <h3 className={`text-xl font-black text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "ما هو تكامل البيانات في أودو، ولماذا هو مهم؟" : "What is data integration in Odoo, and why is it important?"}
              </h3>
              <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "تكامل بيانات أودو هو عملية ربط أودو مع أنظمة البرامج الأخرى لتمكين تدفق البيانات السلس بينها. إنه أمر بالغ الأهمية لأنه يقضي على عزل البيانات، ويقلل من إدخال البيانات يدوياً، ويضمن اتساق البيانات عبر الأنظمة، ويوفر رؤية موحدة لعمليات الأعمال. التكامل الفعال يحسن الكفاءة، ويقلل الأخطاء، ويمكن من اتخاذ قرارات أفضل."
                  : "Odoo data integration is the process of connecting Odoo with other software systems to enable seamless data flow between them. It's crucial because it eliminates data silos, reduces manual data entry, ensures data consistency across systems, and provides a unified view of business operations. Effective integration improves efficiency, reduces errors, and enables better decision-making."
                }
              </p>
            </div>
            
            <div className={`bg-white rounded-lg shadow-md p-8 ${language === 'ar' ? 'border-r-4' : 'border-l-4'} border-primary relative group hover:shadow-lg transition-all duration-300`}>
              <div className={`absolute inset-0 w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300 ${language === 'ar' ? 'left-auto' : 'right-auto'}`}></div>
              <h3 className={`text-xl font-black text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "ما مدى أمان نهج التكامل الخاص بكم؟" : "How secure is your integration approach?"}
              </h3>
              <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "نبدأ بتقييم لفهم متطلبات التكامل الخاصة بك، ثم نصمم خطة تكامل مخصصة باستخدام واجهة برمجة تطبيقات أودو. يقوم فريقنا بإجراء بحث شامل لضمان أكثر طرق التكامل أماناً وفعالية. نطبق أفضل الممارسات الصناعية للأمان بما في ذلك تشفير البيانات، وبروتوكولات المصادقة الآمنة، وعمليات التدقيق الأمني المنتظمة، والامتثال للوائح حماية البيانات ذات الصلة. يتم اختبار جميع التكاملات بدقة للثغرات الأمنية قبل النشر."
                  : "We begin with an assessment to understand your integration requirements, then design a custom integration plan using Odoo API. Our team conducts thorough research to ensure the most secure and effective integration methods. We apply industry best practices for security including data encryption, secure authentication protocols, regular security audits, and compliance with relevant data protection regulations. All integrations are thoroughly tested for vulnerabilities before deployment."
                }
              </p>
            </div>
            
            <div className={`bg-white rounded-lg shadow-md p-8 ${language === 'ar' ? 'border-r-4' : 'border-l-4'} border-primary relative group hover:shadow-lg transition-all duration-300`}>
              <div className={`absolute inset-0 w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300 ${language === 'ar' ? 'left-auto' : 'right-auto'}`}></div>
              <h3 className={`text-xl font-black text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "كيف نبدأ مع خدمات تكامل أودو الخاصة بكم؟" : "How do we get started with your Odoo integration services for Odoo?"}
              </h3>
              <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "تواصل معنا للحصول على استشارة أولية. سنراجع متطلبات التكامل الخاصة بك، ونوضح خطة مخصصة، ونقدم تقديراً مفصلاً. بمجرد الموافقة، يقوم فريق التطوير لدينا بتنفيذ حل التكامل باتباع منهجيتنا المثبتة. طوال العملية، نحافظ على تواصل واضح، ونقدم تحديثات منتظمة عن التقدم ونعالج أي أسئلة أو اهتمامات تنشأ."
                  : "Contact us for an initial consultation. We'll review your integration requirements, outline a custom plan, and provide a detailed estimate. Once approved, our development team implements the integration solution following our proven methodology. Throughout the process, we maintain clear communication, providing regular updates on progress and addressing any questions or concerns as they arise."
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
        
        <div className={`container mx-auto px-4 text-center relative z-10 ${language === 'ar' ? 'rtl' : ''}`}>
          <h2 className={`text-3xl md:text-4xl font-black mb-6 tracking-tight max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
            {language === 'ar'
              ? "استفد من القوة الكاملة لنظام أودو الخاص بك من خلال ربطه بالأدوات الأكثر أهمية لعملك."
              : "Maximize the power of your Odoo system by connecting it with the tools that matter most to your business."
            }
          </h2>
          
          <p className={`text-lg mb-10 max-w-2xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
            {language === 'ar'
              ? "تواصل معنا اليوم لتتعلم المزيد عن خدمات تكامل أودو المخصصة لدينا. دعنا ننشئ اتصالات سلسة بين أنظمتك ونطلق الإمكانات الكاملة لبيانات عملك."
              : "Contact us today to learn more about our custom Odoo integration services. Let's create seamless connections between your systems and unlock the full potential of your business data."
            }
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 items-center">
            <Button asChild size="lg" variant="secondary" className="rounded-full shadow-lg">
              <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                {language === 'ar' ? "تواصل معنا" : "Contact Us"}
              </Link>
            </Button>
            
            <Button asChild size="lg" variant="ghost" className="rounded-full border-2 border-white text-white hover:bg-white/10">
              <Link href={`${language === 'ar' ? '/ar' : ''}/services`}>
                {language === 'ar' ? "استكشف الخدمات الأخرى" : "Explore Other Services"}
              </Link>
            </Button>
          </div>
          
          <div className="mt-12 flex flex-wrap justify-center gap-8">
            <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <div className={`bg-white/20 rounded-full p-2 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}>
                <CheckIcon className="w-5 h-5" />
              </div>
              <span>{language === 'ar' ? "خبراء أودو معتمدون" : "Certified Odoo Experts"}</span>
            </div>
            <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <div className={`bg-white/20 rounded-full p-2 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}>
                <CheckIcon className="w-5 h-5" />
              </div>
              <span>{language === 'ar' ? "تكامل الأنظمة السلس" : "Seamless System Integration"}</span>
            </div>
            <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <div className={`bg-white/20 rounded-full p-2 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}>
                <CheckIcon className="w-5 h-5" />
              </div>
              <span>{language === 'ar' ? "دعم محلي في المملكة العربية السعودية" : "Local Saudi Arabia Support"}</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary/10 to-purple-100">
        <div className="container mx-auto px-4">
          <div className={`max-w-3xl mx-auto text-center ${language === 'ar' ? 'rtl' : ''}`}>
            <h2 className="text-3xl font-black text-[#000000] mb-6">
              {language === 'ar' 
                ? "جاهز لربط أنظمتك مع أودو؟" 
                : "Ready to Connect Your Systems with Odoo?"
              }
            </h2>
            <p className="text-lg mb-8">
              {language === 'ar'
                ? "تواصل مع فريقنا المتخصص لمناقشة احتياجات التكامل الخاصة بك ولمعرفة كيف يمكننا مساعدتك في تحقيق أقصى استفادة من نظام أودو الخاص بك."
                : "Contact our expert team to discuss your integration needs and learn how we can help you get the most out of your Odoo system."
              }
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="rounded-full">
                <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                  {language === 'ar' ? "تواصل معنا" : "Contact Us"}
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full">
                <Link href={`${language === 'ar' ? '/ar' : ''}/services/odoo-consultation`}>
                  {language === 'ar' ? "طلب استشارة مجانية" : "Request Free Consultation"}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
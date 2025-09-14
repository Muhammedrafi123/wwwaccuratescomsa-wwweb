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
import { useHreflang } from "@/hooks/useHreflang";

export default function OdooIntegration() {
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "خدمات تكامل أودو في المملكة العربية السعودية | أكيوريت"
          : "Odoo Integration Services in Saudi Arabia | Accurate"
        }
        description={language === 'ar'
          ? "خدمات تكامل أودو متخصصة في المملكة العربية السعودية. قم بربط نظام أودو لتخطيط موارد المؤسسات الخاص بك مع تطبيقات وأنظمة الطرف الثالث لتبسيط عمليات الأعمال."
          : "Expert Odoo integration services in Saudi Arabia. Connect your Odoo ERP with third-party applications and systems for improved business operations."
        }
        keywords={language === 'ar'
          ? ["تكامل أودو", "تكامل الطرف الثالث", "تكامل واجهة برمجة التطبيقات", "اتصال تخطيط موارد المؤسسات", "أودو السعودية"]
          : ["Odoo Integration", "Third-Party Integration", "API Integration", "ERP Connection", "Odoo Saudi Arabia"]
        }
        alternateLanguages={hreflangLinks?.map(link => ({
          hrefLang: link.lang,
          href: link.url
        }))}
      />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className={`flex flex-col md:flex-row md:justify-between md:items-center ${language === 'ar' ? 'rtl' : ''}`}>
            <div className={`md:w-1/2 mb-10 md:mb-0 ${language === 'ar' ? 'md:order-2' : ''}`}>
              <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                {language === 'ar' ? "شريك أودو الرسمي" : "OFFICIAL ODOO PARTNER"}
              </span>
              <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                {language === 'ar' ? "تكامل أودو" : "Odoo Integration"}
              </h1>
              <p className={`text-lg mb-6 max-w-xl ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? "ربط نظام أودو لتخطيط موارد المؤسسات الخاص بك مع تطبيقات وأنظمة الطرف الثالث لتدفق بيانات سلس وعمليات أعمال محسنة."
                  : "Connect your Odoo ERP with third-party applications and systems for smooth data flow and optimized business processes."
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
                    : "Unlock the full potential of your business by smoothly integrating Odoo with your existing third-party applications and platforms. Our expert team creates efficient connections between Odoo and the software you already rely on, improving your business processes and enhancing productivity across your organization."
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
      
      {/* Integration Services Section - Moved before Key Benefits */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-12 text-gray-900 tracking-tight">
            {language === 'ar' ? "خدمات التكامل لدينا" : "Our Integration Services"}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Aramco Ariba Integration */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex flex-col items-center text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <div className="bg-blue-100 p-3 rounded-full mb-3">
                    <svg className="w-8 h-8 text-blue-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8 6H21M8 12H21M8 18H21M3 6H3.01M3 12H3.01M3 18H3.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-black mb-2 text-gray-900">
                    {language === 'ar' ? "تكامل أرامكو أريبا" : "Aramco Ariba Integration"}
                  </h3>
                  <p className="text-gray-700 text-sm mb-4">
                    {language === 'ar'
                      ? "ربط مباشر مع منصة أرامكو أريبا للموردين لعمليات شراء مبسطة ومزامنة فورية للطلبات والفواتير."
                      : "Direct connection with Aramco Ariba vendor platform for streamlined procurement and real-time order and invoice synchronization."
                    }
                  </p>
                  <ul className={`mt-3 space-y-1 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-blue-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "معالجة آلية للطلبات" : "Automated order processing"}
                      </span>
                    </li>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-blue-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "مزامنة فورية للبيانات" : "Real-time data sync"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            {/* WooCommerce Integration */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex flex-col items-center text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <div className="bg-purple-100 p-3 rounded-full mb-3">
                    <svg className="w-8 h-8 text-purple-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.7 15.3C4.3 15.7 4.6 16.5 5.1 16.5H17M17 13V17A2 2 0 0115 19H9A2 2 0 017 17V13M17 13H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-black mb-2 text-gray-900">
                    {language === 'ar' ? "تكامل ووكومرس" : "WooCommerce Integration"}
                  </h3>
                  <p className="text-gray-700 text-sm mb-4">
                    {language === 'ar'
                      ? "ربط متجر ووكومرس الإلكتروني مع أودو لمزامنة المنتجات والطلبات والمخزون والعملاء تلقائياً."
                      : "Connect your WooCommerce online store with Odoo for automatic synchronization of products, orders, inventory, and customers."
                    }
                  </p>
                  <ul className={`mt-3 space-y-1 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-purple-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "مزامنة المنتجات والمخزون" : "Product & inventory sync"}
                      </span>
                    </li>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-purple-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "إدارة الطلبات الآلية" : "Automated order management"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            {/* Custom E-commerce Platforms */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex flex-col items-center text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <div className="bg-green-100 p-3 rounded-full mb-3">
                    <svg className="w-8 h-8 text-green-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-black mb-2 text-gray-900">
                    {language === 'ar' ? "منصات التجارة الإلكترونية المخصصة" : "Custom E-commerce Platforms"}
                  </h3>
                  <p className="text-gray-700 text-sm mb-4">
                    {language === 'ar'
                      ? "تكامل مخصص مع منصات التجارة الإلكترونية المطورة خصيصاً أو المنصات المخصصة الأخرى."
                      : "Custom integration with bespoke e-commerce platforms or other custom-built platforms."
                    }
                  </p>
                  <ul className={`mt-3 space-y-1 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-green-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "حلول مخصصة" : "Tailored solutions"}
                      </span>
                    </li>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-green-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "واجهات برمجة تطبيقات مرنة" : "Flexible APIs"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            {/* Custom Mobile Apps */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex flex-col items-center text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <div className="bg-indigo-100 p-3 rounded-full mb-3">
                    <svg className="w-8 h-8 text-indigo-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
                      <line x1="12" y1="18" x2="12.01" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-black mb-2 text-gray-900">
                    {language === 'ar' ? "تطبيقات الجوال المخصصة" : "Custom Mobile Apps"}
                  </h3>
                  <p className="text-gray-700 text-sm mb-4">
                    {language === 'ar'
                      ? "ربط تطبيقات الجوال المخصصة مع أودو لمزامنة البيانات وإدارة العمليات عن بُعد."
                      : "Connect custom mobile applications with Odoo for data synchronization and remote operations management."
                    }
                  </p>
                  <ul className={`mt-3 space-y-1 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-indigo-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "إدارة عن بُعد" : "Remote management"}
                      </span>
                    </li>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-indigo-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "مزامنة فورية" : "Real-time sync"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            {/* Timesheet Apps */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex flex-col items-center text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <div className="bg-yellow-100 p-3 rounded-full mb-3">
                    <svg className="w-8 h-8 text-yellow-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                      <polyline points="12,6 12,12 16,14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-black mb-2 text-gray-900">
                    {language === 'ar' ? "تطبيقات جداول العمل" : "Timesheet Apps"}
                  </h3>
                  <p className="text-gray-700 text-sm mb-4">
                    {language === 'ar'
                      ? "تكامل تطبيقات تتبع الوقت وجداول العمل لمزامنة ساعات العمل والمشاريع مع أودو."
                      : "Integration of time tracking and timesheet applications for synchronizing work hours and projects with Odoo."
                    }
                  </p>
                  <ul className={`mt-3 space-y-1 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-yellow-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "تتبع الوقت الآلي" : "Automated time tracking"}
                      </span>
                    </li>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-yellow-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "تقارير المشاريع" : "Project reporting"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            {/* Custom GPS Integration */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex flex-col items-center text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <div className="bg-red-100 p-3 rounded-full mb-3">
                    <svg className="w-8 h-8 text-red-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 10C21 17 12 23 12 23S3 17 3 10A9 9 0 0121 10Z" stroke="currentColor" strokeWidth="2"/>
                      <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-black mb-2 text-gray-900">
                    {language === 'ar' ? "تكامل GPS مخصص" : "Custom GPS Integration"}
                  </h3>
                  <p className="text-gray-700 text-sm mb-4">
                    {language === 'ar'
                      ? "حلول تتبع مخصصة باستخدام تقنية GPS لإدارة الأساطيل ومراقبة المواقع والتوصيل."
                      : "Custom GPS tracking solutions for fleet management, location monitoring, and delivery operations."
                    }
                  </p>
                  <ul className={`mt-3 space-y-1 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-red-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "تتبع الأساطيل" : "Fleet tracking"}
                      </span>
                    </li>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-red-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "مراقبة التوصيل" : "Delivery monitoring"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            {/* Afaqi GPS */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex flex-col items-center text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <div className="bg-orange-100 p-3 rounded-full mb-3">
                    <svg className="w-8 h-8 text-orange-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" stroke="currentColor" strokeWidth="2"/>
                      <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2"/>
                      <path d="M12 18V15L10 13" stroke="currentColor" strokeWidth="2"/>
                      <circle cx="12" cy="13" r="2" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-black mb-2 text-gray-900">
                    {language === 'ar' ? "آفاق GPS" : "Afaqi GPS"}
                  </h3>
                  <p className="text-gray-700 text-sm mb-4">
                    {language === 'ar'
                      ? "تكامل مباشر مع نظام آفاق لتتبع المركبات وإدارة الأساطيل مع مزامنة البيانات في أودو."
                      : "Direct integration with Afaqi GPS system for vehicle tracking and fleet management with data sync in Odoo."
                    }
                  </p>
                  <ul className={`mt-3 space-y-1 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-orange-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "تتبع المركبات" : "Vehicle tracking"}
                      </span>
                    </li>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-orange-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "إدارة الأساطيل" : "Fleet management"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            {/* Babelway EDI Integration */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex flex-col items-center text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <div className="bg-blue-100 p-3 rounded-full mb-3">
                    <svg className="w-8 h-8 text-blue-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="2"/>
                      <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2"/>
                      <line x1="16" y1="13" x2="8" y2="13" stroke="currentColor" strokeWidth="2"/>
                      <line x1="16" y1="17" x2="8" y2="17" stroke="currentColor" strokeWidth="2"/>
                      <polyline points="10,9 9,9 8,9" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-black mb-2 text-gray-900">
                    {language === 'ar' ? "تكامل بابلواي EDI" : "Babelway EDI Integration"}
                  </h3>
                  <p className="text-gray-700 text-sm mb-4">
                    {language === 'ar'
                      ? "تكامل شامل مع نظام بابلواي لتبادل البيانات الإلكترونية للطلبات والشحن والفوترة."
                      : "Complete Babelway EDI integration for electronic data interchange on orders, shipping, and invoicing."
                    }
                  </p>
                  <ul className={`mt-3 space-y-1 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-blue-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "تبادل البيانات الآلي" : "Automated data exchange"}
                      </span>
                    </li>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-blue-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "معايير EDI متوافقة" : "EDI standards compliant"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* GLS Integration */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex flex-col items-center text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <div className="bg-red-100 p-3 rounded-full mb-3">
                    <svg className="w-8 h-8 text-red-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="2"/>
                      <polyline points="16,3 16,8 21,8" stroke="currentColor" strokeWidth="2"/>
                      <path d="M12 18V12l-4-2 4-2v6z" stroke="currentColor" strokeWidth="2"/>
                      <path d="M16 14l-4 2" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-black mb-2 text-gray-900">
                    {language === 'ar' ? "تكامل GLS" : "GLS Integration"}
                  </h3>
                  <p className="text-gray-700 text-sm mb-4">
                    {language === 'ar'
                      ? "تكامل مباشر مع خدمات الشحن GLS لتتبع الطرود وإدارة التوصيل الآلي."
                      : "Direct integration with GLS shipping services for parcel tracking and automated delivery management."
                    }
                  </p>
                  <ul className={`mt-3 space-y-1 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-red-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "تتبع الطرود الفوري" : "Real-time parcel tracking"}
                      </span>
                    </li>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-red-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "إدارة التوصيل الآلي" : "Automated delivery management"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Dynamic ZPL Label Generation */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex flex-col items-center text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <div className="bg-green-100 p-3 rounded-full mb-3">
                    <svg className="w-8 h-8 text-green-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
                      <rect x="7" y="7" width="3" height="3" fill="currentColor"/>
                      <rect x="14" y="7" width="3" height="3" fill="currentColor"/>
                      <rect x="7" y="14" width="10" height="3" fill="currentColor"/>
                      <rect x="7" y="11" width="6" height="1" fill="currentColor"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-black mb-2 text-gray-900">
                    {language === 'ar' ? "إنشاء ملصقات ZPL الديناميكية" : "Dynamic ZPL Label Generation"}
                  </h3>
                  <p className="text-gray-700 text-sm mb-4">
                    {language === 'ar'
                      ? "إنشاء تلقائي لملصقات الشحن بتقنية ZPL مع بيانات ديناميكية من أودو."
                      : "Automatic generation of ZPL shipping labels with dynamic data from Odoo systems."
                    }
                  </p>
                  <ul className={`mt-3 space-y-1 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-green-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "ملصقات ديناميكية" : "Dynamic label creation"}
                      </span>
                    </li>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-green-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "دعم طابعات ZPL" : "ZPL printer support"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* PrintNode Integration */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex flex-col items-center text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <div className="bg-purple-100 p-3 rounded-full mb-3">
                    <svg className="w-8 h-8 text-purple-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <polyline points="6,9 6,2 18,2 18,9" stroke="currentColor" strokeWidth="2"/>
                      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" stroke="currentColor" strokeWidth="2"/>
                      <rect x="6" y="14" width="12" height="8" stroke="currentColor" strokeWidth="2"/>
                      <line x1="8" y1="18" x2="16" y2="18" stroke="currentColor" strokeWidth="2"/>
                      <circle cx="17" cy="11" r="1" fill="currentColor"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-black mb-2 text-gray-900">
                    {language === 'ar' ? "تكامل PrintNode" : "PrintNode Integration"}
                  </h3>
                  <p className="text-gray-700 text-sm mb-4">
                    {language === 'ar'
                      ? "طباعة سحابية لتقارير ووثائق أودو عبر منصة PrintNode للطباعة عن بُعد."
                      : "Cloud printing for Odoo reports and documents through PrintNode platform for remote printing."
                    }
                  </p>
                  <ul className={`mt-3 space-y-1 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-purple-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "طباعة سحابية" : "Cloud printing"}
                      </span>
                    </li>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-purple-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "طباعة عن بُعد" : "Remote printing"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Google Drive Integration */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex flex-col items-center text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <div className="bg-yellow-100 p-3 rounded-full mb-3">
                    <svg className="w-8 h-8 text-yellow-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2"/>
                      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
                      <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1" stroke="currentColor" strokeWidth="1"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-black mb-2 text-gray-900">
                    {language === 'ar' ? "تكامل Google Drive" : "Google Drive Integration"}
                  </h3>
                  <p className="text-gray-700 text-sm mb-4">
                    {language === 'ar'
                      ? "مزامنة ملفات ووثائق أودو مع Google Drive للنسخ الاحتياطي والوصول السحابي."
                      : "Synchronize Odoo files and documents with Google Drive for backup and cloud access."
                    }
                  </p>
                  <ul className={`mt-3 space-y-1 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-yellow-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "نسخ احتياطي آلي" : "Automatic backup"}
                      </span>
                    </li>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-yellow-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "مشاركة الملفات السحابية" : "Cloud file sharing"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Dachser Integration */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex flex-col items-center text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <div className="bg-indigo-100 p-3 rounded-full mb-3">
                    <svg className="w-8 h-8 text-indigo-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 3h15v13H1z" stroke="currentColor" strokeWidth="2"/>
                      <path d="M16 8h4l3 5v4h-2" stroke="currentColor" strokeWidth="2"/>
                      <circle cx="5.5" cy="18.5" r="2.5" stroke="currentColor" strokeWidth="2"/>
                      <circle cx="18.5" cy="18.5" r="2.5" stroke="currentColor" strokeWidth="2"/>
                      <path d="M5 16V8" stroke="currentColor" strokeWidth="2"/>
                      <path d="M11 16V8" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-black mb-2 text-gray-900">
                    {language === 'ar' ? "تكامل Dachser" : "Dachser Integration"}
                  </h3>
                  <p className="text-gray-700 text-sm mb-4">
                    {language === 'ar'
                      ? "تكامل مع خدمات الشحن واللوجستيات Dachser لإدارة النقل والتوصيل الدولي."
                      : "Integration with Dachser shipping and logistics services for international transport and delivery management."
                    }
                  </p>
                  <ul className={`mt-3 space-y-1 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-indigo-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "شحن دولي" : "International shipping"}
                      </span>
                    </li>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-indigo-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "إدارة اللوجستيات" : "Logistics management"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            {/* Tookan Integration */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex flex-col items-center text-center ${language === 'ar' ? 'rtl' : ''}`}>
                  <div className="bg-teal-100 p-3 rounded-full mb-3">
                    <svg className="w-8 h-8 text-teal-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9 11V6a2 2 0 0 1 2-2v0a2 2 0 0 1 2 2v0" stroke="currentColor" strokeWidth="2"/>
                      <path d="M13 11V4a2 2 0 0 1 2-2v0a2 2 0 0 1 2 2v7" stroke="currentColor" strokeWidth="2"/>
                      <path d="M9 12a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-3" stroke="currentColor" strokeWidth="2"/>
                      <path d="M16 16L20 20" stroke="currentColor" strokeWidth="2"/>
                      <path d="M20 16L16 20" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-black mb-2 text-gray-900">
                    {language === 'ar' ? "تكامل توكان" : "Tookan Integration"}
                  </h3>
                  <p className="text-gray-700 text-sm mb-4">
                    {language === 'ar'
                      ? "ربط منصة توكان لإدارة التوصيل مع أودو لتتبع الطلبات وإدارة عمليات التوصيل."
                      : "Connect Tookan delivery management platform with Odoo for order tracking and delivery operations management."
                    }
                  </p>
                  <ul className={`mt-3 space-y-1 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-teal-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "إدارة التوصيل" : "Delivery management"}
                      </span>
                    </li>
                    <li className={`flex items-start text-xs ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <CheckIcon className={`h-3 w-3 text-teal-600 mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'} shrink-0`} />
                      <span className="text-gray-700">
                        {language === 'ar' ? "تتبع الطلبات" : "Order tracking"}
                      </span>
                    </li>
                  </ul>
                </div>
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
                        : "Deliver a smooth customer experience by connecting your customer-facing systems with your internal Odoo system. Enhance service delivery with integrated CRM systems and marketing automation tools."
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
                        : "Gain complete insights by consolidating data from multiple sources into unified reporting systems. Use the power of integrated analytics for more informed strategic decisions."
                      }
                    </p>
                  </div>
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

      
    </>
  );
}
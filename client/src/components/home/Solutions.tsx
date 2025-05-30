import { Link } from "wouter";
import { CheckIcon } from "@/assets/svg/ServiceIcons";
import { ZatcaIllustration } from "@/assets/svg/SolutionIllustrations";
import AramcoAribaIcon from "@/assets/svg/AramcoAribaIcon";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Solutions() {
  const { language, t } = useLanguage();
  
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-[#000000] mb-4">
            {language === 'en' 
              ? "Specialized Odoo Solutions for Saudi Arabia" 
              : "حلول أودو متخصصة للمملكة العربية السعودية"}
          </h2>
          <p className="text-neutral-800 max-w-2xl mx-auto">
            {language === 'en'
              ? "As leaders in ZATCA-compliant e-invoicing and industry-specific solutions, we deliver specialized Odoo implementations tailored for Saudi businesses."
              : "كروّاد في حلول الفوترة الإلكترونية المتوافقة مع هيئة الزكاة والضريبة والجمارك والحلول الخاصة بالصناعة، نقدم تطبيقات أودو متخصصة مصممة للشركات السعودية."
            }
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-8">
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="gradient-primary text-white p-6">
              <h3 className="text-2xl font-black mb-2 whitespace-pre-line">
                {language === 'en' 
                  ? "Odoo ZATCA E-Invoicing Solution" 
                  : "حل الفوترة الإلكترونية المتوافق مع هيئة الزكاة والضريبة والجمارك"}
              </h3>
              <p className="opacity-90">
                {language === 'en'
                  ? "Fully compliant Odoo implementation for Phase II of ZATCA regulations"
                  : "تنفيذ أودو متوافق تمامًا للمرحلة الثانية من لوائح هيئة الزكاة والضريبة والجمارك"
                }
              </p>
            </div>
            <div className="p-6">
              <div className="mb-6 flex flex-col md:flex-row items-center">
                <div className={`md:w-1/4 mb-6 md:mb-0 ${language === 'ar' ? 'md:order-2' : ''}`}>
                  <ZatcaIllustration className="w-full h-auto" />
                </div>
                <div className={`md:w-3/4 ${language === 'ar' ? 'md:pr-6 md:order-1 text-right' : 'md:pl-6'}`}>
                  <p className="text-neutral-800 mb-6">
                    {language === 'en'
                      ? "As a Certified Odoo Silver Partner, our ZATCA e-Invoicing solution ensures your business meets all Saudi regulatory requirements with ZATCA-approved implementation. Our Odoo modules are fully compliant with Phase II regulations, offering complete e-invoicing integration."
                      : "بصفتنا شريك أودو الفضي المعتمد، يضمن حل الفوترة الإلكترونية المتوافق مع هيئة الزكاة والضريبة والجمارك لدينا تلبية عملك لجميع المتطلبات التنظيمية السعودية بتنفيذ معتمد من الهيئة. وحدات أودو لدينا متوافقة تمامًا مع لوائح المرحلة الثانية، مما يوفر تكاملًا كاملًا للفوترة الإلكترونية."
                    }
                  </p>
                </div>
              </div>
              <ul className="space-y-3">
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span>
                    {language === 'en'
                      ? "Native Odoo integration with complete ZATCA compliance"
                      : "تكامل أصلي مع أودو مع الامتثال الكامل لهيئة الزكاة والضريبة والجمارك"
                    }
                  </span>
                </li>
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span>
                    {language === 'en'
                      ? "Saudi-hosted cloud infrastructure with local data residency"
                      : "بنية تحتية سحابية مستضافة في السعودية مع إقامة البيانات المحلية"
                    }
                  </span>
                </li>
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span>
                    {language === 'en'
                      ? "Automatic QR code generation and XML e-invoice validation"
                      : "إنشاء رمز الاستجابة السريعة تلقائيًا والتحقق من صحة الفاتورة الإلكترونية بتنسيق XML"
                    }
                  </span>
                </li>
                <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span>
                    {language === 'en'
                      ? "Multilingual (Arabic/English) interface and reporting"
                      : "واجهة وتقارير متعددة اللغات (العربية/الإنجليزية)"
                    }
                  </span>
                </li>
              </ul>
              <div className={`mt-6 ${language === 'ar' ? 'text-right' : ''}`}>
                <Link href={language === 'ar' ? "/ar/services/zatca-e-invoicing" : "/services/zatca-e-invoicing"} className={`text-primary font-medium flex items-center hover:underline ${language === 'ar' ? 'flex-row-reverse justify-end' : ''}`}>
                  {language === 'en' ? "Learn More" : "اعرف المزيد"}
                  <svg xmlns="http://www.w3.org/2000/svg" 
                    className={`h-5 w-5 ${language === 'ar' ? 'mr-1 rotate-180' : 'ml-1'}`} 
                    fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="bg-gradient-to-r from-secondary to-blue-500 text-white p-6">
              <h3 className="text-2xl font-black mb-2 whitespace-pre-line">
                {language === 'en' 
                  ? "Aramco Ariba Integration" 
                  : "تكامل أرامكو أريبا"}
              </h3>
              <p className="opacity-90">
                {language === 'en'
                  ? "Streamline your Aramco vendor operations with Odoo-Ariba integration"
                  : "تبسيط عمليات موردي أرامكو من خلال تكامل أودو-أريبا"
                }
              </p>
            </div>
            <div className="p-6">
              <div className="mb-6 flex flex-col md:flex-row items-center">
                <div className={`md:w-1/4 mb-6 md:mb-0 ${language === 'ar' ? 'md:order-2' : ''}`}>
                  <div className="bg-gradient-to-br from-blue-50 to-green-50 p-6 rounded-xl border border-gray-200">
                    <div className="flex flex-col items-center space-y-3">
                      <div className="bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-bold">
                        Odoo ERP
                      </div>
                      <div className="flex items-center">
                        <div className="w-6 h-0.5 bg-primary"></div>
                        <div className="mx-2 w-3 h-3 bg-primary rounded-full"></div>
                        <div className="w-6 h-0.5 bg-primary"></div>
                      </div>
                      <div className="bg-green-600 text-white px-3 py-2 rounded-lg text-sm font-bold">
                        SAP Ariba
                      </div>
                      <div className="text-xs text-center text-gray-600 font-medium mt-2">
                        Seamless Integration
                      </div>
                    </div>
                  </div>
                </div>
                <div className={`md:w-3/4 ${language === 'ar' ? 'md:pr-6 md:order-1 text-right' : 'md:pl-6'}`}>
                  <p className="text-neutral-800">
                    {language === 'en'
                      ? "Our specialized Odoo-Ariba integration solution enables seamless vendor operations with Saudi Aramco, automating procurement processes and ensuring compliance with Aramco's vendor requirements."
                      : "يتيح حل تكامل أودو-أريبا المتخصص لدينا عمليات سلسة للموردين مع أرامكو السعودية، مع أتمتة عمليات الشراء وضمان الامتثال لمتطلبات موردي أرامكو."
                    }
                  </p>
                </div>
              </div>

              <div className="mb-5">
                <h4 className={`font-black text-[#000000] mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'en' ? "Business Benefits:" : "فوائد الأعمال:"}
                </h4>
                <ul className="grid grid-cols-2 gap-2">
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <span>{language === 'en' ? "Faster Order Processing" : "معالجة أسرع للطلبات"}</span>
                  </li>
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <span>{language === 'en' ? "Reduced Manual Entry" : "تقليل الإدخال اليدوي"}</span>
                  </li>
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <span>{language === 'en' ? "ZATCA Compliant" : "متوافق مع الزكاة والضريبة"}</span>
                  </li>
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <span>{language === 'en' ? "Real-time Updates" : "تحديثات في الوقت الفعلي"}</span>
                  </li>
                </ul>
              </div>
              
              <div className="mb-5">
                <h4 className={`font-black text-[#000000] mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'en' ? "Key Features:" : "الميزات الرئيسية:"}
                </h4>
                <ul className="space-y-2">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <span>
                      {language === 'en'
                        ? "Bidirectional Data Synchronization: Seamless Odoo-Ariba data exchange"
                        : "مزامنة البيانات ثنائية الاتجاه: تبادل سلس للبيانات بين أودو وأريبا"
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <span>
                      {language === 'en'
                        ? "Purchase Order Automation: Automatic PO creation and updates"
                        : "أتمتة أوامر الشراء: إنشاء وتحديث تلقائي لأوامر الشراء"
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <span>
                      {language === 'en'
                        ? "Invoice Processing: Automated invoice submission to Aramco"
                        : "معالجة الفواتير: تقديم تلقائي للفواتير إلى أرامكو"
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <span>
                      {language === 'en'
                        ? "Advanced Reporting: Real-time visibility of Aramco transactions"
                        : "تقارير متقدمة: رؤية في الوقت الفعلي لمعاملات أرامكو"
                      }
                    </span>
                  </li>
                </ul>
              </div>
              
              <div className={`mt-6 ${language === 'ar' ? 'text-right' : ''}`}>
                <Link href={language === 'ar' ? "/ar/services/aramco-ariba-integration" : "/services/aramco-ariba-integration"} className={`text-secondary font-medium flex items-center hover:underline ${language === 'ar' ? 'flex-row-reverse justify-end' : ''}`}>
                  {language === 'en' ? "Learn More" : "اعرف المزيد"}
                  <svg xmlns="http://www.w3.org/2000/svg" 
                    className={`h-5 w-5 ${language === 'ar' ? 'mr-1 rotate-180' : 'ml-1'}`} 
                    fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Link } from "wouter";
import { CheckIcon } from "@/assets/svg/ServiceIcons";
import { ZatcaIllustration, RentalIllustration } from "@/assets/svg/SolutionIllustrations";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Solutions() {
  const { language, t } = useLanguage();
  
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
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
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="gradient-primary text-white p-6">
              <h3 className="text-2xl font-black mb-2">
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
                <div className={`md:w-1/3 mb-6 md:mb-0 ${language === 'ar' ? 'md:order-2' : ''}`}>
                  <ZatcaIllustration className="w-full h-auto" />
                </div>
                <div className={`md:w-2/3 ${language === 'ar' ? 'md:pr-6 md:order-1 text-right' : 'md:pl-6'}`}>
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
                <Link href="/solutions/zatca" className={`text-primary font-medium flex items-center hover:underline ${language === 'ar' ? 'flex-row-reverse justify-end' : ''}`}>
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
              <h3 className="text-2xl font-black mb-2">
                {language === 'en' 
                  ? "Odoo Equipment Rental Management" 
                  : "إدارة تأجير المعدات بنظام أودو"}
              </h3>
              <p className="opacity-90">
                {language === 'en'
                  ? "Specialized Odoo solution for Saudi Arabian rental businesses"
                  : "حل أودو متخصص لشركات التأجير السعودية"
                }
              </p>
            </div>
            <div className="p-6">
              <div className="mb-6 flex flex-col md:flex-row items-center">
                <div className={`md:w-1/3 mb-6 md:mb-0 ${language === 'ar' ? 'md:order-2' : ''}`}>
                  <RentalIllustration className="w-full h-auto" />
                </div>
                <div className={`md:w-2/3 ${language === 'ar' ? 'md:pr-6 md:order-1 text-right' : 'md:pl-6'}`}>
                  <p className="text-neutral-800">
                    {language === 'en'
                      ? "Our Odoo-based Equipment Rental Management system is custom-developed for Saudi Arabian rental companies with multi-location support and full Arabic localization."
                      : "نظام إدارة تأجير المعدات المستند إلى أودو لدينا مطور خصيصًا لشركات التأجير السعودية مع دعم متعدد المواقع وتعريب كامل."
                    }
                  </p>
                </div>
              </div>

              <div className="mb-5">
                <h4 className={`font-black text-[#000000] mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'en' ? "Odoo Advantages:" : "مزايا أودو:"}
                </h4>
                <ul className="grid grid-cols-2 gap-2">
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <span>{language === 'en' ? "Official Odoo Partner" : "شريك أودو الرسمي"}</span>
                  </li>
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <span>{language === 'en' ? "Arabic Support" : "دعم اللغة العربية"}</span>
                  </li>
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <span>{language === 'en' ? "ZATCA Compliant" : "متوافق مع الزكاة والضريبة"}</span>
                  </li>
                  <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <span>{language === 'en' ? "Cloud or On-Premise" : "سحابي أو مثبت محليًا"}</span>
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
                        ? "Odoo Fleet Management: Specially configured for rental equipment"
                        : "إدارة أسطول أودو: تكوين خاص لمعدات التأجير"
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <span>
                      {language === 'en'
                        ? "SAR Invoice Automation: With built-in ZATCA compliance"
                        : "أتمتة فواتير بالريال السعودي: مع امتثال مدمج لهيئة الزكاة والضريبة والجمارك"
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <span>
                      {language === 'en'
                        ? "Multi-branch Operations: Manage rentals across all Saudi locations"
                        : "عمليات متعددة الفروع: إدارة التأجير عبر جميع المواقع السعودية"
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckIcon className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <span>
                      {language === 'en'
                        ? "Arabic Documentation: Fully localized contract generation"
                        : "التوثيق العربي: إنشاء عقود معربة بالكامل"
                      }
                    </span>
                  </li>
                </ul>
              </div>
              
              <div className={`mt-6 ${language === 'ar' ? 'text-right' : ''}`}>
                <Link href="/solutions/rental" className={`text-secondary font-medium flex items-center hover:underline ${language === 'ar' ? 'flex-row-reverse justify-end' : ''}`}>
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

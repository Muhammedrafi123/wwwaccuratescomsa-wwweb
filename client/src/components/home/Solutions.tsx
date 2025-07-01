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
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* ZATCA E-Invoicing Solution */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="gradient-primary text-white p-6">
              <h3 className="text-2xl font-black mb-3">
                {language === 'en' 
                  ? "ZATCA E-Invoicing" 
                  : "الفوترة الإلكترونية"}
              </h3>
              <p className="opacity-90 text-base">
                {language === 'en'
                  ? "Phase II compliant Odoo implementation"
                  : "تنفيذ أودو متوافق مع المرحلة الثانية"
                }
              </p>
            </div>
            <div className="p-6">
              <div className="mb-6 flex items-center">
                <div className="w-20 h-20 mr-6">
                  <ZatcaIllustration className="w-full h-auto" />
                </div>
                <div className="flex-1">
                  <p className="text-base text-neutral-800">
                    {language === 'en'
                      ? "Complete ZATCA compliance with certified Odoo modules for Saudi businesses."
                      : "امتثال كامل لهيئة الزكاة والضريبة مع وحدات أودو المعتمدة."
                    }
                  </p>
                </div>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className={`flex items-center text-base ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                  <span>{language === 'en' ? "QR Code Generation" : "إنشاء رمز الاستجابة"}</span>
                </div>
                <div className={`flex items-center text-base ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                  <span>{language === 'en' ? "XML Validation" : "تحقق XML"}</span>
                </div>
                <div className={`flex items-center text-base ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                  <span>{language === 'en' ? "Arabic/English Support" : "دعم العربية/الإنجليزية"}</span>
                </div>
              </div>
              
              <Link href={language === 'ar' ? "/ar/services/zatca-e-invoicing" : "/services/zatca-e-invoicing"} 
                    className={`text-primary font-medium text-base flex items-center hover:underline ${language === 'ar' ? 'flex-row-reverse justify-end' : ''}`}>
                {language === 'en' ? "Learn More" : "اعرف المزيد"}
                <svg xmlns="http://www.w3.org/2000/svg" 
                  className={`h-5 w-5 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} 
                  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>
          
          {/* Aramco Ariba Integration */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-secondary to-blue-500 text-white p-6">
              <h3 className="text-2xl font-black mb-3">
                {language === 'en' 
                  ? "Aramco Ariba Integration" 
                  : "تكامل أرامكو أريبا"}
              </h3>
              <p className="opacity-90 text-base">
                {language === 'en'
                  ? "Seamless vendor operations with Aramco"
                  : "عمليات سلسة للموردين مع أرامكو"
                }
              </p>
            </div>
            <div className="p-6">
              <div className="mb-6 flex items-center">
                <div className="w-20 h-20 mr-6">
                  <div className="bg-gradient-to-br from-blue-50 to-green-50 p-3 rounded-lg border border-gray-200 h-full flex flex-col justify-center">
                    <div className="text-center">
                      <div className="bg-blue-600 text-white px-3 py-2 rounded text-sm font-bold mb-2">Odoo</div>
                      <div className="w-6 h-0.5 bg-primary mx-auto mb-2"></div>
                      <div className="bg-green-600 text-white px-3 py-2 rounded text-sm font-bold">Ariba</div>
                    </div>
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-base text-neutral-800">
                    {language === 'en'
                      ? "Automated procurement processes with real-time Aramco integration."
                      : "عمليات شراء آلية مع تكامل أرامكو في الوقت الفعلي."
                    }
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className={`flex items-center text-base ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span>{language === 'en' ? "Auto PO Processing" : "معالجة الطلبات"}</span>
                </div>
                <div className={`flex items-center text-base ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span>{language === 'en' ? "Real-time Updates" : "تحديثات فورية"}</span>
                </div>
                <div className={`flex items-center text-base ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span>{language === 'en' ? "ZATCA Compliant" : "متوافق مع الزكاة"}</span>
                </div>
                <div className={`flex items-center text-base ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span>{language === 'en' ? "Data Sync" : "مزامنة البيانات"}</span>
                </div>
              </div>
              
              <Link href={language === 'ar' ? "/ar/services/aramco-ariba-integration" : "/services/aramco-ariba-integration"} 
                    className={`text-secondary font-medium text-base flex items-center hover:underline ${language === 'ar' ? 'flex-row-reverse justify-end' : ''}`}>
                {language === 'en' ? "Learn More" : "اعرف المزيد"}
                <svg xmlns="http://www.w3.org/2000/svg" 
                  className={`h-5 w-5 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} 
                  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

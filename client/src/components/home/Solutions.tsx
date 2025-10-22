import { Link } from "wouter";
import { CheckIcon, OrderTrackerIcon, QualityControlIcon, MRPIcon, ManufactureIcon } from "@/assets/svg/ServiceIcons";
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
              ? "As leaders in ZATCA-compliant e-invoicing and industry-specific solutions, we deliver specialized Odoo implementations designed for Saudi businesses."
              : "كروّاد في حلول الفوترة الإلكترونية المتوافقة مع هيئة الزكاة والضريبة والجمارك والحلول الخاصة بالصناعة، نقدم تطبيقات أودو متخصصة مصممة للشركات السعودية."
            }
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {/* ZATCA E-Invoicing Solution */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="gradient-primary text-white p-6 min-h-[140px] flex flex-col justify-center">
              <h3 className="text-2xl font-black mb-3">
                {language === 'en' 
                  ? "ZATCA E-Invoicing" 
                  : "الفوترة الإلكترونية"}
              </h3>
              <p className="opacity-90 text-sm">
                {language === 'en'
                  ? "Phase II compliant Odoo implementation"
                  : "تنفيذ أودو متوافق مع المرحلة الثانية"
                }
              </p>
            </div>
            <div className="p-6">
              <div className="mb-6">
                <p className="text-base text-neutral-800">
                  {language === 'en'
                    ? "Complete ZATCA compliance with certified Odoo modules for Saudi businesses."
                    : "امتثال كامل لهيئة الزكاة والضريبة مع وحدات أودو المعتمدة."
                  }
                </p>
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
            <div className="bg-gradient-to-r from-secondary to-blue-500 text-white p-6 min-h-[140px] flex flex-col justify-center">
              <h3 className="text-2xl font-black mb-3">
                {language === 'en' 
                  ? "Aramco Ariba Integration" 
                  : "تكامل أرامكو أريبا"}
              </h3>
              <p className="opacity-90 text-sm">
                {language === 'en'
                  ? "Efficient vendor operations with Aramco"
                  : "عمليات فعالة للموردين مع أرامكو"
                }
              </p>
            </div>
            <div className="p-6">
              <div className="mb-6">
                <p className="text-base text-neutral-800">
                  {language === 'en'
                    ? "Automated procurement processes with real-time Aramco integration."
                    : "عمليات شراء آلية مع تكامل أرامكو في الوقت الفعلي."
                  }
                </p>
              </div>

              <div className="space-y-3 mb-6">
                <div className={`flex items-center text-base ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                  <span>{language === 'en' ? "Auto PO Processing" : "معالجة الطلبات"}</span>
                </div>
                <div className={`flex items-center text-base ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                  <span>{language === 'en' ? "Real-time Updates" : "تحديثات فورية"}</span>
                </div>
                <div className={`flex items-center text-base ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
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
          
          {/* New Solutions */}
          {/* Light and Heavy Equipment Rental */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-6 min-h-[140px] flex flex-col justify-center">
              <div className="flex items-center mb-3">
                <OrderTrackerIcon className="h-8 w-8 mr-3" />
                <h3 className="text-2xl font-black">
                  {language === 'en' 
                    ? "Light and Heavy Equipment Rental" 
                    : "تأجير المعدات الخفيفة والثقيلة"}
                </h3>
              </div>
              <p className="opacity-90 text-sm">
                {language === 'en'
                  ? "Complete equipment rental management"
                  : "إدارة شاملة لتأجير المعدات"
                }
              </p>
            </div>
            <div className="p-6">
              <p className="text-base text-neutral-800 mb-4">
                {language === 'en'
                  ? "Streamlined equipment rental operations with inventory tracking, maintenance scheduling, and billing automation."
                  : "عمليات تأجير معدات مبسطة مع تتبع المخزون وجدولة الصيانة وأتمتة الفوترة."
                }
              </p>
              <div className="space-y-2">
                <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span>{language === 'en' ? "Equipment Tracking" : "تتبع المعدات"}</span>
                </div>
                <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span>{language === 'en' ? "Maintenance Management" : "إدارة الصيانة"}</span>
                </div>
                <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span>{language === 'en' ? "Billing Automation" : "أتمتة الفوترة"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Construction / Contracting */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white p-6 min-h-[140px] flex flex-col justify-center">
              <div className="flex items-center mb-3">
                <QualityControlIcon className="h-8 w-8 mr-3" />
                <h3 className="text-2xl font-black">
                  {language === 'en' 
                    ? "Construction / Contracting" 
                    : "البناء / المقاولات"}
                </h3>
              </div>
              <p className="opacity-90 text-sm">
                {language === 'en'
                  ? "End-to-end project management"
                  : "إدارة شاملة للمشاريع"
                }
              </p>
            </div>
            <div className="p-6">
              <p className="text-base text-neutral-800 mb-4">
                {language === 'en'
                  ? "Complete construction project management from planning to completion with resource allocation and progress tracking."
                  : "إدارة شاملة لمشاريع البناء من التخطيط إلى الإنجاز مع تخصيص الموارد وتتبع التقدم."
                }
              </p>
              <div className="space-y-2">
                <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span>{language === 'en' ? "Project Planning" : "تخطيط المشاريع"}</span>
                </div>
                <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span>{language === 'en' ? "Resource Management" : "إدارة الموارد"}</span>
                </div>
                <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span>{language === 'en' ? "Progress Tracking" : "تتبع التقدم"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* API Shop Floor Management */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-green-500 to-teal-500 text-white p-6 min-h-[140px] flex flex-col justify-center">
              <div className="flex items-center mb-3">
                <MRPIcon className="h-8 w-8 mr-3" />
                <h3 className="text-2xl font-black">
                  {language === 'en' 
                    ? "Aramco API Shop Floor Management" 
                    : "إدارة ورشة العمل أرامكو API"}
                </h3>
              </div>
              <p className="opacity-90 text-sm">
                {language === 'en'
                  ? "Refabrication and manufacturing management"
                  : "إدارة إعادة التصنيع والتصنيع"
                }
              </p>
            </div>
            <div className="p-6">
              <p className="text-base text-neutral-800 mb-4">
                {language === 'en'
                  ? "Advanced shop floor management with real-time production monitoring, quality control, and performance analytics."
                  : "إدارة متقدمة لورشة العمل مع مراقبة الإنتاج في الوقت الفعلي ومراقبة الجودة وتحليل الأداء."
                }
              </p>
              <div className="space-y-2">
                <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span>{language === 'en' ? "Production Monitoring" : "مراقبة الإنتاج"}</span>
                </div>
                <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span>{language === 'en' ? "Quality Control" : "مراقبة الجودة"}</span>
                </div>
                <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span>{language === 'en' ? "Performance Analytics" : "تحليل الأداء"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Fabrication */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-6 min-h-[140px] flex flex-col justify-center">
              <div className="flex items-center mb-3">
                <ManufactureIcon className="h-8 w-8 mr-3" />
                <h3 className="text-2xl font-black">
                  {language === 'en' 
                    ? "Fabrication" 
                    : "التصنيع"}
                </h3>
              </div>
              <p className="opacity-90 text-sm">
                {language === 'en'
                  ? "Custom manufacturing solutions"
                  : "حلول التصنيع المخصصة"
                }
              </p>
            </div>
            <div className="p-6">
              <p className="text-base text-neutral-800 mb-4">
                {language === 'en'
                  ? "Comprehensive fabrication management covering job scheduling, material planning, and custom manufacturing workflows."
                  : "إدارة شاملة للتصنيع تشمل جدولة العمل وتخطيط المواد وسير عمل التصنيع المخصص."
                }
              </p>
              <div className="space-y-2">
                <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span>{language === 'en' ? "Job Scheduling" : "جدولة العمل"}</span>
                </div>
                <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span>{language === 'en' ? "Material Planning" : "تخطيط المواد"}</span>
                </div>
                <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  <span>{language === 'en' ? "Custom Workflows" : "سير العمل المخصص"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

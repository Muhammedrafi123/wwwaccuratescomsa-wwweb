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
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {/* ZATCA E-Invoicing Solution */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden h-full flex flex-col">
            <div className="gradient-primary text-white p-6">
              <h3 className="text-xl font-bold mb-2">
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
            <div className="p-6 flex-grow flex flex-col">
              <div className="mb-4 flex-grow">
                <p className="text-sm text-neutral-800 mb-4">
                  {language === 'en'
                    ? "Complete ZATCA compliance with certified Odoo modules for Saudi businesses."
                    : "امتثال كامل لهيئة الزكاة والضريبة مع وحدات أودو المعتمدة."
                  }
                </p>
                
                <div className="space-y-2">
                  <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'} flex-shrink-0`} />
                    <span>{language === 'en' ? "QR Code Generation" : "إنشاء رمز الاستجابة"}</span>
                  </div>
                  <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'} flex-shrink-0`} />
                    <span>{language === 'en' ? "XML Validation" : "تحقق XML"}</span>
                  </div>
                  <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'} flex-shrink-0`} />
                    <span>{language === 'en' ? "Arabic/English Support" : "دعم العربية/الإنجليزية"}</span>
                  </div>
                </div>
              </div>
              
              <Link href={language === 'ar' ? "/ar/services/zatca-e-invoicing" : "/services/zatca-e-invoicing"} 
                    className={`text-primary font-medium text-sm flex items-center hover:underline ${language === 'ar' ? 'flex-row-reverse justify-end' : ''}`}>
                {language === 'en' ? "Learn More" : "اعرف المزيد"}
                <svg xmlns="http://www.w3.org/2000/svg" 
                  className={`h-4 w-4 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} 
                  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>
          
          {/* Aramco Ariba Integration */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden h-full flex flex-col">
            <div className="bg-gradient-to-r from-secondary to-blue-500 text-white p-6">
              <h3 className="text-xl font-bold mb-2">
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
            <div className="p-6 flex-grow flex flex-col">
              <div className="mb-4 flex-grow">
                <p className="text-sm text-neutral-800 mb-4">
                  {language === 'en'
                    ? "Automated procurement processes with real-time Aramco integration."
                    : "عمليات شراء آلية مع تكامل أرامكو في الوقت الفعلي."
                  }
                </p>

                <div className="space-y-2">
                  <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'} flex-shrink-0`} />
                    <span>{language === 'en' ? "Auto PO Processing" : "معالجة الطلبات التلقائية"}</span>
                  </div>
                  <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'} flex-shrink-0`} />
                    <span>{language === 'en' ? "Real-time Updates" : "تحديثات فورية"}</span>
                  </div>
                  <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'} flex-shrink-0`} />
                    <span>{language === 'en' ? "Data Synchronization" : "مزامنة البيانات"}</span>
                  </div>
                </div>
              </div>
              
              <Link href={language === 'ar' ? "/ar/services/aramco-ariba-integration" : "/services/aramco-ariba-integration"} 
                    className={`text-secondary font-medium text-sm flex items-center hover:underline ${language === 'ar' ? 'flex-row-reverse justify-end' : ''}`}>
                {language === 'en' ? "Learn More" : "اعرف المزيد"}
                <svg xmlns="http://www.w3.org/2000/svg" 
                  className={`h-4 w-4 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} 
                  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>
          
          {/* Equipment Rental Management */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden h-full flex flex-col">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-6">
              <div className="flex items-start mb-2">
                <OrderTrackerIcon className={`h-6 w-6 flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'} mt-0.5`} />
                <div>
                  <h3 className="text-lg font-bold">
                    {language === 'en' 
                      ? "Equipment Rental Management" 
                      : "إدارة تأجير المعدات"}
                  </h3>
                </div>
              </div>
              <p className="opacity-90 text-sm">
                {language === 'en'
                  ? "Complete rental operations management"
                  : "إدارة شاملة لعمليات التأجير"
                }
              </p>
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <div className="mb-4 flex-grow">
                <p className="text-sm text-neutral-800 mb-4">
                  {language === 'en'
                    ? "Streamlined equipment rental operations with inventory tracking, maintenance scheduling, and automated billing."
                    : "عمليات تأجير معدات مبسطة مع تتبع المخزون وجدولة الصيانة والفوترة الآلية."
                  }
                </p>
                <div className="space-y-2">
                  <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'} flex-shrink-0`} />
                    <span>{language === 'en' ? "Equipment Tracking" : "تتبع المعدات"}</span>
                  </div>
                  <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'} flex-shrink-0`} />
                    <span>{language === 'en' ? "Maintenance Scheduling" : "جدولة الصيانة"}</span>
                  </div>
                  <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'} flex-shrink-0`} />
                    <span>{language === 'en' ? "Automated Billing" : "الفوترة الآلية"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Construction & Contracting */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden h-full flex flex-col">
            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white p-6">
              <div className="flex items-start mb-2">
                <QualityControlIcon className={`h-6 w-6 flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'} mt-0.5`} />
                <div>
                  <h3 className="text-lg font-bold">
                    {language === 'en' 
                      ? "Construction & Contracting" 
                      : "البناء والمقاولات"}
                  </h3>
                </div>
              </div>
              <p className="opacity-90 text-sm">
                {language === 'en'
                  ? "Complete project lifecycle management"
                  : "إدارة دورة حياة المشروع الكاملة"
                }
              </p>
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <div className="mb-4 flex-grow">
                <p className="text-sm text-neutral-800 mb-4">
                  {language === 'en'
                    ? "Comprehensive construction project management from planning to completion with resource allocation and progress tracking."
                    : "إدارة شاملة لمشاريع البناء من التخطيط إلى الإنجاز مع تخصيص الموارد وتتبع التقدم."
                  }
                </p>
                <div className="space-y-2">
                  <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'} flex-shrink-0`} />
                    <span>{language === 'en' ? "Project Planning" : "تخطيط المشاريع"}</span>
                  </div>
                  <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'} flex-shrink-0`} />
                    <span>{language === 'en' ? "Resource Management" : "إدارة الموارد"}</span>
                  </div>
                  <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'} flex-shrink-0`} />
                    <span>{language === 'en' ? "Progress Tracking" : "تتبع التقدم"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Shop Floor Management */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden h-full flex flex-col">
            <div className="bg-gradient-to-r from-green-500 to-teal-500 text-white p-6">
              <div className="flex items-start mb-2">
                <MRPIcon className={`h-6 w-6 flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'} mt-0.5`} />
                <div>
                  <h3 className="text-lg font-bold">
                    {language === 'en' 
                      ? "Shop Floor Management" 
                      : "إدارة ورشة العمل"}
                  </h3>
                </div>
              </div>
              <p className="opacity-90 text-sm">
                {language === 'en'
                  ? "Real-time production monitoring & control"
                  : "مراقبة وتحكم الإنتاج في الوقت الفعلي"
                }
              </p>
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <div className="mb-4 flex-grow">
                <p className="text-sm text-neutral-800 mb-4">
                  {language === 'en'
                    ? "Advanced shop floor management with real-time production monitoring, quality control, and performance analytics."
                    : "إدارة متقدمة لورشة العمل مع مراقبة الإنتاج في الوقت الفعلي ومراقبة الجودة وتحليل الأداء."
                  }
                </p>
                <div className="space-y-2">
                  <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'} flex-shrink-0`} />
                    <span>{language === 'en' ? "Production Monitoring" : "مراقبة الإنتاج"}</span>
                  </div>
                  <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'} flex-shrink-0`} />
                    <span>{language === 'en' ? "Quality Control" : "مراقبة الجودة"}</span>
                  </div>
                  <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'} flex-shrink-0`} />
                    <span>{language === 'en' ? "Performance Analytics" : "تحليل الأداء"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Fabrication Management */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden h-full flex flex-col">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-6">
              <div className="flex items-start mb-2">
                <ManufactureIcon className={`h-6 w-6 flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'} mt-0.5`} />
                <div>
                  <h3 className="text-lg font-bold">
                    {language === 'en' 
                      ? "Fabrication Management" 
                      : "إدارة التصنيع"}
                  </h3>
                </div>
              </div>
              <p className="opacity-90 text-sm">
                {language === 'en'
                  ? "Custom manufacturing solutions"
                  : "حلول التصنيع المخصصة"
                }
              </p>
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <div className="mb-4 flex-grow">
                <p className="text-sm text-neutral-800 mb-4">
                  {language === 'en'
                    ? "Comprehensive fabrication management covering job scheduling, material planning, and custom manufacturing workflows."
                    : "إدارة شاملة للتصنيع تشمل جدولة العمل وتخطيط المواد وسير عمل التصنيع المخصص."
                  }
                </p>
                <div className="space-y-2">
                  <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'} flex-shrink-0`} />
                    <span>{language === 'en' ? "Job Scheduling" : "جدولة العمل"}</span>
                  </div>
                  <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'} flex-shrink-0`} />
                    <span>{language === 'en' ? "Material Planning" : "تخطيط المواد"}</span>
                  </div>
                  <div className={`flex items-center text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckIcon className={`h-4 w-4 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'} flex-shrink-0`} />
                    <span>{language === 'en' ? "Custom Workflows" : "سير العمل المخصص"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

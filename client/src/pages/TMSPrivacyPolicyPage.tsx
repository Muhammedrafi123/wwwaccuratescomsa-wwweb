import { useEffect } from "react";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { initImageOptimizations } from "@/utils/imageOptimization";
import { ChevronDown } from "lucide-react";

export default function TMSPrivacyPolicyPage() {
  const { language } = useLanguage();

  useEffect(() => {
    initImageOptimizations();
  }, []);

  const isArabic = language === 'ar';
  const dir = isArabic ? 'rtl' : 'ltr';

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": isArabic ? "سياسة الخصوصية - تطبيق سائقي TMS الدقيق" : "Privacy Policy - Accurate TMS Drivers App",
    "description": isArabic 
      ? "سياسة الخصوصية الشاملة لتطبيق سائقي TMS الدقيق، متوافقة مع متطلبات متجر Google Play."
      : "Comprehensive Privacy Policy for Accurate TMS Drivers App, Google Play compliant.",
    "publisher": {
      "@type": "Organization",
      "name": "Accurate Management Systems",
      "logo": {
        "@type": "ImageObject",
        "url": "https://accurates.com.sa/logo.png"
      }
    },
    "datePublished": "2026-01-13",
    "dateModified": "2026-01-13"
  };

  return (
    <>
      <SEO
        title={isArabic 
          ? "سياسة الخصوصية - تطبيق سائقي TMS | أكيوريت"
          : "Privacy Policy - TMS Drivers App | Accurates"
        }
        description={isArabic
          ? "سياسة الخصوصية الشاملة والموثوقة لتطبيق سائقي نظام إدارة النقل (TMS) من أكيوريت. متوافقة مع متطلبات متجر Google Play."
          : "Comprehensive and trusted privacy policy for Accurate TMS Drivers mobile application. Google Play compliant and transparent data handling."
        }
        schema={structuredData}
      />

      <div className={`min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 ${dir === 'rtl' ? 'rtl' : 'ltr'}`} dir={dir}>
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4 md:px-6">
            <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${isArabic ? 'text-right' : 'text-left'}`}>
              {isArabic ? "سياسة الخصوصية" : "Privacy Policy"}
            </h1>
            <p className={`text-lg opacity-90 mb-2 ${isArabic ? 'text-right' : 'text-left'}`}>
              {isArabic ? "تطبيق سائقي نظام إدارة النقل الدقيق" : "Accurate TMS Drivers App"}
            </p>
            <p className={`text-blue-100 ${isArabic ? 'text-right' : 'text-left'}`}>
              {isArabic ? "تاريخ السريان: 13 يناير 2026" : "Effective Date: January 13, 2026"}
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-12 md:py-16">
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            {/* Introduction */}
            <div className={`mb-8 pb-6 border-b border-gray-200 ${isArabic ? 'text-right' : 'text-left'}`}>
              <p className="text-gray-700 leading-relaxed">
                {isArabic 
                  ? "تطبيق سائقي نظام إدارة النقل الدقيق (\"التطبيق\") تم تطويره لدعم السائقين الذين يستخدمون نظام إدارة النقل (TMS) التابع لأكيوريت. توضح سياسة الخصوصية هذه كيفية أننا نجمع البيانات وننشرها ونحميها عند استخدام السائقين للتطبيق. باستخدام هذا التطبيق، فإنك توافق على جمع البيانات واستخدامها وفقًا لسياسة الخصوصية هذه."
                  : "Accurate TMS Drivers (\"the App\") is developed to support drivers using the Accurate Transport Management System (TMS). This Privacy Policy explains how the application collects, uses, and protects information when drivers use the mobile application. By using this application, you agree to the collection and use of information in accordance with this Privacy Policy."
                }
              </p>
            </div>

            {/* Section 1 */}
            <Section1 isArabic={isArabic} />

            {/* Section 2 */}
            <Section2 isArabic={isArabic} />

            {/* Section 3 */}
            <Section3 isArabic={isArabic} />

            {/* Section 4 */}
            <Section4 isArabic={isArabic} />

            {/* Section 5 */}
            <Section5 isArabic={isArabic} />

            {/* Section 6 */}
            <Section6 isArabic={isArabic} />

            {/* Section 7 */}
            <Section7 isArabic={isArabic} />

            {/* Section 8 */}
            <Section8 isArabic={isArabic} />

            {/* Section 9 */}
            <Section9 isArabic={isArabic} />

            {/* Contact Footer */}
            <div className={`mt-12 pt-8 border-t-2 border-gray-200 ${isArabic ? 'text-right' : 'text-left'}`}>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {isArabic ? "سياسات إضافية" : "Additional Policies"}
              </h3>
              <p className="text-gray-700 mb-4">
                {isArabic 
                  ? "لأسئلة حول سياسة الخصوصية هذه، يرجى الاتصال بـ:"
                  : "If you have questions about this Privacy Policy, please contact:"
                }
              </p>
              <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-600">
                <p className="font-semibold text-gray-900 mb-2">Accurate Management Systems</p>
                <p className="text-gray-700 mb-1">
                  {isArabic ? "البريد الإلكتروني:" : "Email:"} <a href="mailto:support@accurates.com.sa" className="text-blue-600 hover:underline">support@accurates.com.sa</a>
                </p>
                <p className="text-gray-700 mb-1">
                  {isArabic ? "الهاتف:" : "Phone:"} <a href="tel:+966536326303" className="text-blue-600 hover:underline">+966 53 6326 303</a>
                </p>
                <p className="text-gray-700">
                  {isArabic ? "الموقع: الرياض، المملكة العربية السعودية" : "Location: Riyadh, Saudi Arabia"}
                </p>
              </div>
            </div>
          </div>

          {/* Last Updated */}
          <div className={`text-center mt-8 text-sm text-gray-600 ${isArabic ? 'text-right' : 'text-left'}`}>
            <p>
              {isArabic 
                ? "آخر تحديث: 13 يناير 2026"
                : "Last Updated: January 13, 2026"
              }
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

function Section1({ isArabic }: { isArabic: boolean }) {
  return (
    <Section 
      number="1"
      titleEn="Information We Collect"
      titleAr="البيانات التي نجمعها"
      isArabic={isArabic}
    >
      <p className="text-gray-700 mb-6">
        {isArabic 
          ? "قد يجمع التطبيق الأنواع التالية من المعلومات لتنفيذ عمليات النقل والتسليم."
          : "The application may collect the following types of information in order to perform transport and delivery operations."
        }
      </p>

      <SubSection 
        titleEn="Account Information"
        titleAr="معلومات الحساب"
        isArabic={isArabic}
      >
        <p className="text-gray-700 mb-4">
          {isArabic
            ? "للوصول إلى التطبيق، يجب على السائقين تسجيل الدخول باستخدام بيانات اعتماد يوفرها تنظيمهم."
            : "To access the application, drivers must log in using credentials provided by their organization."
          }
        </p>
        <p className="text-gray-600 mb-2 font-semibold">{isArabic ? "البيانات المجمعة:" : "Collected information may include:"}</p>
        <ul className={`list-disc ${isArabic ? 'text-right mr-6' : 'ml-6'} space-y-2 text-gray-700 mb-4`}>
          <li>{isArabic ? "رقم الإقامة الخاص بالسائق (يُستخدم كمعرّف تسجيل الدخول)" : "Driver Iqama number (used as login ID)"}</li>
          <li>{isArabic ? "كلمة المرور (المستخدمة للمصادقة)" : "Password (used for authentication)"}</li>
        </ul>
        <p className="text-gray-700">
          {isArabic
            ? "تُستخدم هذه المعلومات فقط للوصول الآمن إلى نظام TMS الدقيق."
            : "This information is used only for secure access to the Accurate TMS system."
          }
        </p>
      </SubSection>

      <SubSection 
        titleEn="Location Information"
        titleAr="معلومات الموقع"
        isArabic={isArabic}
      >
        <p className="text-gray-700 mb-4">
          {isArabic
            ? "يجمع التطبيق موقع الجهاز (GPS) فقط أثناء الرحلات النشطة."
            : "The application collects device location (GPS) only during active trips."
          }
        </p>
        <p className="text-gray-600 mb-2 font-semibold">{isArabic ? "يتم جمع بيانات الموقع:" : "Location data is collected:"}</p>
        <ul className={`list-disc ${isArabic ? 'text-right mr-6' : 'ml-6'} space-y-2 text-gray-700 mb-4`}>
          <li>{isArabic ? "عند بدء الرحلة" : "When a trip starts"}</li>
          <li>{isArabic ? "أثناء عملية الرحلة" : "During the trip operation"}</li>
          <li>{isArabic ? "عند انتهاء الرحلة" : "When the trip ends"}</li>
        </ul>
        <p className="text-gray-600 mb-2 font-semibold">{isArabic ? "تُستخدم هذه المعلومات لـ:" : "This information is used to:"}</p>
        <ul className={`list-disc ${isArabic ? 'text-right mr-6' : 'ml-6'} space-y-2 text-gray-700 mb-4`}>
          <li>{isArabic ? "تتبع تقدم الرحلة" : "Track trip progress"}</li>
          <li>{isArabic ? "دعم العمليات اللوجستية" : "Support logistics operations"}</li>
          <li>{isArabic ? "التحقق من أنشطة التسليم" : "Verify delivery activities"}</li>
        </ul>
        <p className="text-gray-700 bg-blue-50 p-4 rounded border-l-4 border-blue-600">
          <span className="font-semibold text-blue-900">{isArabic ? "ملاحظة:" : "Note:"} </span>
          {isArabic
            ? "لا يجمع التطبيق بيانات الموقع عندما لا تكون هناك رحلة نشطة."
            : "The application does not collect location data when no trip is active."
          }
        </p>
      </SubSection>

      <SubSection 
        titleEn="Camera and Photo Access"
        titleAr="الكاميرا والوصول إلى الصور"
        isArabic={isArabic}
      >
        <p className="text-gray-700 mb-4">
          {isArabic
            ? "يستخدم التطبيق كاميرا الجهاز وتخزين الصور لالتقاط المستندات التشغيلية المطلوبة لمهام النقل."
            : "The application uses the device camera and photo storage to capture operational documents required for transport tasks."
          }
        </p>
        <p className="text-gray-600 mb-2 font-semibold">{isArabic ? "قد يتضمن هذا:" : "This may include:"}</p>
        <ul className={`list-disc ${isArabic ? 'text-right mr-6' : 'ml-6'} space-y-2 text-gray-700`}>
          <li>{isArabic ? "قراءات عداد المسافات" : "Odometer readings"}</li>
          <li>{isArabic ? "مستندات إثبات التسليم (POD)" : "Proof of Delivery (POD) documents"}</li>
          <li>{isArabic ? "صور متعلقة بالرحلة" : "Trip-related images"}</li>
        </ul>
        <p className="text-gray-700 mt-4">
          {isArabic
            ? "يتم تحميل الصور التي تم التقاطها إلى خادم TMS الدقيق للاحتفاظ بالسجلات التشغيلية."
            : "Captured images are uploaded to the Accurate TMS server for operational record keeping."
          }
        </p>
      </SubSection>
    </Section>
  );
}

function Section2({ isArabic }: { isArabic: boolean }) {
  return (
    <Section 
      number="2"
      titleEn="How We Use the Information"
      titleAr="كيفية استخدام المعلومات"
      isArabic={isArabic}
    >
      <p className="text-gray-600 mb-4 font-semibold">{isArabic ? "تُستخدم المعلومات المجمعة فقط لأغراض تشغيلية متعلقة بإدارة النقل:" : "The collected information is used only for operational purposes related to transport management, including:"}</p>
      <ul className={`list-disc ${isArabic ? 'text-right mr-6' : 'ml-6'} space-y-2 text-gray-700 mb-6`}>
        <li>{isArabic ? "مصادقة السائق" : "Driver authentication"}</li>
        <li>{isArabic ? "إدارة الرحلات" : "Trip management"}</li>
        <li>{isArabic ? "معالجة بيانات الشحنة" : "Waybill handling"}</li>
        <li>{isArabic ? "التحقق من التسليم" : "Delivery verification"}</li>
        <li>{isArabic ? "التتبع التشغيلي" : "Operational tracking"}</li>
        <li>{isArabic ? "إدارة سجلات النقل" : "Transport record management"}</li>
      </ul>
      <div className="bg-green-50 p-4 rounded border-l-4 border-green-600">
        <p className="text-gray-700">
          <span className="font-semibold text-green-900">{isArabic ? "مهم:" : "Important:"} </span>
          {isArabic
            ? "لا يستخدم التطبيق المعلومات المجمعة لأغراض الإعلان أو التسويق."
            : "The application does not use collected information for advertising or marketing purposes."
          }
        </p>
      </div>
    </Section>
  );
}

function Section3({ isArabic }: { isArabic: boolean }) {
  return (
    <Section 
      number="3"
      titleEn="Data Sharing and Third Parties"
      titleAr="مشاركة البيانات والأطراف الثالثة"
      isArabic={isArabic}
    >
      <div className="space-y-4 text-gray-700">
        <div className="bg-yellow-50 p-4 rounded border-l-4 border-yellow-600">
          <p>
            <span className="font-semibold text-yellow-900">{isArabic ? "سياسة صارمة:" : "Strict Policy:"} </span>
            {isArabic
              ? "لا يبيع التطبيق أو يؤجر أو يشارك المعلومات الشخصية مع أطراف ثالثة."
              : "The application does not sell, rent, or share personal information with third parties."
            }
          </p>
        </div>
        <p>
          {isArabic
            ? "يتم نقل جميع البيانات المجمعة بأمان إلى خادم TMS الدقيق الذي تستخدمه المنظمة التي تدير نظام إدارة النقل."
            : "All collected data is transmitted securely to the Accurate TMS server used by the organization operating the transport management system."
          }
        </p>
        <p>
          {isArabic
            ? "لا يستخدم التطبيق خدمات تحليل الطرف الثالث أو الإعلانات أو خدمات التتبع."
            : "The application does not use third-party analytics, advertising, or tracking services."
          }
        </p>
      </div>
    </Section>
  );
}

function Section4({ isArabic }: { isArabic: boolean }) {
  return (
    <Section 
      number="4"
      titleEn="Data Security"
      titleAr="أمان البيانات"
      isArabic={isArabic}
    >
      <p className="text-gray-700 mb-4">
        {isArabic
          ? "نتخذ تدابير أمنية مناسبة لحماية المعلومات المجمعة، بما في ذلك:"
          : "We take appropriate security measures to protect collected information, including:"
        }
      </p>
      <ul className={`list-disc ${isArabic ? 'text-right mr-6' : 'ml-6'} space-y-2 text-gray-700 mb-6`}>
        <li>{isArabic ? "آليات المصادقة الآمنة" : "Secure authentication mechanisms"}</li>
        <li>{isArabic ? "نقل البيانات المشفرة" : "Encrypted data transmission"}</li>
        <li>{isArabic ? "الوصول المقيد إلى البيانات التشغيلية" : "Restricted access to operational data"}</li>
      </ul>
      <div className="bg-orange-50 p-4 rounded border-l-4 border-orange-600">
        <p className="text-gray-700">
          {isArabic
            ? "ومع ذلك، لا يمكن لأي نظام أن يضمن الأمان المطلق، ويجب على المستخدمين التأكد من بقاء بيانات اعتماد تسجيل الدخول سرية."
            : "However, no system can guarantee absolute security, and users should ensure their login credentials remain confidential."
          }
        </p>
      </div>
    </Section>
  );
}

function Section5({ isArabic }: { isArabic: boolean }) {
  return (
    <Section 
      number="5"
      titleEn="Data Retention"
      titleAr="الاحتفاظ بالبيانات"
      isArabic={isArabic}
    >
      <p className="text-gray-700">
        {isArabic
          ? "قد يتم تخزين البيانات التشغيلية مثل سجلات الرحلات وسجلات الموقع والمستندات المحملة على خوادم TMS الدقيقة كما هو مطلوب لعمليات النقل والامتثال التنظيمي."
          : "Operational data such as trip records, location logs, and uploaded documents may be stored on the Accurate TMS servers as required for transport operations and regulatory compliance."
        }
      </p>
    </Section>
  );
}

function Section6({ isArabic }: { isArabic: boolean }) {
  return (
    <Section 
      number="6"
      titleEn="User Access and Control"
      titleAr="وصول المستخدم والتحكم"
      isArabic={isArabic}
    >
      <p className="text-gray-700 mb-4">
        {isArabic
          ? "التطبيق مخصص فقط للسائقين المرخصين المعينين من قبل المنظمة التي تدير منصة TMS الدقيقة."
          : "The application is intended only for authorized drivers assigned by the organization operating the Accurate TMS platform."
        }
      </p>
      <p className="text-gray-600 mb-3 font-semibold">{isArabic ? "يجب على السائقين الاتصال بمسؤول المنظمة إذا احتاجوا إلى:" : "Drivers should contact their organization administrator if they need to:"}</p>
      <ul className={`list-disc ${isArabic ? 'text-right mr-6' : 'ml-6'} space-y-2 text-gray-700`}>
        <li>{isArabic ? "تحديث معلومات الحساب" : "Update account information"}</li>
        <li>{isArabic ? "طلب تغييرات الوصول" : "Request access changes"}</li>
        <li>{isArabic ? "الإبلاغ عن مشاكل الحساب" : "Report account issues"}</li>
      </ul>
    </Section>
  );
}

function Section7({ isArabic }: { isArabic: boolean }) {
  return (
    <Section 
      number="7"
      titleEn="Children's Privacy"
      titleAr="خصوصية الأطفال"
      isArabic={isArabic}
    >
      <p className="text-gray-700">
        {isArabic
          ? "التطبيق مخصص للاستخدام المهني من قبل السائقين المرخصين وليس مصممًا للأطفال دون سن 13 سنة."
          : "This application is intended for professional use by authorized drivers and is not designed for children under the age of 13."
        }
      </p>
    </Section>
  );
}

function Section8({ isArabic }: { isArabic: boolean }) {
  return (
    <Section 
      number="8"
      titleEn="Changes to This Privacy Policy"
      titleAr="تغييرات سياسة الخصوصية هذه"
      isArabic={isArabic}
    >
      <p className="text-gray-700">
        {isArabic
          ? "قد يتم تحديث سياسة الخصوصية هذه من وقت لآخر. سيتم عكس التحديثات من خلال مراجعة \"تاريخ السريان\" أعلاه."
          : "This Privacy Policy may be updated from time to time. Updates will be reflected by revising the \"Effective Date\" above."
        }
      </p>
    </Section>
  );
}

function Section9({ isArabic }: { isArabic: boolean }) {
  return (
    <Section 
      number="9"
      titleEn="Contact Information"
      titleAr="معلومات الاتصال"
      isArabic={isArabic}
    >
      <p className="text-gray-700 mb-6">
        {isArabic
          ? "إذا كانت لديك أسئلة حول سياسة الخصوصية هذه، يرجى الاتصال بـ:"
          : "If you have questions about this Privacy Policy, please contact:"
        }
      </p>
      <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-600 space-y-2">
        <p className="font-semibold text-gray-900">Accurate Management Systems</p>
        <p className="text-gray-700">
          {isArabic ? "البريد الإلكتروني:" : "Email:"} <a href="mailto:support@accurates.com.sa" className="text-blue-600 hover:underline">support@accurates.com.sa</a>
        </p>
        <p className="text-gray-700">
          {isArabic ? "الهاتف:" : "Phone:"} <a href="tel:+966536326303" className="text-blue-600 hover:underline">+966 53 6326 303</a>
        </p>
        <p className="text-gray-700">
          {isArabic ? "الموقع:" : "Location:"} {isArabic ? "الرياض، المملكة العربية السعودية" : "Riyadh, Saudi Arabia"}
        </p>
      </div>
    </Section>
  );
}

function Section({ number, titleEn, titleAr, isArabic, children }: { number: string; titleEn: string; titleAr: string; isArabic: boolean; children: React.ReactNode }) {
  return (
    <div className="mb-8 pb-6 border-b border-gray-200">
      <h2 className={`text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3 ${isArabic ? 'flex-row-reverse text-right' : 'text-left'}`}>
        <span className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
          {number}
        </span>
        {isArabic ? titleAr : titleEn}
      </h2>
      {children}
    </div>
  );
}

function SubSection({ titleEn, titleAr, isArabic, children }: { titleEn: string; titleAr: string; isArabic: boolean; children: React.ReactNode }) {
  return (
    <div className="mb-6 pb-6 border-b border-gray-100 last:border-b-0">
      <h3 className={`text-lg font-semibold text-gray-800 mb-3 ${isArabic ? 'text-right' : 'text-left'}`}>
        {isArabic ? titleAr : titleEn}
      </h3>
      {children}
    </div>
  );
}

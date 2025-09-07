import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle2, Laptop, BarChart2, Truck, ClipboardCheck, Bell, Wrench } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function EquipmentRental() {
  const { t, language } = useLanguage();
  
  // Define key features
  const keyFeatures = [
    {
      title: language === 'ar' ? "التعبئة والتفريغ" : "Mobilization & Demobilization",
      icon: <Truck className="h-8 w-8 text-white" />,
      description: language === 'ar' 
        ? "تبسيط عمليات التعبئة والتفريغ بشكل فعال."
        : "Streamline mobilization and demobilization processes effectively.",
      bgColor: "bg-[#714B67]"
    },
    {
      title: language === 'ar' ? "التحقق من القائمة" : "Checklist validation",
      icon: <ClipboardCheck className="h-8 w-8 text-white" />,
      description: language === 'ar'
        ? "ضمان الدقة والامتثال من خلال التحقق من القائمة."
        : "Ensure accuracy and compliance through checklist validation.",
      bgColor: "bg-[#714B67]"
    },
    {
      title: language === 'ar' ? "أتمتة الفواتير" : "Invoice Automation",
      icon: <BarChart2 className="h-8 w-8 text-white" />,
      description: language === 'ar'
        ? "تبسيط عمليات الفوترة الخاصة بك دون عناء من خلال الأتمتة."
        : "Effortlessly streamline your invoicing processes with automation.",
      bgColor: "bg-[#714B67]"
    },
    {
      title: language === 'ar' ? "إنشاء الجداول الزمنية" : "Timesheet Generation",
      icon: <ClipboardCheck className="h-8 w-8 text-white" />,
      description: language === 'ar'
        ? "إنشاء جداول زمنية فعالة لإدارة أفضل للقوى العاملة."
        : "Efficient timesheet generation for better workforce management.",
      bgColor: "bg-gray-600"
    },
    {
      title: language === 'ar' ? "تذكيرات انتهاء الشهادة" : "Certificate Expiry Reminders",
      icon: <Bell className="h-8 w-8 text-white" />,
      description: language === 'ar'
        ? "البقاء في المقدمة من انتهاء صلاحية الشهادة مع تذكيرات في الوقت المناسب."
        : "Stay ahead of certificate expirations with timely reminders.",
      bgColor: "bg-gray-600"
    },
    {
      title: language === 'ar' ? "إدارة الأعطال والإصلاح" : "Breakdown and repair management",
      icon: <Wrench className="h-8 w-8 text-white" />,
      description: language === 'ar'
        ? "إدارة الأعطال والإصلاح لعمليات محسنة."
        : "Manage breakdown and repair management for optimized operations.",
      bgColor: "bg-gray-600"
    }
  ];

  // What we have section
  const whatWeHave = language === 'ar' 
    ? [
        "برنامج دولي",
        "سهل الاستخدام",
        "متوافق مع أي جهاز",
        "حل سحابي قائم على نموذج SaaS"
      ]
    : [
        "International Software",
        "User Friendly",
        "Any device Compatible",
        "Cloud based SaaS Solution"
      ];

  // What you get section
  const whatYouGet = language === 'ar'
    ? [
        "تعزيز عملك",
        "جميع البيانات في مكان واحد",
        "زيادة إنتاجيتك",
        "قياس تقدمك",
        "تفويض وظائفك"
      ]
    : [
        "Boost your Business",
        "All data in one place",
        "Maximize your productivity",
        "Measure your progress",
        "Delegate your jobs"
      ];

  return (
    <>
      <SEO
        title={language === 'ar' ? "حل إدارة تأجير المعدات | أكيوريت ERP" : "Equipment Rental Management Solution | Accurate ERP"}
        description={language === 'ar' 
          ? "لحل إدارة تأجير المعدات بدون متاعب مصمم خصيصًا لنموذج أعمال التأجير السعودي من قبل خبراء أودو المعتمدين من أكيوريت."
          : "For a hassle free Equipment Rental Management solution designed specifically for Saudi Arabian rental business model by Accurate's certified Odoo experts."}
        keywords={[
          "Equipment Rental Management", 
          "Rental Software Saudi Arabia", 
          "Rental Management System", 
          "Construction Equipment Rental Software", 
          "Saudi Rental Business Solution", 
          "Equipment Tracking Software", 
          "Rental Invoicing Automation",
          "Odoo Rental Management",
          "Rental Software Odoo",
          "Rental Business Management"
        ]}
        ogType="website"
      />
      
      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white py-20 md:py-32 relative overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-1/2 mb-10 md:mb-0">
                <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                  {language === 'ar' ? "حل متخصص" : "SPECIALIZED SOLUTION"}
                </span>
                <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                  {language === 'ar' ? (
                    <>
                      لحل إدارة <br />
                      تأجير المعدات <br />
                      بدون متاعب
                    </>
                  ) : (
                    <>
                      For a hassle free <br />
                      Equipments Rental <br />
                      Management solution
                    </>
                  )}
                </h1>
                <p className="text-lg mb-8 text-teal-50">
                  {language === 'ar' 
                    ? "مصمم خصيصًا لنموذج أعمال التأجير السعودي" 
                    : "Designed specially for Saudi Arabian rental business model"}
                </p>
                <Button asChild size="lg" className="rounded-full bg-white text-primary hover:bg-gray-100">
                  <Link href="/contact">{t('contact.us')}</Link>
                </Button>
              </div>
              <div className="md:w-1/2">
                <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20">
                  <h3 className="text-2xl font-bold mb-6 text-center">
                    {language === 'ar' ? "ميزات النظام الرئيسية" : "Key System Features"}
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">1</span>
                      </div>
                      <span className="text-white">
                        {language === 'ar' ? "إدارة شاملة للمعدات والأسطول" : "Comprehensive equipment and fleet management"}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">2</span>
                      </div>
                      <span className="text-white">
                        {language === 'ar' ? "تتبع العقود والفواتير الآلية" : "Contract tracking and automated invoicing"}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">3</span>
                      </div>
                      <span className="text-white">
                        {language === 'ar' ? "جدولة الصيانة والخدمة" : "Maintenance and service scheduling"}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">4</span>
                      </div>
                      <span className="text-white">
                        {language === 'ar' ? "تقارير الأداء والربحية" : "Performance and profitability reporting"}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">5</span>
                      </div>
                      <span className="text-white">
                        {language === 'ar' ? "التكامل مع الأنظمة المالية" : "Integration with financial systems"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What We Have & What You Get Section */}
        <section className="bg-white">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="bg-gray-700 text-white p-12 md:p-16">
              <div className="flex flex-col items-center text-center">
                <Laptop className="h-16 w-16 mb-8" />
                <h2 className="text-3xl font-black mb-8">
                  {language === 'ar' ? "ما لدينا" : "What We Have"}
                </h2>
                <ul className="space-y-4">
                  {whatWeHave.map((item, index) => (
                    <li key={index} className="flex items-center justify-center gap-2">
                      <span className="text-primary">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="bg-[#714B67] text-white p-12 md:p-16">
              <div className="flex flex-col items-center text-center">
                <BarChart2 className="h-16 w-16 mb-8" />
                <h2 className="text-3xl font-black mb-8">
                  {language === 'ar' ? "ما ستحصل عليه" : "What You Get"}
                </h2>
                <ul className="space-y-4">
                  {whatYouGet.map((item, index) => (
                    <li key={index} className="flex items-center justify-center gap-2">
                      <span>•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-[#000000] mb-4">
              {language === 'ar'
                ? "نحن نعرف ما تبحث عنه، لذلك قمنا بتجميع"
                : "We know what you are looking for, so we have assembled"}
            </h2>
            <p className="text-xl text-center mb-12">
              {language === 'ar'
                ? "بعض الميزات الرائعة لنظام إدارة التأجير الخاص بك"
                : "some cool features for your Rental management System"}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {keyFeatures.map((feature, index) => (
                <div key={index} className={`flex items-start ${language === 'ar' ? 'flex-row-reverse space-x-reverse' : ''} space-x-4`}>
                  <div className={`${feature.bgColor} p-4 rounded-md flex-shrink-0`}>
                    {feature.icon}
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-[#714B67]">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-black mb-6 text-white">
              {language === 'ar' ? "هل حسمت أمرك؟" : "Have you made up your mind?"}
            </h2>
            <p className="text-lg mb-8 text-gray-200">
              {language === 'ar' ? "اتصل بنا للحصول على اجتماع مخصص" : "Contact us for a personalized meeting"}
            </p>
            <Button asChild size="lg" className="rounded-full bg-[#1ea18c] hover:bg-[#0d8d78] text-white border-0">
              <Link href="/contact">{language === 'ar' ? "اتصل بنا" : "CONTACT US"}</Link>
            </Button>
          </div>
        </section>

        {/* System Screenshots Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-[#000000] mb-4">
              {language === 'ar' ? "لقطات من نظام إدارة التأجير" : "Rental Management System Screenshots"}
            </h2>
            <p className="text-xl text-center mb-12 text-gray-600">
              {language === 'ar' 
                ? "اكتشف واجهة النظام وميزاته المتقدمة"
                : "Explore the system interface and advanced features"}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img 
                  src="@assets/1. Rental Product_1757013792806.png" 
                  alt="Rental Product Management"
                  title=""
                  className="w-full h-64 object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-[#000000]">
                    {language === 'ar' ? "إدارة منتجات التأجير" : "Rental Product Management"}
                  </h3>
                  <p className="text-gray-600">
                    {language === 'ar' 
                      ? "إدارة شاملة لجميع معدات التأجير مع تفاصيل كاملة ومرنة"
                      : "Comprehensive management of all rental equipment with detailed specifications"}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img 
                  src="@assets/2. Rental pricing_1757013792807.png" 
                  alt="Rental Pricing Management"
                  title=""
                  className="w-full h-64 object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-[#000000]">
                    {language === 'ar' ? "إدارة أسعار التأجير" : "Rental Pricing Management"}
                  </h3>
                  <p className="text-gray-600">
                    {language === 'ar' 
                      ? "تحديد أسعار مرنة حسب المدة مع إدارة متقدمة للعروض"
                      : "Flexible pricing based on duration with advanced offer management"}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img 
                  src="@assets/3. Rental Serial Number_1757013792808.png" 
                  alt="Serial Number Tracking"
                  title=""
                  className="w-full h-64 object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-[#000000]">
                    {language === 'ar' ? "تتبع الأرقام المسلسلة" : "Serial Number Tracking"}
                  </h3>
                  <p className="text-gray-600">
                    {language === 'ar' 
                      ? "تتبع دقيق لكل معدة بالرقم المسلسل مع تفاصيل كاملة"
                      : "Precise tracking of each equipment piece with serial numbers and full details"}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img 
                  src="@assets/4. Rental order_1757013792809.png" 
                  alt="Rental Order Management"
                  title=""
                  className="w-full h-64 object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-[#000000]">
                    {language === 'ar' ? "إدارة طلبات التأجير" : "Rental Order Management"}
                  </h3>
                  <p className="text-gray-600">
                    {language === 'ar' 
                      ? "إدارة شاملة لطلبات التأجير من الطلب حتى التسليم"
                      : "Complete rental order management from request to delivery"}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img 
                  src="@assets/5. Rental delivery_1757013792810.png" 
                  alt="Rental Delivery Management"
                  title=""
                  className="w-full h-64 object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-[#000000]">
                    {language === 'ar' ? "إدارة التسليم والاستلام" : "Delivery & Return Management"}
                  </h3>
                  <p className="text-gray-600">
                    {language === 'ar' 
                      ? "تتبع عمليات التسليم والاستلام مع الجدولة الذكية"
                      : "Track delivery and return operations with smart scheduling"}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img 
                  src="@assets/6. Mobilization and demobilization_1757013792811.png" 
                  alt="Mobilization Management"
                  title=""
                  className="w-full h-64 object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-[#000000]">
                    {language === 'ar' ? "إدارة التعبئة والتفريغ" : "Mobilization Management"}
                  </h3>
                  <p className="text-gray-600">
                    {language === 'ar' 
                      ? "إدارة متقدمة لعمليات التعبئة والتفريغ مع تتبع التواريخ"
                      : "Advanced mobilization and demobilization management with date tracking"}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img 
                  src="@assets/7. Timesheet_1757013792811.png" 
                  alt="Timesheet Management"
                  title=""
                  className="w-full h-64 object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-[#000000]">
                    {language === 'ar' ? "إدارة الجداول الزمنية" : "Timesheet Management"}
                  </h3>
                  <p className="text-gray-600">
                    {language === 'ar' 
                      ? "تتبع ساعات الاستخدام وإنشاء جداول زمنية دقيقة"
                      : "Track usage hours and generate accurate timesheets automatically"}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img 
                  src="@assets/8. Rental invoice_1757013792812.png" 
                  alt="Rental Invoicing"
                  className="w-full h-64 object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-[#000000]">
                    {language === 'ar' ? "فواتير التأجير" : "Rental Invoicing"}
                  </h3>
                  <p className="text-gray-600">
                    {language === 'ar' 
                      ? "إنشاء فواتير احترافية متوافقة مع هيئة الزكاة والضريبة"
                      : "Generate professional ZATCA-compliant invoices automatically"}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img 
                  src="@assets/9. Utilization report_1757013792813.png" 
                  alt="Utilization Reports"
                  className="w-full h-64 object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-[#000000]">
                    {language === 'ar' ? "تقارير الاستخدام" : "Utilization Reports"}
                  </h3>
                  <p className="text-gray-600">
                    {language === 'ar' 
                      ? "تقارير تفصيلية لمعدلات استخدام المعدات والأداء"
                      : "Detailed reports on equipment utilization rates and performance"}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img 
                  src="@assets/10. Rental equipment replacement_1757013792813.png" 
                  alt="Equipment Replacement"
                  className="w-full h-64 object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-[#000000]">
                    {language === 'ar' ? "استبدال المعدات" : "Equipment Replacement"}
                  </h3>
                  <p className="text-gray-600">
                    {language === 'ar' 
                      ? "إدارة سلسة لعمليات استبدال المعدات عند الحاجة"
                      : "Seamless equipment replacement management when needed"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-[#000000] mb-12">
              {language === 'ar' ? "فوائد حل إدارة التأجير لدينا" : "Benefits of Our Rental Management Solution"}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-black mb-4 text-[#000000]">
                  {language === 'ar' ? "عمليات مبسطة" : "Streamlined Operations"}
                </h3>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary ${language === 'ar' ? 'mr-2 ml-0' : 'mr-2'} mt-0.5`} />
                    <span>
                      {language === 'ar' ? "إدارة عملية التأجير من البداية إلى النهاية" : "End-to-end rental process management"}
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary ${language === 'ar' ? 'mr-2 ml-0' : 'mr-2'} mt-0.5`} />
                    <span>
                      {language === 'ar' ? "تقليل الأعمال الورقية اليدوية" : "Reduced manual paperwork"}
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary ${language === 'ar' ? 'mr-2 ml-0' : 'mr-2'} mt-0.5`} />
                    <span>
                      {language === 'ar' ? "سير العمل الآلي والموافقات" : "Automated workflows and approvals"}
                    </span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-black mb-4 text-[#000000]">
                  {language === 'ar' ? "رؤية معززة" : "Enhanced Visibility"}
                </h3>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary ${language === 'ar' ? 'mr-2 ml-0' : 'mr-2'} mt-0.5`} />
                    <span>
                      {language === 'ar' ? "مراقبة حالة الأسطول في الوقت الفعلي" : "Real-time fleet status monitoring"}
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary ${language === 'ar' ? 'mr-2 ml-0' : 'mr-2'} mt-0.5`} />
                    <span>
                      {language === 'ar' ? "لوحات تقارير شاملة" : "Comprehensive reporting dashboards"}
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary ${language === 'ar' ? 'mr-2 ml-0' : 'mr-2'} mt-0.5`} />
                    <span>
                      {language === 'ar' ? "تتبع استخدام المعدات" : "Equipment utilization tracking"}
                    </span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-black mb-4 text-[#000000]">
                  {language === 'ar' ? "زيادة الإيرادات" : "Increased Revenue"}
                </h3>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary ${language === 'ar' ? 'mr-2 ml-0' : 'mr-2'} mt-0.5`} />
                    <span>
                      {language === 'ar' ? "تحسين استخدام المعدات" : "Optimized equipment utilization"}
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary ${language === 'ar' ? 'mr-2 ml-0' : 'mr-2'} mt-0.5`} />
                    <span>
                      {language === 'ar' ? "تقليل وقت توقف المعدات" : "Reduced equipment downtime"}
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary ${language === 'ar' ? 'mr-2 ml-0' : 'mr-2'} mt-0.5`} />
                    <span>
                      {language === 'ar' ? "الفوترة الأسرع وتحصيل المدفوعات" : "Faster invoicing and payment collection"}
                    </span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-black mb-4 text-[#000000]">
                  {language === 'ar' ? "خفض التكاليف" : "Cost Reduction"}
                </h3>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary ${language === 'ar' ? 'mr-2 ml-0' : 'mr-2'} mt-0.5`} />
                    <span>
                      {language === 'ar' ? "انخفاض النفقات الإدارية" : "Lower administrative overhead"}
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary ${language === 'ar' ? 'mr-2 ml-0' : 'mr-2'} mt-0.5`} />
                    <span>
                      {language === 'ar' ? "خفض تكاليف الصيانة" : "Reduced maintenance costs"}
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary ${language === 'ar' ? 'mr-2 ml-0' : 'mr-2'} mt-0.5`} />
                    <span>
                      {language === 'ar' ? "إدارة أفضل للمخزون" : "Better inventory management"}
                    </span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-black mb-4 text-[#000000]">
                  {language === 'ar' ? "رضا العملاء" : "Customer Satisfaction"}
                </h3>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary ${language === 'ar' ? 'mr-2 ml-0' : 'mr-2'} mt-0.5`} />
                    <span>
                      {language === 'ar' ? "تحسين تقديم الخدمة" : "Improved service delivery"}
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary ${language === 'ar' ? 'mr-2 ml-0' : 'mr-2'} mt-0.5`} />
                    <span>
                      {language === 'ar' ? "أسعار وعقود شفافة" : "Transparent pricing and contracts"}
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary ${language === 'ar' ? 'mr-2 ml-0' : 'mr-2'} mt-0.5`} />
                    <span>
                      {language === 'ar' ? "توافر المعدات بشكل موثوق" : "Reliable equipment availability"}
                    </span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-black mb-4 text-[#000000]">
                  {language === 'ar' ? "الامتثال والأمان" : "Compliance & Security"}
                </h3>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary ${language === 'ar' ? 'mr-2 ml-0' : 'mr-2'} mt-0.5`} />
                    <span>
                      {language === 'ar' ? "فواتير متوافقة مع هيئة الزكاة والضريبة والجمارك" : "ZATCA-compliant invoicing"}
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary ${language === 'ar' ? 'mr-2 ml-0' : 'mr-2'} mt-0.5`} />
                    <span>
                      {language === 'ar' ? "عقود ووثائق رقمية" : "Digital contracts and documentation"}
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckCircle2 className={`h-5 w-5 text-primary ${language === 'ar' ? 'mr-2 ml-0' : 'mr-2'} mt-0.5`} />
                    <span>
                      {language === 'ar' ? "إدارة البيانات الآمنة" : "Secure data management"}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-black mb-6">
              {language === 'ar' ? "هل أنت مستعد لتحويل أعمال التأجير الخاصة بك؟" : "Ready to Transform Your Rental Business?"}
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              {language === 'ar' 
                ? "تواصل مع فريق خبراء أودو المعتمدين اليوم لمعرفة كيف يمكن لحل إدارة تأجير المعدات لدينا المساعدة في تبسيط عملياتك وتعزيز أرباحك."
                : "Get in touch with our team of certified Odoo experts today to learn how our Equipment Rental Management solution can help streamline your operations and boost your bottom line."}
            </p>
            <Button asChild size="lg" className="rounded-full bg-white text-primary hover:bg-gray-100 font-medium px-8">
              <Link href="/contact">
                {language === 'ar' ? "جدولة عرض توضيحي" : "Schedule a Demo"}
              </Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
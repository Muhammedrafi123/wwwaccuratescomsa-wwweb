import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Check, Laptop, Tablet, FileText, Database, ArrowRight, GitCompare, Download, BarChart, CloudCog } from "lucide-react";
import ZatcaLogo from "../assets/zatca/zatca-logo";
import invoicingSoftwareImage from "../assets/zatca/zatca-e-invoicing-logo.png";

export default function ZatcaInvoicing() {
  const { language, t } = useLanguage();

  const Feature = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => (
    <div className={`flex items-start gap-3 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
      <div className="p-2 bg-primary/10 rounded-full text-primary mt-1 shrink-0">
        <Check className="h-4 w-4" />
      </div>
      <div className={language === 'ar' ? 'text-right' : ''}>
        <h3 className="font-bold text-[#000000]">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );

  const Implementation = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => (
    <div className={`bg-white p-6 rounded-lg shadow-sm flex flex-col items-center ${language === 'ar' ? 'rtl' : ''}`}>
      <div className="bg-primary/10 p-4 rounded-full text-primary mb-4">
        <Icon className="h-8 w-8" />
      </div>
      <h3 className="font-black text-[#000000] text-lg mb-2 text-center">{title}</h3>
      <p className="text-gray-600 text-center text-sm">{description}</p>
    </div>
  );
  
  const Process = ({ number, title, description }: { number: number; title: string; description: string }) => (
    <div className={`flex gap-4 mb-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
      <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold shrink-0">
        {language === 'ar' ? ['١', '٢', '٣', '٤', '٥', '٦'][number - 1] : number}
      </div>
      <div className={language === 'ar' ? 'text-right' : ''}>
        <h3 className="font-black text-[#000000] mb-1">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );

  return (
    <>
      <SEO
        title={language === 'ar' ? "خدمات برمجيات الفوترة الإلكترونية المعتمدة من هيئة الزكاة والضريبة والجمارك" : "ZATCA E-Invoicing Approved Software Services"}
        description={language === 'ar' 
          ? "امتثل للوائح الفوترة الإلكترونية في المملكة العربية السعودية مع حلول أودو المعتمدة. تلبية متطلبات المرحلة 1 و 2 بتكامل سلس."
          : "Get compliant with Saudi Arabia's ZATCA e-invoicing regulations with our certified Odoo ERP solution. Meet Phase 1 & 2 requirements with seamless integration."
        }
        keywords={[
          "ZATCA",
          "e-invoicing",
          "Saudi Arabia",
          "tax compliance",
          "electronic invoicing",
          "phase 2 compliance",
          "Odoo ZATCA",
          "KSA e-invoicing"
        ]}
        ogType="website"
      />

      <main>
        {/* Hero Section */}
        <section className="relative py-16 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className="container mx-auto px-4">
            <div className={`grid md:grid-cols-2 gap-8 items-center ${language === 'ar' ? 'direction-rtl' : ''}`}>
              <div className={language === 'ar' ? 'rtl text-right' : ''}>
                <div className="w-40 h-40 mb-6">
                  <ZatcaLogo className="w-full h-full" />
                </div>
                <h1 className="text-4xl font-black text-[#000000] mb-4">
                  {language === 'ar' 
                    ? "خدمات برمجيات الفوترة الإلكترونية المعتمدة من هيئة الزكاة والضريبة والجمارك" 
                    : "ZATCA E-Invoicing Approved Software Services"
                  }
                </h1>
                <p className="text-lg mb-6">
                  {language === 'ar'
                    ? "امتثل للوائح الفوترة الإلكترونية في المملكة العربية السعودية باستخدام حلولنا المعتمدة"
                    : "Get compliant with Saudi Arabia's e-invoicing regulations using our certified solutions"
                  }
                </p>
                <Button asChild size="lg" className="rounded-full">
                  <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                    {language === 'ar' ? "تواصل معنا" : "Contact Us"}
                  </Link>
                </Button>
              </div>
              <div className="flex justify-center">
                <div className={`bg-white p-6 rounded-lg shadow-md max-w-md ${language === 'ar' ? 'rtl text-right' : ''}`}>
                  <div className="flex justify-center mb-4">
                    <img 
                      src={invoicingSoftwareImage} 
                      alt={language === 'ar' ? "شعار الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك" : "ZATCA E-Invoicing Logo"} 
                      className="h-40 object-contain"
                    />
                  </div>
                  <h2 className="text-xl font-black text-[#000000] mb-4">
                    {language === 'ar'
                      ? "احصل على برنامج الفوترة الإلكترونية للمرحلة الثانية"
                      : "Get ZATCA E-Invoicing Software for Phase II"
                    }
                  </h2>
                  <p className="text-gray-700 mb-4">
                    {language === 'ar'
                      ? "تأكد من أن عملك يلبي جميع المتطلبات التنظيمية من خلال حل الفوترة الإلكترونية المتوافق تمامًا. برنامجنا معتمد من هيئة الزكاة والضريبة والجمارك ومصمم للتعامل مع جميع مراحل نظام الفوترة الإلكترونية في المملكة العربية السعودية."
                      : "Ensure your business meets all regulatory requirements with our fully compliant e-invoicing solution. Our software is approved by ZATCA and designed to handle all phases of KSA's electronic invoicing system."
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className={`grid md:grid-cols-2 gap-12 items-center ${language === 'ar' ? 'direction-rtl' : ''}`}>
              <div className={language === 'ar' ? 'rtl' : ''}>
                <h2 className="text-3xl font-black text-[#000000] mb-8">
                  {language === 'ar' 
                    ? "جاهز لجميع مراحل هيئة الزكاة والضريبة والجمارك" 
                    : "Ready for All the Waves of ZATCA"
                  }
                </h2>
                <div className="space-y-6">
                  <Feature 
                    icon={Check}
                    title={language === 'ar' ? "جاهز للمرحلة 1 و 2" : "Ready for Phase 1 & 2"}
                    description={language === 'ar' 
                      ? "حلنا متوافق تمامًا مع جميع مراحل تطبيق هيئة الزكاة والضريبة والجمارك، مما يضمن تقدم عملك على المتطلبات التنظيمية."
                      : "Our solution is fully compliant with all phases of ZATCA implementation, ensuring your business stays ahead of regulatory requirements."
                    }
                  />
                  <Feature 
                    icon={Check}
                    title={language === 'ar' ? "PDF-A3 مع فواتير XML" : "PDF-A3 with XML Invoices"}
                    description={language === 'ar'
                      ? "إنشاء فواتير PDF-A3 متوافقة مع المعايير مع XML مضمن، تلبي جميع المواصفات الفنية لهيئة الزكاة والضريبة والجمارك."
                      : "Generate standard-compliant PDF-A3 invoices with embedded XML, meeting all ZATCA technical specifications."
                    }
                  />
                  <Feature 
                    icon={Check}
                    title={language === 'ar' ? "تكامل سهل مع أي نظام ERP/POS" : "Easy Integration with Any ERP/POS"}
                    description={language === 'ar'
                      ? "دمج سلس مع أنظمتك الحالية بما في ذلك أودو، SAP، Oracle، أو أي حل مخصص."
                      : "Integrate smoothly with your existing systems including Odoo, SAP, Oracle, or any custom solution."
                    }
                  />
                  <Feature 
                    icon={Check}
                    title={language === 'ar' ? "البيانات مستضافة على خوادم سحابية في المملكة العربية السعودية" : "Data Hosted on KSA Cloud Servers"}
                    description={language === 'ar'
                      ? "يتم تخزين جميع بيانات الفواتير الخاصة بك بشكل آمن في خوادم سحابية مقرها المملكة العربية السعودية، مما يضمن الامتثال لمتطلبات إقامة البيانات."
                      : "All your invoice data is securely stored in Saudi Arabia-based cloud servers, ensuring compliance with data residency requirements."
                    }
                  />
                </div>
                <div className="mt-8">
                  <Button size="lg" className="rounded-full">
                    {language === 'ar' ? "تعلم المزيد" : "Learn More"}
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className={`bg-gray-50 p-6 rounded-lg shadow-sm ${language === 'ar' ? 'rtl text-right' : ''}`}>
                  <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <FileText className="h-6 w-6" />
                  </div>
                  <h3 className="font-black text-[#000000] mb-2">
                    {language === 'ar' ? "PDF-A3 مع XML" : "PDF-A3 with XML"}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {language === 'ar'
                      ? "إنشاء فواتير PDF-A3 متوافقة مع هيئة الزكاة والضريبة والجمارك مع بيانات XML مضمنة وفقًا لمتطلبات المرحلة 2."
                      : "Generate ZATCA-compliant PDF-A3 invoices with embedded XML data according to Phase 2 requirements."
                    }
                  </p>
                </div>
                <div className={`bg-gray-50 p-6 rounded-lg shadow-sm ${language === 'ar' ? 'rtl text-right' : ''}`}>
                  <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <Database className="h-6 w-6" />
                  </div>
                  <h3 className="font-black text-[#000000] mb-2">
                    {language === 'ar' ? "استضافة خوادم المملكة العربية السعودية" : "KSA Server Hosting"}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {language === 'ar'
                      ? "تضمن الخوادم السحابية الآمنة في المملكة العربية السعودية الامتثال الكامل لإقامة البيانات."
                      : "Secure Saudi Arabia cloud-based servers ensure complete data residency compliance."
                    }
                  </p>
                </div>
                <div className={`bg-gray-50 p-6 rounded-lg shadow-sm ${language === 'ar' ? 'rtl text-right' : ''}`}>
                  <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <GitCompare className="h-6 w-6" />
                  </div>
                  <h3 className="font-black text-[#000000] mb-2">
                    {language === 'ar' ? "تكامل سلس" : "Seamless Integration"}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {language === 'ar'
                      ? "الاتصال بأي نظام ERP موجود مع موصلات API المرنة."
                      : "Connect with any existing ERP system with our flexible API connectors."
                    }
                  </p>
                </div>
                <div className={`bg-gray-50 p-6 rounded-lg shadow-sm ${language === 'ar' ? 'rtl text-right' : ''}`}>
                  <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <Download className="h-6 w-6" />
                  </div>
                  <h3 className="font-black text-[#000000] mb-2">
                    {language === 'ar' ? "تحديثات تلقائية" : "Automatic Updates"}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {language === 'ar'
                      ? "ابق متوافقًا مع التحديثات التلقائية مع تطور لوائح هيئة الزكاة والضريبة والجمارك."
                      : "Stay compliant with automatic updates as ZATCA regulations evolve."
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Integration Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className={`text-3xl font-black text-[#000000] text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              {language === 'ar' 
                ? "كيف يتكامل برنامجنا المعتمد من هيئة الزكاة والضريبة والجمارك مع نظام ERP أو نقاط البيع الخاص بك"
                : "How our ZATCA Approved Software Integrates with Your ERP or POS"
              }
            </h2>
            
            <div className={`text-center mb-10 ${language === 'ar' ? 'rtl' : ''}`}>
              <p className="text-lg mb-4 max-w-3xl mx-auto">
                {language === 'ar'
                  ? "تكامل سلس مع واجهات برمجة التطبيقات RESTful"
                  : "Seamless Integration with Restful APIs"
                }
              </p>
              <p className="text-gray-600 mb-8 max-w-3xl mx-auto">
                {language === 'ar'
                  ? "تسمح واجهات برمجة تطبيقات هيئة الزكاة والضريبة والجمارك الخاصة بنا بالتكامل السهل مع أي سير عمل حالي أو حل بائع بطريقة بدون تعليمات برمجية، مما يجعل الانتقال سلسًا وفعالًا."
                  : "Our ZATCA APIs allow for easy integration with any existing workflow or vendor solution in a no-code manner, making the transition smooth and efficient."
                }
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Implementation 
                icon={Laptop}
                title={language === 'ar' ? "التسجيل الجماعي" : "Bulk Registration"}
                description={language === 'ar'
                  ? "سجل العملاء المتعددين أو الفروع أو الفواتير في وقت واحد للتشغيل والإدارة بكفاءة."
                  : "Register multiple customers, branches, or invoices simultaneously for efficient operation and management."
                }
              />
              <Implementation 
                icon={Tablet}
                title={language === 'ar' ? "وظائف الوسيط" : "Middleware Functionality"}
                description={language === 'ar'
                  ? "تتعامل البرامج الوسيطة المخصصة لدينا مع جميع مواصفات هيئة الزكاة والضريبة والجمارك دون الحاجة إلى إجراء تغييرات على البرنامج الحالي."
                  : "Our custom middleware handles all ZATCA specifications without requiring changes to your existing software."
                }
              />
              <Implementation 
                icon={FileText}
                title={language === 'ar' ? "تحويل الفاتورة التلقائي" : "Automatic Invoice Conversion"}
                description={language === 'ar'
                  ? "حول فواتيرك العادية إلى فواتير إلكترونية متوافقة تمامًا مع هيئة الزكاة والضريبة والجمارك بتوقيعات رقمية تلقائيًا."
                  : "Transform your regular invoices into fully compliant ZATCA e-invoices with digital signatures automatically."
                }
              />
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-16 bg-white">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <h2 className={`text-3xl font-black text-[#000000] text-center mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? "كيف ننشئ فواتير إلكترونية متوافقة" : "How We Generate Compliant E-Invoices"}
            </h2>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <div className={`bg-gray-50 p-6 rounded-lg mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className={`font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "TLV - تهيئة البيانات الذكية" : "TLV - Smart Data Initialization"}
                  </h3>
                  <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "تأكد من أن بيانات الفاتورة منظمة بشكل صحيح مع نظام تنسيق TLV التلقائي الذي يلبي متطلبات هيئة الزكاة والضريبة والجمارك للمرحلة 2."
                      : "Ensure your invoice data is properly structured with our automatic TLV formatting system that meets ZATCA requirements for Phase 2."
                    }
                  </p>
                </div>
                <div className={`bg-gray-50 p-6 rounded-lg mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className={`font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "إنشاء شهادة التوقيع لهيئة الزكاة والضريبة والجمارك" : "ZATCA Signature Certificate Generation"}
                  </h3>
                  <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "يتعامل حلنا تلقائياً مع الشهادات الرقمية، من الإنشاء إلى التطبيق، مما يضمن توقيع كل فاتورة بشكل صحيح."
                      : "Our solution automatically handles digital certificates, from creation to implementation, ensuring each invoice is properly signed."
                    }
                  </p>
                </div>
                <div className={`bg-gray-50 p-6 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className={`font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "تبادل الفواتير الإلكترونية" : "Electronic Invoice Exchange"}
                  </h3>
                  <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "يتم إرسال الفواتير بشكل آمن إلى هيئة الزكاة والضريبة والجمارك وأرشفتها بشكل صحيح وفقاً للمتطلبات التنظيمية."
                      : "Invoices are securely transmitted to ZATCA and properly archived according to regulatory requirements."
                    }
                  </p>
                </div>
              </div>
              <div>
                <div className={`bg-gray-50 p-6 rounded-lg mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className={`font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "الإبلاغ عبر تكامل هيئة الزكاة والضريبة والجمارك" : "Reporting via ZATCA Integration"}
                  </h3>
                  <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "تضمن أنظمة التقارير الآلية تقديم جميع بيانات الفواتير الخاصة بك بشكل صحيح إلى سلطات هيئة الزكاة والضريبة والجمارك مع إيصالات التأكيد."
                      : "Automated reporting systems ensure all your invoice data is properly submitted to ZATCA authorities with confirmation receipts."
                    }
                  </p>
                </div>
                <div className={`bg-gray-50 p-6 rounded-lg mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className={`font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "معايير PDF-A3" : "PDF-A3 Standards"}
                  </h3>
                  <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "يتم إنشاء جميع المستندات وفقاً للمعيار الصارم PDF/A-3 مع XML مضمن كما هو مطلوب في المرحلة 2 من تطبيق هيئة الزكاة والضريبة والجمارك."
                      : "All documents are generated to the strict PDF/A-3 standard with embedded XML as required by Phase 2 of ZATCA implementation."
                    }
                  </p>
                </div>
                <div className={`bg-gray-50 p-6 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className={`font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "التخزين السحابي في المملكة العربية السعودية" : "KSA Cloud-Based Storage"}
                  </h3>
                  <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "أرشيف آمن يخزن جميع فواتيرك الإلكترونية في خوادم سحابية مقرها المملكة العربية السعودية لفترة الاحتفاظ الإلزامية أكثر من 6 سنوات."
                      : "A secure archive stores all your e-invoices in KSA-based cloud servers for the mandatory 6+ years retention period."
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-gray-50">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className={language === 'ar' ? 'text-right' : ''}>
                <h2 className={`text-3xl font-black text-[#000000] mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "فوائد برنامج الفوترة الإلكترونية المعتمد من هيئة الزكاة والضريبة والجمارك" : "Benefits of Odoo ZATCA Approved E-Invoicing Software"}
                </h2>
                <div className="space-y-4">
                  <Feature 
                    icon={Check}
                    title={language === 'ar' ? "تجنب العقوبات" : "Penalty Avoidance"}
                    description={language === 'ar' 
                      ? "ضمان الامتثال الكامل وتجنب عقوبات هيئة الزكاة والضريبة والجمارك المكلفة المتعلقة بلوائح الفوترة الإلكترونية."
                      : "Ensure full compliance and avoid costly ZATCA penalties related to e-invoicing regulations."
                    }
                  />
                  <Feature 
                    icon={Check}
                    title={language === 'ar' ? "توفير الوقت والموارد" : "Time and Resource Saving"}
                    description={language === 'ar'
                      ? "أتمت عملية الفوترة الإلكترونية بالكامل لتوفير وقت الموظفين وتكاليف التشغيل بشكل كبير."
                      : "Automate the entire e-invoicing process to save significant staff time and operating costs."
                    }
                  />
                  <Feature 
                    icon={Check}
                    title={language === 'ar' ? "لا حاجة لمعرفة تقنية" : "No Technical Knowledge Required"}
                    description={language === 'ar'
                      ? "يتعامل حلنا مع جميع التعقيدات التقنية، مما يتيح لك التركيز على عملك الأساسي."
                      : "Our solution handles all technical complexities, allowing you to focus on your core business."
                    }
                  />
                  <Feature 
                    icon={Check}
                    title={language === 'ar' ? "قابل للتوسع لأي حجم أعمال" : "Scalable for Any Business Size"}
                    description={language === 'ar'
                      ? "سواء كنت تولد 10 أو 10,000 فاتورة شهرياً، يتوسع حلنا لتلبية احتياجاتك."
                      : "Whether you generate 10 or 10,000 invoices monthly, our solution scales to meet your needs."
                    }
                  />
                  <Feature 
                    icon={Check}
                    title={language === 'ar' ? "فريق دعم مخصص في المملكة العربية السعودية" : "Dedicated KSA Support Team"}
                    description={language === 'ar'
                      ? "احصل على دعم محلي من فريقنا التقني الموجود في المملكة العربية السعودية مع معرفة عميقة بلوائح هيئة الزكاة والضريبة والجمارك."
                      : "Get local support from our Saudi-based technical team with deep ZATCA regulation knowledge."
                    }
                  />
                </div>
                <div className="mt-8">
                  <Button asChild size="lg" className="rounded-full">
                    <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                      {language === 'ar' ? 'ابدأ اليوم' : 'Get Started Today'}
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className={`bg-white rounded-lg shadow-lg p-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  <img 
                    src={invoicingSoftwareImage} 
                    alt={language === 'ar' ? "الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك على الجوال والكمبيوتر" : "Odoo ZATCA E-Invoicing on mobile and desktop"} 
                    className="rounded-lg mb-6 w-full"
                  />
                  <h3 className={`font-black text-[#000000] text-xl mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "امتثال كامل لهيئة الزكاة والضريبة والجمارك في حل واحد" : "Full ZATCA Compliance in One Solution"}
                  </h3>
                  <ul className="space-y-3">
                    <li className={`flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Check className="text-primary h-5 w-5" />
                      <span className={language === 'ar' ? 'text-right' : ''}>
                        {language === 'ar' ? 'إنشاء رمز QR تلقائي' : 'Automatic QR code generation'}
                      </span>
                    </li>
                    <li className={`flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Check className="text-primary h-5 w-5" />
                      <span className={language === 'ar' ? 'text-right' : ''}>
                        {language === 'ar' ? 'التوقيع الرقمي والتشفير' : 'Digital signature and cryptography'}
                      </span>
                    </li>
                    <li className={`flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Check className="text-primary h-5 w-5" />
                      <span className={language === 'ar' ? 'text-right' : ''}>
                        {language === 'ar' ? 'مستندات PDF-A3 مع XML مضمن' : 'XML embedded PDF-A3 documents'}
                      </span>
                    </li>
                    <li className={`flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Check className="text-primary h-5 w-5" />
                      <span className={language === 'ar' ? 'text-right' : ''}>
                        {language === 'ar' ? 'تقارير هيئة الزكاة والضريبة والجمارك في الوقت الفعلي' : 'Real-time ZATCA reporting'}
                      </span>
                    </li>
                    <li className={`flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <Check className="text-primary h-5 w-5" />
                      <span className={language === 'ar' ? 'text-right' : ''}>
                        {language === 'ar' ? 'تحديثات الامتثال المستمرة' : 'Continuous compliance updates'}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-white">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <h2 className={`text-3xl font-black text-[#000000] text-center mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? "أسئلة شائعة حول الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك" : "Common Questions About ZATCA E-Invoicing"}
            </h2>
            <div className="max-w-4xl mx-auto space-y-6">
              <div className={`bg-gray-50 p-6 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                <h3 className={`font-black text-[#000000] mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "ما هي الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك (فاتورة)؟" : "What is ZATCA e-invoicing (Fatoorah)?"}
                </h3>
                <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك، المعروفة أيضاً باسم فاتورة، هي نظام الفوترة الإلكترونية في المملكة العربية السعودية الذي تفرضه هيئة الزكاة والضريبة والجمارك. يتطلب من الأعمال إنشاء وتخزين ومشاركة الفواتير إلكترونياً وفقاً لمواصفات تقنية محددة."
                    : "ZATCA e-invoicing, also known as Fatoorah, is Saudi Arabia's electronic invoicing system mandated by the Zakat, Tax and Customs Authority. It requires businesses to generate, store and share invoices electronically according to specific technical specifications."
                  }
                </p>
              </div>
              <div className={`bg-gray-50 p-6 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                <h3 className={`font-black text-[#000000] mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "متى يتم تطبيق المرحلة 2 من الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك؟" : "When is Phase 2 of ZATCA e-invoicing being implemented?"}
                </h3>
                <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "بدأت المرحلة 2 من الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك (مرحلة التكامل) في 1 يناير 2023. تتطلب هذه المرحلة ميزات تقنية إضافية مثل الختم التشفيري والتوقيعات الرقمية والمشاركة في الوقت الفعلي للفواتير مع السلطة الضريبية."
                    : "Phase 2 of ZATCA e-invoicing (the integration phase) began implementation on January 1, 2023. This phase requires additional technical features like cryptographic stamping, digital signatures, and real-time sharing of invoices with the tax authority."
                  }
                </p>
              </div>
              <div className={`bg-gray-50 p-6 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                <h3 className={`font-black text-[#000000] mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "هل أحتاج إلى تغيير نظام ERP بالكامل للامتثال لهيئة الزكاة والضريبة والجمارك؟" : "Do I need to change my entire ERP system for ZATCA compliance?"}
                </h3>
                <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "لا، يتكامل حلنا مع نظام ERP الحالي الخاص بك من خلال واجهات برمجة التطبيقات، مما يلغي الحاجة إلى تغيير النظام بالكامل. تتعامل البرمجيات الوسيطة لدينا مع جميع المتطلبات التقنية للامتثال لهيئة الزكاة والضريبة والجمارك بينما يستمر نظامك الحالي في العمل كالمعتاد."
                    : "No, our solution integrates with your existing ERP system through APIs, eliminating the need for a complete system change. Our middleware handles all technical requirements for ZATCA compliance while your current system continues to operate as usual."
                  }
                </p>
              </div>
              <div className={`bg-gray-50 p-6 rounded-lg ${language === 'ar' ? 'text-right' : ''}`}>
                <h3 className={`font-black text-[#000000] mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "ما مدى أمان حل الفوترة الإلكترونية؟" : "How secure is the e-invoicing solution?"}
                </h3>
                <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "يستخدم حلنا التشفير المعياري في الصناعة، والتخزين السحابي الآمن في المملكة العربية السعودية، ويتبع جميع بروتوكولات الأمان لهيئة الزكاة والضريبة والجمارك. بيانات الفواتير الخاصة بك محمية بالتوقيعات الرقمية والختم التشفيري لضمان أقصى قدر من الأمان والمصادقة."
                    : "Our solution employs industry-standard encryption, KSA-based secure cloud storage, and follows all ZATCA security protocols. Your invoice data is protected with digital signatures and cryptographic stamping to ensure maximum security and authenticity."
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-white">
          <div className={`container mx-auto px-4 text-center ${language === 'ar' ? 'rtl' : ''}`}>
            <h2 className={`text-3xl font-black text-white mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? "احصل على الامتثال لهيئة الزكاة والضريبة والجمارك اليوم" : "Get ZATCA Compliant Today"}
            </h2>
            <p className={`text-lg mb-8 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar'
                ? "لا تخاطر بعقوبات عدم الامتثال. يمكن لفريق خبراء هيئة الزكاة والضريبة والجمارك لدينا جعل عملك متوافقاً بالكامل مع الفوترة الإلكترونية بسرعة وكفاءة."
                : "Don't risk penalties for non-compliance. Our team of ZATCA experts can have your business fully e-invoicing compliant quickly and efficiently."
              }
            </p>
            <Button asChild variant="secondary" className="rounded-full" size="lg">
              <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                {language === 'ar' ? 'جدولة استشارة' : 'Schedule a Consultation'}
              </Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
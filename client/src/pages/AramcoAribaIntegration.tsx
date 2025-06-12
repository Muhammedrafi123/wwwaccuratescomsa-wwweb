import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import {
  ShoppingBag,
  Factory,
  BarChart3,
  RefreshCw,
  FileText,
  Users,
  Activity,
  TrendingUp,
  LayoutList,
  Workflow
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function AramcoAribaIntegration() {
  const { language } = useLanguage();
  const capabilities = [
    {
      title: language === 'ar' ? "مزامنة البيانات" : "Data Synchronization",
      description: language === 'ar' 
        ? "تدفق بيانات كتالوج المنتجات والمخزون في الوقت الفعلي بشكل ثنائي الاتجاه من أودو إلى أرامكو أريبا."
        : "Real-time bidirectional product catalog and inventory data flow from Odoo to Aramco Ariba.",
      icon: <RefreshCw className="h-8 w-8 text-primary" />
    },
    {
      title: language === 'ar' ? "التقارير الآلية" : "Automated Reporting",
      description: language === 'ar'
        ? "إنشاء وإرسال تقارير مفصلة إلى إدارة أرامكو تلقائياً."
        : "Automatically generate and send detailed reports to Aramco management.",
      icon: <FileText className="h-8 w-8 text-primary" />
    },
    {
      title: language === 'ar' ? "إدارة الموردين" : "Vendor Management",
      description: language === 'ar'
        ? "إدارة وتحديث بيانات اعتماد وملفات تعريف الموردين مباشرة من خلال أودو."
        : "Manage and update vendor credentials and profiles directly through Odoo.",
      icon: <Users className="h-8 w-8 text-primary" />
    },
    {
      title: language === 'ar' ? "دعم سير العمل المخصص" : "Custom Workflow Support",
      description: language === 'ar'
        ? "سير عمل مخصص للتوافق مع عمليات أرامكو؛ بما في ذلك الموافقات."
        : "Tailored workflows to align with Aramco's processes; including approvals.",
      icon: <Workflow className="h-8 w-8 text-primary" />
    },
    {
      title: language === 'ar' ? "الشفافية المعززة" : "Enhanced Transparency",
      description: language === 'ar'
        ? "توفير رؤية واضحة لبيانات الإنتاج والحالة في دورة المشتريات."
        : "Provide clear visibility into production data, status in procurement cycle.",
      icon: <Activity className="h-8 w-8 text-primary" />
    },
    {
      title: language === 'ar' ? "قابل للتوسع ومستعد للمستقبل" : "Scalable and Future-Ready",
      description: language === 'ar'
        ? "مبني كحل شامل ينمو مع عملك ويدعم المتطلبات الإضافية مع مرور الوقت."
        : "Built as a deep-dive solution that grows with your business supporting additional requirements over time.",
      icon: <TrendingUp className="h-8 w-8 text-primary" />
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "تكامل أرامكو أريبا | تكامل أودو لتخطيط موارد المؤسسات | أكيوريت"
          : "Aramco Ariba Integration | Odoo ERP Integration | Accurate"
        }
        description={language === 'ar'
          ? "قم بتحسين علاقتك كمورد مع أرامكو السعودية من خلال حل تكامل أودو-أريبا المتخصص لدينا. تعزيز التواصل، وأتمتة مزامنة البيانات، وتحسين سير عمل المشتريات."
          : "Streamline your vendor relationship with Saudi Aramco through our specialized Odoo-Ariba integration solution. Enhance communication, automate data synchronization, and improve procurement workflows."
        }
        keywords={language === 'ar'
          ? [
              "تكامل أرامكو أريبا",
              "تكامل أودو مع أرامكو",
              "ربط SAP أريبا بأودو",
              "تكامل بوابة الموردين",
              "إدارة موردي أرامكو السعودية",
              "أتمتة المشتريات",
              "مزامنة بيانات الموردين",
              "حل موردي أرامكو"
            ]
          : [
              "Aramco Ariba integration",
              "Odoo Aramco integration",
              "SAP Ariba Odoo",
              "Supplier portal integration",
              "Saudi Aramco vendor management",
              "Procurement automation",
              "Vendor data synchronization",
              "Aramco supplier solution"
            ]
        }
        ogType="website"
      />

      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className={`flex flex-col md:flex-row md:justify-between md:items-center ${language === 'ar' ? 'md:flex-row-reverse' : ''}`}>
              <div className={`md:w-1/2 mb-10 md:mb-0 ${language === 'ar' ? 'text-right' : ''}`}>
                <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                  {language === 'ar' ? 'شريك أودو الفضي المعتمد' : 'CERTIFIED ODOO SILVER PARTNER'}
                </span>
                <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                  {language === 'ar' ? 'تكامل أرامكو أريبا' : 'Aramco Ariba Integration'}
                </h1>
                <p className={`text-lg mb-6 max-w-xl ${language === 'ar' ? 'mr-0 ml-auto' : ''}`}>
                  {language === 'ar' 
                    ? 'تعزيز علاقتك كمورد مع أرامكو السعودية من خلال حل تكامل أودو-أريبا المتخصص لدينا.'
                    : 'Enhance your vendor relationship with Saudi Aramco through our specialized Odoo-Ariba integration solution.'
                  }
                </p>
              </div>
              <div className={`md:w-1/2 flex ${language === 'ar' ? 'justify-start' : 'justify-center'}`}>
                <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20 max-w-md">
                  <h3 className={`text-xl font-bold mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'تبسيط عملية المشتريات الخاصة بك' : 'Streamline Your Procurement Process'}
                  </h3>
                  <p className={`mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'يساعد حل تكامل أودو-أريبا الخاص بنا الموردين والمصنعين على الاتصال بسلاسة بنظام المشتريات في أرامكو. قم بأتمتة تبادل البيانات، وتحسين الاتصال، والحفاظ على التحديثات في الوقت الفعلي مع خدمات التكامل المتخصصة لدينا.'
                      : 'Our Odoo-Ariba integration solution helps vendors and manufacturers seamlessly connect with Aramco\'s procurement system. Automate data exchange, improve communication, and maintain real-time updates with our specialized integration services.'
                    }
                  </p>
                  <Button asChild size="lg" className="w-full rounded-full bg-white text-primary hover:bg-gray-100">
                    <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                      {language === 'ar' ? 'ابدأ اليوم' : 'Get Started Today'}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className={`max-w-4xl mx-auto ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] text-center mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? "تكامل أرامكو أريبا: حل المشتريات الرقمي"
                  : "Aramco Ariba Integration: A Digital Procurement Solution"
                }
              </h2>
              <p className={`text-lg text-gray-700 mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "أرامكو أريبا، مدعوم بـ SAP أريبا، هو بوابة شاملة لإدارة الموردين تستخدمها أرامكو لتبسيط العمليات المتعلقة بالموردين. يمكن الموردين والمصنعين والشركات الأخرى من الاتصال بأرامكو من خلال منصة واحدة. تضمن هذه البوابة التواصل والتعاون السلس من خلال السماح لأصحاب المصلحة بالوصول إلى البيانات الحيوية في الوقت الفعلي."
                  : "Aramco Ariba, powered by SAP Ariba, is a comprehensive vendor management portal utilized by Aramco to streamline vendor-related operations. It enables vendors, manufacturers, and other businesses to connect with Aramco through a single platform. This portal ensures seamless communication and collaboration by allowing stakeholders to access critical data in real-time."
                }
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                <div className={`bg-gray-50 p-6 rounded-lg ${language === 'ar' ? 'text-center' : 'text-center'}`}>
                  <div className="bg-primary/10 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                    <ShoppingBag className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className={`font-black text-lg mb-2 text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "بيانات اعتماد وملفات تعريف الموردين" : "Vendor credentials and profiles"}
                  </h3>
                </div>
                
                <div className={`bg-gray-50 p-6 rounded-lg ${language === 'ar' ? 'text-center' : 'text-center'}`}>
                  <div className="bg-primary/10 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                    <LayoutList className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className={`font-black text-lg mb-2 text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "توفر المنتجات والجداول الزمنية" : "Product availability and schedules"}
                  </h3>
                </div>
                
                <div className={`bg-gray-50 p-6 rounded-lg ${language === 'ar' ? 'text-center' : 'text-center'}`}>
                  <div className="bg-primary/10 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                    <BarChart3 className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className={`font-black text-lg mb-2 text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "حالة الإنتاج، بما في ذلك العناصر تحت فحوصات الجودة وإجراءات التفتيش" : "Production status, including items under quality checks and inspection procedure"}
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stakeholders Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className={`max-w-4xl mx-auto ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] text-center mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? "أصحاب المصلحة الأساسيون في أرامكو-أريبا"
                  : "Primary Stakeholders in the Aramco-Ariba"
                }
              </h2>
              <p className={`text-lg text-gray-700 mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "أرامكو أريبا يسهل التفاعل بين عدة أصحاب مصلحة رئيسيين، مما يضمن التواصل السلس والعمليات المبسطة عبر سلسلة التوريد. يشمل هؤلاء أصحاب المصلحة:"
                  : "Aramco Ariba facilitates interactions among several key stakeholders, ensuring seamless communication and streamlined processes across the supply chain. These stakeholders include:"
                }
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                <div className="bg-white p-8 rounded-lg shadow-sm">
                  <h3 className={`text-xl font-black text-primary mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "١. الموردون" : "1. Vendors"}
                  </h3>
                  <div className={`flex gap-6 items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <div className="flex-1">
                      <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar'
                          ? "يلعب الموردون دوراً حاسماً في نظام أرامكو-أريبا من خلال توفير المنتجات والخدمات الأساسية. من خلال البوابة، يمكن للموردين الوصول إلى تفاصيل المشتريات، بما في ذلك التسعير وجداول التسليم وتوفر المخزون."
                          : "Vendors play a crucial role in the Aramco-Ariba ecosystem by providing essential products and services. Through the portal, vendors can access procurement details, including pricing, delivery schedules, and inventory availability."
                        }
                      </p>
                    </div>
                    <div className="w-40 h-40 bg-gray-100 rounded-lg flex items-center justify-center">
                      <ShoppingBag className="h-16 w-16 text-primary/30" />
                    </div>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-lg shadow-sm">
                  <h3 className={`text-xl font-black text-primary mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "٢. المصنعون ووحدات الإنتاج" : "2. Manufacturers and Production Units"}
                  </h3>
                  <div className={`flex gap-6 items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <div className="flex-1">
                      <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar'
                          ? "المصنعون ووحدات الإنتاج توفر تحديثات حيوية بشأن عملية التصنيع والحالة الحالية للبضائع المنتجة. من خلال نظام أرامكو أريبا، يمكن لهؤلاء المصنعين مشاركة المعلومات في الوقت الفعلي حول تقدم الإنتاج ومراقبة الجودة وأوقات التسليم المقدرة."
                          : "Manufacturers and production units provide critical updates regarding the manufacturing process and the current status of goods being produced. Through the Aramco Ariba system, these manufacturers can share real-time information about production progress, quality control, and estimated lead times."
                        }
                      </p>
                    </div>
                    <div className="w-40 h-40 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Factory className="h-16 w-16 text-primary/30" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Odoo Integration Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className={`max-w-4xl mx-auto ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] text-center mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "تكامل أودو مع أرامكو-أريبا" : "Odoo Integration with Aramco-Ariba"}
              </h2>
              <p className={`text-lg text-gray-700 mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "نحن متخصصون في تقديم خدمات تكامل أودو المخصصة لتعزيز وظائف أرامكو-أريبا. وحدة أودو المخصصة لدينا تلتقط وتزامن البيانات الأساسية المشتركة بواسطة أرامكو-أريبا، مما يضمن نقل البيانات بكفاءة ودقة بين أنظمتك والبوابة. يبسط هذا التكامل سير عمل المشتريات من خلال أتمتة تبادل البيانات، مثل أوامر الشراء والفواتير وجداول التسليم. من خلال الاستفادة من حل التكامل لدينا، يمكنك تعظيم فوائد المشاركة في عملية المشتريات في أرامكو دون عبء الإدخال اليدوي للبيانات، مما يضمن إدارة مثلى للمخزون والحفاظ على التحديثات في الوقت الفعلي والسيطرة على عمليات المشتريات."
                  : "We specialize in providing tailored Odoo integration services to enhance the functionality of Aramco-Ariba. Our custom Odoo module captures and synchronizes essential data shared by Aramco-Ariba, ensuring efficient and accurate data transfer between your systems and the portal. This integration streamlines procurement workflows by automating data exchange, such as purchase orders, invoices, and delivery schedules. By leveraging our integration solution, you can maximize the benefits of participation in Aramco's procurement process without the overhead of manual data entry, ensuring optimal inventory management and maintaining real-time updates and control over procurement operations."
                }
              </p>

              <h2 id="capabilities" className={`text-3xl font-black text-[#000000] text-center mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? "قدرات التكامل لدينا" : "Capabilities of Our Integration"}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {capabilities.map((capability, index) => (
                  <div key={index} className={`flex gap-6 items-start bg-gray-50 p-6 rounded-lg ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <div className="bg-primary/10 p-3 rounded-full">
                      {capability.icon}
                    </div>
                    <div className={language === 'ar' ? 'text-right' : ''}>
                      <h3 className={`font-black text-xl mb-2 text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>{capability.title}</h3>
                      <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>{capability.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-white">
          <div className={`container mx-auto px-4 text-center ${language === 'ar' ? 'rtl' : ''}`}>
            <h2 className={`text-3xl font-black mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? "جاهز لتحسين تكامل أرامكو-أريبا الخاص بك؟" : "Ready to Optimize Your Aramco-Ariba Integration?"}
            </h2>
            <p className={`text-lg mb-8 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar'
                ? "عزز علاقتك كمورد مع أرامكو السعودية من خلال تكامل أودو-أريبا المتخصص لدينا. بسط التواصل، أتمت مزامنة البيانات، وحسن سير عمل المشتريات."
                : "Enhance your vendor relationship with Saudi Aramco through our specialized Odoo-Ariba integration. Streamline communication, automate data synchronization, and improve procurement workflows."
              }
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild variant="secondary" className="rounded-full" size="lg">
                <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                  {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                </Link>
              </Button>
              <Button variant="outline" asChild className="rounded-full bg-transparent border-white text-white hover:bg-white/10" size="lg">
                <Link href={language === 'ar' ? '/ar/services' : '/solutions'}>
                  {language === 'ar' ? 'استكشف الحلول الأخرى' : 'Explore Other Solutions'}
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
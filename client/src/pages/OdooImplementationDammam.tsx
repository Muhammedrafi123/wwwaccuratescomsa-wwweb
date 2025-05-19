import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  Ship,
  Store,
  Truck,
  ShieldCheck,
  Trophy,
  Users,
  Calendar,
  Blocks,
  ChevronDown,
  Warehouse,
  Clipboard,
  BarChart,
  LucideIcon,
  FileText
} from "lucide-react";
import { TranslatedText } from "@/components/shared/TranslationComponents";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { useLanguage } from "@/contexts/LanguageContext";

export default function OdooImplementationDammam() {
  const { language } = useLanguage();
  const implementationPhases = [
    {
      title: "Logistics-Focused Assessment",
      description: "Our specialists analyze your operations with special attention to Dammam's role as a logistics and trade hub.",
      steps: [
        "Supply chain and logistics workflow mapping",
        "Import/export process analysis",
        "Transportation and warehousing operations assessment"
      ]
    },
    {
      title: "Logistics Solution Design",
      description: "We architect an Odoo solution optimized for logistics, distribution, and trade operations in Dammam.",
      steps: [
        "Logistics module configuration planning",
        "Customs and international trade feature design",
        "Warehouse and inventory management architecture"
      ]
    },
    {
      title: "Trade-Optimized Implementation",
      description: "Our expert team implements Odoo with special focus on the needs of logistics and trading businesses.",
      steps: [
        "Port and customs process integration",
        "Distribution center and warehouse workflow configuration",
        "Cross-border trade and logistics setup"
      ]
    },
    {
      title: "Logistics Workforce Enablement",
      description: "We provide specialized training for logistics, warehouse, and trading operations personnel.",
      steps: [
        "Role-specific training for logistics teams",
        "Warehouse and inventory management instruction",
        "Trade documentation and customs process training"
      ]
    }
  ];

  const benefitsData = [
    {
      title: "Logistics Excellence",
      description: "Specialized configurations for logistics providers leveraging Dammam's strategic position as Eastern Province's gateway.",
      icon: Truck
    },
    {
      title: "Port Operations Optimization",
      description: "Tailored solutions for businesses connected to King Abdulaziz Port operations and maritime services.",
      icon: Ship
    },
    {
      title: "Warehouse Management",
      description: "Advanced implementations for distribution centers and warehousing operations in Dammam's logistics zones.",
      icon: Warehouse
    },
    {
      title: "Trade Documentation",
      description: "Streamlined solutions for international trade documentation and customs compliance for Dammam businesses.",
      icon: FileText
    }
  ];

  const implementationProcessSteps = [
    {
      number: "01",
      title: "Logistics Consultation",
      description: "We meet with your logistics and operations team to understand your specific needs in Dammam."
    },
    {
      number: "02",
      title: "Supply Chain Analysis",
      description: "Our experts map your supply chain processes, identifying optimization opportunities specific to Dammam."
    },
    {
      number: "03",
      title: "Logistics Solution Design",
      description: "We architect an Odoo solution optimized for your logistics and distribution operations."
    },
    {
      number: "04",
      title: "Trade Process Configuration",
      description: "Our team configures Odoo to support international trade processes common in Dammam's business environment."
    },
    {
      number: "05",
      title: "Logistics Systems Integration",
      description: "We integrate Odoo with your existing logistics systems, including TMS, WMS, and customs platforms."
    },
    {
      number: "06",
      title: "Operations Team Training",
      description: "Your logistics and warehouse teams receive specialized instruction in their operational areas."
    },
    {
      number: "07",
      title: "Phased Logistics Rollout",
      description: "We implement a carefully sequenced transition that ensures business continuity during implementation."
    },
    {
      number: "08",
      title: "Supply Chain Optimization",
      description: "Our team provides ongoing support to continuously enhance your logistics operations."
    }
  ];

  const caseStudies = [
    {
      company: "Dammam International Logistics",
      industry: "Freight Forwarding",
      challenge: "Complex coordination of multi-modal shipments through King Abdulaziz Port with extensive documentation requirements",
      solution: "Implemented Odoo with customized logistics tracking, customs documentation management, and client portal",
      results: "Reduced shipment processing time by 38%, improved customs clearance speed, enhanced customer visibility into shipments"
    },
    {
      company: "Eastern Distribution Center",
      industry: "Warehousing & Distribution",
      challenge: "Management of high-volume inventory across multiple temperature zones with time-sensitive order fulfillment",
      solution: "Deployed Odoo Inventory with advanced warehousing, zone management, and distribution route optimization",
      results: "Increased inventory accuracy to 99.2%, reduced order fulfillment time by 45%, optimized delivery routing"
    }
  ];

  const faqs = [
    {
      question: "How do your Odoo implementations address the unique needs of logistics companies in Dammam?",
      answer: "Our implementation approach for Dammam logistics companies begins with a thorough analysis of your specific logistics operations, whether you're focused on port services, freight forwarding, warehousing, or distribution. We've developed specialized Odoo configurations for the logistics sector in Dammam that incorporate features like multi-modal shipment tracking, port operation management, customs documentation, and international trade compliance. For businesses operating around King Abdulaziz Port, we implement port-specific workflows including vessel scheduling, container tracking, and port documentation. Our logistics implementations include mobile access features essential for drivers, warehouse staff, and field personnel. We configure specialized reporting to track key logistics KPIs like on-time delivery, warehouse utilization, and customs clearance times. Throughout implementation, we work closely with your operations team to ensure the system supports both routine logistics operations and exceptional situations common in international trade and distribution."
    },
    {
      question: "Can your Odoo implementation handle the complex customs requirements for businesses operating through Dammam port?",
      answer: "Yes, our Odoo implementations for businesses operating through Dammam port are specifically designed to handle the complex customs requirements these operations face. We configure comprehensive customs documentation management, with templates for common customs forms and automated validation to prevent errors. For import/export businesses, we implement specialized workflows that manage the full customs clearance process, from pre-arrival documentation to final clearance, with appropriate status tracking at each stage. Our system includes tariff code management with validation features to ensure accurate classification. We implement interfaces with customs broker systems where appropriate to streamline information exchange. Our reporting capabilities include customs performance metrics and compliance documentation. Throughout implementation, we work closely with your customs compliance team to ensure all requirements specific to Dammam port operations are properly addressed, including any special handling for restricted goods, preferential trade agreements, or specific documentation requirements for different cargo types."
    },
    {
      question: "How do you approach implementing Odoo for warehousing and distribution businesses in Dammam?",
      answer: "For warehousing and distribution businesses in Dammam, our implementation approach focuses on optimizing inventory management, space utilization, and operational efficiency. We begin with warehouse layout mapping that configures Odoo to reflect your physical warehouse structure, including zones, aisles, and storage locations. For distribution centers, we implement advanced putaway and picking strategies optimized for your specific inventory and order profiles. Our system includes configuration for specialized storage requirements common in Dammam warehouses, such as temperature-controlled zones, hazardous materials areas, and high-value secure storage. We implement inventory management with appropriate handling for different inventory ownership models, including client-owned inventory, consignment stock, and bonded warehouse scenarios. For distribution operations, we configure route planning and optimization, delivery scheduling, and last-mile tracking. Throughout implementation, we work with your warehouse leadership to develop appropriate KPIs and reporting to drive continuous improvement in warehouse performance."
    },
    {
      question: "Can you integrate Odoo with transportation management systems and other logistics platforms?",
      answer: "Absolutely. We have extensive experience integrating Odoo with the specialized systems commonly used in Dammam's logistics sector. This includes transportation management systems (TMS), warehouse management systems (WMS), customs declaration platforms, shipping line booking systems, and fleet management solutions. Our integration approach prioritizes real-time information flow, with appropriate validation to maintain data integrity across systems. For transportation systems, we implement bidirectional integration that allows trip creation and tracking in either system with synchronization. For customs platforms, we develop secure interfaces that support electronic submission of declarations and retrieval of clearance status. We have expertise with logistics-specific electronic data interchange (EDI) formats common in international trade. Throughout the integration process, we work closely with both your IT team and operations specialists to ensure the integrations support efficient workflows without creating system boundaries that disrupt operations, supporting Dammam's position as a strategic logistics hub for the Eastern Province."
    },
    {
      question: "How do you provide training for logistics and warehouse teams during implementation?",
      answer: "Our training approach for logistics and warehouse teams in Dammam is specifically designed to address the operational realities of these environments. We structure training programs around operational roles, with specialized content for warehouse staff, drivers, customs specialists, customer service teams, and management. Our training is highly practical, focused on daily operational tasks with hands-on exercises using scenarios specific to your business. For warehouse operations, we conduct training within the warehouse environment whenever possible, connecting system functions to physical processes. For distribution teams, we provide focused mobile application training that can be delivered in short sessions compatible with routing schedules. We develop comprehensive reference materials including quick guides for common tasks, searchable knowledge bases, and process-based documentation. Throughout implementation, we work with your operations leadership to develop internal system experts who can provide ongoing support and training for new team members, creating a sustainable knowledge base within your organization that reduces dependency on external support over time."
    }
  ];

  const locations = [
    { name: "Nairyah", href: "/odoo-implementation-in-nairyah" },
    { name: "Al Ahsa", href: "/odoo-implementation-in-al-ahsa" },
    { name: "Jubail", href: "/odoo-implementation-in-jubail" },
    { name: "Dharan", href: "/odoo-implementation-in-dharan" }
  ];

  const Benefit = ({ title, description, icon: Icon }: { title: string; description: string; icon: LucideIcon }) => (
    <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
      <div className="w-14 h-14 mb-4 bg-primary/10 rounded-full flex items-center justify-center">
        <Icon className="h-7 w-7 text-primary" />
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "تطبيق أودو في الدمام | حلول اللوجستيات والتجارة | أكيوريت"
          : "Odoo Implementation in Dammam | Logistics & Trade Solutions | Accurate"
        }
        description={language === 'ar'
          ? "خدمات تطبيق تخطيط موارد المؤسسات أودو المتخصصة لشركات اللوجستيات والتجارة في الدمام. تعمل حلولنا على تحسين العمليات لوكلاء الشحن والتخزين والتوزيع وشركات الاستيراد/التصدير في البوابة الشرقية للمملكة العربية السعودية."
          : "Specialized Odoo ERP implementation services for Dammam's logistics and trading businesses. Our solutions optimize operations for freight forwarders, warehousing, distribution, and import/export companies in Saudi Arabia's Eastern gateway."
        }
        keywords={language === 'ar'
          ? [
              "تطبيق أودو الدمام",
              "حلول تخطيط موارد المؤسسات اللوجستية",
              "برمجيات عمليات الموانئ",
              "نظام إدارة المستودعات",
              "تخطيط موارد المؤسسات للاستيراد والتصدير",
              "نظام الوثائق الجمركية",
              "برمجيات مركز التوزيع",
              "تخطيط موارد المؤسسات اللوجستية بالمنطقة الشرقية"
            ]
          : [
              "Odoo implementation Dammam",
              "Logistics ERP solutions",
              "Port operations software",
              "Warehousing management system",
              "Import export ERP",
              "Customs documentation system",
              "Distribution center software",
              "Eastern Province logistics ERP"
            ]
        }
        ogType="website"
      />

      <main className="overflow-hidden">
        {/* Breadcrumb Navigation */}
        <div className="bg-gray-50 py-4">
          <div className="container mx-auto">
            <Breadcrumbs 
              items={[
                { 
                  name: <TranslatedText en="Solutions" ar="الحلول" />, 
                  href: "/solutions" 
                },
                { 
                  name: <TranslatedText en="Odoo Implementation" ar="تطبيق أودو" />, 
                  href: "/implementations" 
                },
                { 
                  name: <TranslatedText en="Dammam" ar="الدمام" />, 
                  href: "/odoo-implementation-in-dammam" 
                }
              ]} 
            />
          </div>
        </div>
        
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className="absolute top-0 right-0 -z-10 opacity-20">
            <BlobShape className="w-96 h-96 text-primary" />
          </div>
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-black text-[#000000] mb-6">
                {language === 'ar' 
                  ? "تطبيق أودو في الدمام"
                  : "Odoo Implementation in Dammam"
                }
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                {language === 'ar'
                  ? "خدمات تطبيق تخطيط موارد المؤسسات أودو المتخصصة والمصممة لشركات اللوجستيات والتجارة في الدمام. تعمل حلولنا على تحسين العمليات لوكلاء الشحن ومزودي خدمات التخزين ومراكز التوزيع وشركات الاستيراد/التصدير مستفيدة من موقع الدمام كبوابة شرقية للمملكة العربية السعودية."
                  : "Specialized Odoo ERP implementation services tailored for Dammam's logistics and trading businesses. Our solutions optimize operations for freight forwarders, warehousing providers, distribution centers, and import/export companies leveraging Dammam's position as the Eastern gateway of Saudi Arabia."
                }
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild className="rounded-full" size="lg">
                  <Link href={language === 'ar' ? "/ar/contact" : "/contact"}>
                    {language === 'ar' ? "جدولة استشارة" : "Schedule a Consultation"}
                  </Link>
                </Button>
                <Button variant="outline" asChild className="rounded-full" size="lg">
                  <Link href={language === 'ar' ? "/ar/implementations" : "/implementations"}>
                    {language === 'ar' ? "استكشاف تطبيقاتنا" : "Explore Our Implementations"}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Benefits of Our Dammam Implementation Services</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Our implementations are specifically tailored to address the unique needs of logistics and trading businesses in Dammam.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefitsData.map((benefit, index) => (
                <Benefit
                  key={index}
                  title={benefit.title}
                  description={benefit.description}
                  icon={benefit.icon}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Implementation Process Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Our Logistics-Focused Implementation Process</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                A systematic approach to implementing Odoo ERP for logistics and trading businesses in Dammam, designed to optimize supply chain operations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {implementationProcessSteps.slice(0, 4).map((step) => (
                <div key={step.number} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
                  <div className="text-3xl font-black text-primary mb-4">{step.number}</div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
              {implementationProcessSteps.slice(4).map((step) => (
                <div key={step.number} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
                  <div className="text-3xl font-black text-primary mb-4">{step.number}</div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Implementation Phases Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Implementation Phases</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Our structured implementation methodology ensures a successful Odoo deployment for your logistics or trading business in Dammam.
              </p>
            </div>

            <div className="space-y-10">
              {implementationPhases.map((phase, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-8 relative border border-gray-100">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="bg-primary text-white w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-lg">
                      {index + 1}
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-2xl font-bold mb-4">{phase.title}</h3>
                      <p className="text-gray-700 mb-6">{phase.description}</p>
                      <ul className="space-y-3">
                        {phase.steps.map((step, stepIndex) => (
                          <li key={stepIndex} className="flex items-start">
                            <CheckCircle2 className="h-6 w-6 text-primary mr-2 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Success Stories in Dammam</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Real results from our Odoo implementations for logistics and trading businesses in Dammam.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {caseStudies.map((study, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-8 border border-gray-100">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-primary/10 rounded-full p-2">
                      <Building2 className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-bold text-xl">{study.company}</h3>
                  </div>
                  <div className="mb-4">
                    <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded">
                      {study.industry}
                    </span>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-md font-semibold mb-2">Challenge:</h4>
                      <p className="text-gray-600">{study.challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold mb-2">Solution:</h4>
                      <p className="text-gray-600">{study.solution}</p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold mb-2">Results:</h4>
                      <p className="text-gray-600">{study.results}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Why Choose Us for Your Dammam Implementation</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                We bring specialized logistics expertise and experience to every implementation project in Dammam.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">25+</div>
                <p className="text-gray-700">Logistics Implementations</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">15+</div>
                <p className="text-gray-700">Customs & Trade Experts</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">30+</div>
                <p className="text-gray-700">Warehouse Systems</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">10+</div>
                <p className="text-gray-700">Years in Logistics Solutions</p>
              </div>
            </div>
          </div>
        </section>

        {/* Other Implementations Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Our Implementation Services Throughout Saudi Arabia</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Beyond Dammam, we provide expert Odoo implementation services across the Kingdom
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {locations.map((location, index) => (
                <Button key={index} variant="outline" asChild className="border-primary/20 hover:bg-primary/5">
                  <Link href={location.href}>
                    Odoo Implementation in {location.name}
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Frequently Asked Questions</h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                Common questions about our logistics-focused Odoo implementation services in Dammam
              </p>
            </div>
            
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                  <details className="group">
                    <summary className="flex items-center justify-between gap-4 p-6 bg-gray-50 cursor-pointer">
                      <h3 className="font-semibold text-xl">{faq.question}</h3>
                      <span className="transition-transform duration-300 group-open:rotate-180">
                        <ChevronDown className="h-6 w-6 text-primary" />
                      </span>
                    </summary>
                    <div className="p-6 bg-white">
                      <p className="text-gray-600">{faq.answer}</p>
                    </div>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-black mb-4">Ready to Transform Your Dammam Logistics Business with Odoo?</h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              Contact our logistics implementation specialists today to discuss how we can optimize your supply chain operations with a tailored Odoo ERP solution designed for Dammam's trading environment.
            </p>
            <Button asChild variant="secondary" className="rounded-full" size="lg">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
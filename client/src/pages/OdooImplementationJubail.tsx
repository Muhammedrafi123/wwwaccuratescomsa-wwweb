import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  Factory,
  Beaker,
  ShieldCheck,
  Shield,
  Users,
  Calendar,
  Blocks,
  ChevronDown,
  HardHat,
  Atom,
  Flame,
  LucideIcon,
  Wrench
} from "lucide-react";
import { TranslatedText } from "@/components/shared/TranslationComponents";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { useLanguage } from "@/contexts/LanguageContext";

export default function OdooImplementationJubail() {
  const { language } = useLanguage();
  const implementationPhases = [
    {
      title: "Industrial Assessment & Planning",
      description: "Our specialists conduct a thorough analysis of your industrial operations in Jubail's specialized environment.",
      steps: [
        "Industrial process analysis aligned with Royal Commission standards",
        "Compliance requirement mapping for petrochemical and manufacturing sectors",
        "High-safety environment operational assessment"
      ]
    },
    {
      title: "Industrial Solution Architecture",
      description: "We design an Odoo solution specifically for Jubail Industrial City's operational demands.",
      steps: [
        "High-reliability system architecture for critical industrial processes",
        "Safety and compliance framework integration",
        "Industry-specific module selection and configuration planning"
      ]
    },
    {
      title: "Safety-First Implementation",
      description: "Our industrial experts deploy Odoo with Jubail's stringent safety and quality requirements as priorities.",
      steps: [
        "Phased implementation minimizing industrial process disruption",
        "Compliance validation at each implementation milestone",
        "Safety-critical process verification and documentation"
      ]
    },
    {
      title: "Industrial Operation Training",
      description: "We deliver specialized training for your Jubail industrial workforce.",
      steps: [
        "Role-specific training for industrial operations personnel",
        "Safety and compliance procedure documentation",
        "Shift-compatible training schedule accommodating 24/7 operations"
      ]
    }
  ];

  const benefitsData = [
    {
      title: "Industrial Compliance Assurance",
      description: "Implementation aligned with Royal Commission for Jubail regulations and international industrial standards.",
      icon: Shield
    },
    {
      title: "Petrochemical Process Optimization",
      description: "Specialized configurations for petrochemical production, quality control, and distribution operations.",
      icon: Flame
    },
    {
      title: "Industrial Safety Integration",
      description: "Safety management systems fully integrated with operational processes for high-risk environments.",
      icon: HardHat
    },
    {
      title: "Industrial Maintenance Excellence",
      description: "Advanced maintenance management for complex industrial equipment and facilities in Jubail.",
      icon: Wrench
    }
  ];

  const implementationProcessSteps = [
    {
      number: "01",
      title: "Industrial Consultation",
      description: "We meet with your operational team to understand your specific industrial processes in Jubail."
    },
    {
      number: "02",
      title: "Compliance Assessment",
      description: "Our experts map current operations against Royal Commission and industry regulatory requirements."
    },
    {
      number: "03",
      title: "Industrial Solution Design",
      description: "We architect an Odoo solution specifically for your Jubail industrial operations and compliance needs."
    },
    {
      number: "04",
      title: "Safety-Critical Configuration",
      description: "Our team configures Odoo with safety and compliance as foundational elements for all processes."
    },
    {
      number: "05",
      title: "Industrial Systems Integration",
      description: "We integrate Odoo with your existing industrial control systems, laboratory information systems, and more."
    },
    {
      number: "06",
      title: "Operational Team Training",
      description: "Your industrial workforce receives specialized training aligned with operational roles and shifts."
    },
    {
      number: "07",
      title: "Controlled Go-Live",
      description: "We implement a carefully managed transition to ensure continuous industrial operations."
    },
    {
      number: "08",
      title: "Operational Excellence Support",
      description: "Our team provides ongoing optimization to maximize safety, compliance, and efficiency."
    }
  ];

  const caseStudies = [
    {
      company: "Jubail Petrochemical Manufacturers",
      industry: "Petrochemicals",
      challenge: "Complex compliance documentation requirements across multiple production units with high-safety concerns",
      solution: "Implemented Odoo Manufacturing with integrated compliance management, automated safety protocols, and regulatory reporting",
      results: "Reduced compliance documentation time by 68%, eliminated safety procedure documentation errors, improved audit readiness"
    },
    {
      company: "Royal Industrial Services",
      industry: "Industrial Maintenance",
      challenge: "Coordination of specialized maintenance crews across multiple industrial facilities with strict permit requirements",
      solution: "Deployed Odoo Field Service with integrated permit-to-work, safety qualification tracking, and equipment certification management",
      results: "Reduced maintenance scheduling time by 47%, improved technician utilization by 32%, eliminated permit compliance issues"
    }
  ];

  const faqs = [
    {
      question: "How does your Odoo implementation approach address the stringent safety requirements in Jubail Industrial City?",
      answer: "Our implementation approach for Jubail Industrial City prioritizes safety as a fundamental element rather than an add-on feature. We begin with a comprehensive safety-first assessment that maps all critical safety processes in your operation. Our implementation team includes safety management specialists with experience in the petrochemical and industrial sectors specific to Jubail. We configure Odoo with integrated safety management features including permit-to-work systems, safety procedure documentation, incident reporting and investigation workflows, and safety compliance dashboards. For high-risk operations common in Jubail, we implement verification steps and approval workflows that ensure proper safety protocols are followed. Our approach includes safety culture elements that encourage reporting and continuous improvement, with specialized mobile access for field personnel to access safety information. Throughout implementation, we conduct safety-focused testing scenarios to verify that all critical safety processes function as required in real-world conditions."
    },
    {
      question: "Can your Odoo implementation handle the complex compliance requirements for petrochemical companies in Jubail?",
      answer: "Yes, our Odoo implementations for Jubail's petrochemical sector are specifically designed to address the multi-layered compliance requirements these operations face. We configure comprehensive compliance management systems that address Royal Commission for Jubail Industrial regulations, Ministry of Energy requirements, international standards like ISO 9001, ISO 14001, and ISO 45001, and company-specific policies. Our system implements automated compliance tracking that monitors hundreds of compliance obligations with scheduled verification tasks and documentation requirements. For petrochemical-specific needs, we configure specialized modules for handling material safety data, emissions tracking, waste management documentation, and production quality parameters. Our reporting systems generate regulatory submissions in required formats, with audit trails for all compliance-related activities. Throughout implementation, we work closely with your compliance team to ensure all requirements are properly mapped and addressed, with regular compliance validation testing as part of our implementation methodology."
    },
    {
      question: "How do you integrate Odoo with industrial control systems and specialized equipment in Jubail facilities?",
      answer: "Our integration approach for Jubail's industrial facilities is built on extensive experience connecting Odoo with the specialized industrial systems common in petrochemical and manufacturing environments. We implement secure, reliable integrations with distributed control systems (DCS), SCADA systems, laboratory information management systems (LIMS), and specialized equipment with proprietary interfaces. Our integration architecture employs industrial standards like OPC UA where applicable, with proper security measures for operational technology connections. For critical production data, we implement bidirectional near-real-time synchronization with appropriate validation to maintain data integrity between systems. Our approach includes designing appropriate operational boundaries between systems, ensuring each system maintains authority over its primary domain while sharing necessary information. Throughout the integration process, we work closely with both your IT and OT teams, respecting the different requirements and protocols of both domains, and ensuring that integrations meet the stringent reliability requirements of industrial operations in Jubail."
    },
    {
      question: "How do you handle training for shift workers in 24/7 industrial operations?",
      answer: "For Jubail's 24/7 industrial operations, we've developed a specialized training approach that accommodates continuous shift operations without disrupting production. We structure training programs around your shift patterns, providing identical training across all shifts to ensure consistency. Our training is modular and role-based, allowing focused sessions tailored to specific operational responsibilities. We develop comprehensive training materials available both online and offline that shift workers can access on their own schedule, complemented by scheduled hands-on sessions. For critical operations, we implement training environments that simulate actual workflows without affecting production systems. We also train shift supervisors as system champions who can provide ongoing support within their teams. Throughout implementation, we coordinate closely with operations management to design a training schedule that ensures comprehensive coverage while respecting the operational demands of continuous production environments common in Jubail Industrial City."
    },
    {
      question: "What specific features do you implement for maintenance management in Jubail's industrial facilities?",
      answer: "For Jubail's industrial facilities, we implement comprehensive maintenance management capabilities tailored to the complex equipment and critical operational requirements in these environments. Our implementations include preventive maintenance scheduling aligned with equipment criticality and operational windows, with integration to spare parts inventory management optimized for industrial equipment. We configure specialized workflows for managing permit-to-work requirements essential in high-risk environments, including isolation procedures, confined space entries, and hot work permits. For specialized technical teams, we implement mobile access that provides critical information and documentation in the field. Our system incorporates reliability-centered maintenance principles, with failure mode tracking and analysis capabilities. We also implement integration with condition monitoring systems where available, enabling predictive maintenance approaches. Throughout implementation, we work closely with maintenance leadership to ensure the system supports both planned maintenance excellence and efficient response to unplanned maintenance needs, with appropriate KPIs and reporting to drive continuous improvement in maintenance effectiveness essential for industrial operations in Jubail."
    }
  ];

  const locations = [
    { name: "Nairyah", href: "/odoo-implementation-in-nairyah" },
    { name: "Al Ahsa", href: "/odoo-implementation-in-al-ahsa" },
    { name: "Dharan", href: "/odoo-implementation-in-dharan" },
    { name: "Dammam", href: "/odoo-implementation-in-dammam" }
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
          ? "تطبيق أودو في الجبيل | حلول تخطيط موارد المؤسسات الصناعية | أكيوريت"
          : "Odoo Implementation in Jubail | Industrial ERP Solutions | Accurate"
        }
        description={language === 'ar'
          ? "خدمات تطبيق تخطيط موارد المؤسسات أودو ذات القوة الصناعية لمدينة الجبيل الصناعية. تلبي حلولنا المتخصصة الاحتياجات الفريدة لعمليات البتروكيماويات والتصنيع والخدمات الصناعية."
          : "Industrial-strength Odoo ERP implementation services for Jubail Industrial City. Our specialized solutions address the unique needs of petrochemical, manufacturing, and industrial service operations."
        }
        keywords={language === 'ar'
          ? [
              "تطبيق أودو الجبيل",
              "تخطيط موارد المؤسسات للمدينة الصناعية",
              "حلول تخطيط موارد المؤسسات للبتروكيماويات",
              "برمجيات التصنيع الجبيل",
              "تخطيط موارد المؤسسات متوافق مع الهيئة الملكية",
              "أنظمة إدارة السلامة الصناعية",
              "برمجيات الصيانة الصناعية",
              "العمليات الصناعية بالجبيل"
            ]
          : [
              "Odoo implementation Jubail",
              "Industrial City ERP",
              "Petrochemical ERP solutions",
              "Manufacturing software Jubail",
              "Royal Commission compliant ERP",
              "Industrial safety management systems",
              "Industrial maintenance software",
              "Jubail industrial operations"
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
                  name: <TranslatedText en="Jubail" ar="الجبيل" />, 
                  href: "/odoo-implementation-in-jubail" 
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
                  ? "تطبيق أودو في الجبيل"
                  : "Odoo Implementation in Jubail"
                }
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                {language === 'ar'
                  ? "خدمات تطبيق تخطيط موارد المؤسسات أودو ذات القوة الصناعية مصممة خصيصًا لبيئة مدينة الجبيل الصناعية المتطلبة. تعمل حلولنا على تحسين العمليات لشركات البتروكيماويات والتصنيع والخدمات الصناعية مع وضع السلامة والامتثال في الصميم."
                  : "Industrial-strength Odoo ERP implementation services tailored for Jubail Industrial City's demanding environment. Our solutions optimize operations for petrochemical, manufacturing, and industrial service businesses with safety and compliance at the core."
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
              <h2 className="text-3xl font-black text-[#000000] mb-4">Benefits of Our Jubail Implementation Services</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Our implementations are specifically designed to address the demanding requirements of operating in Jubail Industrial City.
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
              <h2 className="text-3xl font-black text-[#000000] mb-4">Our Industrial Implementation Process</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                A methodical approach to implementing Odoo ERP for industrial businesses in Jubail, designed for safety, compliance, and operational excellence.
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
                Our structured implementation methodology ensures a successful Odoo deployment for your Jubail industrial operation.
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
              <h2 className="text-3xl font-black text-[#000000] mb-4">Success Stories in Jubail</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Real results from our Odoo implementations for industrial businesses in Jubail.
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
              <h2 className="text-3xl font-black text-[#000000] mb-4">Why Choose Us for Your Jubail Implementation</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                We bring extensive industrial experience and specialized expertise to every implementation project in Jubail.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">20+</div>
                <p className="text-gray-700">Industrial Implementations</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <p className="text-gray-700">Compliance Success Rate</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                <p className="text-gray-700">Industrial Support</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">10+</div>
                <p className="text-gray-700">Safety Certified Experts</p>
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
                Beyond Jubail, we provide expert Odoo implementation services across the Kingdom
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
                Common questions about our industrial Odoo implementation services in Jubail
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
            <h2 className="text-3xl font-black mb-4">Ready to Transform Your Jubail Industrial Operations with Odoo?</h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              Contact our industrial implementation specialists today to discuss how we can optimize your operations with a safety-first, compliance-focused Odoo ERP solution.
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
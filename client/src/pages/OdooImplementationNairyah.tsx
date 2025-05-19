import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  Factory,
  Landmark,
  ShieldCheck,
  Trophy,
  Users,
  Calendar,
  Blocks,
  ChevronDown,
  Power,
  Gem,
  Globe,
  LucideIcon,
  Presentation
} from "lucide-react";
import { TranslatedText } from "@/components/shared/TranslationComponents";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { useLanguage } from "@/contexts/LanguageContext";

export default function OdooImplementationNairyah() {
  const { language } = useLanguage();
  const implementationPhases = [
    {
      title: "Discovery & Analysis",
      description: "Our specialists work with your team to understand business processes unique to Nairyah's industrial context.",
      steps: [
        "On-site business process workshops at your Nairyah facility",
        "Gap analysis between current systems and Odoo capabilities",
        "Future-state workflow mapping aligned with Nairyah operations"
      ]
    },
    {
      title: "Solution Design",
      description: "We architect an Odoo solution optimized for businesses operating in Nairyah's economic environment.",
      steps: [
        "Customized implementation blueprint for local market requirements",
        "Data migration strategy for legacy systems",
        "Integration design with third-party systems common in Nairyah"
      ]
    },
    {
      title: "Implementation & Configuration",
      description: "Our experts configure and customize Odoo to match your organization's specific needs.",
      steps: [
        "Core Odoo module implementation with focused customization",
        "ZATCA-compliant tax and financial reporting setup",
        "Localized workflows for the Nairyah operational context"
      ]
    },
    {
      title: "Training & Go-Live",
      description: "We ensure your team is fully prepared to leverage Odoo effectively in daily operations.",
      steps: [
        "Bilingual training programs (Arabic/English) for all user levels",
        "Phased go-live approach minimizing business disruption",
        "On-site support during critical transition periods"
      ]
    }
  ];

  const benefitsData = [
    {
      title: "Local Economic Integration",
      description: "Implementation tailored to integrate with Nairyah's industrial ecosystem and business networks.",
      icon: Landmark
    },
    {
      title: "Energy Sector Optimization",
      description: "Specialized configurations for businesses connected to Nairyah's energy production landscape.",
      icon: Power
    },
    {
      title: "Mining Industry Support",
      description: "Custom implementations for mining operations and supporting businesses in the Nairyah region.",
      icon: Gem
    },
    {
      title: "Cross-Border Trade Enhancement",
      description: "Solutions optimized for businesses engaged in trade through the Northern Border Province.",
      icon: Globe
    }
  ];

  const implementationProcessSteps = [
    {
      number: "01",
      title: "Initial Consultation",
      description: "We meet with your team in Nairyah to understand your business challenges and objectives."
    },
    {
      number: "02",
      title: "Needs Assessment",
      description: "Our experts analyze your operations to identify key requirements and opportunities for improvement."
    },
    {
      number: "03",
      title: "Solution Design",
      description: "We design a customized Odoo implementation plan specific to your Nairyah business context."
    },
    {
      number: "04",
      title: "System Configuration",
      description: "Our team configures Odoo to align with your business processes and Northern Saudi Arabian requirements."
    },
    {
      number: "05",
      title: "Data Migration",
      description: "We carefully transfer your business data from existing systems to your new Odoo environment."
    },
    {
      number: "06",
      title: "User Training",
      description: "Your team receives comprehensive training on using Odoo effectively for daily operations."
    },
    {
      number: "07",
      title: "Go-Live Support",
      description: "We provide on-site support in Nairyah during the critical transition period to ensure smooth adoption."
    },
    {
      number: "08",
      title: "Ongoing Optimization",
      description: "Our team continues to refine your Odoo implementation to maximize business benefits."
    }
  ];

  const caseStudies = [
    {
      company: "Northern Mining Supply Co.",
      industry: "Mining Equipment",
      challenge: "Disconnected inventory management across multiple warehouses in Nairyah and surrounding areas",
      solution: "Implemented Odoo Inventory with custom location tracking and mineral industry classifications",
      results: "Reduced stockouts by 64%, improved equipment availability, and enhanced maintenance scheduling"
    },
    {
      company: "Nairyah Industrial Services",
      industry: "Energy Services",
      challenge: "Paper-based maintenance procedures creating delays in critical energy infrastructure maintenance",
      solution: "Implemented Odoo Field Service with mobile access for technicians and custom reporting",
      results: "Reduced maintenance response time by 73% and improved compliance documentation accuracy"
    }
  ];

  const faqs = [
    {
      question: "What makes your Odoo implementation approach unique for Nairyah businesses?",
      answer: "Our implementation approach for Nairyah is distinguished by our deep understanding of the Northern Border Province's economic landscape. We incorporate specialized configurations for businesses connected to the energy production sector, mining operations, and cross-border trade. Our team includes consultants familiar with the unique challenges of operating in Nairyah's industrial environment, including remote workforce management, specialized inventory requirements for industrial operations, and connectivity considerations. We maintain a local implementation presence that allows for rapid on-site support when needed, reducing implementation risks and ensuring continuous system optimization aligned with the evolving business environment in Northern Saudi Arabia."
    },
    {
      question: "How long does a typical Odoo implementation take for a business in Nairyah?",
      answer: "Implementation timelines for Nairyah businesses typically range from 2-6 months, depending on your operation's complexity and scope. Our approach recognizes the unique considerations of implementing enterprise systems in Nairyah's industrial context, including considerations for remote operations, specialized industrial processes, and integration with industry-specific systems. We've developed an efficient implementation methodology that balances thorough business process analysis with rapid deployment, using a phased approach that delivers value quickly while minimizing operational disruption. For Nairyah-based businesses, we structure the implementation timeline to accommodate logistical considerations and ensure appropriate on-site presence during critical phases."
    },
    {
      question: "Can you implement Odoo to support our operations across multiple locations beyond Nairyah?",
      answer: "Absolutely. We specialize in implementing Odoo solutions that support distributed operations across multiple locations, which is particularly valuable for businesses headquartered in Nairyah with operations throughout the Northern Border Province and beyond. Our multi-site implementation approach ensures consistent business processes while accommodating location-specific requirements. We configure Odoo with robust permission structures that provide centralized management visibility while allowing appropriate local operational autonomy. For businesses with operations spanning from Nairyah to other Saudi regions or neighboring countries, we implement specialized features for cross-border inventory management, consolidated financial reporting, and unified customer relationship management that maintains a complete view of your business regardless of geographical distribution."
    },
    {
      question: "How do you ensure our Odoo implementation meets ZATCA requirements for e-invoicing in Nairyah?",
      answer: "For Nairyah businesses, we implement a comprehensive ZATCA compliance strategy within Odoo that addresses the full scope of e-invoicing requirements. Our approach includes configuring Odoo's taxation and invoicing modules to fully comply with Phase 2 requirements, including QR code generation, e-invoice transmission, and proper XML formatting. We implement validation workflows that ensure all transactions originating from your Nairyah operations meet compliance standards before processing. Our implementations include specialized reporting dashboards that provide real-time visibility into compliance status and potential issues. Additionally, we maintain ongoing monitoring of ZATCA requirement evolution and provide system updates to ensure your Nairyah business remains fully compliant as regulations continue to develop."
    },
    {
      question: "What kind of training do you provide for our team in Nairyah during implementation?",
      answer: "Our training program for Nairyah-based teams is comprehensive and tailored to different user roles within your organization. We provide bilingual training (Arabic/English) delivered through a combination of on-site sessions at your Nairyah facility and virtual options for flexibility. For operational staff, we focus on hands-on, workflow-based training that follows their daily activities. For management, we deliver insights-focused sessions on accessing key business intelligence and reports. Our approach addresses the specific challenges of technology adoption in industrial environments like Nairyah, with specialized materials for users transitioning from legacy systems or paper processes. We also develop a core team of power users within your organization who receive advanced training, creating internal Odoo expertise that reduces dependency on external support over time."
    }
  ];

  const locations = [
    { name: "Al Ahsa", href: "/odoo-implementation-in-al-ahsa" },
    { name: "Jubail", href: "/odoo-implementation-in-jubail" },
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
          ? "تطبيق أودو في نعيرية | حلول تخطيط موارد المؤسسات للحدود الشمالية | أكيوريت"
          : "Odoo Implementation in Nairyah | Northern Border ERP Solutions | Accurate"
        }
        description={language === 'ar'
          ? "خدمات تطبيق تخطيط موارد المؤسسات أودو المتخصصة والمصممة للشركات في نعيرية. تلبي حلولنا المتخصصة الاحتياجات الفريدة لعمليات الطاقة والتعدين والصناعة في شمال المملكة العربية السعودية."
          : "Expert Odoo ERP implementation services tailored for businesses in Nairyah. Our specialized solutions address the unique needs of energy, mining, and industrial operations in Northern Saudi Arabia."
        }
        keywords={language === 'ar'
          ? [
              "تطبيق أودو نعيرية",
              "تخطيط موارد المؤسسات منطقة الحدود الشمالية",
              "تخطيط موارد المؤسسات لقطاع الطاقة",
              "برمجيات صناعة التعدين",
              "تخطيط موارد المؤسسات الصناعية نعيرية",
              "تطبيق متوافق مع هيئة الزكاة والضريبة والجمارك",
              "تخطيط موارد المؤسسات للتجارة عبر الحدود",
              "أودو شمال المملكة العربية السعودية"
            ]
          : [
              "Odoo implementation Nairyah",
              "ERP Northern Border Province",
              "Energy sector ERP",
              "Mining industry software",
              "Industrial ERP Nairyah",
              "ZATCA compliant implementation",
              "Cross-border trade ERP",
              "Northern Saudi Arabia Odoo"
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
                  name: <TranslatedText en="Nairyah" ar="نيرية" />, 
                  href: "/odoo-implementation-in-nairyah" 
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
                  ? "تطبيق أودو في نعيرية"
                  : "Odoo Implementation in Nairyah"
                }
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                {language === 'ar'
                  ? "خدمات تطبيق تخطيط موارد المؤسسات أودو المتخصصة والمصممة خصيصًا للمشهد الصناعي الفريد في نعيرية. تعمل حلولنا على تحسين العمليات لشركات الطاقة والتعدين والتصنيع في منطقة الحدود الشمالية."
                  : "Specialized Odoo ERP implementation services tailored to the unique industrial landscape of Nairyah. Our solutions optimize operations for energy, mining, and manufacturing businesses in the Northern Border Province."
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
              <h2 className="text-3xl font-black text-[#000000] mb-4">Benefits of Our Nairyah Implementation Services</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Our implementations are specifically tailored to address the unique business requirements of operating in Nairyah's industrial context.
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
              <h2 className="text-3xl font-black text-[#000000] mb-4">Our Implementation Process</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                A systematic approach to implementing Odoo ERP for businesses in Nairyah, designed to minimize disruption and maximize value.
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
                Our structured implementation methodology ensures a successful Odoo deployment for your Nairyah business.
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
              <h2 className="text-3xl font-black text-[#000000] mb-4">Success Stories in Nairyah</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Real results from our Odoo implementations for businesses in the Nairyah region.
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
              <h2 className="text-3xl font-black text-[#000000] mb-4">Why Choose Us for Your Nairyah Implementation</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                We bring extensive experience and specialized expertise to every implementation project in Nairyah.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">100+</div>
                <p className="text-gray-700">Odoo Implementations</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">12+</div>
                <p className="text-gray-700">Years as Odoo Partner</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <p className="text-gray-700">ZATCA Compliance</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">15+</div>
                <p className="text-gray-700">Certified Odoo Experts</p>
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
                Beyond Nairyah, we provide expert Odoo implementation services across the Kingdom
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
                Common questions about our Odoo implementation services in Nairyah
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
            <h2 className="text-3xl font-black mb-4">Ready to Transform Your Nairyah Business with Odoo?</h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              Contact our implementation specialists today to discuss how we can optimize your operations and drive growth with a tailored Odoo ERP solution.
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
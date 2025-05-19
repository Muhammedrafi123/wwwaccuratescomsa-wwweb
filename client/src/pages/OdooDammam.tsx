import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  ArrowRight, 
  CheckCircle2,
  Building2,
  Truck,
  Ship,
  Factory,
  ShieldCheck,
  Trophy,
  Users,
  Calendar,
  Blocks,
  ChevronDown,
  ClipboardList,
  CircleDollarSign,
  Cable,
  PieChart
} from "lucide-react";

export default function OdooDammam() {
  const { language } = useLanguage();
  const consultationServices = [
    {
      id: 1,
      title: "Digital Transformation Planning",
      description: "Strategic planning to guide your Dammam business through a complete digital transformation with Odoo as the core ERP platform.",
      icon: <PieChart className="h-6 w-6 text-primary" />,
      features: [
        "Digital maturity assessment",
        "Transformation roadmap development",
        "ROI projections and business case creation"
      ]
    },
    {
      id: 2,
      title: "Logistics & Supply Chain Optimization",
      description: "Specialized consulting for Dammam's logistics sector to optimize supply chain operations with Odoo's inventory and procurement modules.",
      icon: <Truck className="h-6 w-6 text-primary" />,
      features: [
        "Warehouse management assessment",
        "Procurement process optimization",
        "Cross-border logistics integration"
      ]
    },
    {
      id: 3,
      title: "Financial Systems Integration",
      description: "Expert guidance on optimizing financial operations for Dammam businesses with Odoo Accounting and integrated banking solutions.",
      icon: <CircleDollarSign className="h-6 w-6 text-primary" />,
      features: [
        "Saudi accounting standards compliance",
        "Banking integration configurations",
        "Financial reporting automation"
      ]
    },
    {
      id: 4,
      title: "Legacy System Migration",
      description: "Comprehensive planning for migrating from legacy systems to Odoo ERP for businesses in Dammam with minimal disruption.",
      icon: <Cable className="h-6 w-6 text-primary" />,
      features: [
        "System compatibility analysis",
        "Data migration strategy",
        "Phased transition planning"
      ]
    }
  ];
  
  const benefits = [
    {
      title: "Strategic Business Hub Access",
      description: "Our Dammam office gives you direct access to consultants familiar with the Eastern Province's unique business landscape.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: "Port & Logistics Expertise",
      description: "Specialized knowledge in optimizing operations for businesses connected to Dammam's port and logistics infrastructure.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: "Cross-Border Integration",
      description: "Expert assistance with systems that integrate with GCC neighbors, particularly relevant for Dammam's border proximity.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: "Rapid Response Support",
      description: "Our Dammam-based team ensures quick on-site support when needed for critical business systems.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    }
  ];
  
  const industries = [
    {
      name: "Logistics & Transportation",
      description: "Tailored solutions for freight forwarders, shipping companies, and logistics providers in Dammam's thriving port ecosystem.",
      icon: <Truck className="h-6 w-6 text-primary" />
    },
    {
      name: "Manufacturing",
      description: "Comprehensive ERP solutions for manufacturers in Dammam's industrial cities focusing on production optimization and quality control.",
      icon: <Factory className="h-6 w-6 text-primary" />
    },
    {
      name: "Maritime Services",
      description: "Specialized Odoo implementations for shipping agents, marine services, and port-related businesses unique to Dammam.",
      icon: <Ship className="h-6 w-6 text-primary" />
    },
    {
      name: "Commercial & Trading",
      description: "Streamlined inventory, sales, and procurement solutions for Dammam's trading companies and distributors.",
      icon: <Building2 className="h-6 w-6 text-primary" />
    }
  ];
  
  const statistics = [
    {
      value: "100+",
      label: "Odoo Implementations",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      value: "12+",
      label: "Years as Odoo Partner",
      icon: <Calendar className="h-6 w-6 text-primary" />
    },
    {
      value: "100+",
      label: "Happy Clients",
      icon: <Users className="h-6 w-6 text-primary" />
    },
    {
      value: "15+",
      label: "Certified Odoo Experts",
      icon: <ShieldCheck className="h-6 w-6 text-primary" />
    }
  ];
  
  const cities = [
    { name: "Riyadh", href: "/locations/odoo-riyadh" },
    { name: "Al Khobar", href: "/locations/odoo-khobar" },
    { name: "Jubail", href: "/locations/odoo-jubail" },
    { name: "Jeddah", href: "/locations/odoo-jeddah" },
    { name: "Ras Tanura", href: "/locations/odoo-ras-tanura" },
    { name: "Hafuf", href: "/locations/odoo-hafuf" },
    { name: "Nairyah", href: "/locations/odoo-nairyah" }
  ];
  
  const faqs = [
    {
      question: "How does your Odoo consultation approach differ for Dammam businesses?",
      answer: "Our approach for Dammam businesses is uniquely tailored to address the city's position as a major logistics and shipping hub. We place special emphasis on supply chain management, cross-border operations, and integration with port systems in our consultations. Our team includes consultants with direct experience in Dammam's logistics sector and understands the specific challenges of businesses operating within the port ecosystem. Additionally, we consider the Eastern Province's industrial focus and provide specialized insights for manufacturing and trading companies based in Dammam's industrial areas."
    },
    {
      question: "Can you help with Odoo implementation for logistics companies in Dammam?",
      answer: "Absolutely. We have specialized expertise in implementing Odoo for logistics companies in Dammam, with particular focus on integration with port systems, customs processes, and cross-border operations. Our consultants understand the unique workflows of freight forwarders, shipping agents, and transportation companies operating in and around Dammam Port. We've developed custom Odoo configurations that address specific needs like container tracking, customs documentation management, and integration with shipping line systems. Our team can demonstrate successful case studies of similar implementations for logistics businesses in the Eastern Province."
    },
    {
      question: "What is your approach to data migration for Dammam businesses?",
      answer: "For Dammam businesses, we implement a methodical approach to data migration that minimizes disruption to daily operations. We begin with a comprehensive data audit to assess the quality and structure of your existing data. Our team then develops a phased migration strategy that prioritizes critical business data while ensuring operational continuity. We're particularly experienced with migrating data from legacy systems common in Dammam's industrial and logistics sectors. Our process includes multiple verification steps and parallel running periods to ensure data integrity before full cutover. We also provide specialized training for your Dammam-based team on new data management processes."
    },
    {
      question: "Do you offer post-implementation support for businesses in Dammam?",
      answer: "Yes, we provide comprehensive post-implementation support for our clients in Dammam. Our local support team based in the Eastern Province ensures quick response times for any issues that arise. We offer various support packages tailored to different business needs, including dedicated support hours, regular system health checks, and ongoing optimization services. For our Dammam clients, we can provide both remote and on-site support options, with emergency on-site response available when needed. We also conduct regular review sessions to identify opportunities for further system optimization as your business evolves."
    },
    {
      question: "How do you ensure Odoo implementations are compliant with Saudi regulations?",
      answer: "For our Dammam clients, regulatory compliance is a top priority in all our Odoo implementations. We maintain a dedicated team that stays current with Saudi regulations, including ZATCA e-invoicing requirements, labor laws, and industry-specific compliance needs. Our implementations include pre-configured tax settings, compliant invoicing formats, and necessary reporting structures. For businesses in Dammam's free zones or those engaged in import/export activities, we implement special configurations to handle the unique regulatory requirements of these operations. We also provide regular updates when regulatory changes occur to ensure your system remains compliant."
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "استشارات أودو في الدمام | خبراء تخطيط موارد المؤسسات للخدمات اللوجستية | أكيوريت"
          : "Odoo Consultation in Dammam | Logistics ERP Experts | Accurate"
        }
        description={language === 'ar'
          ? "خدمات استشارات أودو المتخصصة في الدمام. يساعد مستشارونا المتخصصون الشركات اللوجستية والتصنيعية والتجارية على تحسين العمليات من خلال حلول تخطيط موارد المؤسسات المخصصة."
          : "Expert Odoo consultation services in Dammam. Our specialized consultants help logistics, manufacturing, and trading businesses optimize operations with tailored ERP solutions."
        }
        keywords={language === 'ar'
          ? [
              "استشارات أودو الدمام",
              "تخطيط موارد المؤسسات اللوجستية الدمام",
              "حلول تخطيط موارد المؤسسات لأعمال الموانئ",
              "شريك أودو الدمام",
              "تحسين سلسلة التوريد",
              "تخطيط موارد المؤسسات للتصنيع الدمام",
              "أنظمة الأعمال البحرية",
              "تخطيط موارد المؤسسات متوافق مع هيئة الزكاة والضريبة والجمارك",
              "أودو المنطقة الشرقية"
            ]
          : [
              "Odoo consultation Dammam", 
              "Logistics ERP Dammam", 
              "Port business ERP solutions", 
              "Dammam Odoo partner", 
              "Supply chain optimization", 
              "Manufacturing ERP Dammam", 
              "Maritime business systems", 
              "ZATCA compliant ERP",
              "Odoo Eastern Province"
            ]
        }
        ogType="website"
      />
      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="relative py-16 md:py-20 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className="absolute top-0 right-0 -z-10 opacity-20">
            <BlobShape className="w-96 h-96 text-primary" />
          </div>
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-black text-[#000000] mb-6">
                {language === 'ar' 
                  ? "استشارات أودو في الدمام"
                  : "Odoo Consultation in Dammam"
                }
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                {language === 'ar'
                  ? "خدمات استشارات أودو المتخصصة لتخطيط موارد المؤسسات للشركات اللوجستية والتصنيعية والتجارية في الدمام. يقدم مستشارونا المحليون حلولًا مخصصة لتحسين العمليات في المركز التجاري الرئيسي للمملكة العربية السعودية."
                  : "Specialized Odoo ERP consultation services for Dammam's logistics, manufacturing, and trading businesses. Our local consultants deliver tailored solutions to optimize operations in Saudi Arabia's key commercial hub."
                }
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild className="rounded-full" size="lg">
                  <Link href={language === 'ar' ? "/ar/contact" : "/contact"}>
                    {language === 'ar' ? "جدولة استشارة" : "Schedule a Consultation"}
                  </Link>
                </Button>
                <Button variant="outline" asChild className="rounded-full" size="lg">
                  <Link href={language === 'ar' ? "/ar/services" : "/services"}>
                    {language === 'ar' ? "استكشاف خدماتنا" : "Explore Our Services"}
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
              <h2 className="text-3xl font-black text-[#000000] mb-4">Why Choose Our Odoo Consultation in Dammam</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                We deliver specialized Odoo consultation services tailored to Dammam's unique business landscape as Saudi Arabia's logistics gateway.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-8 border border-gray-100">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-primary/10 rounded-full p-2">
                      {benefit.icon}
                    </div>
                    <h3 className="font-bold text-xl text-[#000000]">{benefit.title}</h3>
                  </div>
                  <p className="text-gray-700 text-lg">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Consultation Services Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Our Odoo Consultation Services in Dammam</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Specialized consultation services designed for the needs of businesses in Dammam's dynamic commercial environment.
              </p>
            </div>
            
            <div className="space-y-16 max-w-4xl mx-auto">
              {consultationServices.map((service) => (
                <div key={service.id} className="bg-white rounded-xl p-8 relative overflow-hidden hover:shadow-md transition-shadow duration-300 border border-gray-100 text-center">
                  <div className="flex flex-col items-center gap-6">
                    <div className="flex-shrink-0 transform scale-125 mb-2 bg-primary/10 rounded-full p-3">
                      {service.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-[#000000] mb-4">{service.id}. {service.title}</h3>
                      <p className="text-gray-700 mb-6 text-lg max-w-2xl mx-auto">{service.description}</p>
                      
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <ul className="text-left space-y-2">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start">
                              <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Industries We Serve in Dammam</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Our Odoo consultation services are tailored to the key industries that drive Dammam's economy.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {industries.map((industry, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-8 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                    {industry.icon}
                  </div>
                  <h3 className="font-bold text-xl text-[#000000] mb-3">{industry.name}</h3>
                  <p className="text-gray-700 text-base">{industry.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Certified Odoo Silver Partner</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                With over a decade of experience implementing Odoo ERP solutions in Saudi Arabia, our team delivers customized, ZATCA-compliant systems for businesses across the Kingdom.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 max-w-4xl mx-auto">
              {statistics.map((stat, index) => (
                <div key={index} className="bg-white rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
                  <div className="flex justify-center mb-4">
                    {stat.icon}
                  </div>
                  <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</h3>
                  <p className="text-gray-700 text-lg">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Other Cities Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Our Odoo Services Throughout Saudi Arabia</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Beyond Dammam, we provide expert Odoo consultation services across Saudi Arabia
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {cities.map((city, index) => (
                <Button key={index} variant="outline" asChild className="border-primary/20 hover:bg-primary/5">
                  <Link href={city.href}>
                    Odoo Services in {city.name}
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Frequently Asked Questions</h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                Common questions about our Odoo consultation services in Dammam
              </p>
            </div>
            
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                  <details className="group">
                    <summary className="flex items-center justify-between gap-4 p-6 bg-white cursor-pointer">
                      <h3 className="font-semibold text-xl text-[#000000]">{faq.question}</h3>
                      <span className="transition-transform duration-300 group-open:rotate-180">
                        <ChevronDown className="h-6 w-6 text-primary" />
                      </span>
                    </summary>
                    <div className="p-6 pt-2 bg-white">
                      <p className="text-gray-600 text-lg">{faq.answer}</p>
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
            <h2 className="text-3xl font-black mb-4">Transform Your Dammam Business with Odoo</h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              Contact our Dammam consultants today to discuss how we can optimize your operations with tailored Odoo ERP solutions.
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
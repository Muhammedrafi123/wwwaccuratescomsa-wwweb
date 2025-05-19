import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  ArrowRight, 
  CheckCircle2,
  Building2,
  Beaker,
  Factory,
  ShieldCheck,
  Trophy,
  Users,
  Calendar,
  Blocks,
  ChevronDown,
  Sparkles,
  HardHat,
  Briefcase
} from "lucide-react";

export default function OdooJubail() {
  const { language } = useLanguage();
  const consultationServices = [
    {
      id: 1,
      title: "Industrial ERP Assessment",
      description: "Comprehensive analysis of your Jubail industrial business to identify optimization opportunities with Odoo ERP.",
      icon: <Factory className="h-6 w-6 text-primary" />,
      features: [
        "Industrial process evaluation",
        "Regulatory compliance assessment",
        "Efficiency enhancement recommendations"
      ]
    },
    {
      id: 2,
      title: "Chemical Industry Solutions",
      description: "Specialized Odoo configurations for Jubail's chemical and petrochemical manufacturers.",
      icon: <Beaker className="h-6 w-6 text-primary" />,
      features: [
        "Batch production management",
        "Chemical inventory tracking",
        "Quality control processes"
      ]
    },
    {
      id: 3,
      title: "Safety & Compliance Integration",
      description: "Implement Odoo solutions that maintain the high safety and compliance standards required in Jubail Industrial City.",
      icon: <HardHat className="h-6 w-6 text-primary" />,
      features: [
        "Safety procedure documentation",
        "Compliance tracking and reporting",
        "Incident management workflows"
      ]
    },
    {
      id: 4,
      title: "Industrial Project Management",
      description: "Tailored Odoo Project implementation for complex industrial and engineering projects in Jubail.",
      icon: <Briefcase className="h-6 w-6 text-primary" />,
      features: [
        "Industrial project scheduling",
        "Resource allocation for specialized teams",
        "Progress tracking for complex projects"
      ]
    }
  ];
  
  const benefits = [
    {
      title: "Industrial Expertise",
      description: "Our consultants have specialized knowledge of Jubail's industrial ecosystem and requirements.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: "Regulatory Compliance",
      description: "Solutions that adhere to Royal Commission for Jubail regulations and HSSE standards.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: "Integration Capabilities",
      description: "Seamless integration with specialized industrial systems common in Jubail's manufacturing sector.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: "Industrial City Experience",
      description: "Proven track record implementing ERP systems within Jubail Industrial City's unique infrastructure.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    }
  ];
  
  const industries = [
    {
      name: "Petrochemicals",
      description: "Optimize production, quality control, and compliance for petrochemical operations in Jubail Industrial City.",
      icon: <Beaker className="h-6 w-6 text-primary" />
    },
    {
      name: "Manufacturing",
      description: "Streamline operations for metal fabrication, machinery, and industrial equipment manufacturers in Jubail.",
      icon: <Factory className="h-6 w-6 text-primary" />
    },
    {
      name: "Industrial Services",
      description: "Enhance service delivery for maintenance, engineering, and technical service providers in Jubail.",
      icon: <Sparkles className="h-6 w-6 text-primary" />
    },
    {
      name: "Engineering & Construction",
      description: "Optimize project management and resource allocation for Jubail's engineering and construction companies.",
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
    { name: "Dammam", href: "/locations/odoo-dammam" },
    { name: "Jeddah", href: "/locations/odoo-jeddah" },
    { name: "Ras Tanura", href: "/locations/odoo-ras-tanura" },
    { name: "Hafuf", href: "/locations/odoo-hafuf" },
    { name: "Nairyah", href: "/locations/odoo-nairyah" }
  ];
  
  const faqs = [
    {
      question: "How is your Odoo consultation approach specialized for Jubail industrial businesses?",
      answer: "Our approach for Jubail industrial businesses is specifically tailored to address the unique challenges of operating within one of the world's largest industrial cities. Our consultants have extensive experience working with petrochemical, manufacturing, and industrial service companies within the Jubail Industrial City ecosystem. We understand the strict regulatory requirements imposed by the Royal Commission for Jubail and ensure that all Odoo implementations comply with these standards. Our consultation process includes specialized assessments for industrial safety protocols, hazardous material handling processes, and the complex supply chain requirements unique to Jubail's industrial landscape."
    },
    {
      question: "Can Odoo handle the compliance requirements for petrochemical companies in Jubail?",
      answer: "Yes, our Odoo implementations for Jubail's petrochemical sector include robust compliance management features. We configure Odoo to maintain detailed records required for regulatory reporting, implement quality management systems that align with industry standards like ISO 9001 and ISO 14001, and create dashboards for monitoring compliance status in real-time. Our team has experience integrating Odoo with specialized industrial compliance tools used in the Jubail petrochemical sector. We can also implement workflows for managing SABIC and Royal Commission compliance requirements, ensuring your Odoo system supports your regulatory obligations in the petrochemical industry."
    },
    {
      question: "How does your team handle the implementation of Odoo in industrial environments with heightened security concerns?",
      answer: "For Jubail's industrial clients with stringent security requirements, we implement a multi-layered approach. First, we conduct a comprehensive security assessment specific to your industrial environment. We then configure Odoo with advanced security protocols including role-based access controls, data encryption, and secure API integrations. For clients in Jubail Industrial City, we design implementations that can operate on segregated networks when required and comply with the cybersecurity standards mandated for critical industrial infrastructure. Our team includes consultants with industrial cybersecurity expertise who ensure that your Odoo implementation maintains the highest security standards without compromising functionality."
    },
    {
      question: "Can you integrate Odoo with specialized industrial systems common in Jubail factories?",
      answer: "Absolutely. We have extensive experience integrating Odoo with industrial systems prevalent in Jubail's manufacturing sector. This includes SCADA systems, DCS (Distributed Control Systems), laboratory information management systems (LIMS), and specialized equipment with proprietary interfaces. Our team has developed custom API connectors for many industrial systems used in Jubail Industrial City. We ensure seamless data flow between your production equipment, quality control systems, and your Odoo ERP, providing a unified information ecosystem. Our integration approach focuses on real-time data synchronization, allowing for informed decision-making across your industrial operations."
    },
    {
      question: "Do you offer specialized training for industrial staff in Jubail?",
      answer: "Yes, we provide tailored training programs specifically designed for industrial workforce needs in Jubail. Our training approach recognizes the unique characteristics of industrial shift work, safety protocols, and technical backgrounds. We offer specialized sessions for production teams, maintenance staff, quality control personnel, and management. All training materials can be customized to incorporate your specific industrial processes and terminology. We provide multi-language training options, including Arabic and English, and can conduct sessions on-site in Jubail Industrial City, minimizing disruption to your operations. We also develop custom training materials that align with industrial standard operating procedures."
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "استشارات أودو في الجبيل | خبراء تخطيط موارد المؤسسات الصناعية | أكيوريت"
          : "Odoo Consultation in Jubail | Industrial ERP Experts | Accurate"
        }
        description={language === 'ar'
          ? "خدمات استشارات أودو المتخصصة لمدينة الجبيل الصناعية. يقدم مستشارونا الخبراء حلول تخطيط موارد المؤسسات المخصصة لشركات البتروكيماويات والتصنيع والخدمات الصناعية."
          : "Specialized Odoo consultation services for Jubail Industrial City. Our expert consultants provide tailored ERP solutions for petrochemical, manufacturing, and industrial service companies."
        }
        keywords={language === 'ar'
          ? [
              "استشارات أودو الجبيل",
              "تخطيط موارد المؤسسات الصناعية الجبيل",
              "حلول تخطيط موارد المؤسسات للبتروكيماويات",
              "أودو مدينة الجبيل الصناعية",
              "تخطيط موارد المؤسسات للتصنيع الجبيل",
              "أنظمة الامتثال الصناعي",
              "تخطيط موارد المؤسسات لصناعة المواد الكيميائية",
              "تخطيط موارد المؤسسات الصناعية متوافق مع هيئة الزكاة والضريبة والجمارك",
              "أودو المنطقة الشرقية"
            ]
          : [
              "Odoo consultation Jubail", 
              "Industrial ERP Jubail", 
              "Petrochemical ERP solutions", 
              "Jubail Industrial City Odoo", 
              "Manufacturing ERP Jubail", 
              "Industrial compliance systems", 
              "Chemical industry ERP", 
              "ZATCA compliant industrial ERP",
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
                  ? "استشارات أودو في الجبيل"
                  : "Odoo Consultation in Jubail"
                }
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                {language === 'ar'
                  ? "خدمات استشارات أودو المتخصصة لتخطيط موارد المؤسسات للشركات في مدينة الجبيل الصناعية. يقدم مستشارونا الخبراء حلولًا مخصصة محسنة لشركات البتروكيماويات والتصنيع والخدمات الصناعية."
                  : "Specialized Odoo ERP consultation services for businesses in Jubail Industrial City. Our expert consultants deliver tailored solutions optimized for petrochemical, manufacturing, and industrial service companies."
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
              <h2 className="text-3xl font-black text-[#000000] mb-4">Why Choose Our Odoo Consultation in Jubail</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                We deliver specialized Odoo consultation services tailored to the unique industrial environment of Jubail.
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
              <h2 className="text-3xl font-black text-[#000000] mb-4">Our Odoo Consultation Services in Jubail</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Expert consultation services designed specifically for the industrial companies operating in Jubail.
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
              <h2 className="text-3xl font-black text-[#000000] mb-4">Industries We Serve in Jubail</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Our Odoo consultation services are tailored to the core industries of Jubail Industrial City.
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
                Beyond Jubail, we provide expert Odoo consultation services across Saudi Arabia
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
                Common questions about our Odoo consultation services in Jubail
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
            <h2 className="text-3xl font-black mb-4">Transform Your Jubail Industrial Business with Odoo</h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              Contact our specialized industrial consultants today to discuss how we can optimize your operations with tailored Odoo ERP solutions for Jubail.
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
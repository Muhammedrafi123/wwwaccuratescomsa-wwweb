import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  ArrowRight, 
  CheckCircle2,
  Building2,
  Ship,
  Droplet,
  Beaker,
  ShieldCheck,
  Trophy,
  Users,
  Calendar,
  Blocks,
  ChevronDown,
  Flame,
  Shield,
  UploadCloud,
  Wrench
} from "lucide-react";

export default function OdooRasTanura() {
  const { language } = useLanguage();
  const consultationServices = [
    {
      id: 1,
      title: "Oil & Gas Operations Optimization",
      description: "Tailored Odoo ERP configuration for Ras Tanura's oil refining and export operations to enhance efficiency and compliance.",
      icon: <Flame className="h-6 w-6 text-primary" />,
      features: [
        "Terminal and refinery operations management",
        "Maintenance scheduling and tracking",
        "Equipment lifecycle management"
      ]
    },
    {
      id: 2,
      title: "Safety & Compliance Solutions",
      description: "Specialized Odoo implementations focusing on the strict safety and compliance requirements of Ras Tanura's petrochemical industry.",
      icon: <Shield className="h-6 w-6 text-primary" />,
      features: [
        "Safety procedure documentation",
        "Incident reporting and management",
        "Compliance tracking and reporting"
      ]
    },
    {
      id: 3,
      title: "Cloud & Remote Access Solutions",
      description: "Secure cloud-based Odoo implementations enabling remote operations management essential for Ras Tanura's industrial environment.",
      icon: <UploadCloud className="h-6 w-6 text-primary" />,
      features: [
        "Secure remote access protocols",
        "Mobile operations management",
        "Real-time data synchronization"
      ]
    },
    {
      id: 4,
      title: "Maintenance & Asset Management",
      description: "Comprehensive Odoo solutions for managing and maintaining the extensive industrial assets in Ras Tanura's facilities.",
      icon: <Wrench className="h-6 w-6 text-primary" />,
      features: [
        "Preventive maintenance scheduling",
        "Spare parts inventory optimization",
        "Maintenance team coordination"
      ]
    }
  ];
  
  const benefits = [
    {
      title: "Petroleum Industry Expertise",
      description: "Our consultants understand the unique requirements of Ras Tanura's oil refining and export operations.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: "Safety-Critical Systems Experience",
      description: "Implementation expertise for systems that maintain the highest safety standards in industrial environments.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: "Secure Remote Operations",
      description: "Solutions designed for secure remote management of operations in sensitive industrial facilities.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: "Local Implementation Support",
      description: "On-site implementation and support team familiar with Ras Tanura's industrial operations.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    }
  ];
  
  const industries = [
    {
      name: "Oil Refining",
      description: "Specialized Odoo solutions for refinery operations management, maintenance, and compliance in Ras Tanura.",
      icon: <Droplet className="h-6 w-6 text-primary" />
    },
    {
      name: "Petrochemicals",
      description: "Tailored ERP implementations for petrochemical production, quality control, and distribution in the Eastern Province.",
      icon: <Beaker className="h-6 w-6 text-primary" />
    },
    {
      name: "Terminal Operations",
      description: "Specialized solutions for managing Ras Tanura's oil export terminal and associated logistics operations.",
      icon: <Ship className="h-6 w-6 text-primary" />
    },
    {
      name: "Support Services",
      description: "ERP systems for companies providing maintenance, engineering, and support services to Ras Tanura's industrial complex.",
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
    { name: "Jubail", href: "/locations/odoo-jubail" },
    { name: "Jeddah", href: "/locations/odoo-jeddah" },
    { name: "Hafuf", href: "/locations/odoo-hafuf" },
    { name: "Nairyah", href: "/locations/odoo-nairyah" }
  ];
  
  const faqs = [
    {
      question: "How do your Odoo solutions address the specialized needs of oil refining operations in Ras Tanura?",
      answer: "Our Odoo solutions for Ras Tanura's oil refining operations include specialized configurations for managing complex refinery processes. We implement custom modules for processing unit management, blending operations tracking, and quality control workflows specific to petroleum products. Our system integrates maintenance management with production scheduling to minimize downtime of critical refinery equipment. We've developed specialized inventory management features for petroleum products with tracking of product specifications and batch quality parameters. Additionally, our implementations include regulatory compliance features specific to the petroleum industry in Saudi Arabia, with automated reporting for governmental authorities and environmental compliance documentation."
    },
    {
      question: "Can your Odoo implementation handle the high safety standards required in Ras Tanura's facilities?",
      answer: "Absolutely. Safety is paramount in our Odoo implementations for Ras Tanura's facilities. We configure robust safety management modules that include incident reporting, near-miss tracking, and corrective action management. Our system implements permit-to-work processes essential for high-risk industrial environments, with electronic approvals and verification steps. We configure dashboards that provide real-time visibility of safety metrics and compliance status. For maintenance operations, our system includes safety procedure documentation, lockout-tagout processes, and integration with safety equipment inspections. Our implementations also support safety audit management with scheduling, findings tracking, and remediation workflows designed specifically for the stringent safety requirements of oil and gas facilities."
    },
    {
      question: "How do you ensure data security for implementations in sensitive industrial facilities like Ras Tanura?",
      answer: "For sensitive industrial facilities in Ras Tanura, we implement multi-layered security protocols. This begins with network security assessments and secure deployment architectures that can include air-gapped systems when required. We implement rigorous access control with role-based permissions that limit access to sensitive operational data based on job requirements. All data transmissions are secured with enterprise-grade encryption, and we implement secure authentication methods including multi-factor authentication for critical systems. Our implementations also include comprehensive audit logging of all system actions, regular security assessments, and compliance with industrial control system security standards. We work closely with your IT security team to ensure our implementation meets the specific security requirements of your Ras Tanura operations."
    },
    {
      question: "Do you provide on-site implementation and support in Ras Tanura?",
      answer: "Yes, we provide dedicated on-site implementation and support services in Ras Tanura. Our team includes consultants with the necessary security clearances and safety certifications to work within industrial facilities in the Eastern Province. We conduct on-site requirements gathering, system configuration, and user training to ensure successful implementation. For ongoing operations, we offer various support models including on-site support staff for critical operations, regular site visits for system health checks, and 24/7 emergency support with guaranteed response times. Our support team understands the operational criticality of systems in Ras Tanura's industrial environment and prioritizes issues accordingly to minimize any impact on your operations."
    },
    {
      question: "How do you handle integration with specialized industrial systems common in Ras Tanura's facilities?",
      answer: "We have extensive experience integrating Odoo with the specialized industrial systems typical in Ras Tanura's facilities. This includes integration with process control systems (DCS/SCADA), laboratory information management systems (LIMS), and specialized maintenance management tools. We develop secure integration interfaces using industry standards like OPC UA for industrial equipment communication where applicable. For terminal management, we've developed custom integrations with loading systems and shipping documentation platforms. Our integration approach emphasizes data integrity and security, with appropriate validation and error handling to maintain system reliability. We work closely with your technical team and third-party system vendors to ensure robust, maintainable integration solutions that enhance the overall value of your Odoo implementation in Ras Tanura's complex industrial environment."
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "استشارات أودو في رأس تنورة | تخطيط موارد المؤسسات لصناعة البترول | أكيوريت"
          : "Odoo Consultation in Ras Tanura | Petroleum Industry ERP | Accurate"
        }
        description={language === 'ar'
          ? "خدمات استشارات أودو المتخصصة لمنشآت النفط والبتروكيماويات في رأس تنورة. حلول خبيرة لتخطيط موارد المؤسسات لعمليات التكرير وإدارة المحطات والصيانة الصناعية مع ميزات السلامة والامتثال الخاصة بالصناعة."
          : "Specialized Odoo consultation services for Ras Tanura's oil and petrochemical facilities. Expert ERP solutions for refinery operations, terminal management, and industrial maintenance with industry-specific safety and compliance features."
        }
        keywords={language === 'ar'
          ? [
              "استشارات أودو رأس تنورة",
              "تخطيط موارد المؤسسات لمصافي النفط",
              "حلول صناعة البترول",
              "عمليات محطات رأس تنورة",
              "تخطيط موارد المؤسسات للصيانة الصناعية",
              "الامتثال لسلامة المصافي",
              "أنظمة مقاولي أرامكو السعودية",
              "تخطيط موارد المؤسسات الصناعية بالمنطقة الشرقية",
              "أودو للنفط والغاز"
            ]
          : [
              "Odoo consultation Ras Tanura", 
              "Oil refinery ERP", 
              "Petroleum industry solutions", 
              "Ras Tanura terminal operations", 
              "Industrial maintenance ERP", 
              "Refinery safety compliance", 
              "Saudi Aramco contractor systems", 
              "Eastern Province industrial ERP",
              "Odoo oil and gas"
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
                  ? "استشارات أودو في رأس تنورة"
                  : "Odoo Consultation in Ras Tanura"
                }
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                {language === 'ar'
                  ? "خدمات استشارات أودو المتخصصة لتخطيط موارد المؤسسات لعمليات البترول والصناعة في رأس تنورة. يقدم مستشارونا الخبراء حلولًا مخصصة لتكرير النفط وعمليات المحطات وخدمات الدعم مع ميزات السلامة والامتثال الخاصة بالصناعة."
                  : "Specialized Odoo ERP consultation services for Ras Tanura's petroleum and industrial operations. Our expert consultants provide tailored solutions for oil refining, terminal operations, and support services with industry-specific safety and compliance features."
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
              <h2 className="text-3xl font-black text-[#000000] mb-4">Why Choose Our Odoo Consultation in Ras Tanura</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                We deliver specialized Odoo consultation services tailored to the unique industrial environment of Ras Tanura's petroleum facilities.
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
              <h2 className="text-3xl font-black text-[#000000] mb-4">Our Odoo Consultation Services in Ras Tanura</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Specialized consultation services designed for the critical operational needs of Ras Tanura's industrial facilities.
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
              <h2 className="text-3xl font-black text-[#000000] mb-4">Industries We Serve in Ras Tanura</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Our Odoo consultation services are tailored to the specific industrial sectors of Ras Tanura.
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
                Beyond Ras Tanura, we provide expert Odoo consultation services across Saudi Arabia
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
                Common questions about our Odoo consultation services in Ras Tanura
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
            <h2 className="text-3xl font-black mb-4">Enhance Your Ras Tanura Operations with Odoo</h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              Contact our specialized industrial consultants today to discuss how we can optimize your operations with tailored Odoo ERP solutions for Ras Tanura's unique industrial environment.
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
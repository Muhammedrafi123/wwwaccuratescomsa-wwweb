import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  ArrowRight, 
  CheckCircle2,
  Building2,
  Tractor,
  Store,
  Leaf,
  ShieldCheck,
  Trophy,
  Users,
  Calendar,
  Blocks,
  ChevronDown,
  Factory,
  Briefcase,
  LandPlot,
  BookOpen
} from "lucide-react";

export default function OdooHafuf() {
  const { language } = useLanguage();
  const consultationServices = [
    {
      id: 1,
      title: "Agricultural Business Solutions",
      description: "Specialized Odoo implementations for Al-Ahsa's agricultural businesses, date farms, and food processing companies.",
      icon: <Leaf className="h-6 w-6 text-primary" />,
      features: [
        "Crop planning and management",
        "Agricultural supply chain optimization",
        "Harvest tracking and quality control"
      ]
    },
    {
      id: 2,
      title: "Traditional Industries Modernization",
      description: "Digital transformation solutions for Hafuf's traditional industries, combining heritage preservation with modern efficiency.",
      icon: <Factory className="h-6 w-6 text-primary" />,
      features: [
        "Artisanal production management",
        "Traditional crafts inventory control",
        "Heritage product marketing"
      ]
    },
    {
      id: 3,
      title: "Tourism & Hospitality Management",
      description: "Tailored Odoo solutions for businesses serving Al-Ahsa's growing tourism sector and UNESCO World Heritage sites.",
      icon: <Briefcase className="h-6 w-6 text-primary" />,
      features: [
        "Tour operation management",
        "Visitor experience optimization",
        "Heritage site service coordination"
      ]
    },
    {
      id: 4,
      title: "Education & Government Services",
      description: "Customized ERP implementations for Hafuf's educational institutions and government service organizations.",
      icon: <BookOpen className="h-6 w-6 text-primary" />,
      features: [
        "Academic institution management",
        "Student and faculty administration",
        "Government service process optimization"
      ]
    }
  ];
  
  const benefits = [
    {
      title: "Local Cultural Understanding",
      description: "Our consultants understand the unique cultural and business environment of Al-Ahsa region.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: "Agricultural Expertise",
      description: "Specialized knowledge in systems that support date farming and agricultural businesses central to Hafuf's economy.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: "Heritage Preservation Focus",
      description: "Solutions that balance modernization with preservation of traditional business practices important to the region.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: "Local Community Connection",
      description: "Strong relationships with local business networks and understanding of regional economic priorities.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    }
  ];
  
  const industries = [
    {
      name: "Agriculture & Food Production",
      description: "Tailored solutions for date farms, agricultural businesses, and food processing companies in Al-Ahsa oasis.",
      icon: <Tractor className="h-6 w-6 text-primary" />
    },
    {
      name: "Traditional Crafts & Manufacturing",
      description: "ERP systems supporting traditional industries, artisanal production, and local manufacturing in Hafuf.",
      icon: <Factory className="h-6 w-6 text-primary" />
    },
    {
      name: "Tourism & Heritage",
      description: "Specialized software for businesses serving visitors to Al-Ahsa's UNESCO World Heritage sites and cultural attractions.",
      icon: <LandPlot className="h-6 w-6 text-primary" />
    },
    {
      name: "Retail & Distribution",
      description: "Comprehensive solutions for Hafuf's retail businesses, markets, and regional distribution companies.",
      icon: <Store className="h-6 w-6 text-primary" />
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
    { name: "Ras Tanura", href: "/locations/odoo-ras-tanura" },
    { name: "Nairyah", href: "/locations/odoo-nairyah" }
  ];
  
  const faqs = [
    {
      question: "How do your Odoo implementations support agricultural businesses in Hafuf and Al-Ahsa?",
      answer: "Our Odoo implementations for agricultural businesses in Hafuf are specifically designed to address the unique aspects of farming in the Al-Ahsa oasis, particularly date cultivation. We incorporate specialized modules for crop planning that align with local growing seasons and traditional farming practices. Our systems include inventory management optimized for agricultural inputs and harvested products, with specific features for date grading, packing, and traceability. We implement quality control processes tailored to local and export market requirements for agricultural products. Additionally, our solutions integrate financial management with agricultural operations, providing clear visibility into farm profitability with cost tracking specific to oasis farming techniques. We also incorporate mobile access features that allow farm managers to update information from the field."
    },
    {
      question: "Can Odoo be configured to support traditional craft businesses while preserving heritage practices?",
      answer: "Yes, we specialize in configuring Odoo to support traditional craft businesses in Hafuf while respecting and preserving heritage practices. Our approach balances modernization with tradition by implementing digital inventory systems that include detailed documentation of traditional techniques and materials. We configure production tracking that accommodates artisanal production timelines and quality standards without imposing industrial-style metrics. For businesses producing traditional textiles, pottery, and palm crafts in Al-Ahsa, we implement e-commerce capabilities that tell the cultural story behind products and reach global markets while maintaining authentic production methods. Our systems also include knowledge management features to document and preserve traditional techniques, supporting the transfer of skills to younger generations while enhancing business efficiency."
    },
    {
      question: "How do you handle the unique requirements of tourism businesses associated with Al-Ahsa's UNESCO World Heritage sites?",
      answer: "For tourism businesses connected to Al-Ahsa's UNESCO World Heritage sites, we implement specialized Odoo solutions that balance visitor experience management with heritage preservation concerns. Our systems include tour booking and management capabilities with capacity controls that help prevent over-tourism at sensitive cultural sites. We configure visitor flow management tools that help optimize the experience while minimizing impact on heritage locations. For hospitality businesses serving cultural tourists, we implement Odoo with multi-language support and cultural information management. Our solutions also include specialized reporting that helps businesses demonstrate their adherence to UNESCO heritage site guidelines and sustainable tourism practices. Additionally, we implement interfaces optimized for mobile devices that allow tour guides and site managers to access and update information while conducting tours."
    },
    {
      question: "Do you offer training in Arabic for staff in Hafuf businesses?",
      answer: "Yes, we provide comprehensive training programs in Arabic for businesses in Hafuf. All our training materials and user interfaces are available in Arabic with correct right-to-left implementation. Our training team includes native Arabic speakers familiar with the local dialect and business terminology common in the Al-Ahsa region. We offer on-site training at your location in Hafuf as well as remote options. Our training programs are customized to address the specific needs of different user groups, from executive management to operational staff. We also provide ongoing support in Arabic, including help desk services and regular check-ins. Additionally, we develop customized Arabic documentation specific to your implementation, ensuring your team has reference materials that reflect your exact system configuration and business processes."
    },
    {
      question: "How does your Odoo consulting approach adapt to the more traditional business environment in Hafuf?",
      answer: "Our consulting approach in Hafuf is specifically adapted to respect the more traditional business environment while still delivering modern ERP benefits. We begin with extensive time dedicated to relationship building and understanding the unique cultural context of each business. Our consultants prioritize face-to-face meetings and personal connections over purely technical discussions. We adapt our implementation methodologies to incorporate more gradual change management appropriate for traditional organizations, often implementing systems in smaller phases with longer transition periods. When working with family businesses, which are common in Al-Ahsa, we take time to understand family dynamics and ensure our solutions respect established decision-making structures. Our approach emphasizes knowledge transfer and capability building to develop local expertise, and we're careful to present technology solutions in ways that complement rather than disrupt valued traditional business practices."
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "استشارات أودو في الهفوف | تخطيط موارد المؤسسات لمنطقة الأحساء | أكيوريت"
          : "Odoo Consultation in Hafuf | Al-Ahsa Region ERP | Accurate"
        }
        description={language === 'ar'
          ? "خدمات استشارات أودو المتخصصة للهفوف ومنطقة الأحساء. يقدم مستشارونا الخبراء حلول تخطيط موارد المؤسسات المخصصة للشركات الزراعية والصناعات التقليدية وقطاعات السياحة والتجزئة."
          : "Specialized Odoo consultation services for Hafuf and the Al-Ahsa region. Our expert consultants provide tailored ERP solutions for agricultural businesses, traditional industries, tourism, and retail sectors."
        }
        keywords={language === 'ar'
          ? [
              "استشارات أودو الهفوف",
              "حلول تخطيط موارد المؤسسات الأحساء",
              "أنظمة الأعمال الزراعية",
              "برنامج إدارة مزارع التمور",
              "تخطيط موارد المؤسسات للحرف التقليدية",
              "أنظمة السياحة التراثية",
              "برمجيات الأعمال الهفوف",
              "حلول الأعمال في المنطقة الشرقية",
              "أودو الأحساء"
            ]
          : [
              "Odoo consultation Hafuf", 
              "Al-Ahsa ERP solutions", 
              "Agricultural business systems", 
              "Date farm management software", 
              "Traditional crafts ERP", 
              "Heritage tourism systems", 
              "Hafuf business software", 
              "Eastern Province business solutions",
              "Odoo Al-Ahsa"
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
                  ? "استشارات أودو في الهفوف"
                  : "Odoo Consultation in Hafuf"
                }
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                {language === 'ar'
                  ? "خدمات استشارات أودو المتخصصة لتخطيط موارد المؤسسات للهفوف ومنطقة الأحساء. يقدم مستشارونا الخبراء حلولًا مخصصة للشركات الزراعية والصناعات التقليدية وعمليات السياحة وشركات التجزئة."
                  : "Specialized Odoo ERP consultation services for Hafuf and the Al-Ahsa region. Our expert consultants provide tailored solutions for agricultural businesses, traditional industries, tourism operations, and retail companies."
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
              <h2 className="text-3xl font-black text-[#000000] mb-4">Why Choose Our Odoo Consultation in Hafuf</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                We deliver specialized Odoo consultation services tailored to the unique cultural and business environment of Hafuf and the Al-Ahsa region.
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
              <h2 className="text-3xl font-black text-[#000000] mb-4">Our Odoo Consultation Services in Hafuf</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Specialized consultation services designed for the unique business landscape of Hafuf and the Al-Ahsa region.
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
              <h2 className="text-3xl font-black text-[#000000] mb-4">Industries We Serve in Hafuf</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Our Odoo consultation services are tailored to the key industries that drive the Al-Ahsa regional economy.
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
                Beyond Hafuf, we provide expert Odoo consultation services across Saudi Arabia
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
                Common questions about our Odoo consultation services in Hafuf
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
            <h2 className="text-3xl font-black mb-4">Enhance Your Hafuf Business with Odoo</h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              Contact our specialized consultants today to discuss how we can optimize your operations with tailored Odoo ERP solutions for the unique business environment of Hafuf and Al-Ahsa.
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
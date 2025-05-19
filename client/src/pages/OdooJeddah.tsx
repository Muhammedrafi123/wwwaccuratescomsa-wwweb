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
  Store,
  ShieldCheck,
  Trophy,
  Users,
  Calendar,
  Blocks,
  ChevronDown,
  Globe,
  Hotel,
  BarChart,
  Wallet
} from "lucide-react";

export default function OdooJeddah() {
  const { language } = useLanguage();
  const consultationServices = [
    {
      id: 1,
      title: "Import/Export Business Solutions",
      description: "Specialized Odoo consultation for Jeddah's trading companies leveraging the city's position as Saudi Arabia's primary trade gateway.",
      icon: <Globe className="h-6 w-6 text-primary" />,
      features: [
        "International trade operations optimization",
        "Customs and compliance automation",
        "Multi-currency and international tax handling"
      ]
    },
    {
      id: 2,
      title: "Retail & Hospitality ERP",
      description: "Tailored Odoo solutions for Jeddah's vibrant retail and hospitality sectors, supporting the city's position as a commercial hub.",
      icon: <Hotel className="h-6 w-6 text-primary" />,
      features: [
        "Integrated POS for retail and hospitality",
        "Visitor and tourism business management",
        "Multi-location inventory management"
      ]
    },
    {
      id: 3,
      title: "Business Intelligence Integration",
      description: "Enhanced analytics and reporting solutions to give Jeddah businesses actionable insights from their operational data.",
      icon: <BarChart className="h-6 w-6 text-primary" />,
      features: [
        "Custom KPI dashboards for Jeddah markets",
        "Predictive analytics for seasonal businesses",
        "Real-time business performance monitoring"
      ]
    },
    {
      id: 4,
      title: "Financial Services Solutions",
      description: "Specialized Odoo implementations for Jeddah's financial service providers, investment firms, and corporate finance departments.",
      icon: <Wallet className="h-6 w-6 text-primary" />,
      features: [
        "Regulatory compliance automation",
        "Multi-entity financial consolidation",
        "Investor relationship management"
      ]
    }
  ];
  
  const benefits = [
    {
      title: "Commercial Hub Expertise",
      description: "Our consultants understand the unique business landscape of Jeddah as the commercial capital of western Saudi Arabia.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: "International Trade Focus",
      description: "Specialized knowledge in systems that support international trade operations central to Jeddah's economy.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: "Hospitality & Tourism Support",
      description: "Solutions optimized for businesses serving Jeddah's role as a gateway city for Hajj, Umrah, and tourism.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: "Multilingual Implementation",
      description: "Fully bilingual implementation supporting Jeddah's diverse international business community.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    }
  ];
  
  const industries = [
    {
      name: "Import & Export Trading",
      description: "Optimized solutions for trading companies leveraging Jeddah Islamic Port and King Abdulaziz International Airport.",
      icon: <Ship className="h-6 w-6 text-primary" />
    },
    {
      name: "Retail & E-commerce",
      description: "Integrated solutions for Jeddah's extensive retail sector, from traditional souks to modern shopping centers.",
      icon: <Store className="h-6 w-6 text-primary" />
    },
    {
      name: "Hospitality & Tourism",
      description: "Specialized ERP implementations for hotels, tour operators, and hospitality businesses serving Jeddah's visitors.",
      icon: <Hotel className="h-6 w-6 text-primary" />
    },
    {
      name: "Corporate & Financial Services",
      description: "Tailored solutions for Jeddah's corporate headquarters, financial institutions, and business service providers.",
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
    { name: "Ras Tanura", href: "/locations/odoo-ras-tanura" },
    { name: "Hafuf", href: "/locations/odoo-hafuf" },
    { name: "Nairyah", href: "/locations/odoo-nairyah" }
  ];
  
  const faqs = [
    {
      question: "How does your Odoo consultation approach address the unique needs of Jeddah's import/export businesses?",
      answer: "Our approach for Jeddah's import/export businesses incorporates specialized features that address the unique challenges of operating through Jeddah Islamic Port and King Abdulaziz International Airport. We focus on implementing comprehensive customs documentation management, international shipping tracking, and multi-currency handling capabilities within Odoo. Our consultants in Jeddah have direct experience with the local customs procedures and documentation requirements. We configure Odoo to streamline interactions with customs authorities and shipping agents specific to Jeddah's ports of entry. Additionally, we implement trade compliance checks and international business partner management features tailored to the international trade ecosystem that defines Jeddah's economy."
    },
    {
      question: "Can you support the seasonal nature of many Jeddah businesses related to Hajj and Umrah?",
      answer: "Absolutely. We have developed specialized Odoo configurations for businesses in Jeddah that experience significant seasonal fluctuations due to Hajj, Umrah, and tourism seasons. Our consultation process includes analyzing your historical seasonal patterns and implementing forecasting tools that help prepare for peak periods. We configure Odoo to handle flexible resource allocation, temporary staff management, and scalable inventory planning. For hospitality and service providers, we implement capacity management features that optimize operations during high-demand periods. Our solutions also include advanced reporting that compares performance across different seasons and years, providing valuable insights for continuous improvement of your seasonal business operations in Jeddah."
    },
    {
      question: "How do you handle the multilingual and multicultural requirements of businesses in Jeddah?",
      answer: "For Jeddah's diverse business environment, we implement fully multilingual Odoo solutions that support Arabic, English, and additional languages as needed. Our interface configurations allow users to switch languages seamlessly while maintaining consistent data across all languages. We implement multilingual document generation for invoices, purchase orders, and customer communications. Our team in Jeddah includes consultants fluent in multiple languages who can provide training and support in the languages most comfortable for your staff. We also configure Odoo to handle the cultural nuances of doing business in Jeddah, including appropriate date formats, calendar integrations (Hijri and Gregorian), and culturally sensitive workflow processes that respect local business customs."
    },
    {
      question: "Do you offer specialized retail and e-commerce solutions for Jeddah businesses?",
      answer: "Yes, we provide comprehensive retail and e-commerce solutions tailored specifically for the Jeddah market. Our implementations include integrated point-of-sale systems that work seamlessly across physical stores in Jeddah's major shopping districts and e-commerce platforms. We configure Odoo to handle the unique aspects of Jeddah's retail environment, including localized payment methods popular in the Western Province, integration with preferred local delivery services, and multichannel inventory management. Our e-commerce solutions support Arabic right-to-left interfaces and content management, while our POS configurations are optimized for the high-volume transactions common in Jeddah's retail centers. We also implement customer loyalty programs tailored to the shopping patterns observed in Jeddah's consumer market."
    },
    {
      question: "How do you ensure data security and compliance for financial service firms in Jeddah?",
      answer: "For financial service firms in Jeddah, we implement Odoo with enhanced security measures that meet the strict requirements of the sector. Our implementation includes advanced user permission controls, comprehensive audit trails, and data encryption both in transit and at rest. We ensure compliance with Saudi Arabian Monetary Authority (SAMA) regulations and configure Odoo to generate the required compliance reports automatically. Our team stays current with evolving financial regulations in Saudi Arabia and provides regular system updates to maintain compliance. We implement secure client portal functionalities for financial service providers and ensure that all data handling procedures adhere to best practices for financial data protection. Additionally, we can configure segregated data environments when needed for particular compliance requirements."
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "استشارات أودو في جدة | خبراء تخطيط موارد المؤسسات التجارية | أكيوريت"
          : "Odoo Consultation in Jeddah | Commercial ERP Experts | Accurate"
        }
        description={language === 'ar'
          ? "خدمات استشارات أودو المتخصصة للشركات في جدة. يقدم مستشارونا الخبراء حلول تخطيط موارد المؤسسات المخصصة لقطاعات التجارة والتجزئة والضيافة والشركات في بوابة المملكة العربية السعودية التجارية."
          : "Specialized Odoo consultation services for Jeddah businesses. Our expert consultants provide tailored ERP solutions for trading, retail, hospitality, and corporate sectors in Saudi Arabia's commercial gateway."
        }
        keywords={language === 'ar'
          ? [
              "استشارات أودو جدة",
              "تخطيط موارد المؤسسات للاستيراد والتصدير جدة",
              "تخطيط موارد المؤسسات للتجزئة المنطقة الغربية",
              "أنظمة الأعمال جدة",
              "تخطيط موارد المؤسسات للضيافة جدة",
              "برمجيات شركات التجارة",
              "حلول التجارة الإلكترونية جدة",
              "تخطيط موارد المؤسسات للخدمات المالية",
              "أودو غرب المملكة العربية السعودية"
            ]
          : [
              "Odoo consultation Jeddah", 
              "Import export ERP Jeddah", 
              "Retail ERP Western Province", 
              "Jeddah business systems", 
              "Hospitality ERP Jeddah", 
              "Trading company software", 
              "E-commerce solutions Jeddah", 
              "Financial services ERP",
              "Odoo Western Saudi Arabia"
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
                  ? "استشارات أودو في جدة"
                  : "Odoo Consultation in Jeddah"
                }
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                {language === 'ar'
                  ? "خدمات استشارات أودو المتخصصة لتخطيط موارد المؤسسات للشركات في جدة، البوابة التجارية للمملكة العربية السعودية. يقدم مستشارونا الخبراء حلولًا مخصصة لقطاعات التجارة والتجزئة والضيافة والشركات."
                  : "Specialized Odoo ERP consultation services for businesses in Jeddah, Saudi Arabia's commercial gateway. Our expert consultants provide tailored solutions for trading, retail, hospitality, and corporate sectors."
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
              <h2 className="text-3xl font-black text-[#000000] mb-4">Why Choose Our Odoo Consultation in Jeddah</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                We deliver specialized Odoo consultation services tailored to Jeddah's unique position as the commercial and tourism gateway of western Saudi Arabia.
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
              <h2 className="text-3xl font-black text-[#000000] mb-4">Our Odoo Consultation Services in Jeddah</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Specialized consultation services designed for the diverse business landscape of Jeddah's commercial sector.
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
              <h2 className="text-3xl font-black text-[#000000] mb-4">Industries We Serve in Jeddah</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Our Odoo consultation services are tailored to the key industries that drive Jeddah's economy.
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
                Beyond Jeddah, we provide expert Odoo consultation services across Saudi Arabia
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
                Common questions about our Odoo consultation services in Jeddah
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
            <h2 className="text-3xl font-black mb-4">Transform Your Jeddah Business with Odoo</h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              Contact our specialized consultants today to discuss how we can optimize your operations with tailored Odoo ERP solutions for Jeddah's commercial environment.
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
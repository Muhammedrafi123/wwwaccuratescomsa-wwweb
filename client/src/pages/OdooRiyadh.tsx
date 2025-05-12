import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import { 
  CheckCircle2, 
  ArrowRight,
  Building2,
  Store,
  GraduationCap,
  Construction
} from "lucide-react";

export default function OdooRiyadh() {
  const odooServices = [
    {
      id: 1,
      title: "Odoo Consultation",
      description: "Our experienced consultants assess your business needs, identify requirements, and provide tailored Odoo solutions. We ensure your Riyadh business gets maximum value from Odoo ERP implementation.",
      icon: <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="60" height="60" rx="8" fill="#1EA18C" fillOpacity="0.1"/>
              <path d="M15 20H45V40H15V20Z" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M15 25H45" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M25 40V25" stroke="#1EA18C" strokeWidth="2"/>
              <circle cx="20" cy="22.5" r="1.5" fill="#1EA18C"/>
              <circle cx="25" cy="22.5" r="1.5" fill="#1EA18C"/>
              <circle cx="30" cy="22.5" r="1.5" fill="#1EA18C"/>
              <path d="M30 32L35 36L40 30" stroke="#1EA18C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>,
      buttonText: "Explore Consultation",
      href: "/services/odoo-consultation"
    },
    {
      id: 2,
      title: "Odoo Gap Analysis",
      description: "Comprehensive analysis to identify gaps between your current processes and Odoo capabilities. We map your Riyadh business requirements against Odoo features to ensure seamless implementation.",
      icon: <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="60" height="60" rx="8" fill="#1EA18C" fillOpacity="0.1"/>
              <path d="M20 15L20 45" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M15 40L45 40" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M25 30L30 25L35 30L40 20" stroke="#1EA18C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="25" cy="30" r="2" fill="#1EA18C"/>
              <circle cx="30" cy="25" r="2" fill="#1EA18C"/>
              <circle cx="35" cy="30" r="2" fill="#1EA18C"/>
              <circle cx="40" cy="20" r="2" fill="#1EA18C"/>
            </svg>,
      buttonText: "Learn About Gap Analysis",
      href: "/services/odoo-gap-analysis"
    },
    {
      id: 3,
      title: "Odoo Customization",
      description: "Tailored solutions to meet specific requirements of businesses in Riyadh. Our developers create custom modules and modify existing ones to perfectly align with your unique business processes.",
      icon: <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="60" height="60" rx="8" fill="#1EA18C" fillOpacity="0.1"/>
              <path d="M27 33L20 40L24 44L31 37" stroke="#1EA18C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M36 24L43 17L39 13L32 20" stroke="#1EA18C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M29 31L33 27" stroke="#1EA18C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M20 40L16 44" stroke="#1EA18C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M43 17L47 13" stroke="#1EA18C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="34" cy="26" r="8" stroke="#1EA18C" strokeWidth="2"/>
            </svg>,
      buttonText: "Explore Customization",
      href: "/services/odoo-customization"
    },
    {
      id: 4,
      title: "Odoo ERP Implementation",
      description: "End-to-end implementation services for businesses in Riyadh. We handle everything from installation and configuration to data migration, user training, and go-live support, ensuring a smooth transition.",
      icon: <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="60" height="60" rx="8" fill="#1EA18C" fillOpacity="0.1"/>
              <rect x="15" y="15" width="30" height="30" rx="2" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M15 25H45" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M25 45L25 25" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M35 45L35 25" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M15 35L45 35" stroke="#1EA18C" strokeWidth="2"/>
              <circle cx="20" cy="20" r="2" fill="#1EA18C"/>
              <circle cx="30" cy="20" r="2" fill="#1EA18C"/>
              <circle cx="40" cy="20" r="2" fill="#1EA18C"/>
              <circle cx="20" cy="30" r="2" fill="#1EA18C"/>
              <circle cx="30" cy="30" r="2" fill="#1EA18C"/>
              <circle cx="40" cy="30" r="2" fill="#1EA18C"/>
              <circle cx="20" cy="40" r="2" fill="#1EA18C"/>
              <circle cx="30" cy="40" r="2" fill="#1EA18C"/>
              <circle cx="40" cy="40" r="2" fill="#1EA18C"/>
            </svg>,
      buttonText: "Explore Implementation",
      href: "/services/odoo-implementation"
    },
    {
      id: 5,
      title: "Odoo Migration",
      description: "Smooth migration services for upgrading to newer Odoo versions or transitioning from legacy systems. Our experts ensure zero data loss and minimal business disruption for organizations in Riyadh.",
      icon: <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="60" height="60" rx="8" fill="#1EA18C" fillOpacity="0.1"/>
              <path d="M20 15H40V25L45 25L30 40L15 25H20V15Z" stroke="#1EA18C" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M25 22H35M25 18H35" stroke="#1EA18C" strokeWidth="2" strokeLinecap="round"/>
              <path d="M25 40V45H35V40" stroke="#1EA18C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>,
      buttonText: "Explore Migration Services",
      href: "/services/odoo-migration"
    },
    {
      id: 6,
      title: "Odoo Training & Support",
      description: "Comprehensive training and ongoing support for businesses in Riyadh. We equip your team with skills to use Odoo efficiently and provide timely assistance to resolve issues as they arise.",
      icon: <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="60" height="60" rx="8" fill="#1EA18C" fillOpacity="0.1"/>
              <path d="M23 20C23 18.3431 24.3431 17 26 17H34C35.6569 17 37 18.3431 37 20V27C37 28.6569 35.6569 30 34 30H26C24.3431 30 23 28.6569 23 27V20Z" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M23 24H37" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M30 30V36" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M24 36H36" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M20 42C22.5 40 25 40 30 40C35 40 37.5 40 40 42" stroke="#1EA18C" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="30" cy="21.5" r="1.5" fill="#1EA18C"/>
            </svg>,
      buttonText: "Explore Training & Support",
      href: "/services/odoo-training-support"
    },
    {
      id: 7,
      title: "Odoo Integration",
      description: "Seamless integration of Odoo with other business applications such as payment gateways, CRM, e-commerce platforms, and more. Our integration services help Riyadh businesses create a unified technology ecosystem.",
      icon: <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="60" height="60" rx="8" fill="#1EA18C" fillOpacity="0.1"/>
              <circle cx="20" cy="20" r="6" stroke="#1EA18C" strokeWidth="2"/>
              <circle cx="40" cy="20" r="6" stroke="#1EA18C" strokeWidth="2"/>
              <circle cx="20" cy="40" r="6" stroke="#1EA18C" strokeWidth="2"/>
              <circle cx="40" cy="40" r="6" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M26 20H34" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M20 26V34" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M40 26V34" stroke="#1EA18C" strokeWidth="2"/>
              <path d="M26 40H34" stroke="#1EA18C" strokeWidth="2"/>
            </svg>,
      buttonText: "Explore Integration Services",
      href: "/services/odoo-integration"
    }
  ];
  
  const benefits = [
    {
      title: "Cost-Effective",
      description: "Reduce your operational costs with streamlined business processes and automation.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: "Unified Platform",
      description: "Manage all business operations from a single platform for better efficiency.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: "Scalable & Flexible",
      description: "Grows with your business while adapting to your changing needs.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: "Local Support in Riyadh",
      description: "Get dedicated support from our team based in Saudi Arabia.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: "Arabic & English Support",
      description: "Fully bilingual implementation and support in both languages.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    }
  ];
  
  const industries = [
    {
      name: "Manufacturing",
      description: "Streamline production, inventory, and supply chain with Odoo Manufacturing in Riyadh.",
      icon: <Building2 className="h-6 w-6 text-primary" />
    },
    {
      name: "Retail & E-commerce",
      description: "Manage in-store and online sales seamlessly with Odoo POS and E-commerce.",
      icon: <Store className="h-6 w-6 text-primary" />
    },
    {
      name: "Trading & Distribution",
      description: "Optimize your distribution operations with comprehensive inventory management.",
      icon: <GraduationCap className="h-6 w-6 text-primary" />
    },
    {
      name: "Construction & Contracting",
      description: "Track projects, manage resources, and control costs effectively with Odoo.",
      icon: <Construction className="h-6 w-6 text-primary" />
    }
  ];

  return (
    <>
      <SEO
        title="Odoo Riyadh | Leading Odoo ERP Partner in Riyadh, Saudi Arabia"
        description="Accurate is your trusted Odoo ERP partner in Riyadh, offering implementation, customization, training & support services. Boost your business efficiency with our tailored Odoo solutions."
        keywords={[
          "Odoo Riyadh", 
          "Odoo ERP Riyadh", 
          "Odoo implementation Riyadh", 
          "Odoo partner Saudi Arabia", 
          "ERP solutions Riyadh", 
          "Odoo consultants Riyadh", 
          "Business management software Riyadh", 
          "Odoo customization Saudi Arabia",
          "Odoo Arabic support Riyadh"
        ]}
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
                Odoo Riyadh: The Ultimate Business Management Solution
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                A leading Odoo ERP solutions provider committed to helping businesses in Riyadh optimize their operations through powerful, integrated business software. Our expert team delivers complete Odoo implementation, customization, and support services to help Riyadh companies achieve greater productivity.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild className="rounded-full" size="lg">
                  <Link href="/contact">Schedule a Consultation</Link>
                </Button>
                <Button variant="outline" asChild className="rounded-full" size="lg">
                  <Link href="/services">Explore Our Services</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Odoo ERP Services by Accurate</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                We offer comprehensive Odoo ERP services tailored to meet the specific needs of businesses in Riyadh, Saudi Arabia.
              </p>
            </div>
            
            <div className="space-y-12">
              {odooServices.map((service) => (
                <div key={service.id} className="flex flex-col md:flex-row gap-6 bg-gray-50 rounded-xl p-6 relative overflow-hidden">
                  <div className="md:w-2/3">
                    <div className="flex items-center gap-4 mb-3">
                      <div className="flex-shrink-0">
                        {service.icon}
                      </div>
                      <h3 className="text-xl font-black text-[#000000]">{service.id}. {service.title}</h3>
                    </div>
                    <p className="text-gray-700 mb-4">{service.description}</p>
                    <Button asChild className="rounded-full text-sm" size="sm">
                      <Link href={service.href}>
                        {service.buttonText} <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                  {service.id % 2 === 0 && (
                    <div className="md:w-1/3 flex justify-center items-center">
                      <div className="w-48 h-48 relative">
                        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-primary/10 absolute">
                          <path fill="currentColor" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.6,90,-16.3,88.5,-1.5C87,13.4,81.5,26.8,73.7,38.7C65.8,50.6,55.7,61,43.3,67.3C30.9,73.5,15.4,75.6,0.7,74.5C-14,73.5,-28.1,69.4,-41.2,62.5C-54.4,55.6,-66.6,45.9,-73.5,33.3C-80.3,20.7,-81.8,5.2,-79.2,-9.4C-76.6,-24,-70,-37.8,-60,-47.9C-50.1,-58.1,-36.8,-64.6,-23.7,-72C-10.6,-79.3,2.3,-87.4,16.4,-86.9C30.5,-86.4,60.7,-83.5,44.7,-76.4Z" transform="translate(100 100)" />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="120" height="120" rx="60" fill="#1EA18C" fillOpacity="0.1"/>
                            <path d="M40 40H80V80H40V40Z" stroke="#1EA18C" strokeWidth="2"/>
                            <path d="M60 40V80" stroke="#1EA18C" strokeWidth="2"/>
                            <path d="M40 60H80" stroke="#1EA18C" strokeWidth="2"/>
                            <circle cx="50" cy="50" r="4" fill="#1EA18C"/>
                            <circle cx="70" cy="50" r="4" fill="#1EA18C"/>
                            <circle cx="50" cy="70" r="4" fill="#1EA18C"/>
                            <circle cx="70" cy="70" r="4" fill="#1EA18C"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Odoo Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Why Choose Odoo ERP for Your Business in Riyadh?</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Odoo provides a comprehensive suite of business applications that integrate seamlessly to address all your operational needs.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => (
                <Card key={index} className="bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      {benefit.icon}
                      <h3 className="font-bold text-lg text-[#000000]">{benefit.title}</h3>
                    </div>
                    <p className="text-gray-700">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Industries Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Odoo ERP for Different Industries in Riyadh</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Our Odoo implementation services are tailored to meet the specific needs of various industries in Riyadh.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {industries.map((industry, index) => (
                <div key={index} className="flex flex-col items-center text-center bg-gray-50 rounded-lg p-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    {industry.icon}
                  </div>
                  <h3 className="font-bold text-lg text-[#000000] mb-2">{industry.name}</h3>
                  <p className="text-gray-700 text-sm">{industry.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-black mb-4">Odoo Riyadh: Get Started with Accurate</h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              Ready to transform your business operations with Odoo ERP? Contact our team of Odoo experts in Riyadh for a personalized consultation.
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
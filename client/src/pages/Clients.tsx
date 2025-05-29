import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import Testimonials from "@/components/home/Testimonials";

// Import client logos
import absoluteSolutionsLogo from "@assets/Absolute Solutions Co.png";
import advancedLinesGroupLogo from "@assets/Advanced Lines Group.jpg";
import advancedLinesTransportationLogo from "@assets/Advanced Lines Transportation.png";
import alAtkaalLogo from "@assets/Al Atkaal.png";
import alFarajArtsLogo from "@assets/Al Faraj Arts.png";
import alKharoubiLogo from "@assets/Al Kharoubi Est..png";
import amdadSolutionsLogo from "@assets/Amdad Solutions.png";
import completeSolutionsLogo from "@assets/Complete Solutions.png";
import dammamNurseriesLogo from "@assets/Dammam Nurseries.png";
import dammamWireMeshLogo from "@assets/Dammam Wire Mesh Coating and Wires Company.png";
import dareenInternationalLogo from "@assets/Dareen International Security and Safety Co..png";
import delmasApparelsLogo from "@assets/Delmas Apparels (Pvt.) Ltd.​.jpg";
import gulfConsolidatedLogo from "@assets/Gulf Consolidated.png";
import gulfMarineLogo from "@assets/Gulf Marine.png";
import industrialTechnologyLogo from "@assets/Industrial Technology Co Ltd.png";
import innovationsEquipmentLogo from "@assets/Innovations Equipment Rental Co..png";
import nawafAlMelihiLogo from "@assets/Nawaf Al- Melihi Contracting Est..png";
import petrogistixLogo from "@assets/Petrogistix.png";
import relianceSteelLogo from "@assets/Reliance Steel Industries Company.png";
import saudiCyprianLogo from "@assets/Saudi Cyprian Construction Co.jpg";
import tanajibHoldingLogo from "@assets/Tanajib holding.png";
import technicalTradeLogo from "@assets/TECHNICAL TRADE COMPANY FOR TRADING.png";
import transformLineLogo from "@assets/Transform Line Trading Est..png";
import zamilEasternLogo from "@assets/Zamil Eastern Morris Cranes.png";
import zamilPromechLogo from "@assets/ZAMIL PROMECH.png";

export default function Clients() {
  const { t } = useLanguage();

  // Client data with logos
  const clientsByCategory = {
    construction: [
      { 
        name: "Saudi Cyprian Construction Co. Ltd.", 
        location: "Al Jubail",
        logo: saudiCyprianLogo
      },
      { 
        name: "Al Atkaal Company Limited", 
        location: "Dammam",
        logo: alAtkaalLogo
      },
      { 
        name: "Nawaf Al-Melihi Contracting Est.", 
        location: "Riyadh",
        logo: nawafAlMelihiLogo
      }
    ],
    retail: [
      { 
        name: "Al Faraj Arts & Glass", 
        location: "Dammam",
        logo: alFarajArtsLogo
      },
      { 
        name: "Technical Trade Company", 
        location: "Riyadh",
        logo: technicalTradeLogo
      },
      { 
        name: "Dammam Nurseries", 
        location: "Dammam",
        logo: dammamNurseriesLogo
      },
      { 
        name: "Dareen International Security and Safety Co.", 
        location: "Jeddah",
        logo: dareenInternationalLogo
      }
    ],
    manufacturing: [
      { 
        name: "Zamil Eastern Morris Cranes", 
        location: "Dammam",
        logo: zamilEasternLogo
      },
      { 
        name: "Zamil Promech", 
        location: "Dammam",
        logo: zamilPromechLogo
      },
      { 
        name: "Dammam Wire Mesh Coating and Wires Company", 
        location: "Dammam",
        logo: dammamWireMeshLogo
      },
      { 
        name: "Reliance Steel Industries Company", 
        location: "Dammam",
        logo: relianceSteelLogo
      },
      { 
        name: "Industrial Technology Co. Ltd.", 
        location: "Jeddah",
        logo: industrialTechnologyLogo
      },
      { 
        name: "Transform Line Trading Est.", 
        location: "Al Khobar",
        logo: transformLineLogo
      }
    ],
    contracting: [
      { 
        name: "Petrogistix LLC", 
        location: "Jeddah",
        logo: petrogistixLogo
      },
      { 
        name: "Nawaf Al-Melihi Contracting Est.", 
        location: "Al Khobar",
        logo: nawafAlMelihiLogo
      },
      { 
        name: "Tanajib Holding", 
        location: "Al Khobar",
        logo: tanajibHoldingLogo
      },
      { 
        name: "Al Kharoubi Est.", 
        location: "Dammam",
        logo: alKharoubiLogo
      },
      { 
        name: "Amdad Solutions Company Ltd.", 
        location: "Qatif",
        logo: amdadSolutionsLogo
      },
      { 
        name: "Absolute Solutions Company for Iron", 
        location: "Al Jubail",
        logo: absoluteSolutionsLogo
      }
    ],
    rental: [
      { 
        name: "Advanced Lines Group", 
        location: "Al Khobar",
        logo: advancedLinesGroupLogo
      },
      { 
        name: "Innovations Equipment Rental Co.", 
        location: "Al Khobar",
        logo: innovationsEquipmentLogo
      },
      { 
        name: "Gulf Consolidated", 
        location: "Dammam",
        logo: gulfConsolidatedLogo
      }
    ],
    transportation: [
      { 
        name: "Advanced Lines Transportation", 
        location: "Al Khobar",
        logo: advancedLinesTransportationLogo
      },
      { 
        name: "Gulf Marine", 
        location: "Dammam",
        logo: gulfMarineLogo
      },
      { 
        name: "Delmas Apparels (Pvt.) Ltd.", 
        location: "Riyadh",
        logo: delmasApparelsLogo
      }
    ]
  };

  return (
    <>
      <SEO
        title="Our Clientele | Accurate Management Systems"
        description="Discover our impressive list of clients across construction, retail, manufacturing, contracting, rental, and transportation sectors in Saudi Arabia."
        keywords={[
          "Odoo clients Saudi Arabia", 
          "ERP clients Dammam", 
          "Saudi construction ERP", 
          "Odoo retail clients", 
          "manufacturing ERP customers",
          "Saudi contracting companies",
          "Al Jubail ERP implementation",
          "Dammam business software clients"
        ]}
        ogType="website"
      />

      <main>
        {/* Hero Section */}
        <section className="relative py-16 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl font-black text-[#000000] mb-4">Our Clientele</h1>
              <p className="text-lg mb-6">
                Trusted by leading organizations across Saudi Arabia
              </p>
              <div className="flex justify-center items-center space-x-6 mb-8">
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-bold text-primary mb-1">100+</span>
                  <span className="text-sm text-gray-600">Happy Clients</span>
                </div>
                <div className="h-12 w-px bg-gray-300"></div>
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-bold text-primary mb-1">12+</span>
                  <span className="text-sm text-gray-600">Years Experience</span>
                </div>
                <div className="h-12 w-px bg-gray-300"></div>
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-bold text-primary mb-1">6</span>
                  <span className="text-sm text-gray-600">Industries Served</span>
                </div>
              </div>
              <Button asChild size="lg" className="rounded-full">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Construction Clients */}
        <section className="py-12 border-b border-gray-200">
          <div className="container mx-auto px-4">
            <h2 className="text-xl font-black text-[#000000] uppercase mb-8 text-center">CONSTRUCTION</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {clientsByCategory.construction.map((client, index) => (
                <div key={index} className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-24 w-full flex items-center justify-center mb-4">
                    <img 
                      src={client.logo} 
                      alt={`${client.name} logo`} 
                      className="h-20 object-contain"
                    />
                  </div>
                  <h3 className="font-bold text-center">{client.name}</h3>
                  <p className="text-sm text-gray-500 text-center">{client.location}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Retail Clients */}
        <section className="py-12 border-b border-gray-200">
          <div className="container mx-auto px-4">
            <h2 className="text-xl font-black text-[#000000] uppercase mb-8 text-center">RETAIL</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {clientsByCategory.retail.map((client, index) => (
                <div key={index} className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-24 w-full flex items-center justify-center mb-4">
                    <img 
                      src={client.logo} 
                      alt={`${client.name} logo`} 
                      className="h-20 object-contain"
                    />
                  </div>
                  <h3 className="font-bold text-center">{client.name}</h3>
                  <p className="text-sm text-gray-500 text-center">{client.location}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Manufacturing Clients */}
        <section className="py-12 border-b border-gray-200">
          <div className="container mx-auto px-4">
            <h2 className="text-xl font-black text-[#000000] uppercase mb-8 text-center">MANUFACTURING</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {clientsByCategory.manufacturing.map((client, index) => (
                <div key={index} className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-24 w-full flex items-center justify-center mb-4">
                    <img 
                      src={client.logo} 
                      alt={`${client.name} logo`} 
                      className="h-20 object-contain"
                    />
                  </div>
                  <h3 className="font-bold text-center">{client.name}</h3>
                  <p className="text-sm text-gray-500 text-center">{client.location}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contracting Clients */}
        <section className="py-12 border-b border-gray-200">
          <div className="container mx-auto px-4">
            <h2 className="text-xl font-black text-[#000000] uppercase mb-8 text-center">CONTRACTING</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {clientsByCategory.contracting.map((client, index) => (
                <div key={index} className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-24 w-full flex items-center justify-center mb-4">
                    <img 
                      src={client.logo} 
                      alt={`${client.name} logo`} 
                      className="h-20 object-contain"
                    />
                  </div>
                  <h3 className="font-bold text-center">{client.name}</h3>
                  <p className="text-sm text-gray-500 text-center">{client.location}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Rental Clients */}
        <section className="py-12 border-b border-gray-200">
          <div className="container mx-auto px-4">
            <h2 className="text-xl font-black text-[#000000] uppercase mb-8 text-center">RENTAL</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {clientsByCategory.rental.map((client, index) => (
                <div key={index} className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-24 w-full flex items-center justify-center mb-4">
                    <img 
                      src={client.logo} 
                      alt={`${client.name} logo`} 
                      className="h-20 object-contain"
                    />
                  </div>
                  <h3 className="font-bold text-center">{client.name}</h3>
                  <p className="text-sm text-gray-500 text-center">{client.location}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Transportation Clients */}
        <section className="py-12 border-b border-gray-200">
          <div className="container mx-auto px-4">
            <h2 className="text-xl font-black text-[#000000] uppercase mb-8 text-center">TRANSPORTATION</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {clientsByCategory.transportation.map((client, index) => (
                <div key={index} className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-24 w-full flex items-center justify-center mb-4">
                    <img 
                      src={client.logo} 
                      alt={`${client.name} logo`} 
                      className="h-20 object-contain"
                    />
                  </div>
                  <h3 className="font-bold text-center">{client.name}</h3>
                  <p className="text-sm text-gray-500 text-center">{client.location}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] text-center mb-12">What Our Clients Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="h-12 w-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mr-4">ZE</div>
                  <div>
                    <h4 className="font-bold">Operations Director</h4>
                    <p className="text-sm text-gray-600">Zamil Eastern Morris Cranes</p>
                  </div>
                </div>
                <div className="text-yellow-400 flex mb-2">★★★★★</div>
                <p className="text-gray-700">
                  "Accurate Management Systems has revolutionized our operational efficiency with their Odoo implementation. Their understanding of manufacturing workflows is exceptional."
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="h-12 w-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mr-4">SC</div>
                  <div>
                    <h4 className="font-bold">Finance Manager</h4>
                    <p className="text-sm text-gray-600">Saudi Cyprian Construction</p>
                  </div>
                </div>
                <div className="text-yellow-400 flex mb-2">★★★★★</div>
                <p className="text-gray-700">
                  "The team at Accurate provided a seamless transition to Odoo ERP. Their continued support has been invaluable to our construction operations."
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="h-12 w-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mr-4">DI</div>
                  <div>
                    <h4 className="font-bold">IT Director</h4>
                    <p className="text-sm text-gray-600">Dareen International</p>
                  </div>
                </div>
                <div className="text-yellow-400 flex mb-2">★★★★★</div>
                <p className="text-gray-700">
                  "From initial consultation to implementation and support, Accurate has been a trusted partner in our digital transformation journey."
                </p>
              </div>
            </div>
          </div>
        </section>
        
        {/* Trust Badges Section */}
        <section className="py-12 bg-white border-t border-b border-gray-200">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl font-black text-[#000000] mb-8">Why Clients Trust Us</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="flex flex-col items-center">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path><path d="m14.5 9-5 5"></path><path d="m9.5 9 5 5"></path></svg>
                </div>
                <h3 className="font-bold">Certified Odoo Partner</h3>
                <p className="text-sm text-gray-600 mt-1">Official Odoo Silver Partner in Saudi Arabia</p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M12 3c1.2 0 2.4.6 3 1.5a4 4 0 0 0 5.5 5.5c.9.6 1.5 1.8 1.5 3s-.6 2.4-1.5 3a4 4 0 0 0-5.5 5.5c-.6.9-1.8 1.5-3 1.5s-2.4-.6-3-1.5a4 4 0 0 0-5.5-5.5C3.6 15.4 3 14.2 3 13s.6-2.4 1.5-3a4 4 0 0 0 5.5-5.5C10.6 3.6 10.8 3 12 3"></path><circle cx="12" cy="13" r="2"></circle></svg>
                </div>
                <h3 className="font-bold">ZATCA Compliance</h3>
                <p className="text-sm text-gray-600 mt-1">Fully compliant with e-invoicing regulations</p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z"></path><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"></path></svg>
                </div>
                <h3 className="font-bold">Local Support</h3>
                <p className="text-sm text-gray-600 mt-1">24/7 support in both Arabic and English</p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path><path d="M8 11h6"></path><path d="M11 8v6"></path></svg>
                </div>
                <h3 className="font-bold">Custom Solutions</h3>
                <p className="text-sm text-gray-600 mt-1">Tailored to Saudi business requirements</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] text-center mb-12">Frequently Asked Questions</h2>
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-black text-[#000000] mb-2">How does Accurate select its clients?</h3>
                <p className="text-gray-700">
                  We work with businesses of all sizes across Saudi Arabia and beyond. Our client selection focuses on organizations committed to digital transformation and looking for long-term partnerships rather than just software vendors.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-bold mb-2">What industries does Accurate specialize in?</h3>
                <p className="text-gray-700">
                  While we serve clients across various sectors, we have deep expertise in construction, manufacturing, retail, contracting, rental, and transportation industries with specialized Odoo configurations for each sector.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-bold mb-2">Do you provide support after implementation?</h3>
                <p className="text-gray-700">
                  Absolutely. We offer comprehensive post-implementation support and maintenance services. Our support team is available 24/7 in both Arabic and English to assist with any issues that may arise.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-bold mb-2">How long does a typical implementation take?</h3>
                <p className="text-gray-700">
                  Implementation timelines vary based on the complexity of your business needs. Simple implementations can be completed in 4-6 weeks, while more complex enterprise deployments may take 3-6 months. We provide detailed timelines during our consultation process.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-16 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-black text-white mb-6">Join Our Growing List of Clients</h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              Partner with Accurate Management Systems for your digital transformation journey and experience the same level of excellence that our clients across Saudi Arabia have come to trust.
            </p>
            <Button asChild variant="secondary" className="rounded-full" size="lg">
              <Link href="/contact">Contact Us Today</Link>
            </Button>
          </div>
        </section>

        {/* Testimonials Section */}
        <Testimonials />

        {/* Call-to-Action Section */}
        <section className="py-16 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-black mb-4">Ready to Join Our Success Stories?</h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              Partner with Accurate Management Systems for your digital transformation journey and experience the same level of excellence that our clients across Saudi Arabia have come to trust.
            </p>
            <Button asChild variant="secondary" className="rounded-full" size="lg">
              <Link href="/contact">Contact Us Today</Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
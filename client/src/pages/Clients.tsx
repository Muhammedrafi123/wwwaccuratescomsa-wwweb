import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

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
              <Button asChild size="lg" className="rounded-full">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Construction Clients */}
        <section className="py-12 border-b border-gray-200">
          <div className="container mx-auto px-4">
            <h2 className="text-xl font-black text-primary uppercase mb-8 text-center">CONSTRUCTION</h2>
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
            <h2 className="text-xl font-black text-primary uppercase mb-8 text-center">RETAIL</h2>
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
            <h2 className="text-xl font-black text-primary uppercase mb-8 text-center">MANUFACTURING</h2>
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
            <h2 className="text-xl font-black text-primary uppercase mb-8 text-center">CONTRACTING</h2>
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
            <h2 className="text-xl font-black text-primary uppercase mb-8 text-center">RENTAL</h2>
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
            <h2 className="text-xl font-black text-primary uppercase mb-8 text-center">TRANSPORTATION</h2>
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

        {/* CTA Section */}
        <section className="py-16 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-black mb-6">Join Our Growing List of Clients</h2>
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
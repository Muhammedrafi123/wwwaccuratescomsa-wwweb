import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Clients() {
  const { t } = useLanguage();

  // These will be replaced with actual client logos when provided
  const clientsByCategory = {
    construction: [
      { name: "Saudi German Construction Co. Ltd.", location: "Al Jubail" },
      { name: "NasaAl Abdulah Contracting Est.", location: "Al Jubail" },
      { name: "Civil Construction Corporation", location: "Dammam" }
    ],
    retail: [
      { name: "Al Dawaa Ltd.", location: "Dammam" },
      { name: "Tamween Resources", location: "Dammam" },
      { name: "Al Adeel Trading Co.", location: "Dammam" },
      { name: "Dareen International Security and Safety", location: "Jeddah" }
    ],
    manufacturing: [
      { name: "Zamip Eastern Maint Center", location: "Dammam" },
      { name: "Al-Faraj Co.", location: "Qatif" },
      { name: "Prolife Production", location: "Jeddah" },
      { name: "Reliance Steel Industrial Company", location: "Dammam" },
      { name: "Dynamo Mechanical Cutting and Welds Company", location: "Dammam" },
      { name: "Oremos Associates PVT. Ltd.", location: "Riyadh" }
    ],
    contracting: [
      { name: "Petrogistix LLC", location: "Jeddah" },
      { name: "Anwar Al Mustafa General Cont", location: "Al Khobar" },
      { name: "Quantum Technologies Co. Ltd.", location: "Al Jubail" },
      { name: "Saudi Eastern Marine Center", location: "Dammam" },
      { name: "Al Fanes Co.", location: "Qatif" },
      { name: "National Oilwell Varcom For Trading", location: "Al Khobar" }
    ],
    rental: [
      { name: "Advanced Leant Group", location: "Al Khobar" },
      { name: "Alhnouf Al Marbteeya Co.", location: "Al Khobar" },
      { name: "International Equipment Rental Co.", location: "Al Khobar" }
    ],
    transportation: [
      { name: "Al-Amthal Trade Transportation", location: "Al Khobar" },
      { name: "Transfleet Int. Trading Est.", location: "Dammam" },
      { name: "Gulf Marine", location: "Dammam" }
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
                <div key={index} className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm">
                  <div className="h-24 w-full flex items-center justify-center mb-4">
                    {/* Logo placeholder - will be replaced */}
                    <div className="bg-gray-100 h-16 w-40 flex items-center justify-center rounded">
                      <span className="text-gray-400 text-sm">Logo will be added</span>
                    </div>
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
                <div key={index} className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm">
                  <div className="h-24 w-full flex items-center justify-center mb-4">
                    {/* Logo placeholder - will be replaced */}
                    <div className="bg-gray-100 h-16 w-40 flex items-center justify-center rounded">
                      <span className="text-gray-400 text-sm">Logo will be added</span>
                    </div>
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
                <div key={index} className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm">
                  <div className="h-24 w-full flex items-center justify-center mb-4">
                    {/* Logo placeholder - will be replaced */}
                    <div className="bg-gray-100 h-16 w-40 flex items-center justify-center rounded">
                      <span className="text-gray-400 text-sm">Logo will be added</span>
                    </div>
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
                <div key={index} className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm">
                  <div className="h-24 w-full flex items-center justify-center mb-4">
                    {/* Logo placeholder - will be replaced */}
                    <div className="bg-gray-100 h-16 w-40 flex items-center justify-center rounded">
                      <span className="text-gray-400 text-sm">Logo will be added</span>
                    </div>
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
                <div key={index} className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm">
                  <div className="h-24 w-full flex items-center justify-center mb-4">
                    {/* Logo placeholder - will be replaced */}
                    <div className="bg-gray-100 h-16 w-40 flex items-center justify-center rounded">
                      <span className="text-gray-400 text-sm">Logo will be added</span>
                    </div>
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
                <div key={index} className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm">
                  <div className="h-24 w-full flex items-center justify-center mb-4">
                    {/* Logo placeholder - will be replaced */}
                    <div className="bg-gray-100 h-16 w-40 flex items-center justify-center rounded">
                      <span className="text-gray-400 text-sm">Logo will be added</span>
                    </div>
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
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { MapPin } from "lucide-react";

export default function Locations() {
  const locationPages = [
    {
      title: "Odoo ERP in Riyadh",
      description: "A leading Odoo ERP solutions provider committed to helping businesses in Riyadh optimize their operations through powerful, integrated business software.",
      href: "/locations/odoo-riyadh"
    },
    {
      title: "Odoo Consultation in Al Khobar",
      description: "Expert Odoo ERP consultation services customized for businesses in Al Khobar and the Eastern Province, with focus on oil & gas, manufacturing, and retail sectors.",
      href: "/locations/odoo-khobar"
    },
    {
      title: "Odoo Services in Dammam",
      description: "Specialized Odoo ERP consultation services for Dammam's logistics, manufacturing, and trading businesses, with expertise in port and maritime operations.",
      href: "/locations/odoo-dammam"
    },
    {
      title: "Odoo for Industrial City in Jubail",
      description: "Tailored Odoo solutions for Jubail Industrial City's petrochemical, manufacturing, and industrial service companies with specialized safety and compliance features.",
      href: "/locations/odoo-jubail"
    },
    {
      title: "Odoo Services in Jeddah",
      description: "Comprehensive Odoo ERP services for Jeddah's trading, retail, hospitality, and corporate sectors, optimized for Saudi Arabia's commercial gateway city.",
      href: "/locations/odoo-jeddah"
    },
    {
      title: "Odoo for Petroleum Industry in Ras Tanura",
      description: "Specialized Odoo implementations for Ras Tanura's oil refining, terminal operations, and petrochemical facilities with industry-specific security features.",
      href: "/locations/odoo-ras-tanura"
    },
    {
      title: "Odoo Solutions in Hafuf",
      description: "Tailored Odoo ERP implementations for Hafuf and Al-Ahsa region's agricultural businesses, traditional industries, tourism operations, and retail companies.",
      href: "/locations/odoo-hafuf"
    },
    {
      title: "Odoo Consultation in Nairyah",
      description: "Professional Odoo consultation services in Nairyah. Our expert consultants analyze your business needs and provide tailored Odoo ERP solutions.",
      href: "/locations/odoo-nairyah"
    }
  ];

  return (
    <>
      <SEO
        title="Odoo Services by Location | Saudi Arabia | Accurate Management"
        description="Discover our specialized Odoo ERP services across major cities in Saudi Arabia including Riyadh, Dammam, Jeddah, Nairyah and more. Local expertise with global standards."
        keywords={[
          "Odoo Saudi Arabia", 
          "Odoo Riyadh", 
          "Odoo Nairyah", 
          "Odoo Dammam", 
          "Odoo ERP Saudi", 
          "Odoo implementation Saudi Arabia", 
          "Odoo partner Saudi cities", 
          "Odoo consultants Saudi Arabia"
        ]}
        ogType="website"
      />
      <main>
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-black text-[#000000] mb-6">
                Odoo ERP Services Across Saudi Arabia
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                Accurate provides specialized Odoo ERP solutions for businesses across major cities in Saudi Arabia, delivering local expertise with global standards.
              </p>
            </div>
          </div>
        </section>

        {/* Locations Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Find Odoo Services in Your City</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Our Odoo solutions are tailored to meet the specific needs of businesses in different cities across Saudi Arabia.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {locationPages.map((location, index) => (
                <div key={index} className="bg-gray-50 rounded-lg border border-gray-100 p-8 hover:shadow-md transition-shadow duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <MapPin className="text-primary h-6 w-6" />
                    <h3 className="text-2xl font-bold text-[#000000]">{location.title}</h3>
                  </div>
                  <p className="text-gray-700 mb-6">{location.description}</p>
                  <Button asChild>
                    <Link href={location.href}>Explore Services</Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Custom Services Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Looking for Odoo Services in Another Location?</h2>
              <p className="text-lg text-gray-700 mb-8">
                We serve businesses across Saudi Arabia. If you don't see your city listed, contact us for customized Odoo solutions for your location.
              </p>
              <Button asChild size="lg">
                <Link href="/contact">Contact Our Team</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
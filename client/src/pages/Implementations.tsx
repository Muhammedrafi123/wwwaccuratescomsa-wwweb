import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { Building2 } from "lucide-react";

export default function Implementations() {
  const implementationPages = [
    {
      title: "Odoo Implementation in Nairyah",
      description: "Specialized Odoo ERP implementation services tailored to the unique industrial landscape of Nairyah. Our solutions optimize operations for energy, mining, and manufacturing businesses in the Northern Border Province.",
      href: "/implementations/odoo-implementation-nairyah"
    },
    {
      title: "Odoo Implementation in Al Ahsa",
      description: "Heritage-conscious Odoo ERP implementation for Al Ahsa businesses. Our solutions blend modern efficiency with respect for traditional agriculture, crafts, and cultural practices in this UNESCO World Heritage region.",
      href: "/implementations/odoo-implementation-al-ahsa"
    },
    {
      title: "Odoo Implementation in Jubail",
      description: "Industrial-strength Odoo ERP implementation services for Jubail Industrial City's demanding environment. Our solutions optimize operations for petrochemical, manufacturing, and industrial service businesses.",
      href: "/implementations/odoo-implementation-jubail"
    },
    {
      title: "Odoo Implementation in Dharan",
      description: "Specialized Odoo ERP implementation services for Dharan's knowledge-based organizations. Our solutions optimize operations for educational institutions, research organizations, healthcare facilities, and corporate knowledge centers.",
      href: "/implementations/odoo-implementation-dharan"
    },
    {
      title: "Odoo Implementation in Dammam",
      description: "Specialized Odoo ERP implementation services tailored for Dammam's logistics and trading businesses. Our solutions optimize operations for freight forwarders, warehousing providers, distribution centers, and import/export companies.",
      href: "/implementations/odoo-implementation-dammam"
    }
  ];

  return (
    <>
      <SEO
        title="Odoo Implementation Services | Custom ERP Solutions | Accurate"
        description="Expert Odoo ERP implementation services throughout Saudi Arabia. We provide tailored implementation services for businesses across various industries and locations in the Kingdom."
        keywords={[
          "Odoo implementation Saudi Arabia",
          "ERP implementation services",
          "Odoo customization",
          "Industry-specific ERP",
          "ZATCA compliant implementation",
          "Saudi Arabia Odoo partner",
          "Local implementation services",
          "Custom ERP solutions"
        ]}
        ogType="website"
      />

      <main>
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-black text-[#000000] mb-6">
                Odoo Implementation Services
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                Expert Odoo ERP implementation services throughout Saudi Arabia. We provide tailored implementation services for businesses across various industries and locations in the Kingdom.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild className="rounded-full" size="lg">
                  <Link href="/contact">Schedule a Consultation</Link>
                </Button>
                <Button variant="outline" asChild className="rounded-full" size="lg">
                  <Link href="/services">Explore All Services</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Implementation Locations Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Our Implementation Services by Location</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                We provide specialized Odoo implementation services tailored to the unique business environments of different regions across Saudi Arabia.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {implementationPages.map((page, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-8 border border-gray-100">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-primary/10 rounded-full p-2">
                      <Building2 className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-bold text-xl text-[#000000]">{page.title}</h3>
                  </div>
                  <p className="text-gray-700 mb-6">{page.description}</p>
                  <Button asChild variant="outline" className="w-full">
                    <Link href={page.href}>Learn More</Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* General Implementation Services Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Our Implementation Approach</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                We follow a structured methodology to ensure successful Odoo implementation for your business.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-3xl font-black text-primary mb-4">01</div>
                <h3 className="text-xl font-bold mb-3">Discovery & Analysis</h3>
                <p className="text-gray-700">We work closely with your team to understand your business processes and requirements.</p>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-3xl font-black text-primary mb-4">02</div>
                <h3 className="text-xl font-bold mb-3">Solution Design</h3>
                <p className="text-gray-700">We architect an Odoo solution tailored to your specific business needs.</p>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-3xl font-black text-primary mb-4">03</div>
                <h3 className="text-xl font-bold mb-3">Implementation</h3>
                <p className="text-gray-700">Our expert team configures and customizes Odoo to match your requirements.</p>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-3xl font-black text-primary mb-4">04</div>
                <h3 className="text-xl font-bold mb-3">Training & Support</h3>
                <p className="text-gray-700">We ensure your team is fully prepared to leverage Odoo effectively.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Why Choose Us for Your Implementation</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                We bring extensive experience and specialized expertise to every implementation project across Saudi Arabia.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">100+</div>
                <p className="text-gray-700">Odoo Implementations</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">12+</div>
                <p className="text-gray-700">Years as Odoo Partner</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <p className="text-gray-700">ZATCA Compliance</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">15+</div>
                <p className="text-gray-700">Certified Odoo Experts</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-black mb-4">Ready to Transform Your Business with Odoo?</h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              Contact our implementation specialists today to discuss how we can optimize your operations with a tailored Odoo ERP solution for your location and industry.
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
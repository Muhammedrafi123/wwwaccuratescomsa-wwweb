import {
  PartnerIcon,
  BusinessFocusIcon,
  ExperienceIcon,
  CustomerSatisfactionIcon,
  CustomersIcon
} from "@/assets/svg/ServiceIcons";

const reasons = [
  {
    icon: PartnerIcon,
    title: "Certified Odoo Silver Partner",
    description: "As a certified Odoo Silver Partner in Saudi Arabia, we deliver official, endorsed solutions with direct Odoo support access."
  },
  {
    icon: BusinessFocusIcon,
    title: "Saudi Arabia Location Advantage",
    description: "With offices in Dammam, Riyadh, and Jeddah, we provide local support and expertise across the Kingdom."
  },
  {
    icon: ExperienceIcon,
    title: "12+ Years Odoo Expertise",
    description: "Our team brings over 12 years of specialized Odoo implementation experience to every project in Saudi Arabia."
  },
  {
    icon: CustomersIcon,
    title: "100+ Successful Odoo Projects",
    description: "We've successfully implemented over 100 Odoo projects nationwide, serving businesses of all sizes across various industries in Saudi Arabia."
  },
  {
    icon: CustomerSatisfactionIcon,
    title: "ZATCA-Compliant Odoo Solutions",
    description: "We are leaders in delivering ZATCA-compliant Odoo e-invoicing solutions with full Saudi tax authority approval."
  },
  {
    icon: CustomersIcon,
    title: "Multilingual Odoo Support",
    description: "Our Arabic and English-speaking Odoo consultants provide seamless technical support and training across Saudi Arabia."
  },
  {
    icon: BusinessFocusIcon,
    title: "Trusted by Industry Leaders",
    description: "Major Saudi businesses and organizations rely on our Odoo expertise for their mission-critical ERP implementation needs."
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Choose Saudi Arabia's Trusted Odoo Partner?</h2>
          <p className="text-neutral-800 max-w-2xl mx-auto">
            As a Certified Odoo Silver Partner in Saudi Arabia, we provide expert ERP solutions tailored to local business requirements with official Odoo certification.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-start mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <reason.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{reason.title}</h3>
                  <p className="text-neutral-800">{reason.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

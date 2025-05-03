import { 
  ConsultationIcon, 
  CustomizationIcon, 
  IntegrationsIcon,
  ImplementationIcon,
  MigrationIcon,
  SupportIcon
} from "@/assets/svg/ServiceIcons";

const services = [
  {
    icon: ConsultationIcon,
    title: "Odoo Consultation",
    description: "Expert Odoo guidance tailored to Saudi business requirements and regulations.",
    colorClass: "bg-primary/10 text-primary"
  },
  {
    icon: CustomizationIcon,
    title: "Odoo Customization",
    description: "Tailored Odoo modules and features to match your unique business processes.",
    colorClass: "bg-secondary/10 text-secondary"
  },
  {
    icon: IntegrationsIcon,
    title: "ZATCA Integration",
    description: "Compliant e-invoicing solutions with ZATCA-approved Odoo implementation.",
    colorClass: "bg-accent/10 text-accent"
  },
  {
    icon: ImplementationIcon,
    title: "Odoo Implementation",
    description: "Full-scale Odoo ERP deployment with Arabic and English interfaces.",
    colorClass: "bg-primary/10 text-primary"
  },
  {
    icon: MigrationIcon,
    title: "Data Migration",
    description: "Smooth transition from legacy systems to Odoo with data integrity guaranteed.",
    colorClass: "bg-secondary/10 text-secondary"
  },
  {
    icon: SupportIcon,
    title: "Local Support",
    description: "Multilingual support from our offices in Dammam, Riyadh, and Jeddah.",
    colorClass: "bg-accent/10 text-accent"
  }
];

export default function Services() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Odoo ERP Services in Saudi Arabia</h2>
          <p className="text-neutral-800 max-w-2xl mx-auto">
            As a Certified Odoo Silver Partner, we offer comprehensive ERP solutions tailored specifically for Saudi businesses with local regulations and requirements in mind.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-md hover:shadow-xl p-6 card-hover"
            >
              <div className={`w-14 h-14 ${service.colorClass} rounded-full flex items-center justify-center mb-5`}>
                <service.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-neutral-800">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

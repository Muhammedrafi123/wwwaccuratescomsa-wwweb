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
    title: "Consultation",
    description: "Expert guidance to your business needs.",
    colorClass: "bg-primary/10 text-primary"
  },
  {
    icon: CustomizationIcon,
    title: "Customization",
    description: "Tailored solutions to fit business processes.",
    colorClass: "bg-secondary/10 text-secondary"
  },
  {
    icon: IntegrationsIcon,
    title: "Integrations",
    description: "Seamless connectivity to other systems.",
    colorClass: "bg-accent/10 text-accent"
  },
  {
    icon: ImplementationIcon,
    title: "Implementation",
    description: "Seamless deployment for optimal performance.",
    colorClass: "bg-primary/10 text-primary"
  },
  {
    icon: MigrationIcon,
    title: "Migration",
    description: "Smooth transition with minimal disruption.",
    colorClass: "bg-secondary/10 text-secondary"
  },
  {
    icon: SupportIcon,
    title: "Support",
    description: "Reliable ongoing assistance for the team.",
    colorClass: "bg-accent/10 text-accent"
  }
];

export default function Services() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Services</h2>
          <p className="text-neutral-800 max-w-2xl mx-auto">
            Discover comprehensive ERP solutions tailored to your business needs with our expert services.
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

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  ConsultationIcon, 
  CustomizationIcon, 
  IntegrationsIcon,
  ImplementationIcon,
  MigrationIcon,
  SupportIcon
} from "@/assets/svg/ServiceIcons";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";

const servicesData = [
  {
    id: "consultation",
    icon: ConsultationIcon,
    title: "Odoo Consultation",
    description: "Not sure how to start with Odoo? We're here to help! Our experts take the time to understand your business, ensuring a smooth and efficient transition. With our free Odoo Consultation, we'll guide you through the process, helping you plan and implement Odoo in a way that best fits your specific requirements."
  },
  {
    id: "gap-analysis",
    icon: CustomizationIcon,
    title: "Odoo Gap Analysis",
    description: "Uncover opportunities for improvement with our comprehensive Odoo Gap Analysis services. Our team meticulously evaluates your current setup, identifies inefficiencies, and provides actionable insights to bridge the gaps. We optimize your Odoo system for peak performance, ensuring it operates exactly as your business requires."
  },
  {
    id: "customization",
    icon: CustomizationIcon,
    title: "Odoo Customization",
    description: "Unlock the full potential of Odoo ERP with our customization services. At Accurates, we tailor Odoo specifically to meet your unique business needs, enabling you to streamline operations, maximize efficiency, and boost productivity."
  },
  {
    id: "implementation",
    icon: ImplementationIcon,
    title: "Odoo ERP Implementation",
    description: "Experience seamless Odoo ERP implementation in Saudi Arabia, including Riyadh and Dammam. Our expert team ensures a successful transition that aligns perfectly with your business needs, helping you optimize processes and drive growth efficiently."
  },
  {
    id: "migration",
    icon: MigrationIcon,
    title: "Odoo Migration",
    description: "Ready to upgrade? Make your transition to Odoo hassle-free with our expert migration services. We seamlessly transfer your data, ensuring that your processes remain uninterrupted, and all your data is preserved with the utmost care."
  },
  {
    id: "training",
    icon: SupportIcon,
    title: "Odoo Training & Support",
    description: "Count on our dedicated Odoo support team to keep your business running smoothly. We provide reliable, round-the-clock assistance and Odoo training to ensure your team is fully equipped to use the system efficiently."
  },
  {
    id: "integration",
    icon: IntegrationsIcon,
    title: "Odoo Integration",
    description: "Rely on our expert team for seamless Odoo integration, designed to connect your business with the tools you need to thrive. With ongoing support and customization, we ensure your Odoo integration meets your business goals, keeping operations smooth and efficient."
  }
];

export default function Services() {
  return (
    <>
      <SEO 
        title="Odoo ERP Services in Saudi Arabia"
        description="Explore our comprehensive Odoo services including consultation, implementation, ZATCA integration, customization, migration, and Arabic support for businesses across Saudi Arabia."
        keywords={[
          "Odoo services Saudi Arabia", 
          "Odoo ERP implementation", 
          "ZATCA e-invoicing Odoo", 
          "Odoo Silver Partner",
          "Odoo consulting Riyadh", 
          "Odoo consulting Dammam", 
          "Odoo consulting Jeddah", 
          "Odoo migration Saudi", 
          "Odoo training Arabic", 
          "Odoo support KSA"
        ]}
        ogType="website"
      />
      <main>
        <section className="relative py-16 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className="absolute top-0 right-0 -z-10 opacity-20">
            <BlobShape className="w-96 h-96 text-primary" />
          </div>
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl font-black text-[#000000] mb-8">Odoo ERP Services in Saudi Arabia</h1>
              <p className="text-lg mb-6">
                As a Certified Odoo Silver Partner, we offer a complete range of Odoo services serving 14+ regions across Saudi Arabia, helping businesses implement, customize, and optimize their Odoo ERP solutions throughout the Kingdom.
              </p>
              <div className="flex justify-center mb-6">
                <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-4 py-2 rounded-lg inline-flex items-center">
                  <span className="mr-1 font-medium">Certified</span>
                  <span className="font-black text-xl mx-1">Odoo</span>
                  <span className="ml-1 font-medium">Silver Partner</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid gap-10">
              {servicesData.map((service, index) => (
                <div 
                  key={service.id} 
                  id={service.id}
                  className={`flex flex-col md:flex-row gap-8 p-8 rounded-xl shadow-md ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  }`}
                >
                  <div className="flex-shrink-0 w-16 h-16 md:w-24 md:h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto md:mx-0">
                    <service.icon className="w-8 h-8 md:w-12 md:h-12 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-[#000000] mb-4 text-center md:text-left">{service.title}</h2>
                    <p className="mb-4">{service.description}</p>
                    {(service.id === "consultation" || service.id === "gap-analysis" || service.id === "customization" || service.id === "implementation" || service.id === "migration" || service.id === "training" || service.id === "integration") && (
                      <div className="mt-4">
                        <Button asChild variant="outline" size="sm" className="rounded-full border-primary text-primary hover:bg-primary/5">
                          <Link href={`/services/${
                            service.id === "consultation" ? "odoo-consultation" : 
                            service.id === "gap-analysis" ? "odoo-gap-analysis" : 
                            service.id === "customization" ? "odoo-customization" :
                            service.id === "implementation" ? "odoo-implementation" :
                            service.id === "migration" ? "odoo-migration" :
                            service.id === "training" ? "odoo-training-support" :
                            "odoo-integration"
                          }`}>Learn More</Link>
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-black text-[#000000] mb-8">Specialized Odoo Services for Saudi Arabia</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-white p-8 rounded-xl shadow-md">
                <h3 className="text-xl font-black text-[#000000] mb-4">ZATCA-Compliant E-Invoicing</h3>
                <p>
                  Our Odoo solutions are fully compliant with the Zakat, Tax and Customs Authority (ZATCA) requirements for e-invoicing in Saudi Arabia. We implement proper QR codes, electronic signatures, and XML validation to ensure your business meets all regulatory requirements.
                </p>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-md">
                <h3 className="text-xl font-black text-[#000000] mb-4">Aramco Ariba Integration</h3>
                <p>
                  We provide specialized integration services for connecting your Odoo ERP with Aramco's Ariba platform, ensuring seamless business transactions and process automation with one of Saudi Arabia's largest companies.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

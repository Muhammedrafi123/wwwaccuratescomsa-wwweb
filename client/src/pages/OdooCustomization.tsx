import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { 
  CheckIcon, 
  WrenchIcon, 
  RefreshCwIcon, 
  DatabaseIcon,
  ClockIcon,
  FileTextIcon,
  GraduationCapIcon
} from "lucide-react";

export default function OdooCustomization() {
  return (
    <>
      <SEO 
        title="Odoo Customization Services | Accurate - Certified Odoo Partner"
        description="Tailor your Odoo ERP solution to meet your exact business requirements with our expert customization services in Saudi Arabia."
        keywords={["Odoo Customization", "Odoo Module Development", "Workflow Automation", "Data Migration", "Custom ERP Development"]}
      />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary/90 to-primary/70 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
              Odoo Customization
            </h1>
          </div>
        </div>
      </section>
      
      {/* Main Content Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-black text-gray-900 mb-6 tracking-tight">
                Tailoring ERP to Your Business Needs
              </h2>
              <p className="text-gray-700 mb-4">
                Odoo Customization involves modifying and extending the standard features of the Odoo ERP system to meet a business's unique requirements. This can include creating custom workflows and processes, and implementing modules that satisfy the specific needs of various industry domains.
              </p>
              <p className="text-gray-700 mb-6">
                Our Odoo experts can adapt the Odoo ERP to any type of application. Whether that's more specialized internal business requirements or adjustments to match the exact workflow processes in your industry. Through our expert Odoo custom development services, you can streamline your operations and achieve significant efficiency gains.
              </p>
              <Button asChild size="lg" variant="default" className="rounded-full">
                <Link href="/contact">Get A Consultation</Link>
              </Button>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/10 rounded-full transform -translate-x-6 translate-y-6"></div>
                <div className="relative bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                  <img 
                    src="https://placehold.co/600x400/1ea18c/FFFFFF/png?text=Odoo+Customization&font=montserrat" 
                    alt="Odoo Customization Solutions" 
                    className="w-full h-auto rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
          
          <div className="mb-16">
            <h2 className="text-3xl font-black text-center text-gray-900 mb-12 tracking-tight">
              Our Odoo Customization Services
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Service 1 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 transition-shadow hover:shadow-lg">
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-4 rounded-full">
                      <FileTextIcon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black mb-3 text-gray-900">1. Business Process Analysis</h3>
                      <p className="text-gray-700">
                        A comprehensive analysis of your business operations and processes. This is the foundation for successful customization, as it helps us understand your specific requirements and inefficiencies.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Service 2 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 transition-shadow hover:shadow-lg">
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-4 rounded-full">
                      <WrenchIcon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black mb-3 text-gray-900">2. Custom Module Development</h3>
                      <p className="text-gray-700">
                        If the standard Odoo modules do not cover your unique requirements, we can create custom modules or enhance existing ones. Our developers build solutions perfectly aligned with your business-specific needs. Incorporating features specifically built for your operational workflow.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Service 3 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 transition-shadow hover:shadow-lg">
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-4 rounded-full">
                      <RefreshCwIcon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black mb-3 text-gray-900">3. Workflow Automation</h3>
                      <p className="text-gray-700">
                        Streamline your business processes and save time and reduce errors. Configuring automated workflows to help manage processes more efficiently, reducing the need for reminders to ensure tasks get done.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Service 4 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 transition-shadow hover:shadow-lg">
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-4 rounded-full">
                      <DatabaseIcon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black mb-3 text-gray-900">4. Data Migration Services</h3>
                      <p className="text-gray-700">
                        Often, when implementing a new ERP system, there is a need to migrate data and ensure migrating of your data into Odoo is handled smoothly to ensure no data is lost. We develop and implement a systematic approach to data throughout migration process.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Service 5 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 transition-shadow hover:shadow-lg">
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-4 rounded-full">
                      <ClockIcon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black mb-3 text-gray-900">5. Ongoing Support & Maintenance</h3>
                      <p className="text-gray-700">
                        Beyond customization and initial implementation, continuous support to ensure your ERP system runs smoothly. Regular updates and optimizations to keep the system operating at peak efficiency.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Service 6 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 transition-shadow hover:shadow-lg">
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-4 rounded-full">
                      <GraduationCapIcon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black mb-3 text-gray-900">6. Training & Documentation</h3>
                      <p className="text-gray-700">
                        Ensuring users can make the most of Odoo with our training services. Customized training programs tailored to different user roles within your organization. Detailed documentation for future reference.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* FAQ Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-black text-center text-gray-900 mb-10 tracking-tight">
              Frequently Asked Questions
            </h2>
            
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-primary">
                <h3 className="text-xl font-black mb-3 text-gray-900">Why should I choose Accurate for Odoo Customization?</h3>
                <p className="text-gray-700">
                  With extensive experience in Odoo customization and a dedicated team of Odoo-certified developers, we ensure our solutions are tailored to meet each client's specific needs. Our focus is on maximizing usability, scalability, and compatibility with future Odoo updates.
                </p>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-primary">
                <h3 className="text-xl font-black mb-3 text-gray-900">How does Odoo Customization work with Accurate?</h3>
                <p className="text-gray-700">
                  We follow a structured approach that begins with understanding your business needs through consultation. Then we perform gap analysis between standard Odoo capabilities and your requirements. Based on this analysis, we design, develop, and implement custom features and modules to address your specific needs, followed by thorough testing and user training.
                </p>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-primary">
                <h3 className="text-xl font-black mb-3 text-gray-900">How do we get started with our Odoo customization project?</h3>
                <p className="text-gray-700">
                  Getting started is simple. Contact us for an initial consultation where we'll discuss your business requirements and objectives. Our team will evaluate your needs and provide recommendations, followed by a customization proposal and implementation plan. Once approved, we'll proceed with development and deployment according to the agreed timeline.
                </p>
              </div>
            </div>
          </div>
          
          {/* CTA Section */}
          <div className="bg-gradient-to-r from-primary to-primary/80 text-white rounded-2xl p-10 text-center">
            <h2 className="text-3xl font-black mb-6 tracking-tight">
              Get Started Today!
            </h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto">
              Talk to our Odoo Customization experts and discover how we can help your business work more efficiently. Our team at Accurate is ready to develop the perfect custom Odoo solution for your organization.
            </p>
            <Button asChild size="lg" variant="secondary" className="rounded-full shadow-lg">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
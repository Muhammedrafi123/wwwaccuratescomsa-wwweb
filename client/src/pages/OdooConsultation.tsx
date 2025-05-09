import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import OdooLogo from "@/assets/svg/OdooLogo";
import { 
  ConsultationIcon, 
  CheckIcon, 
  CustomizationIcon,
  MigrationIcon,
  SupportIcon,
  IntegrationsIcon
} from "@/assets/svg/ServiceIcons";

export default function OdooConsultation() {
  const { t, language } = useLanguage();
  
  return (
    <>
      <SEO 
        title="Odoo Consultation Services | Accurate Saudi Arabia"
        description="Leverage the power of Odoo ERP to its maximum with specialized consultation services from Accurate, Saudi Arabia's certified Odoo Silver Partner."
        keywords={["Odoo Consultation", "ERP Consultation", "Odoo Saudi Arabia", "Business Process Analysis"]}
      />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                Odoo Consultation
              </h1>
            </div>
          </div>
        </div>
      </section>
      
      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                <OdooLogo className="w-64 h-auto mx-auto mb-6" />
              </div>
            </div>
            
            <div className="md:w-1/2">
              <h2 className="text-3xl font-black mb-6 text-gray-900 tracking-tight">
                Leverage the Power of Odoo ERP to Its Maximum with Your Business
              </h2>
              <p className="text-lg mb-6 text-gray-700">
                Odoo is an all-in-one business management software that covers a wide range of business functions. As the Certified Odoo Silver Partner in Saudi Arabia, we're your trusted management Odoo partner for digital transformation and business process automation services. We've helped numerous business access full potential.
              </p>
              <Button asChild size="lg" className="rounded-full shadow-lg">
                <Link href="/contact">Get Free Consultation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Benefits Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-12 text-gray-900 tracking-tight">
            Why Choose Our Odoo Consultation Services?
          </h2>
          
          <div className="grid grid-cols-1 gap-8">
            {/* Benefit 1 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <CheckIcon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-2">1. Certified Odoo Consultant</h3>
                    <p className="text-gray-700">
                      Our team consists of Odoo specialists with years of experience. With extensive ERP implementations in various industries, we can provide the right guidance.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Benefit 2 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <IntegrationsIcon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-2">2. End-to-End Odoo Solutions</h3>
                    <p className="text-gray-700">
                      We offer comprehensive solutions starting from requirements analysis to development, QA, training, support, and after-sales service. We offer a complete package.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Benefit 3 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <CustomizationIcon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-2">3. Custom Odoo Development</h3>
                    <p className="text-gray-700">
                      When standard features don't meet your specific business needs, our developers can create custom modules to extend functionality and optimize your processes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Benefit 4 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <SupportIcon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-2">4. Comprehensive Training</h3>
                    <p className="text-gray-700">
                      We provide detailed training to your staff during deployment. Our training programs ensure your team can use Odoo effectively to maximize productivity.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Benefit 5 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <MigrationIcon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-2">5. Scalability and Flexibility</h3>
                    <p className="text-gray-700">
                      Odoo is highly scalable, flexible, which is ideal for businesses at any growth stage. Our consultation helps you plan strategically to ensure the solution evolves with your business goals.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-12 text-gray-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-primary">
              <h3 className="text-xl font-black text-gray-800">What services are included in Odoo Consultation?</h3>
              <p className="mt-2 text-gray-700">
                Our Odoo consultation services include business process analysis, needs assessment, system architecture planning, module selection guidance, implementation strategies, and ROI estimation.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-primary">
              <h3 className="text-xl font-black text-gray-800">What businesses can benefit from Odoo Consultation?</h3>
              <p className="mt-2 text-gray-700">
                Organizations of all sizes - from startups to enterprise-level companies - can benefit from our Odoo consultation services. Odoo is versatile and adaptable to various industry needs.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-primary">
              <h3 className="text-xl font-black text-gray-800">Do you offer support after the consultation?</h3>
              <p className="mt-2 text-gray-700">
                Absolutely. Our commitment extends well beyond the initial consultation phase. We offer ongoing support services that ensure your Odoo system runs smoothly and adapts as your business needs evolve.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-black mb-6">
            We're here to help you unlock the full potential of Odoo for your business.
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Whether you're just exploring ERP options or ready to make the perfect choice for your business, our consultation team is here to guide you.
          </p>
          <Button asChild size="lg" variant="secondary" className="rounded-full shadow-lg">
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
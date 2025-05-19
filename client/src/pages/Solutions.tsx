import { CheckIcon } from "@/assets/svg/ServiceIcons";
import { ZatcaIllustration, RentalIllustration, ManufacturingIllustration } from "@/assets/svg/SolutionIllustrations";
import AramcoAribaIcon from "@/assets/svg/AramcoAribaIcon";
import BlobShape from "@/assets/svg/BlobShape";
import { Link } from "wouter";
import { SEO } from "@/components/shared/SEO";

export default function Solutions() {
  return (
    <>
      <SEO
        title="Odoo Solutions - ZATCA E-Invoicing & Rental Management"
        description="Discover our specialized Odoo solutions including ZATCA-compliant E-Invoicing and Equipment Rental Management built by certified Odoo Silver Partners in Saudi Arabia."
        keywords={[
          "Odoo ZATCA E-Invoicing", 
          "Odoo Equipment Rental", 
          "Odoo Saudi Arabia", 
          "ZATCA e-invoice Odoo", 
          "Odoo rental software", 
          "ZATCA compliance Odoo", 
          "QR code Odoo Saudi", 
          "Odoo XML Invoice KSA",
          "Odoo Silver Partner Saudi",
          "Odoo solutions Riyadh"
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
              <h1 className="text-4xl font-black text-[#000000] mb-8">Our Odoo Solutions</h1>
              <p className="text-lg mb-6">
                Specialized Odoo-based solutions designed and implemented by Certified Odoo Silver Partners to address specific business needs across Saudi Arabia.
              </p>
              <div className="flex justify-center mb-6">
                <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-4 py-2 rounded-lg inline-flex items-center">
                  <span className="mr-1 font-black">Certified</span>
                  <span className="font-black text-xl mx-1">Odoo</span>
                  <span className="ml-1 font-black">Silver Partner</span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
                <Link href="/solutions/manufacturing">
                  <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ManufacturingIllustration className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="text-xl font-black text-[#000000] mb-2">Manufacturing Management</h3>
                    <p className="text-gray-600 text-sm">
                      End-to-end production management system that streamlines manufacturing operations
                    </p>
                  </div>
                </Link>
                
                <Link href="/solutions/aramco-ariba-integration">
                  <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <AramcoAribaIcon className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="text-xl font-black text-[#000000] mb-2">Aramco Ariba Integration</h3>
                    <p className="text-gray-600 text-sm">
                      Streamline vendor relationship with Saudi Aramco through specialized Odoo-Ariba integration
                    </p>
                  </div>
                </Link>
                
                <Link href="/solutions/zatca-e-invoicing">
                  <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ZatcaIllustration className="w-10 h-10" />
                    </div>
                    <h3 className="text-xl font-black text-[#000000] mb-2">ZATCA E-Invoicing</h3>
                    <p className="text-gray-600 text-sm">
                      Fully compliant electronic invoicing solution that meets all ZATCA requirements
                    </p>
                  </div>
                </Link>
                
                <Link href="#rental">
                  <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <RentalIllustration className="w-10 h-10" />
                    </div>
                    <h3 className="text-xl font-black text-[#000000] mb-2">Equipment Rental</h3>
                    <p className="text-gray-600 text-sm">
                      Specialized solution for equipment rental businesses in Saudi Arabia
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="zatca" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-12">
              <div className="lg:w-1/3">
                <ZatcaIllustration className="w-full h-auto" />
              </div>
              <div className="lg:w-2/3">
                <h2 className="text-3xl font-black text-[#000000] mb-6">Odoo ZATCA E-Invoicing Solution</h2>
                <p className="text-lg mb-6">
                  Ensure your business meets all regulatory requirements with our Odoo-based ZATCA e-Invoicing solution. Built by Certified Odoo Silver Partners, our solution is fully compliant with Phase II of ZATCA regulations, designed to simplify your invoicing process and ensure seamless tax compliance for businesses across Saudi Arabia.
                </p>
                
                <h3 className="text-xl font-black text-[#000000] mb-4">Key Features:</h3>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 bg-green-100 p-1 rounded-full">
                      <CheckIcon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-black">Seamless Integration</h4>
                      <p>Integrate seamlessly with your existing ERP or POS systems, reducing disruption and ensuring quick adoption.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 bg-green-100 p-1 rounded-full">
                      <CheckIcon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-black">Saudi Cloud Hosting</h4>
                      <p>Enjoy peace of mind knowing your e-invoice data is stored securely on cloud servers located in Saudi Arabia.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 bg-green-100 p-1 rounded-full">
                      <CheckIcon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-black">QR Code Generation</h4>
                      <p>Automatically generate compliant QR codes for all your invoices as required by ZATCA regulations.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 bg-green-100 p-1 rounded-full">
                      <CheckIcon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-black">XML Invoice Compliance</h4>
                      <p>Generate and store XML format invoices that fully comply with ZATCA technical specifications.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="aramco-ariba" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-12">
              <div className="lg:w-2/3">
                <h2 className="text-3xl font-black text-[#000000] mb-6">Aramco Ariba Integration Solution</h2>
                <p className="text-lg mb-6">
                  Streamline your vendor relationship with Saudi Aramco through our specialized Odoo-Ariba integration solution. Our experts help businesses seamlessly connect their Odoo ERP system with Aramco's Ariba platform, automating data exchange and improving procurement processes.
                </p>
                
                <h3 className="text-xl font-black text-[#000000] mb-4">Key Benefits:</h3>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 bg-green-100 p-1 rounded-full">
                      <CheckIcon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-black">Automated Data Synchronization</h4>
                      <p>Eliminate manual data entry by automating the synchronization between your Odoo system and Aramco's Ariba platform.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 bg-green-100 p-1 rounded-full">
                      <CheckIcon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-black">Streamlined Procurement</h4>
                      <p>Improve procurement efficiency with automated purchase orders, invoices, and payment processing between systems.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 bg-green-100 p-1 rounded-full">
                      <CheckIcon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-black">Enhanced Visibility</h4>
                      <p>Gain complete visibility into your Aramco vendor transactions and status directly from your Odoo dashboard.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 bg-green-100 p-1 rounded-full">
                      <CheckIcon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-black">Custom Workflow Support</h4>
                      <p>Custom workflows tailored to align with Aramco's processes, including approvals and document management.</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="lg:w-1/3 flex items-center justify-center">
                <div className="bg-white p-8 rounded-2xl shadow-md">
                  <AramcoAribaIcon className="w-60 h-auto mx-auto" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="rental" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-12">
              <div className="lg:w-2/3 order-2 lg:order-1">
                <h2 className="text-3xl font-black text-[#000000] mb-6">Odoo Equipment Rental Management</h2>
                <p className="text-lg mb-6">
                  Our specially customized Odoo-based Equipment Rental Management solution is designed for Saudi equipment rental companies. Developed by Certified Odoo Silver Partners with deep knowledge of local business requirements.
                </p>
                
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h3 className="text-xl font-black text-[#000000] mb-4">Odoo Advantages:</h3>
                    <ul className="space-y-2">
                      <li className="flex items-center">
                        <CheckIcon className="h-5 w-5 text-secondary mr-2" />
                        <span>Odoo Enterprise Features</span>
                      </li>
                      <li className="flex items-center">
                        <CheckIcon className="h-5 w-5 text-secondary mr-2" />
                        <span>Arabic Localization</span>
                      </li>
                      <li className="flex items-center">
                        <CheckIcon className="h-5 w-5 text-secondary mr-2" />
                        <span>ZATCA Compliant Invoicing</span>
                      </li>
                      <li className="flex items-center">
                        <CheckIcon className="h-5 w-5 text-secondary mr-2" />
                        <span>Saudi Cloud Hosting</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-[#000000] mb-4">What You Get:</h3>
                    <ul className="space-y-2">
                      <li className="flex items-center">
                        <CheckIcon className="h-5 w-5 text-secondary mr-2" />
                        <span>Boost your business</span>
                      </li>
                      <li className="flex items-center">
                        <CheckIcon className="h-5 w-5 text-secondary mr-2" />
                        <span>All data in one place</span>
                      </li>
                      <li className="flex items-center">
                        <CheckIcon className="h-5 w-5 text-secondary mr-2" />
                        <span>Maximize your productivity</span>
                      </li>
                      <li className="flex items-center">
                        <CheckIcon className="h-5 w-5 text-secondary mr-2" />
                        <span>Measure your progress</span>
                      </li>
                      <li className="flex items-center">
                        <CheckIcon className="h-5 w-5 text-secondary mr-2" />
                        <span>Delegate your jobs</span>
                      </li>
                    </ul>
                  </div>
                </div>
                
                <h3 className="text-xl font-black text-[#000000] mb-4">Key Features:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-secondary mr-2 mt-0.5" />
                    <div>
                      <span className="font-black">Mobilization & Demobilization:</span>
                      <span> Streamline mobilization and demobilization processes effectively.</span>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-secondary mr-2 mt-0.5" />
                    <div>
                      <span className="font-black">Checklist Validation:</span>
                      <span> Ensure accuracy and compliance through checklist validation.</span>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-secondary mr-2 mt-0.5" />
                    <div>
                      <span className="font-black">Invoice Automation:</span>
                      <span> Effortlessly streamline your invoicing processes with automation.</span>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-secondary mr-2 mt-0.5" />
                    <div>
                      <span className="font-black">Timesheet Generation:</span>
                      <span> Efficient timesheet generation for better workforce management.</span>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-secondary mr-2 mt-0.5" />
                    <div>
                      <span className="font-black">Certificate Expiry Reminders:</span>
                      <span> Stay ahead of certificate expirations with timely reminders.</span>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="lg:w-1/3 order-1 lg:order-2">
                <RentalIllustration className="w-full h-auto" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

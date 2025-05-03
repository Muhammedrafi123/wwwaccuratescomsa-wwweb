import { Link } from "wouter";
import { CheckIcon } from "@/assets/svg/ServiceIcons";
import { ZatcaIllustration, RentalIllustration } from "@/assets/svg/SolutionIllustrations";

export default function Solutions() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Specialized Odoo Solutions for Saudi Arabia</h2>
          <p className="text-neutral-800 max-w-2xl mx-auto">
            As leaders in ZATCA-compliant e-invoicing and industry-specific solutions, we deliver specialized Odoo implementations tailored for Saudi businesses.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="gradient-primary text-white p-6">
              <h3 className="text-2xl font-bold mb-2">Odoo ZATCA E-Invoicing Solution</h3>
              <p className="opacity-90">Fully compliant Odoo implementation for Phase II of ZATCA regulations</p>
            </div>
            <div className="p-6">
              <div className="mb-6 flex flex-col md:flex-row items-center">
                <div className="md:w-1/3 mb-6 md:mb-0">
                  <ZatcaIllustration className="w-full h-auto" />
                </div>
                <div className="md:w-2/3 md:pl-6">
                  <p className="text-neutral-800 mb-6">
                    As a Certified Odoo Silver Partner, our ZATCA e-Invoicing solution ensures your business meets all Saudi regulatory requirements with ZATCA-approved implementation. Our Odoo modules are fully compliant with Phase II regulations, offering complete e-invoicing integration.
                  </p>
                </div>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mr-2 mt-0.5" />
                  <span>Native Odoo integration with complete ZATCA compliance</span>
                </li>
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mr-2 mt-0.5" />
                  <span>Saudi-hosted cloud infrastructure with local data residency</span>
                </li>
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mr-2 mt-0.5" />
                  <span>Automatic QR code generation and XML e-invoice validation</span>
                </li>
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mr-2 mt-0.5" />
                  <span>Multilingual (Arabic/English) interface and reporting</span>
                </li>
              </ul>
              <div className="mt-6">
                <Link href="/solutions/zatca" className="text-primary font-medium flex items-center hover:underline">
                  Learn More
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="bg-gradient-to-r from-secondary to-blue-500 text-white p-6">
              <h3 className="text-2xl font-bold mb-2">Odoo Equipment Rental Management</h3>
              <p className="opacity-90">Specialized Odoo solution for Saudi Arabian rental businesses</p>
            </div>
            <div className="p-6">
              <div className="mb-6 flex flex-col md:flex-row items-center">
                <div className="md:w-1/3 mb-6 md:mb-0">
                  <RentalIllustration className="w-full h-auto" />
                </div>
                <div className="md:w-2/3 md:pl-6">
                  <p className="text-neutral-800">
                    Our Odoo-based Equipment Rental Management system is custom-developed for Saudi Arabian rental companies with multi-location support and full Arabic localization.
                  </p>
                </div>
              </div>

              <div className="mb-5">
                <h4 className="font-semibold mb-2">Odoo Advantages:</h4>
                <ul className="grid grid-cols-2 gap-2">
                  <li className="flex items-center">
                    <CheckIcon className="h-5 w-5 text-primary mr-2" />
                    <span>Official Odoo Partner</span>
                  </li>
                  <li className="flex items-center">
                    <CheckIcon className="h-5 w-5 text-primary mr-2" />
                    <span>Arabic Support</span>
                  </li>
                  <li className="flex items-center">
                    <CheckIcon className="h-5 w-5 text-primary mr-2" />
                    <span>ZATCA Compliant</span>
                  </li>
                  <li className="flex items-center">
                    <CheckIcon className="h-5 w-5 text-primary mr-2" />
                    <span>Cloud or On-Premise</span>
                  </li>
                </ul>
              </div>
              
              <div className="mb-5">
                <h4 className="font-semibold mb-2">Key Features:</h4>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Odoo Fleet Management: Specially configured for rental equipment</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>SAR Invoice Automation: With built-in ZATCA compliance</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Multi-branch Operations: Manage rentals across all Saudi locations</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Arabic Documentation: Fully localized contract generation</span>
                  </li>
                </ul>
              </div>
              
              <div className="mt-6">
                <Link href="/solutions/rental" className="text-secondary font-medium flex items-center hover:underline">
                  Learn More
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

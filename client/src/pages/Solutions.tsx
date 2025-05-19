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
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mt-12">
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
                
                <Link href="/solutions/finance-management">
                  <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 1V23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M17 5H9.5C8.57174 5 7.6815 5.36875 7.02513 6.02513C6.36875 6.6815 6 7.57174 6 8.5C6 9.42826 6.36875 10.3185 7.02513 10.9749C7.6815 11.6313 8.57174 12 9.5 12H14.5C15.4283 12 16.3185 12.3687 16.9749 13.0251C17.6313 13.6815 18 14.5717 18 15.5C18 16.4283 17.6313 17.3185 16.9749 17.9749C16.3185 18.6313 15.4283 19 14.5 19H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-black text-[#000000] mb-2">Finance Management</h3>
                    <p className="text-gray-600 text-sm">
                      Comprehensive accounting and financial management software for businesses
                    </p>
                  </div>
                </Link>
                
                <Link href="/solutions/hrms-management">
                  <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <h3 className="text-xl font-black text-[#000000] mb-2">HR Management</h3>
                    <p className="text-gray-600 text-sm">
                      Complete HR solution with recruitment, employee management, and payroll
                    </p>
                  </div>
                </Link>
                
                <Link href="/solutions/fleet-management">
                  <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M19 17H5V15C5 13.8954 5.89543 13 7 13H17C18.1046 13 19 13.8954 19 15V17Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M5 17H3V15C3 13.8954 3.89543 13 5 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M19 17H21V15C21 13.8954 20.1046 13 19 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M7 13L8 8L16 8L17 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M5 17C5 18.1046 5.89543 19 7 19C8.10457 19 9 18.1046 9 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M15 17C15 18.1046 15.8954 19 17 19C18.1046 19 19 18.1046 19 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <h3 className="text-xl font-black text-[#000000] mb-2">Fleet Management</h3>
                    <p className="text-gray-600 text-sm">
                      Efficient vehicle fleet management system for transport operations
                    </p>
                  </div>
                </Link>
                
                <Link href="/solutions/plm-management">
                  <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M21 16V8.00002C20.9996 7.6493 20.9071 7.30483 20.7315 7.00119C20.556 6.69754 20.3037 6.44539 20 6.27002L13 2.27002C12.696 2.09449 12.3511 2.00208 12 2.00208C11.6489 2.00208 11.304 2.09449 11 2.27002L4 6.27002C3.69626 6.44539 3.44398 6.69754 3.26846 7.00119C3.09294 7.30483 3.00036 7.6493 3 8.00002V16C3.00036 16.3508 3.09294 16.6952 3.26846 16.9989C3.44398 17.3025 3.69626 17.5547 4 17.73L11 21.73C11.304 21.9056 11.6489 21.998 12 21.998C12.3511 21.998 12.696 21.9056 13 21.73L20 17.73C20.3037 17.5547 20.556 17.3025 20.7315 16.9989C20.9071 16.6952 20.9996 16.3508 21 16Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M3.27002 6.96002L12 12L20.73 6.96002" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M12 22.08V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <h3 className="text-xl font-black text-[#000000] mb-2">Product Lifecycle</h3>
                    <p className="text-gray-600 text-sm">
                      Manage product development from concept to manufacturing and beyond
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

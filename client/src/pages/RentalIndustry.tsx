import { SEO } from "@/components/shared/SEO";
import { useHreflang } from "@/hooks/useHreflang";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useState, useEffect } from "react";
import { ExternalLink, Truck, Calendar, DollarSign, BarChart3 } from "lucide-react";
import { Link } from "wouter";

// Import rental system screenshots
import rentalProduct from "@assets/1. Rental Product_1757014717447.png";
import rentalPricing from "@assets/2. Rental pricing_1757014717444.png";
import rentalSerial from "@assets/3. Rental Serial Number_1757014717444.png";
import rentalOrder from "@assets/4. Rental order_1757014717444.png";
import rentalDelivery from "@assets/5. Rental delivery_1757014717445.png";
import rentalMobilization from "@assets/6. Mobilization and demobilization_1757014717445.png";
import rentalTimesheet from "@assets/7. Timesheet_1757014717445.png";
import rentalInvoice from "@assets/8. Rental invoice_1757014717446.png";
import rentalUtilization from "@assets/9. Utilization report_1757014717446.png";
import rentalReplacement from "@assets/10. Rental equipment replacement_1757014717447.png";

export default function RentalIndustry() {
  const hreflangLinks = useHreflang();
  const [showLightbox, setShowLightbox] = useState(false);
  const [lightboxImage, setLightboxImage] = useState('');


  const faqData = [
    {
      question: 'Can we track equipment location?',
      answer: 'Yes—GPS tracking, delivery schedules, and site-based equipment management.'
    },
    {
      question: 'How does billing work?',
      answer: 'Automated daily/weekly/monthly billing with usage tracking and VAT compliance.'
    },
    {
      question: 'Is maintenance included?',
      answer: 'Full maintenance scheduling, service history, and preventive maintenance tracking.'
    }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100; // Account for sticky nav
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };


  return (
    <>
      <SEO
        title="Odoo Rental Management for Saudi Arabia | Screenshot Tour | Accurate Management System"
        description="Explore Odoo Rental Management with real screens—Equipment Tracking, Pricing, Mobilization, and Analytics—built and supported in KSA."
        keywords={[
          "Odoo Rental Management Saudi Arabia",
          "Equipment Rental Software",
          "Rental Management KSA", 
          "Equipment Tracking",
          "Rental Business Software"
        ]}
        ogType="website"
        alternateLanguages={hreflangLinks.map(link => ({ hrefLang: link.lang, href: link.url }))}
      />

      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight">
                Odoo Rental Management
              </h1>
              
              <p className="text-xl md:text-2xl mb-8 font-medium text-teal-50 max-w-4xl mx-auto">
                Rent, track, and bill—complete equipment rental workflows with the exact screens you'll use.
              </p>
              
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Equipment Tracking
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Rental Pricing
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Mobilization
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Billing & Invoicing
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Utilization Reports
                </Badge>
              </div>
              
              <Link href="/contact">
                <Button 
                  size="lg" 
                  variant="secondary" 
                  className="rounded-full px-8 shadow-lg"
                >
                  <ExternalLink className="h-5 w-5 mr-2" />
                  Request a demo
                </Button>
              </Link>
            </div>
            
          </div>
        </section>

        {/* Module Features */}
        <section id="features" className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-black text-center mb-8 text-gray-900">
                Odoo Rental Management Module
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Truck className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Equipment Management</h3>
                  <p className="text-sm text-gray-600">Track inventory, availability, and maintenance schedules</p>
                </Card>
                
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Booking & Scheduling</h3>
                  <p className="text-sm text-gray-600">Manage reservations and delivery schedules</p>
                </Card>
                
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <DollarSign className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Pricing & Billing</h3>
                  <p className="text-sm text-gray-600">Flexible rental rates and automated invoicing</p>
                </Card>
                
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Analytics</h3>
                  <p className="text-sm text-gray-600">Equipment utilization and revenue reporting</p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-black text-center mb-12 text-gray-900">
                Rental Management Benefits
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Maximize Utilization</h4>
                  <p className="text-gray-600">Track usage patterns to optimize equipment deployment and revenue</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Automated Billing</h4>
                  <p className="text-gray-600">Generate accurate invoices based on actual rental periods</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Preventive Maintenance</h4>
                  <p className="text-gray-600">Schedule maintenance based on usage hours and calendar time</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Fleet Visibility</h4>
                  <p className="text-gray-600">Real-time tracking of equipment location and status</p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-black text-center mb-12 text-gray-900">
                Key Features
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Flexible Pricing</h4>
                  <p className="text-gray-600">Daily, weekly, monthly rates with custom pricing rules</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Contract Management</h4>
                  <p className="text-gray-600">Digital agreements with terms and auto-renewal options</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Equipment Replacement</h4>
                  <p className="text-gray-600">Quick swaps during rental periods with full audit trail</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Project Integration</h4>
                  <p className="text-gray-600">Link rentals to projects with timesheet and cost tracking</p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* System Screenshots */}
        <section id="screenshots" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-black mb-4 text-gray-900">See Odoo Rental Management in Action</h2>
                <p className="text-lg text-gray-700">Explore the comprehensive interface your rental team will use daily.</p>
              </div>
            </div>
          </div>

          {/* 1. Rental Product */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <div className="mb-8">
                  <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="p-1 bg-gray-100">
                      <div className="flex space-x-1.5 p-2">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                      </div>
                    </div>
                    <div className="p-4">
                      <img 
                        src={rentalProduct} 
                        alt="Rental Product Management"
                        className="w-full h-auto rounded-md"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <h2 className="text-3xl font-black mb-4 text-gray-900">1. Rental Product Management</h2>
                  <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                    Comprehensive product catalog management with detailed specifications, pricing tiers, and availability tracking. Configure rental products with categories, brands, and custom attributes.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Rental Pricing */}
          <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <div className="mb-8">
                  <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="p-1 bg-gray-100">
                      <div className="flex space-x-1.5 p-2">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                      </div>
                    </div>
                    <div className="p-4">
                      <img 
                        src={rentalPricing} 
                        alt="Rental Pricing Configuration"
                        className="w-full h-auto rounded-md"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <h2 className="text-3xl font-black mb-4 text-gray-900">2. Rental Pricing Configuration</h2>
                  <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                    Flexible pricing structure with daily, weekly, and monthly rates. Set up dynamic pricing rules, seasonal adjustments, and volume discounts for different customer segments.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Rental Serial Number */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <div className="mb-8">
                  <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="p-1 bg-gray-100">
                      <div className="flex space-x-1.5 p-2">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                      </div>
                    </div>
                    <div className="p-4">
                      <img 
                        src={rentalSerial} 
                        alt="Rental Serial Number Tracking"
                        className="w-full h-auto rounded-md"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <h2 className="text-3xl font-black mb-4 text-gray-900">3. Rental Serial Number Tracking</h2>
                  <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                    Precise tracking of individual equipment pieces with unique serial numbers. Maintain complete service history, warranty information, and maintenance records for each asset.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Rental Order */}
          <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <div className="mb-8">
                  <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="p-1 bg-gray-100">
                      <div className="flex space-x-1.5 p-2">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                      </div>
                    </div>
                    <div className="p-4">
                      <img 
                        src={rentalOrder} 
                        alt="Rental Order Management"
                        className="w-full h-auto rounded-md"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <h2 className="text-3xl font-black mb-4 text-gray-900">4. Rental Order Management</h2>
                  <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                    Complete rental order processing from quotation to confirmation. Manage customer details, rental periods, equipment selection, and automated approval workflows.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 5. Rental Delivery */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <div className="mb-8">
                  <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="p-1 bg-gray-100">
                      <div className="flex space-x-1.5 p-2">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                      </div>
                    </div>
                    <div className="p-4">
                      <img 
                        src={rentalDelivery} 
                        alt="Rental Delivery Management"
                        className="w-full h-auto rounded-md"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <h2 className="text-3xl font-black mb-4 text-gray-900">5. Rental Delivery Management</h2>
                  <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                    Efficient delivery and return scheduling with route optimization. Track equipment location, delivery status, and manage logistics with real-time updates.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 6. Mobilization and Demobilization */}
          <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <div className="mb-8">
                  <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="p-1 bg-gray-100">
                      <div className="flex space-x-1.5 p-2">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                      </div>
                    </div>
                    <div className="p-4">
                      <img 
                        src={rentalMobilization} 
                        alt="Mobilization and Demobilization"
                        className="w-full h-auto rounded-md"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <h2 className="text-3xl font-black mb-4 text-gray-900">6. Mobilization and Demobilization</h2>
                  <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                    Advanced mobilization management with date tracking, resource allocation, and logistics coordination. Plan and execute equipment deployment with precision.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 7. Timesheet */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <div className="mb-8">
                  <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="p-1 bg-gray-100">
                      <div className="flex space-x-1.5 p-2">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                      </div>
                    </div>
                    <div className="p-4">
                      <img 
                        src={rentalTimesheet} 
                        alt="Equipment Timesheet Management"
                        className="w-full h-auto rounded-md"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <h2 className="text-3xl font-black mb-4 text-gray-900">7. Equipment Timesheet Management</h2>
                  <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                    Track equipment usage hours with automated timesheet generation. Monitor operating time, maintenance schedules, and generate accurate billing records.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 8. Rental Invoice */}
          <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <div className="mb-8">
                  <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="p-1 bg-gray-100">
                      <div className="flex space-x-1.5 p-2">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                      </div>
                    </div>
                    <div className="p-4">
                      <img 
                        src={rentalInvoice} 
                        alt="Rental Invoice System"
                        className="w-full h-auto rounded-md"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <h2 className="text-3xl font-black mb-4 text-gray-900">8. Rental Invoice System</h2>
                  <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                    Generate professional ZATCA-compliant invoices with automated billing calculations. Handle VAT, discounts, and multiple payment terms seamlessly.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 9. Utilization Report */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <div className="mb-8">
                  <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="p-1 bg-gray-100">
                      <div className="flex space-x-1.5 p-2">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                      </div>
                    </div>
                    <div className="p-4">
                      <img 
                        src={rentalUtilization} 
                        alt="Equipment Utilization Reports"
                        className="w-full h-auto rounded-md"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <h2 className="text-3xl font-black mb-4 text-gray-900">9. Equipment Utilization Reports</h2>
                  <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                    Comprehensive analytics on equipment utilization rates, fleet performance, and revenue optimization. Make data-driven decisions for fleet management.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 10. Rental Equipment Replacement */}
          <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <div className="mb-8">
                  <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="p-1 bg-gray-100">
                      <div className="flex space-x-1.5 p-2">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                      </div>
                    </div>
                    <div className="p-4">
                      <img 
                        src={rentalReplacement} 
                        alt="Rental Equipment Replacement"
                        className="w-full h-auto rounded-md"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <h2 className="text-3xl font-black mb-4 text-gray-900">10. Rental Equipment Replacement</h2>
                  <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                    Seamless equipment replacement management for maintenance or upgrade scenarios. Handle swaps with complete audit trails and customer notifications.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </section>

        {/* Use Cases */}
        <section id="use-cases" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-black text-center mb-12 text-gray-900">
                Real Use Cases
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Construction Equipment</h3>
                  <p className="text-gray-600 mb-4">Rent cranes, excavators, and heavy machinery with delivery scheduling and project-based billing.</p>
                  <Badge variant="secondary">Heavy Equipment</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Industrial Tools</h3>
                  <p className="text-gray-600 mb-4">Manage welding machines, generators, and specialized tools with maintenance tracking.</p>
                  <Badge variant="secondary">Tool Rental</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Event Equipment</h3>
                  <p className="text-gray-600 mb-4">Rent sound systems, lighting, and staging equipment with event-based scheduling.</p>
                  <Badge variant="secondary">Event Rentals</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Medical Equipment</h3>
                  <p className="text-gray-600 mb-4">Manage hospital equipment rentals with compliance tracking and sterilization schedules.</p>
                  <Badge variant="secondary">Medical Rentals</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">IT Equipment</h3>
                  <p className="text-gray-600 mb-4">Rent computers, servers, and networking equipment with asset tracking and depreciation.</p>
                  <Badge variant="secondary">IT Rentals</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Vehicle Fleet</h3>
                  <p className="text-gray-600 mb-4">Manage vehicle rentals with mileage tracking, fuel management, and insurance integration.</p>
                  <Badge variant="secondary">Vehicle Rental</Badge>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-black text-center mb-12 text-gray-900">FAQ</h2>
              
              <Accordion type="single" collapsible>
                {faqData.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent>
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section id="book-demo" className="py-12 bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-black mb-8">
                Ready to see your rental business on these screens?
              </h2>
              
              <div className="flex justify-center">
                <Link href="/contact">
                  <Button size="lg" variant="secondary" className="rounded-full px-8 shadow-lg">
                    Request a demo
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

    </>
  );
}
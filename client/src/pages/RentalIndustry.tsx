import { SEO } from "@/components/shared/SEO";
import { useHreflang } from "@/hooks/useHreflang";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useState, useEffect } from "react";
import { ExternalLink, Truck, Calendar, DollarSign, BarChart3 } from "lucide-react";
import { Link } from "wouter";
import rentalDashboardImg from "@assets/Odoo Rental Management Dashboard_1756668589730.png";
import rentalMobilizationImg from "@assets/Odoo Rental Management Mobilization_1756668589731.png";
import rentalPricingImg from "@assets/Odoo Rental Management Rental  pricing_1756668589732.png";
import rentalCategoryImg from "@assets/Odoo Rental Management Rental Category_1756668589732.png";
import rentalDeliveryImg from "@assets/Odoo Rental Management Rental delivery_1756668589733.png";
import rentalDocumentImg from "@assets/Odoo Rental Management Rental document_1756668589733.png";
import rentalEquipmentsImg from "@assets/Odoo Rental Management Rental equipments_1756668589734.png";
import rentalInvoiceImg from "@assets/Odoo Rental Management Rental Invoice_1756668589734.png";
import rentalOrderImg from "@assets/Odoo Rental Management Rental Order_1756668589734.png";
import rentalReplacementImg from "@assets/Odoo Rental Management Rental replacement_1756668589735.png";
import rentalSerialImg from "@assets/Odoo Rental Management Rental serial number_1756668589735.png";
import rentalTimesheetImg from "@assets/Odoo Rental Management Timesheet_1756668589736.png";
import rentalUtilizationImg from "@assets/Odoo Rental Management Utilization report_1756668589736.png";

export default function RentalIndustry() {
  const hreflangLinks = useHreflang();
  const [showLightbox, setShowLightbox] = useState(false);
  const [lightboxImage, setLightboxImage] = useState('');

  // Screenshot sections data
  const sections = [
    {
      id: 'rental-dashboard',
      title: 'Rental Dashboard',
      image: rentalDashboardImg,
      description: 'Complete overview of rental equipment, categories, quotes, and invoice status.'
    },
    {
      id: 'rental-mobilization',
      title: 'Equipment Mobilization',
      image: rentalMobilizationImg,
      description: 'Track equipment delivery and mobilization with detailed logistics management.'
    },
    {
      id: 'rental-pricing',
      title: 'Rental Pricing',
      image: rentalPricingImg,
      description: 'Configure daily, weekly, and monthly rental rates for each equipment type.'
    },
    {
      id: 'rental-categories',
      title: 'Equipment Categories',
      image: rentalCategoryImg,
      description: 'Organize rental inventory by categories like welding machines, generators, and tools.'
    },
    {
      id: 'rental-delivery',
      title: 'Delivery Management',
      image: rentalDeliveryImg,
      description: 'Manage delivery schedules, locations, and equipment transfer operations.'
    },
    {
      id: 'rental-agreements',
      title: 'Rental Agreements',
      image: rentalDocumentImg,
      description: 'Generate and manage rental contracts with terms and expiration tracking.'
    },
    {
      id: 'rental-equipment',
      title: 'Equipment Inventory',
      image: rentalEquipmentsImg,
      description: 'Browse available rental equipment with pricing and availability status.'
    },
    {
      id: 'rental-invoicing',
      title: 'Rental Invoicing',
      image: rentalInvoiceImg,
      description: 'Automated billing for rental periods with detailed line items and VAT.'
    },
    {
      id: 'rental-orders',
      title: 'Rental Orders',
      image: rentalOrderImg,
      description: 'Complete rental order management from quotation to delivery and return.'
    },
    {
      id: 'equipment-replacement',
      title: 'Equipment Replacement',
      image: rentalReplacementImg,
      description: 'Handle equipment swaps and replacements during active rental periods.'
    },
    {
      id: 'serial-tracking',
      title: 'Serial Number Tracking',
      image: rentalSerialImg,
      description: 'Track individual equipment units with serial numbers and service history.'
    },
    {
      id: 'rental-timesheet',
      title: 'Project Timesheet',
      image: rentalTimesheetImg,
      description: 'Track equipment usage hours and project-based billing integration.'
    },
    {
      id: 'utilization-report',
      title: 'Utilization Reports',
      image: rentalUtilizationImg,
      description: 'Analyze equipment utilization rates and optimize rental fleet performance.'
    }
  ];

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

  const openLightbox = (imageSrc: string) => {
    setLightboxImage(imageSrc);
    setShowLightbox(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setShowLightbox(false);
    setLightboxImage('');
    document.body.style.overflow = 'unset';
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

        {/* Screenshots */}
        <section id="screenshots" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-black mb-4 text-gray-900">See Odoo Rental Management in Action</h2>
                <p className="text-lg text-gray-700">Click any screen to view full size and explore the interface your rental team will use daily.</p>
              </div>
            </div>
          </div>
        <div className="py-8">
          {sections.map((section, index) => (
            <section 
              key={section.id} 
              id={section.id} 
              className={`py-16 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
            >
              <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">
                  {/* Screenshot First */}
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
                          src={section.image}
                          alt={section.title}
                          className="w-full rounded-md cursor-pointer hover:opacity-95 transition-opacity"
                          loading="lazy"
                          onClick={() => openLightbox(section.image)}
                        />
                      </div>
                    </div>
                  </div>
                  
                  {/* Title and One Line Description */}
                  <div className="text-center">
                    <h2 className="text-3xl font-black mb-4 text-gray-900">
                      {section.title}
                    </h2>
                    <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                      {section.description}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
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

      {/* Lightbox */}
      {showLightbox && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-7xl max-h-full">
            <button
              onClick={closeLightbox}
              className="absolute -top-12 right-0 text-white text-xl hover:text-gray-300 z-10"
            >
              ✕ Close
            </button>
            <img
              src={lightboxImage}
              alt="Screenshot"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}

      {/* Click outside to close lightbox */}
      {showLightbox && (
        <div
          className="fixed inset-0 z-40"
          onClick={closeLightbox}
        />
      )}
    </>
  );
}
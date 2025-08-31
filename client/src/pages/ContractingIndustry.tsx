import { SEO } from "@/components/shared/SEO";
import { useHreflang } from "@/hooks/useHreflang";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useState, useEffect } from "react";
import { ExternalLink, Building2, Calculator, Clock, FileText } from "lucide-react";
import { Link } from "wouter";
import projectImg from "@assets/Odoo Contracting Project_1756669084919.png";
import estimationImg from "@assets/Odoo Contracting Project Estimation_1756669084918.png";
import costImg from "@assets/Odoo Contracting Cost_1756669084915.png";
import costReportImg from "@assets/Odoo Contracting Project Cost Report_1756669084918.png";
import comparisonReportImg from "@assets/Odoo Contracting Project Comparison Report_1756669084917.png";
import marginImg from "@assets/Odoo Contracting Project Margin_1756669084918.png";
import timesheetImg from "@assets/Odoo Contracting Labour Timesheet_1756669084917.png";
import deliveryImg from "@assets/Odoo Contracting Delivery Orders_1756669084916.png";
import salesOrdersImg from "@assets/Odoo Contracting Sales Orders_1756669084919.png";
import invoicesImg from "@assets/Odoo Contracting Invoices_1756669084916.png";
import vendorBillsImg from "@assets/Odoo Contracting Vendor Bills_1756669084919.png";
import revenueImg from "@assets/Odoo Contracting Revenue_1756669084919.png";

export default function ContractingIndustry() {
  const hreflangLinks = useHreflang();
  const [showLightbox, setShowLightbox] = useState(false);
  const [lightboxImage, setLightboxImage] = useState('');

  // Screenshot sections data
  const sections = [
    {
      id: 'project-dashboard',
      title: 'Project Dashboard',
      image: projectImg,
      description: 'Central project overview with quick access to all project modules and metrics.'
    },
    {
      id: 'project-estimation',
      title: 'Project Estimation',
      image: estimationImg,
      description: 'Detailed project budgeting with materials, manpower, and equipment costs.'
    },
    {
      id: 'cost-tracking',
      title: 'Cost Tracking',
      image: costImg,
      description: 'Real-time expense monitoring with detailed cost breakdowns by category.'
    },
    {
      id: 'cost-reports',
      title: 'Project Cost Reports',
      image: costReportImg,
      description: 'Comprehensive cost analysis with material, labour, and equipment totals.'
    },
    {
      id: 'comparison-report',
      title: 'Estimated vs Actual Comparison',
      image: comparisonReportImg,
      description: 'Budget variance analysis comparing estimated costs with actual spending.'
    },
    {
      id: 'margin-analysis',
      title: 'Project Margin Analysis',
      image: marginImg,
      description: 'Gross margin tracking with monthly profitability breakdowns.'
    },
    {
      id: 'timesheet-management',
      title: 'Labour Timesheets',
      image: timesheetImg,
      description: 'Employee timesheet tracking with project allocation and approval workflows.'
    },
    {
      id: 'delivery-orders',
      title: 'Delivery Orders',
      image: deliveryImg,
      description: 'Material delivery tracking from stock to construction sites.'
    },
    {
      id: 'sales-orders',
      title: 'Sales Orders',
      image: salesOrdersImg,
      description: 'Contract order management with delivery status and invoice tracking.'
    },
    {
      id: 'customer-invoices',
      title: 'Customer Invoices',
      image: invoicesImg,
      description: 'Invoice generation with tax calculations and payment status tracking.'
    },
    {
      id: 'vendor-bills',
      title: 'Vendor Bills',
      image: vendorBillsImg,
      description: 'Supplier bill management with automated expense categorization.'
    },
    {
      id: 'revenue-tracking',
      title: 'Revenue Tracking',
      image: revenueImg,
      description: 'Income monitoring with detailed service billing and project revenue.'
    }
  ];

  const faqData = [
    {
      question: 'Can we track multi-project costs?',
      answer: 'Yes—comprehensive project accounting with cross-project cost analysis and reporting.'
    },
    {
      question: 'How does timesheet approval work?',
      answer: 'Built-in approval workflows with manager oversight and automatic project allocation.'
    },
    {
      question: 'Is subcontractor management included?',
      answer: 'Full subcontractor tracking with billing, payments, and performance monitoring.'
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
        title="Odoo Contracting & Project Management for Saudi Arabia | Screenshot Tour | Accurate Management System"
        description="Explore Odoo Project Management with real screens—Cost Tracking, Timesheets, Delivery, Invoicing, and Revenue Analytics—built and supported in KSA."
        keywords={[
          "Odoo Contracting Saudi Arabia",
          "Project Management Screenshots",
          "Construction Management KSA", 
          "Contracting Software",
          "Project Cost Tracking"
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
                Odoo Contracting
              </h1>
              
              <p className="text-xl md:text-2xl mb-8 font-medium text-teal-50 max-w-4xl mx-auto">
                Build, track, and deliver—complete project management workflows with the exact screens you'll use.
              </p>
              
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Project Management
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Cost Tracking
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Timesheets
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Revenue Analytics
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Invoice Management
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
                Odoo Project Management Module
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Building2 className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Project Management</h3>
                  <p className="text-sm text-gray-600">Complete project lifecycle from estimation to delivery</p>
                </Card>
                
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calculator className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Cost Control</h3>
                  <p className="text-sm text-gray-600">Real-time cost tracking with budget variance analysis</p>
                </Card>
                
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Time Tracking</h3>
                  <p className="text-sm text-gray-600">Employee timesheet management with project allocation</p>
                </Card>
                
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Financial Reports</h3>
                  <p className="text-sm text-gray-600">Revenue analysis and margin reporting by project</p>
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
                Contracting Benefits
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Better Project Margins</h4>
                  <p className="text-gray-600">Real-time cost control increases project profitability by 25%</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Accurate Estimations</h4>
                  <p className="text-gray-600">Historical data improves project estimation accuracy</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Resource Optimization</h4>
                  <p className="text-gray-600">Efficient allocation of labor and materials across projects</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Payment Control</h4>
                  <p className="text-gray-600">Track payments and cash flow for better financial management</p>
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
                  <h4 className="font-semibold text-gray-900 mb-2">Budget vs Actual</h4>
                  <p className="text-gray-600">Live comparison of estimated versus actual project costs</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Subcontractor Management</h4>
                  <p className="text-gray-600">Track subcontractor work, billing, and performance metrics</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Material Delivery</h4>
                  <p className="text-gray-600">Coordinate material deliveries with automated site tracking</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Progress Billing</h4>
                  <p className="text-gray-600">Milestone-based invoicing with completion percentage tracking</p>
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
                <h2 className="text-3xl font-black mb-4 text-gray-900">See Odoo Contracting in Action</h2>
                <p className="text-lg text-gray-700">Click any screen to view full size and explore the interface your project team will use daily.</p>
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
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Construction Projects</h3>
                  <p className="text-gray-600 mb-4">Manage residential and commercial construction with material tracking and progress billing.</p>
                  <Badge variant="secondary">Construction</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Infrastructure Development</h3>
                  <p className="text-gray-600 mb-4">Large-scale infrastructure projects with multi-phase planning and government compliance.</p>
                  <Badge variant="secondary">Infrastructure</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">MEP Contracting</h3>
                  <p className="text-gray-600 mb-4">Mechanical, electrical, and plumbing projects with specialized equipment and labor tracking.</p>
                  <Badge variant="secondary">MEP</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Renovation & Maintenance</h3>
                  <p className="text-gray-600 mb-4">Building maintenance contracts with recurring work orders and preventive scheduling.</p>
                  <Badge variant="secondary">Maintenance</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Interior Fit-out</h3>
                  <p className="text-gray-600 mb-4">Office and retail space fit-out projects with design coordination and material management.</p>
                  <Badge variant="secondary">Fit-out</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Landscaping Projects</h3>
                  <p className="text-gray-600 mb-4">Landscape design and installation with seasonal maintenance contracts.</p>
                  <Badge variant="secondary">Landscaping</Badge>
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
                Ready to see your projects on these screens?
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
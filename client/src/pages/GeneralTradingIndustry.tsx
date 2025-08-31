import { SEO } from "@/components/shared/SEO";
import { useHreflang } from "@/hooks/useHreflang";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useState, useEffect } from "react";
import { ExternalLink, TrendingUp, Users, FileText, BarChart3 } from "lucide-react";
import { Link } from "wouter";
import crmPipelinesImg from "@assets/Odoo General Trading Creating CRM Pipelines_1756668863418.png";
import creatingLeadsImg from "@assets/Odoo General Trading Creating Leads_1756668863419.png";
import customersImg from "@assets/Odoo General Trading Customers_1756668863420.png";
import invoiceAnalysisImg from "@assets/Odoo General Trading Invoice Analysis_1756668863421.png";
import invoicesImg from "@assets/Odoo General Trading Invoices_1756668863422.png";
import paymentsImg from "@assets/Odoo General Trading Payments_1756668863422.png";
import pipelineAnalysisImg from "@assets/Odoo General Trading Pipeline Analysis_1756668863423.png";
import productsImg from "@assets/Odoo General Trading Products_1756668863423.png";
import quotationsImg from "@assets/Odoo General Trading Quotations_1756668863423.png";
import salesAnalysisImg from "@assets/Odoo General Trading Sales Analysis_1756668863424.png";
import salesOrdersImg from "@assets/Odoo General Trading Sales Orders_1756668863424.png";
import salesTeamImg from "@assets/Odoo General Trading Sales Team_1756668863424.png";

export default function GeneralTradingIndustry() {
  const hreflangLinks = useHreflang();
  const [showLightbox, setShowLightbox] = useState(false);
  const [lightboxImage, setLightboxImage] = useState('');

  // Screenshot sections data
  const sections = [
    {
      id: 'crm-pipelines',
      title: 'CRM Pipelines',
      image: crmPipelinesImg,
      description: 'Visual sales pipeline management with drag-and-drop opportunity tracking.'
    },
    {
      id: 'lead-creation',
      title: 'Lead Management',
      image: creatingLeadsImg,
      description: 'Capture and organize leads with contact details and priority levels.'
    },
    {
      id: 'customer-management',
      title: 'Customer Database',
      image: customersImg,
      description: 'Comprehensive customer profiles with contact history and business details.'
    },
    {
      id: 'invoice-analysis',
      title: 'Invoice Analytics',
      image: invoiceAnalysisImg,
      description: 'Revenue analysis by customer with visual charts and performance metrics.'
    },
    {
      id: 'invoice-management',
      title: 'Invoice Management',
      image: invoicesImg,
      description: 'Track invoice status from draft to paid with automated follow-ups.'
    },
    {
      id: 'payment-tracking',
      title: 'Payment Tracking',
      image: paymentsImg,
      description: 'Monitor customer payments with bank reconciliation and status updates.'
    },
    {
      id: 'pipeline-analytics',
      title: 'Pipeline Analytics',
      image: pipelineAnalysisImg,
      description: 'Analyze sales funnel performance with conversion rates and trends.'
    },
    {
      id: 'product-catalog',
      title: 'Product Catalog',
      image: productsImg,
      description: 'Manage product inventory with pricing, variants, and category organization.'
    },
    {
      id: 'quotation-management',
      title: 'Quotations',
      image: quotationsImg,
      description: 'Create and track quotations with conversion to sales orders.'
    },
    {
      id: 'sales-analysis',
      title: 'Sales Analytics',
      image: salesAnalysisImg,
      description: 'Monthly sales performance tracking with trend analysis and forecasting.'
    },
    {
      id: 'sales-orders',
      title: 'Sales Orders',
      image: salesOrdersImg,
      description: 'Complete order management from quotation to delivery and invoicing.'
    },
    {
      id: 'sales-team',
      title: 'Sales Team Performance',
      image: salesTeamImg,
      description: 'Track team performance with individual targets and achievement metrics.'
    }
  ];

  const faqData = [
    {
      question: 'Can we track multi-currency sales?',
      answer: 'Yes—full multi-currency support with automatic conversion and localized pricing.'
    },
    {
      question: 'How does lead scoring work?',
      answer: 'Automatic lead scoring based on engagement, company size, and custom criteria.'
    },
    {
      question: 'Is commission tracking included?',
      answer: 'Built-in commission calculations with team performance dashboards and reporting.'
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
        title="Odoo General Trading & Sales for Saudi Arabia | Screenshot Tour | Accurate Management System"
        description="Explore Odoo Sales/CRM with real screens—Pipelines, Leads, Customers, Analytics, and Order Management—built and supported in KSA."
        keywords={[
          "Odoo Sales Saudi Arabia",
          "CRM Screenshots",
          "Sales Management KSA", 
          "General Trading Software",
          "Customer Relationship Management"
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
                Odoo General Trading
              </h1>
              
              <p className="text-xl md:text-2xl mb-8 font-medium text-teal-50 max-w-4xl mx-auto">
                Sell, track, and grow—complete sales and CRM workflows with the exact screens you'll use.
              </p>
              
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  CRM Pipelines
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Lead Management
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Sales Orders
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Sales Analytics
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
                Odoo Sales & CRM Module
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Sales Pipeline</h3>
                  <p className="text-sm text-gray-600">Visual pipeline management with opportunity tracking</p>
                </Card>
                
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Customer Management</h3>
                  <p className="text-sm text-gray-600">Complete customer database with interaction history</p>
                </Card>
                
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Order Management</h3>
                  <p className="text-sm text-gray-600">From quotation to delivery and invoicing</p>
                </Card>
                
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Sales Analytics</h3>
                  <p className="text-sm text-gray-600">Revenue reporting and performance insights</p>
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
                General Trading Benefits
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Increase Sales Velocity</h4>
                  <p className="text-gray-600">Streamlined sales process reduces deal closing time by 40%</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Better Lead Conversion</h4>
                  <p className="text-gray-600">Organized pipelines and follow-ups boost conversion rates</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Customer Insights</h4>
                  <p className="text-gray-600">Complete customer history and behavior analytics</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Team Performance</h4>
                  <p className="text-gray-600">Track individual and team sales performance metrics</p>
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
                  <h4 className="font-semibold text-gray-900 mb-2">Lead Scoring</h4>
                  <p className="text-gray-600">Automatic lead prioritization based on engagement and criteria</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Quotation Templates</h4>
                  <p className="text-gray-600">Standardized proposals with automated pricing and terms</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Payment Integration</h4>
                  <p className="text-gray-600">Multiple payment methods with automatic reconciliation</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Mobile CRM</h4>
                  <p className="text-gray-600">Access customer data and update deals from anywhere</p>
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
                <h2 className="text-3xl font-black mb-4 text-gray-900">See Odoo General Trading in Action</h2>
                <p className="text-lg text-gray-700">Click any screen to view full size and explore the interface your sales team will use daily.</p>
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
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Import/Export Trading</h3>
                  <p className="text-gray-600 mb-4">Manage international suppliers and customers with multi-currency pricing and shipping coordination.</p>
                  <Badge variant="secondary">International Trade</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Electronics Distribution</h3>
                  <p className="text-gray-600 mb-4">Track product variants, serial numbers, and warranty management across multiple sales channels.</p>
                  <Badge variant="secondary">Product Distribution</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">B2B Wholesale</h3>
                  <p className="text-gray-600 mb-4">Manage bulk orders with tiered pricing, credit limits, and automated reordering for business customers.</p>
                  <Badge variant="secondary">B2B Sales</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Retail Chain Management</h3>
                  <p className="text-gray-600 mb-4">Coordinate inventory across multiple stores with centralized pricing and promotion management.</p>
                  <Badge variant="secondary">Multi-Store Retail</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Industrial Supplies</h3>
                  <p className="text-gray-600 mb-4">Handle complex technical products with specifications, compatibility tracking, and project-based sales.</p>
                  <Badge variant="secondary">Industrial Sales</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">FMCG Distribution</h3>
                  <p className="text-gray-600 mb-4">Manage fast-moving consumer goods with expiration tracking, batch management, and rapid order processing.</p>
                  <Badge variant="secondary">FMCG Trading</Badge>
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
                Ready to see your sales data on these screens?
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
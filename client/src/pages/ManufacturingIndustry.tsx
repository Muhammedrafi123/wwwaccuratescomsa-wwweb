import { SEO } from "@/components/shared/SEO";
import { useHreflang } from "@/hooks/useHreflang";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useState, useEffect } from "react";
import { MessageCircle, ExternalLink, Factory, Cog, Gauge, BarChart3 } from "lucide-react";
import operationsManagementImg from "@assets/Odoo Manufacturing - Operations Management_1756666424413.png";
import workCentersConfigImg from "@assets/Odoo Manufacturing - Work Centers Configuration_1756666424414.png";
import manufacturingOrdersImg from "@assets/Odoo Manufacturing - Manufacturing Orders Overview_1756666424415.png";
import oeeAnalysisImg from "@assets/Odoo Manufacturing - Overall Equipment Effectiveness (OEE) Analysis_1756666424415.png";
import productionAnalysisImg from "@assets/Odoo Manufacturing - Production Analysis Chart_1756666424416.png";
import scrapOrdersImg from "@assets/Odoo Manufacturing - Scrap Orders Overview_1756666424416.png";
import unbuildOrdersImg from "@assets/Odoo Manufacturing - Unbuild Orders Overview_1756666424417.png";
import workCentersOverviewImg from "@assets/Odoo Manufacturing - Work Centers Overview_1756666424417.png";
import workOrdersImg from "@assets/Odoo Manufacturing - Work Orders Overview_1756666424417.png";

export default function ManufacturingIndustry() {
  const hreflangLinks = useHreflang();
  const [showLightbox, setShowLightbox] = useState(false);
  const [lightboxImage, setLightboxImage] = useState('');


  // Screenshot sections data
  const sections = [
    {
      id: 'operations-management',
      title: 'Operations Management',
      image: operationsManagementImg,
      description: 'Top-down control of operations, bills of materials, and work center assignments.'
    },
    {
      id: 'work-centers-config',
      title: 'Work Centers Configuration',
      image: workCentersConfigImg,
      description: 'Configure capacity, costing, and efficiency targets for each workstation.'
    },
    {
      id: 'manufacturing-orders',
      title: 'Manufacturing Orders',
      image: manufacturingOrdersImg,
      description: 'Track production orders with real-time status and component availability.'
    },
    {
      id: 'oee-analysis',
      title: 'OEE Analysis',
      image: oeeAnalysisImg,
      description: 'Monitor overall equipment effectiveness with detailed performance charts.'
    },
    {
      id: 'production-analysis',
      title: 'Production Analysis',
      image: productionAnalysisImg,
      description: 'Visualize production trends and performance metrics over time.'
    },
    {
      id: 'scrap-orders',
      title: 'Scrap Orders',
      image: scrapOrdersImg,
      description: 'Manage defective products and inventory adjustments efficiently.'
    },
    {
      id: 'unbuild-orders',
      title: 'Unbuild Orders',
      image: unbuildOrdersImg,
      description: 'Break down finished products back into component materials.'
    },
    {
      id: 'work-centers-overview',
      title: 'Work Centers Overview',
      image: workCentersOverviewImg,
      description: 'Real-time dashboard view of all work centers and their current status.'
    },
    {
      id: 'work-orders',
      title: 'Work Orders',
      image: workOrdersImg,
      description: 'Detailed work order management with progress tracking and timing.'
    }
  ];

  const faqData = [
    {
      question: 'Is onboarding fast?',
      answer: 'Yes—import your BOMs and routes, review flows, and start a pilot within days.'
    },
    {
      question: 'Does this scale?',
      answer: 'From a single line to multiple plants, add work centers and rules as you grow.'
    },
    {
      question: 'Can we localize later?',
      answer: 'Yes—Arabic UI and Saudi invoicing can be added when you\'re ready.'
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

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Hello! I\'d like to see Odoo Manufacturing live for our Saudi operations.');
    window.open(`https://wa.me/966920003229?text=${message}`, '_blank');
  };


  return (
    <>
      <SEO
        title="Odoo Manufacturing (MRP) for Saudi Arabia | Screenshot Tour | Accurates"
        description="Explore Odoo Manufacturing with real screens—Work Centers, Work Orders, OEE, Analysis, and Scrap/Unbuild—built and supported in KSA."
        keywords={[
          "Odoo Manufacturing Saudi Arabia",
          "MRP Screenshots",
          "Work Centers KSA", 
          "Manufacturing Software",
          "Production Management"
        ]}
        ogType="website"
        alternateLanguages={hreflangLinks.map(link => ({ hrefLang: link.lang, href: link.url }))}
      />

      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight">
                Odoo Manufacturing
              </h1>
              
              <p className="text-xl md:text-2xl mb-8 font-medium text-teal-50 max-w-4xl mx-auto">
                Plan, produce, and trace—fast daily workflows with the exact screens you'll use.
              </p>
              
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Work Centers
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Work Orders
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  OEE
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Production Analysis
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Scrap/Unbuild
                </Badge>
              </div>
              
              <Button 
                size="lg" 
                variant="secondary" 
                className="rounded-full px-8 shadow-lg mb-8"
                onClick={() => scrollToSection('book-demo')}
              >
                <ExternalLink className="h-5 w-5 mr-2" />
                Request a demo
              </Button>
            </div>
            
          </div>
        </section>

        

        {/* Module Features */}
        <section id="features" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-black text-center mb-12 text-gray-900">
                Odoo Manufacturing Module
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Factory className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Production Planning</h3>
                  <p className="text-sm text-gray-600">Schedule and manage manufacturing orders efficiently</p>
                </Card>
                
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Cog className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Work Centers</h3>
                  <p className="text-sm text-gray-600">Configure capacity, costing, and efficiency targets</p>
                </Card>
                
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Gauge className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">OEE Tracking</h3>
                  <p className="text-sm text-gray-600">Monitor overall equipment effectiveness</p>
                </Card>
                
                <Card className="text-center p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Analytics</h3>
                  <p className="text-sm text-gray-600">Real-time production insights and reporting</p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits & Features */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-black text-center mb-12 text-gray-900">
                Key Benefits & Features
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Manufacturing Benefits</h3>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Reduce Production Time</h4>
                      <p className="text-gray-600">Streamlined workflows cut lead times by 30-40%</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Real-Time Visibility</h4>
                      <p className="text-gray-600">See exactly where every order stands right now</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Quality Control</h4>
                      <p className="text-gray-600">Built-in checks and traceability at every step</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Cost Optimization</h4>
                      <p className="text-gray-600">Track true costs per product and work center</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Key Features</h3>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Bill of Materials (BOM)</h4>
                      <p className="text-gray-600">Multi-level BOMs with automatic costing</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Work Order Routing</h4>
                      <p className="text-gray-600">Define step-by-step production processes</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Capacity Planning</h4>
                      <p className="text-gray-600">Schedule based on actual work center capacity</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Mobile Work Orders</h4>
                      <p className="text-gray-600">Tablet-friendly interface for shop floor workers</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section Blocks - Screenshot First */}
        <section id="screenshots">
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
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Electronics Assembly</h3>
                  <p className="text-gray-600 mb-4">Track PCB production with automated quality checks and component traceability from supplier to finished device.</p>
                  <Badge variant="secondary">Serial Number Tracking</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Food & Beverage</h3>
                  <p className="text-gray-600 mb-4">Manage batch production with expiration dates, recipe variations, and regulatory compliance documentation.</p>
                  <Badge variant="secondary">Batch Management</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Automotive Parts</h3>
                  <p className="text-gray-600 mb-4">Schedule multi-stage production lines with work center capacity planning and real-time progress tracking.</p>
                  <Badge variant="secondary">Multi-stage Production</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Textile Manufacturing</h3>
                  <p className="text-gray-600 mb-4">Plan fabric production runs with color management, quality control, and efficient material consumption tracking.</p>
                  <Badge variant="secondary">Material Planning</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Medical Devices</h3>
                  <p className="text-gray-600 mb-4">Ensure complete compliance with detailed work instructions, calibration records, and full production traceability.</p>
                  <Badge variant="secondary">Compliance Ready</Badge>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-900">Custom Fabrication</h3>
                  <p className="text-gray-600 mb-4">Handle make-to-order production with flexible routing, custom BOMs, and project-based manufacturing.</p>
                  <Badge variant="secondary">Make-to-Order</Badge>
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
        <section id="book-demo" className="py-16 bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-black mb-8">
                Ready to see your data on these screens?
              </h2>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" className="rounded-full px-8 shadow-lg">
                  Request a demo
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="rounded-full px-8 border-white text-white hover:bg-white hover:text-primary"
                  onClick={handleWhatsAppClick}
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  WhatsApp us
                </Button>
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
import { SEO } from "@/components/shared/SEO";
import { useHreflang } from "@/hooks/useHreflang";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { 
  ExternalLink, 
  Factory, 
  Users, 
  Truck, 
  TrendingUp, 
  Building2,
  ArrowRight
} from "lucide-react";

export default function Industries() {
  const hreflangLinks = useHreflang();

  const industries = [
    {
      title: "Manufacturing",
      description: "Production planning, inventory control, and quality management for manufacturing operations.",
      icon: Factory,
      features: ["Production Planning", "Quality Control", "Inventory Management", "Shop Floor Control"],
      link: "/industries/manufacturing",
      color: "bg-blue-500"
    },
    {
      title: "HRMS",
      description: "Complete human resource management with recruitment, attendance, and employee lifecycle.",
      icon: Users,
      features: ["Recruitment Pipeline", "Attendance Tracking", "Employee Management", "Payroll Integration"],
      link: "/industries/hrms",
      color: "bg-green-500"
    },
    {
      title: "Rental Management",
      description: "Equipment rental operations with tracking, pricing, and utilization reporting.",
      icon: Truck,
      features: ["Equipment Tracking", "Rental Pricing", "Delivery Management", "Utilization Reports"],
      link: "/industries/rental",
      color: "bg-orange-500"
    },
    {
      title: "General Trading",
      description: "Sales and CRM workflows with pipeline management and customer relationship tracking.",
      icon: TrendingUp,
      features: ["CRM Pipelines", "Lead Management", "Sales Analytics", "Customer Database"],
      link: "/industries/general-trading",
      color: "bg-purple-500"
    },
    {
      title: "Contracting",
      description: "Project management with cost control, timesheets, and delivery coordination.",
      icon: Building2,
      features: ["Project Management", "Cost Control", "Time Tracking", "Financial Reports"],
      link: "/industries/contracting",
      color: "bg-red-500"
    }
  ];

  return (
    <>
      <SEO
        title="Odoo Industry Solutions for Saudi Arabia | Manufacturing, HRMS, Rental, Trading & Contracting | Accurate Management System"
        description="Comprehensive Odoo implementations across 5 key industries in Saudi Arabia—Manufacturing, HRMS, Rental Management, General Trading, and Contracting with real interface screenshots."
        keywords={[
          "Odoo Industries Saudi Arabia",
          "Manufacturing ERP KSA",
          "HRMS Software Saudi",
          "Rental Management System",
          "Trading Software KSA",
          "Contracting ERP"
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
                Odoo Industry Solutions
              </h1>
              
              <p className="text-xl md:text-2xl mb-8 font-medium text-teal-50 max-w-4xl mx-auto">
                Complete business solutions tailored for your industry—see exactly how Odoo works with real interface screenshots.
              </p>
              
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  5 Industries
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  60+ Screenshots
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Saudi Arabia Ready
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  Official Partner
                </Badge>
              </div>
              
              <Link href="/contact">
                <Button 
                  size="lg" 
                  variant="secondary" 
                  className="rounded-full px-8 shadow-lg"
                >
                  <ExternalLink className="h-5 w-5 mr-2" />
                  Get started
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose Industry-Specific Solutions */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-black mb-4 text-gray-900">
                  Why Industry-Specific Solutions?
                </h2>
                <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                  Each industry has unique workflows, compliance requirements, and business processes. Our Odoo implementations are tailored for your specific needs.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Factory className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Pre-configured Workflows</h3>
                  <p className="text-gray-600">Industry-specific processes built in from day one</p>
                </Card>
                
                <Card className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Faster Implementation</h3>
                  <p className="text-gray-600">Reduce setup time by 60% with industry templates</p>
                </Card>
                
                <Card className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Better ROI</h3>
                  <p className="text-gray-600">Purpose-built features deliver immediate business value</p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Industry Solutions Grid */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-black mb-4 text-gray-900">
                  Choose Your Industry
                </h2>
                <p className="text-lg text-gray-700">
                  Explore complete Odoo workflows with real interface screenshots for your specific industry.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {industries.map((industry, index) => {
                  const IconComponent = industry.icon;
                  return (
                    <Card key={index} className="group hover:shadow-xl transition-all duration-300 h-full">
                      <CardContent className="p-6 h-full flex flex-col">
                        <div className="flex items-center mb-4">
                          <div className={`w-12 h-12 ${industry.color} rounded-lg flex items-center justify-center mr-4`}>
                            <IconComponent className="h-6 w-6 text-white" />
                          </div>
                          <h3 className="text-xl font-bold text-gray-900">{industry.title}</h3>
                        </div>
                        
                        <p className="text-gray-600 mb-6 flex-grow">
                          {industry.description}
                        </p>
                        
                        <div className="mb-6">
                          <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                          <div className="grid grid-cols-2 gap-2">
                            {industry.features.map((feature, featureIndex) => (
                              <Badge key={featureIndex} variant="secondary" className="text-xs">
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <Link href={industry.link}>
                          <Button 
                            className="w-full group-hover:bg-primary/90 transition-colors"
                            size="lg"
                          >
                            Take Product Tour
                            <ArrowRight className="h-4 w-4 ml-2" />
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Why Accurate Management System */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-black mb-4 text-gray-900">
                  Why Accurate Management System?
                </h2>
                <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                  As an Official Odoo Partner in Saudi Arabia, we bring deep industry expertise and local market knowledge.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Official Odoo Partner</h4>
                  <p className="text-gray-600">Certified expertise with direct access to Odoo resources and support</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Saudi Arabia Focus</h4>
                  <p className="text-gray-600">Local compliance, Arabic language support, and regional business practices</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Industry Expertise</h4>
                  <p className="text-gray-600">Deep understanding of local industry requirements and workflows</p>
                </Card>
                
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className="font-semibold text-gray-900 mb-2">Complete Support</h4>
                  <p className="text-gray-600">End-to-end implementation, training, and ongoing technical support</p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Screenshot Promise */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto text-center">
              <h2 className="text-3xl font-black mb-6 text-gray-900">
                See Before You Buy
              </h2>
              <p className="text-lg text-gray-700 mb-8 max-w-3xl mx-auto">
                No guesswork. Each industry page shows you the exact Odoo interface screens your team will use daily. Click through real workflows with actual data examples.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                <div>
                  <div className="text-2xl font-black text-primary">60+</div>
                  <div className="text-sm text-gray-600">Real Screenshots</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-primary">5</div>
                  <div className="text-sm text-gray-600">Industries Covered</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-primary">100%</div>
                  <div className="text-sm text-gray-600">Actual Interface</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-primary">0</div>
                  <div className="text-sm text-gray-600">Mock Data</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-primary">∞</div>
                  <div className="text-sm text-gray-600">Customization</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-12 bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-black mb-4">
                Ready to see your business on these screens?
              </h2>
              <p className="text-lg mb-8 text-teal-50">
                Start with the industry that matches your business and explore the complete Odoo workflow.
              </p>
              
              <div className="flex justify-center">
                <Link href="/contact">
                  <Button size="lg" variant="secondary" className="rounded-full px-8 shadow-lg">
                    Get your industry demo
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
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
    },
    {
      title: "Manufacturing KSA",
      description: "Specialized Saudi Arabian manufacturing solutions with local compliance and best practices.",
      icon: Factory,
      features: ["Saudi Compliance", "Local Regulations", "Manufacturing Excellence", "Industry Standards"],
      link: "/industries/odoo-manufacturing-ksa",
      color: "bg-cyan-500"
    }
  ];

  return (
    <>
      <SEO
        title="Odoo Industry Solutions for Saudi Arabia | Manufacturing, HRMS, Rental, Trading & Contracting | Accurate Management System"
        description="Comprehensive Odoo implementations across 6 industry verticals in Saudi Arabia: Manufacturing, HRMS, Rental Management, General Trading, Contracting, and specialized manufacturing solutions with real interface screenshots."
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
                See how Odoo works for your industry with real interface screenshots.
              </p>
              
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-3 py-1">
                  6 Industry Solutions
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
              
              <Button 
                size="lg" 
                variant="secondary" 
                className="rounded-full px-8 shadow-lg"
                asChild
              >
                <Link href="/contact" data-testid="button-get-started">
                  <ExternalLink className="h-5 w-5 mr-2" />
                  Get started
                </Link>
              </Button>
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
                  Each industry has unique workflows, compliance requirements, and business processes. Our Odoo implementations are built for your specific needs.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Factory className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Ready-Made Workflows</h3>
                  <p className="text-gray-600">Industry processes built in from day one</p>
                </Card>
                
                <Card className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Faster Implementation</h3>
                  <p className="text-gray-600">Reduce setup time by 60% with templates</p>
                </Card>
                
                <Card className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Better ROI</h3>
                  <p className="text-gray-600">Custom features deliver immediate value</p>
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
                  Explore Odoo workflows with real interface screenshots for your industry.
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
                        
                        <Button 
                          className="w-full group-hover:bg-primary/90 transition-colors"
                          size="lg"
                          asChild
                        >
                          <Link href={industry.link} data-testid={`link-industry-${industry.title.toLowerCase().replace(/\s+/g, '-')}`}>
                            Take Product Tour
                            <ArrowRight className="h-4 w-4 ml-2" />
                          </Link>
                        </Button>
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
                  As an Official Odoo Partner in Saudi Arabia, we bring industry expertise and local market knowledge.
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
                  <h4 className="font-semibold text-gray-900 mb-2">Full Support</h4>
                  <p className="text-gray-600">Implementation, training, and ongoing technical support</p>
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
                Each industry page shows you the exact Odoo interface screens your team will use daily. Click through real workflows with actual data examples.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-2xl font-black text-primary">6</div>
                  <div className="text-sm text-gray-600">Industry Solutions</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-primary">100%</div>
                  <div className="text-sm text-gray-600">Actual Interface</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-primary">∞</div>
                  <div className="text-sm text-gray-600">Customization</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Latest Industry Insights - Blog Integration */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-black mb-4 text-gray-900">
                  Latest Industry Insights
                </h2>
                <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                  Deep dive into industry-specific Odoo implementations with comprehensive guides and real-world use cases.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Manufacturing Blog */}
                <Card className="group hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-3">
                      <Factory className="h-6 w-6 text-primary mr-2" />
                      <Badge variant="secondary" className="text-xs">Manufacturing</Badge>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                      Complete Guide to Odoo Manufacturing
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Real screenshots & practical use cases for production planning, work centers, and OEE analysis.
                    </p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href="/blog/odoo-manufacturing-guide" data-testid="link-manufacturing-guide">
                        <ArrowRight className="h-4 w-4 ml-1" />
                        Read Guide
                      </Link>
                    </Button>
                  </CardContent>
                </Card>

                {/* HRMS Blog */}
                <Card className="group hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-3">
                      <Users className="h-6 w-6 text-primary mr-2" />
                      <Badge variant="secondary" className="text-xs">HRMS</Badge>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                      Complete Guide to Odoo HRMS
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Real screenshots & practical use cases for attendance, recruitment, and employee management.
                    </p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href="/blog/odoo-hrms-guide" data-testid="link-hrms-guide">
                        <ArrowRight className="h-4 w-4 ml-1" />
                        Read Guide
                      </Link>
                    </Button>
                  </CardContent>
                </Card>

                {/* Rental Blog */}
                <Card className="group hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-3">
                      <Truck className="h-6 w-6 text-primary mr-2" />
                      <Badge variant="secondary" className="text-xs">Rental</Badge>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                      Complete Guide to Odoo Rental Management
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Real screenshots & practical use cases for equipment tracking and rental operations.
                    </p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href="/blog/odoo-rental-management-guide" data-testid="link-rental-guide">
                        <ArrowRight className="h-4 w-4 ml-1" />
                        Read Guide
                      </Link>
                    </Button>
                  </CardContent>
                </Card>

                {/* General Trading Blog */}
                <Card className="group hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-3">
                      <TrendingUp className="h-6 w-6 text-primary mr-2" />
                      <Badge variant="secondary" className="text-xs">Trading</Badge>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                      Complete Guide to Odoo General Trading
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Real screenshots & practical use cases for CRM pipelines and sales management.
                    </p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href="/blog/odoo-general-trading-guide" data-testid="link-trading-guide">
                        <ArrowRight className="h-4 w-4 ml-1" />
                        Read Guide
                      </Link>
                    </Button>
                  </CardContent>
                </Card>

                {/* Contracting Blog */}
                <Card className="group hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-3">
                      <Building2 className="h-6 w-6 text-primary mr-2" />
                      <Badge variant="secondary" className="text-xs">Contracting</Badge>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                      Complete Guide to Odoo Contracting
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Real screenshots & practical use cases for project management and cost control.
                    </p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href="/blog/odoo-contracting-guide" data-testid="link-contracting-guide">
                        <ArrowRight className="h-4 w-4 ml-1" />
                        Read Guide
                      </Link>
                    </Button>
                  </CardContent>
                </Card>

                {/* View All Blogs CTA */}
                <Card className="group hover:shadow-lg transition-shadow duration-300 border-dashed border-2 border-primary">
                  <CardContent className="p-6 text-center flex flex-col justify-center h-full">
                    <div className="mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                        <ArrowRight className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-bold text-gray-900 mb-2">
                        More Industry Guides
                      </h3>
                      <p className="text-sm text-gray-600 mb-4">
                        Explore all our industry-specific resources and implementation guides.
                      </p>
                    </div>
                    <Button variant="outline" size="sm" className="w-full border-primary text-primary hover:bg-primary hover:text-white" asChild>
                      <Link href="/blog" data-testid="link-view-all-guides">
                        View All Guides
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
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
                Start with the industry that matches your business and explore the Odoo workflow.
              </p>
              
              <div className="flex justify-center">
                <Button size="lg" variant="secondary" className="rounded-full px-8 shadow-lg" asChild>
                  <Link href="/contact" data-testid="button-industry-demo">
                    Get your industry demo
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
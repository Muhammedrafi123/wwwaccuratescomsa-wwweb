import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  Box,
  BarChart2,
  FileText,
  Settings,
  PenTool,
  Database,
  Layers,
  ChevronRight,
  LayoutGrid,
  Workflow,
  Monitor,
  CheckCircle,
  Tag,
  Edit3,
  Code,
  Search,
  Check,
  RefreshCw
} from "lucide-react";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";

export default function PlmManagement() {
  // Define key features of Odoo PLM
  const endToEndCoverage = [
    {
      title: "Concept Development",
      description: "Capture ideas, design and requirements in a central repository",
      icon: <PenTool className="h-5 w-5" />
    },
    {
      title: "Manufacturing",
      description: "Translate designs into detailed manufacturing plans",
      icon: <Settings className="h-5 w-5" />
    },
    {
      title: "Marketing & Launch",
      description: "Create promotional materials and go-to-market strategies",
      icon: <Tag className="h-5 w-5" />
    },
    {
      title: "Post-Launch Maintenance",
      description: "Manage updates, issues and product improvements",
      icon: <RefreshCw className="h-5 w-5" />
    }
  ];

  // Define key features
  const keyFeatures = [
    {
      title: "PLM Dashboard & Overview",
      description: "Centralized view of all product lifecycle data and activities",
      details: [
        "Intuitive dashboard for engineering change management",
        "Visual status tracking for product development phases",
        "Customizable views for different stakeholders",
        "Real-time product metrics and development statistics"
      ]
    },
    {
      title: "Bill of Materials (BOM) Management",
      description: "Comprehensive management of product structures and components",
      details: [
        "Multi-level BOM structure creation and visualization",
        "Version control of BOMs and components",
        "Easy approval BOM lifecycle by role",
        "Mass updates and importing capabilities",
        "Integrated inventory and costing analysis"
      ]
    },
    {
      title: "Engineering Change Orders (ECOs)",
      description: "Streamlined change management processes and approvals",
      details: [
        "Custom approval ECO workflows",
        "Revision control and version management",
        "Document attachments for design changes",
        "Impact analysis for proposed modifications",
        "Automatic notifications and task assignment"
      ]
    },
    {
      title: "Product Catalog Integration",
      description: "Unified product information management across all systems",
      details: [
        "Easy to organize available product attributes",
        "Quick creation and access for parts and assemblies",
        "Configurable views of product information",
        "Integration with inventory and sales"
      ]
    },
    {
      title: "Work Centers Configuration",
      description: "Define and manage production resources and capabilities",
      details: [
        "Define specialized manufacturing operations",
        "Automated production routing creation",
        "Resource load planning and capacity tracking",
        "Performance monitoring metrics"
      ]
    }
  ];

  // Define business benefits
  const businessBenefits = [
    {
      title: "Digitize your product workflows",
      description: "Transform manual processes into efficient digital workflows",
      icon: <Monitor className="h-8 w-8 text-white" />
    },
    {
      title: "Improve engineering-to-production collaboration",
      description: "Break down silos between design and manufacturing teams",
      icon: <Workflow className="h-8 w-8 text-white" />
    },
    {
      title: "Stay audit-ready and reduce risks",
      description: "Maintain compliance with documented change histories",
      icon: <CheckCircle className="h-8 w-8 text-white" />
    }
  ];

  return (
    <>
      <SEO
        title="Odoo Product Lifecycle Management (PLM) | Engineering Solutions | Accurate"
        description="Accelerate innovation with Odoo PLM. Streamline product development, engineering changes, and manufacturing processes for businesses in Saudi Arabia."
        keywords={[
          "Odoo PLM",
          "Product Lifecycle Management",
          "Engineering solutions Saudi Arabia",
          "BOM Management System",
          "Engineering Change Orders",
          "Manufacturing integration",
          "Product development software",
          "Design to manufacturing solutions"
        ]}
        ogType="website"
      />
      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="flex flex-col md:flex-row md:items-center">
              <div className="md:w-1/2 mb-10 md:mb-0">
                <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                  CERTIFIED ODOO SILVER PARTNER
                </span>
                <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                  Odoo Product Lifecycle Management
                </h1>
                <p className="text-xl mb-6 font-medium text-teal-50">
                  Accelerate Innovation with Collaborative, Agile Product Management
                </p>
                <p className="text-lg mb-6 max-w-xl">
                  Streamline your product development journey from concept to launch with our integrated PLM solution. Enhance collaboration between design, engineering, and manufacturing teams while ensuring product quality and compliance.
                </p>
              </div>
              <div className="md:w-1/2 flex justify-center">
                <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20 max-w-md">
                  <h3 className="text-xl font-bold mb-3">Transform Your Product Development</h3>
                  <p className="mb-6">
                    Odoo PLM helps you centralize product data, streamline workflows, and improve collaboration across departments. Reduce time-to-market while maintaining quality and reducing errors.
                  </p>
                  <Button asChild size="lg" className="w-full rounded-full bg-white text-primary hover:bg-gray-100">
                    <Link href="/contact">Request Demo</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* End-to-End Coverage Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-[#000000] mb-12">
              End-to-End Product Lifecycle Coverage
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {endToEndCoverage.map((item, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-xl">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="text-primary">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="font-black text-[#000000] text-lg text-center mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm text-center">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Features Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-[#000000] mb-12">
              Key Features of Odoo PLM
            </h2>
            
            {keyFeatures.map((feature, index) => (
              <div key={index} className="mb-16 last:mb-0">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="md:w-1/2">
                    <div className="bg-white rounded-lg shadow-md overflow-hidden">
                      <div className="p-1 bg-primary/10">
                        <div className="flex space-x-1.5 p-2">
                          <div className="w-3 h-3 rounded-full bg-red-400"></div>
                          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                          <div className="w-3 h-3 rounded-full bg-green-400"></div>
                        </div>
                      </div>
                      <div className="p-4">
                        <img
                          src="/attached_assets/Odoo PLM (Product Lifecycle Management) - Bill of Materials (BoM).png"
                          alt={`${feature.title} Screenshot`}
                          className="w-full rounded-md object-cover"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="md:w-1/2">
                    <h3 className="text-2xl font-black text-[#000000] mb-3">{feature.title}</h3>
                    <p className="text-lg text-gray-700 mb-4">{feature.description}</p>
                    <ul className="space-y-2">
                      {feature.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start">
                          <div className="mr-2 mt-1">
                            <Check className="h-5 w-5 text-primary" />
                          </div>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Authentic Odoo PLM System Showcase */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black text-[#000000] mb-6">
                Explore Odoo PLM System in Action
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Browse authentic screenshots from Odoo PLM system and discover how our advanced platform transforms product lifecycle management
              </p>
            </div>

            {/* PLM Overview & Product Management */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-center text-[#000000] mb-8">
                PLM Overview & Product Management
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo PLM (Product Lifecycle Management) - PLM Overview.png"
                      alt="PLM Overview Dashboard"
                      className="w-full h-auto rounded-md min-h-[350px] object-cover"
                    />
                    <h4 className="font-bold text-[#000000] mt-3 mb-2">
                      PLM Overview Dashboard
                    </h4>
                    <p className="text-sm text-gray-600">
                      Central dashboard for managing product introductions and BOM updates with engineering change tracking
                    </p>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo PLM (Product Lifecycle Management) - Product Catalog.png"
                      alt="Product Catalog Management"
                      className="w-full h-auto rounded-md min-h-[350px] object-cover"
                    />
                    <h4 className="font-bold text-[#000000] mt-3 mb-2">
                      Product Catalog
                    </h4>
                    <p className="text-sm text-gray-600">
                      Comprehensive product catalog with visual representation, pricing, and inventory management
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bill of Materials & Work Centers */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-center text-[#000000] mb-8">
                Bill of Materials & Manufacturing
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo PLM (Product Lifecycle Management) - Bill of Materials (BoM).png"
                      alt="Bill of Materials Management"
                      className="w-full h-auto rounded-md min-h-[350px] object-cover"
                    />
                    <h4 className="font-bold text-[#000000] mt-3 mb-2">
                      Bill of Materials (BoM)
                    </h4>
                    <p className="text-sm text-gray-600">
                      Detailed BOM management with component tracking, assembly references, and manufacturing routing
                    </p>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo PLM (Product Lifecycle Management) - Work Centers Configuration.png"
                      alt="Work Centers Configuration"
                      className="w-full h-auto rounded-md min-h-[350px] object-cover"
                    />
                    <h4 className="font-bold text-[#000000] mt-3 mb-2">
                      Work Centers Configuration
                    </h4>
                    <p className="text-sm text-gray-600">
                      Manufacturing work center setup with capacity planning, cost analysis, and efficiency tracking
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Engineering Change Orders */}
            <div>
              <h3 className="text-2xl font-bold text-center text-[#000000] mb-8">
                Engineering Change Management
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo PLM (Product Lifecycle Management) - ECO (Engineering Change Order) Types.png"
                      alt="ECO Types Configuration"
                      className="w-full h-auto rounded-md min-h-[300px] object-cover"
                    />
                    <h4 className="font-bold text-[#000000] mt-3 mb-2">
                      ECO Types
                    </h4>
                    <p className="text-sm text-gray-600">
                      Engineering Change Order types configuration for different change categories
                    </p>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo PLM (Product Lifecycle Management) - ECO (Engineering Change Order) Stages.png"
                      alt="ECO Stages Management"
                      className="w-full h-auto rounded-md min-h-[300px] object-cover"
                    />
                    <h4 className="font-bold text-[#000000] mt-3 mb-2">
                      ECO Stages
                    </h4>
                    <p className="text-sm text-gray-600">
                      Engineering change workflow stages with approval roles and process management
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-lg overflow-hidden lg:col-span-1 md:col-span-2 lg:col-start-2">
                  <div className="p-6">
                    <div className="bg-gradient-to-br from-[#1ea18c]/10 to-[#0d8d78]/10 rounded-lg p-8 text-center">
                      <h4 className="font-bold text-[#000000] mb-3">
                        Complete Engineering Change Control
                      </h4>
                      <p className="text-gray-600 mb-4">
                        Manage engineering changes with structured approval workflows, version control, and impact analysis
                      </p>
                      <ul className="text-sm text-gray-600 space-y-2">
                        <li>• Structured change approval process</li>
                        <li>• Role-based access control</li>
                        <li>• Impact analysis and documentation</li>
                        <li>• Automated workflow transitions</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Value Proposition Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-black text-[#000000] mb-4">
              Collaborate. Iterate. Deliver.
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-10">
              Odoo PLM transforms your product development process with a collaborative environment where engineering, manufacturing, and business teams work together. Accelerate time-to-market and create superior products through enhanced visibility and control.
            </p>
            
            <div className="bg-gray-50 p-8 rounded-xl max-w-3xl mx-auto">
              <h3 className="text-xl font-black text-[#000000] mb-6">
                Ready to Reinvent Product Development?
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {businessBenefits.map((benefit, index) => (
                  <div key={index} className="bg-primary p-5 rounded-lg text-white">
                    <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      {benefit.icon}
                    </div>
                    <h4 className="font-bold mb-2">{benefit.title}</h4>
                    <p className="text-sm text-white/90">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div>
                <h2 className="text-2xl md:text-3xl font-black mb-2">
                  Request a PLM Demo Today
                </h2>
                <p className="text-white/80">
                  See how Odoo PLM can transform your product development process
                </p>
              </div>
              <Button asChild size="lg" variant="secondary" className="mt-4 md:mt-0 rounded-full px-8 shadow-lg">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
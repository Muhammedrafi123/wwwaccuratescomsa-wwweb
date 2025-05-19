import { useLanguage } from "@/contexts/LanguageContext";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  CheckCircle2,
  BarChart2,
  Box,
  Settings,
  Truck,
  CheckCheck,
  Package,
  Cog,
  LineChart,
  ClipboardCheck,
  LayoutDashboard,
  Clipboard,
  Check
} from "lucide-react";

export default function Manufacturing() {
  const { t, language } = useLanguage();
  
  // Define core capabilities
  const coreCapabilities = [
    {
      title: "Design & Plan",
      icon: <Package className="h-6 w-6 text-primary" />,
      features: [
        "Bill of Materials management",
        "Product routing",
        "Work center definitions",
        "Production planning"
      ]
    },
    {
      title: "Manufacture",
      icon: <Settings className="h-6 w-6 text-primary" />,
      features: [
        "Work order management",
        "Production execution",
        "Quality control",
        "Machine integration"
      ]
    },
    {
      title: "Distribute",
      icon: <Truck className="h-6 w-6 text-primary" />,
      features: [
        "Inventory management",
        "Shipping logistics",
        "Barcode scanning",
        "Delivery management"
      ]
    },
    {
      title: "Optimize Resources",
      icon: <Cog className="h-6 w-6 text-primary" />,
      features: [
        "Material requirement planning",
        "Resource allocation",
        "Maintenance scheduling",
        "Cost optimization"
      ]
    },
    {
      title: "Quality & Delivery",
      icon: <CheckCheck className="h-6 w-6 text-primary" />,
      features: [
        "Quality inspection points",
        "Compliance checks",
        "Delivery scheduling",
        "Customer satisfaction tracking"
      ]
    }
  ];

  // Define features
  const features = [
    {
      title: "Operations Management Dashboard",
      icon: <LayoutDashboard className="h-6 w-6 text-primary" />,
      image: "attached_assets/image_1747667783322.png",
      description: "Comprehensive overview of all manufacturing operations",
      benefits: [
        "Real-time visibility into production status",
        "Custom dashboards for different roles",
        "Track key performance indicators",
        "Quick access to all manufacturing modules"
      ]
    },
    {
      title: "Work Centers",
      icon: <Settings className="h-6 w-6 text-primary" />,
      image: "attached_assets/image_1747667783322.png",
      description: "Define and manage production resources",
      benefits: [
        "Configure capacity and working hours",
        "Track efficiency and utilization",
        "Schedule maintenance activities",
        "Manage work center costs precisely"
      ]
    },
    {
      title: "Manufacturing Orders",
      icon: <ClipboardCheck className="h-6 w-6 text-primary" />,
      image: "attached_assets/image_1747667783322.png",
      description: "Streamlined production order management",
      benefits: [
        "Create and schedule manufacturing orders",
        "Track production progress in real-time",
        "Automatic component reservation",
        "Variance analysis and reporting"
      ]
    },
    {
      title: "Bill of Material Management",
      icon: <Box className="h-6 w-6 text-primary" />,
      image: "attached_assets/image_1747667783322.png",
      description: "Flexible and powerful BOM system",
      benefits: [
        "Support for multi-level BOMs",
        "Configurable and variant BOMs",
        "Version control and revision history",
        "Cost calculation and analysis"
      ]
    },
    {
      title: "Production Analysis Chart",
      icon: <LineChart className="h-6 w-6 text-primary" />,
      image: "attached_assets/image_1747667783322.png",
      description: "Advanced analytics for manufacturing performance",
      benefits: [
        "Track production efficiency and output",
        "Compare planned vs actual production",
        "Identify bottlenecks and constraints",
        "Performance trends over time"
      ]
    },
    {
      title: "Scrap Orders Overview",
      icon: <Settings className="h-6 w-6 text-primary" />,
      image: "attached_assets/image_1747667783322.png",
      description: "Comprehensive scrap management system",
      benefits: [
        "Track and document scrap materials",
        "Analyze causes of scrap generation",
        "Implement corrective actions",
        "Calculate scrap costs and impact"
      ]
    },
    {
      title: "Work Orders Overview",
      icon: <Clipboard className="h-6 w-6 text-primary" />,
      image: "attached_assets/image_1747667783322.png",
      description: "Detailed work order management",
      benefits: [
        "Step-by-step work instructions",
        "Time tracking for operations",
        "Quality check integration",
        "Resource and material allocation"
      ]
    },
    {
      title: "Multi-Order Operations",
      icon: <Settings className="h-6 w-6 text-primary" />,
      image: "attached_assets/image_1747667783322.png",
      description: "Efficiently handle complex manufacturing operations",
      benefits: [
        "Batch process multiple orders",
        "Group similar operations",
        "Optimize machine utilization",
        "Reduce setup times between orders"
      ]
    }
  ];

  // Define additional advantages
  const additionalAdvantages = [
    "Seamlessly integrate with other Odoo modules (Sales, Inventory, Accounting, Purchase)",
    "Configure to match your specific manufacturing processes and requirements",
    "Mobile access for shop floor data collection and management",
    "Real-time reporting and analytics for informed decision-making",
    "User-friendly interface requiring minimal training for adoption"
  ];
  
  return (
    <>
      <SEO
        title="Odoo Manufacturing Management Solutions | Accurate ERP"
        description="Streamline, Plan, and Deliver with End-to-End Production Management solutions using Odoo Manufacturing. Optimize your manufacturing processes with Accurate's certified Odoo experts."
        keywords={[
          "Odoo Manufacturing", 
          "ERP Manufacturing", 
          "Production Management", 
          "Manufacturing Software Saudi", 
          "Odoo MRP", 
          "Manufacturing Resource Planning", 
          "Factory Management System",
          "Saudi Manufacturing ERP",
          "Odoo Production",
          "Accurate Manufacturing Solutions"
        ]}
        ogType="website"
      />
      
      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center">
              <div className="lg:w-2/3 mb-10 lg:mb-0">
                <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                  CERTIFIED ODOO SILVER PARTNER
                </span>
                <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                  Odoo Manufacturing Management
                </h1>
                <p className="text-xl mb-6 font-medium text-teal-50">
                  Streamline, Plan, and Deliver with End-to-End Production
                </p>
                <p className="text-lg mb-6 max-w-xl">
                  Our comprehensive manufacturing solution helps you optimize production workflows, reduce costs, and improve efficiency. From planning and procurement to production and delivery, gain complete control over your manufacturing operations.
                </p>
                <Button asChild size="lg" className="rounded-full bg-white text-primary hover:bg-gray-100">
                  <Link href="/contact">Request Demo</Link>
                </Button>
              </div>
              <div className="lg:w-1/3 flex justify-center">
                <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20 max-w-md">
                  <h3 className="text-xl font-bold mb-3">Control</h3>
                  <p className="mb-4">
                    Take control of your entire manufacturing process with our integrated solution that connects planning, production, quality control, and distribution in one seamless system.
                  </p>
                  <ul className="space-y-2 mb-4">
                    <li className="flex items-center">
                      <CheckCircle2 className="h-5 w-5 mr-2 text-teal-200" />
                      <span>Real-time production monitoring</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle2 className="h-5 w-5 mr-2 text-teal-200" />
                      <span>Integrated quality management</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle2 className="h-5 w-5 mr-2 text-teal-200" />
                      <span>Optimized resource utilization</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Core Capabilities Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-[#000000] mb-12">
              Core Capabilities of Odoo Manufacturing
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {coreCapabilities.map((capability, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-xl hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    {capability.icon}
                  </div>
                  <h3 className="text-xl font-black text-center text-[#000000] mb-3">{capability.title}</h3>
                  <ul className="space-y-2">
                    {capability.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle2 className="h-4 w-4 text-primary mr-2 mt-1 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Features Showcase Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            {features.map((feature, index) => (
              <div key={index} className="mb-16 last:mb-0">
                <div className="flex flex-col md:flex-row items-start gap-8">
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
                          src={feature.image}
                          alt={feature.title}
                          className="w-full rounded-md object-cover"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="md:w-1/2">
                    <div className="flex items-center mb-4">
                      <div className="mr-3">
                        {feature.icon}
                      </div>
                      <h3 className="text-2xl font-black text-[#000000]">{feature.title}</h3>
                    </div>
                    <p className="text-gray-700 mb-6">{feature.description}</p>
                    <ul className="space-y-3">
                      {feature.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start">
                          <Check className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        
        {/* Additional Advantages Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-[#000000] mb-12">
              Additional Advantages
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {additionalAdvantages.map((advantage, index) => (
                <div key={index} className="flex items-start">
                  <div className="mr-3 mt-1">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-gray-700">{advantage}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-black mb-6">
              Transform Your Manufacturing Process
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Let us show you how Odoo Manufacturing can streamline your operations, reduce costs, and improve efficiency. Our team of certified Odoo experts is ready to help.
            </p>
            <Button asChild size="lg" variant="secondary" className="rounded-full px-8 shadow-lg">
              <Link href="/contact">Schedule a Consultation</Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
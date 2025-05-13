import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import {
  ShoppingBag,
  Factory,
  BarChart3,
  RefreshCw,
  FileText,
  Users,
  Activity,
  TrendingUp,
  LayoutList,
  Workflow
} from "lucide-react";

export default function AramcoAribaIntegration() {
  const capabilities = [
    {
      title: "Data Synchronization",
      description: "Real-time bidirectional product catalog and inventory data flow from Odoo to Aramco Ariba.",
      icon: <RefreshCw className="h-8 w-8 text-primary" />
    },
    {
      title: "Automated Reporting",
      description: "Automatically generate and send detailed reports to Aramco management.",
      icon: <FileText className="h-8 w-8 text-primary" />
    },
    {
      title: "Vendor Management",
      description: "Manage and update vendor credentials and profiles directly through Odoo.",
      icon: <Users className="h-8 w-8 text-primary" />
    },
    {
      title: "Custom Workflow Support",
      description: "Tailored workflows to align with Aramco's processes; including approvals.",
      icon: <Workflow className="h-8 w-8 text-primary" />
    },
    {
      title: "Enhanced Transparency",
      description: "Provide clear visibility into production data, status in procurement cycle.",
      icon: <Activity className="h-8 w-8 text-primary" />
    },
    {
      title: "Scalable and Future-Ready",
      description: "Built as a deep-dive solution that grows with your business supporting additional requirements over time.",
      icon: <TrendingUp className="h-8 w-8 text-primary" />
    }
  ];

  return (
    <>
      <SEO
        title="Aramco Ariba Integration | Odoo ERP Integration | Accurate"
        description="Streamline your vendor relationship with Saudi Aramco through our specialized Odoo-Ariba integration solution. Enhance communication, automate data synchronization, and improve procurement workflows."
        keywords={[
          "Aramco Ariba integration",
          "Odoo Aramco integration",
          "SAP Ariba Odoo",
          "Supplier portal integration",
          "Saudi Aramco vendor management",
          "Procurement automation",
          "Vendor data synchronization",
          "Aramco supplier solution"
        ]}
        ogType="website"
      />

      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gray-800 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-black mb-6">
                Aramco Ariba Integration
              </h1>
            </div>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8">
                Aramco Ariba Integration: A Digital Procurement Solution
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                Aramco Ariba, powered by SAP Ariba, is a comprehensive vendor management portal utilized by Aramco to streamline vendor-related operations. It enables vendors, manufacturers, and other businesses to connect with Aramco through a single platform. This portal ensures seamless communication and collaboration by allowing stakeholders to access critical data in real-time.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                <div className="bg-gray-50 p-6 rounded-lg text-center">
                  <div className="bg-primary/10 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                    <ShoppingBag className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Vendor credentials and profiles</h3>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg text-center">
                  <div className="bg-primary/10 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                    <LayoutList className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Product availability and schedules</h3>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg text-center">
                  <div className="bg-primary/10 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                    <BarChart3 className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Production status, including items under quality checks and inspection procedure</h3>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stakeholders Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8">
                Primary Stakeholders in the Aramco-Ariba
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                Aramco Ariba facilitates interactions among several key stakeholders, ensuring seamless communication and streamlined processes across the supply chain. These stakeholders include:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                <div className="bg-white p-8 rounded-lg shadow-sm">
                  <h3 className="text-xl font-bold text-primary mb-4">1. Vendors</h3>
                  <div className="flex gap-6 items-start">
                    <div className="flex-1">
                      <p className="text-gray-700">
                        Vendors play a crucial role in the Aramco-Ariba ecosystem by providing essential products and services. Through the portal, vendors can access procurement details, including pricing, delivery schedules, and inventory availability.
                      </p>
                    </div>
                    <div className="w-40 h-40 bg-gray-100 rounded-lg flex items-center justify-center">
                      <ShoppingBag className="h-16 w-16 text-primary/30" />
                    </div>
                  </div>
                </div>

                <div className="bg-gray-800 text-white p-8 rounded-lg shadow-sm">
                  <h3 className="text-xl font-bold text-green-400 mb-4">2. Manufacturers and Production Units</h3>
                  <div className="flex gap-6 items-start">
                    <div className="flex-1">
                      <p className="text-gray-200">
                        Manufacturers and production units provide critical updates regarding the manufacturing process and the current status of goods being produced. Through the Aramco Ariba system, these manufacturers can share real-time information about production progress, quality control, and estimated lead times.
                      </p>
                    </div>
                    <div className="w-40 h-40 bg-gray-700 rounded-lg flex items-center justify-center">
                      <Factory className="h-16 w-16 text-green-400/30" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Odoo Integration Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8">
                Odoo Integration with Aramco-Ariba
              </h2>
              <p className="text-lg text-gray-700 mb-12">
                We specialize in providing tailored Odoo integration services to enhance the functionality of Aramco-Ariba. Our custom Odoo module captures and synchronizes essential data shared by Aramco-Ariba, ensuring efficient and accurate data transfer between your systems and the portal. This integration streamlines procurement workflows by automating data exchange, such as purchase orders, invoices, and delivery schedules. By leveraging our integration solution, you can maximize the benefits of participation in Aramco's procurement process without the overhead of manual data entry, ensuring optimal inventory management and maintaining real-time updates and control over procurement operations.
              </p>

              <h2 className="text-3xl font-bold text-center mb-8">
                Capabilities of Our Integration
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {capabilities.map((capability, index) => (
                  <div key={index} className="flex gap-6 items-start bg-gray-50 p-6 rounded-lg">
                    <div className="bg-primary/10 p-3 rounded-full">
                      {capability.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-xl mb-2">{capability.title}</h3>
                      <p className="text-gray-700">{capability.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Optimize Your Aramco-Ariba Integration?</h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              Enhance your vendor relationship with Saudi Aramco through our specialized Odoo-Ariba integration. Streamline communication, automate data synchronization, and improve procurement workflows.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild variant="secondary" className="rounded-full" size="lg">
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button variant="outline" asChild className="rounded-full bg-transparent border-white text-white hover:bg-white/10" size="lg">
                <Link href="/solutions">Explore Other Solutions</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
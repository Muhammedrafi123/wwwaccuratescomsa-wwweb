import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle2, Laptop, BarChart2, Truck, ClipboardCheck, Bell, Wrench } from "lucide-react";

export default function EquipmentRental() {
  // Define key features
  const keyFeatures = [
    {
      title: "Mobilization & Demobilization",
      icon: <Truck className="h-8 w-8 text-white" />,
      description: "Streamline mobilization and demobilization processes effectively.",
      bgColor: "bg-yellow-400"
    },
    {
      title: "Checklist validation",
      icon: <ClipboardCheck className="h-8 w-8 text-white" />,
      description: "Ensure accuracy and compliance through checklist validation.",
      bgColor: "bg-yellow-400"
    },
    {
      title: "Invoice Automation",
      icon: <BarChart2 className="h-8 w-8 text-white" />,
      description: "Effortlessly streamline your invoicing processes with automation.",
      bgColor: "bg-yellow-400"
    },
    {
      title: "Timesheet Generation",
      icon: <ClipboardCheck className="h-8 w-8 text-white" />,
      description: "Efficient timesheet generation for better workforce management.",
      bgColor: "bg-gray-600"
    },
    {
      title: "Certificate Expiry Reminders",
      icon: <Bell className="h-8 w-8 text-white" />,
      description: "Stay ahead of certificate expirations with timely reminders.",
      bgColor: "bg-gray-600"
    },
    {
      title: "Breakdown and repair management",
      icon: <Wrench className="h-8 w-8 text-white" />,
      description: "Manage breakdown and repair management for optimized operations.",
      bgColor: "bg-gray-600"
    }
  ];

  // What we have section
  const whatWeHave = [
    "International Software",
    "User Friendly",
    "Any device Compatible",
    "Cloud based SaaS Solution"
  ];

  // What you get section
  const whatYouGet = [
    "Boost your Business",
    "All data in one place",
    "Maximize your productivity",
    "Measure your progress",
    "Delegate your jobs"
  ];

  return (
    <>
      <SEO
        title="Equipment Rental Management Solution | Accurate ERP"
        description="For a hassle free Equipment Rental Management solution designed specifically for Saudi Arabian rental business model by Accurate's certified Odoo experts."
        keywords={[
          "Equipment Rental Management", 
          "Rental Software Saudi Arabia", 
          "Rental Management System", 
          "Construction Equipment Rental Software", 
          "Saudi Rental Business Solution", 
          "Equipment Tracking Software", 
          "Rental Invoicing Automation",
          "Odoo Rental Management",
          "Rental Software Odoo",
          "Rental Business Management"
        ]}
        ogType="website"
      />
      
      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white py-20 md:py-32 relative overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-1/2 mb-10 md:mb-0">
                <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                  SPECIALIZED SOLUTION
                </span>
                <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                  For a hassle free <br />
                  Equipments Rental <br />
                  Management solution
                </h1>
                <p className="text-lg mb-8 text-teal-50">
                  Designed specially for Saudi Arabian rental business model
                </p>
                <Button asChild size="lg" className="rounded-full bg-white text-primary hover:bg-gray-100">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
              <div className="md:w-1/2">
                <div className="relative">
                  <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/20">
                    <img 
                      src="/attached_assets/image_1747668601386.png" 
                      alt="Equipment Rental Management Dashboard" 
                      className="rounded-lg shadow-xl mx-auto max-w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What We Have & What You Get Section */}
        <section className="bg-white">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="bg-gray-700 text-white p-12 md:p-16">
              <div className="flex flex-col items-center text-center">
                <Laptop className="h-16 w-16 mb-8" />
                <h2 className="text-3xl font-black mb-8">What We Have</h2>
                <ul className="space-y-4">
                  {whatWeHave.map((item, index) => (
                    <li key={index} className="flex items-center justify-center gap-2">
                      <span className="text-yellow-400">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="bg-yellow-400 text-gray-900 p-12 md:p-16">
              <div className="flex flex-col items-center text-center">
                <BarChart2 className="h-16 w-16 mb-8" />
                <h2 className="text-3xl font-black mb-8">What You Get</h2>
                <ul className="space-y-4">
                  {whatYouGet.map((item, index) => (
                    <li key={index} className="flex items-center justify-center gap-2">
                      <span>•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-[#000000] mb-4">
              We know what you are looking for, so we have assembled
            </h2>
            <p className="text-xl text-center mb-12">
              some cool features for your Rental management System
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {keyFeatures.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className={`${feature.bgColor} p-4 rounded-md flex-shrink-0`}>
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-yellow-400">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-black mb-6 text-[#000000]">
              Have you made up your mind?
            </h2>
            <p className="text-lg mb-8 text-gray-800">
              Contact us for a personalized meeting
            </p>
            <Button asChild size="lg" className="rounded-full bg-[#1ea18c] hover:bg-[#0d8d78] text-white border-0">
              <Link href="/contact">CONTACT US</Link>
            </Button>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-[#000000] mb-12">
              Benefits of Our Rental Management Solution
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-black mb-4 text-[#000000]">Streamlined Operations</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>End-to-end rental process management</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Reduced manual paperwork</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Automated workflows and approvals</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-black mb-4 text-[#000000]">Enhanced Visibility</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Real-time fleet status monitoring</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Comprehensive reporting dashboards</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Equipment utilization tracking</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-black mb-4 text-[#000000]">Increased Revenue</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Optimized equipment utilization</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Reduced equipment downtime</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Faster invoicing and payment collection</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-black mb-4 text-[#000000]">Cost Reduction</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Lower administrative overhead</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Reduced maintenance costs</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Better inventory management</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-black mb-4 text-[#000000]">Customer Satisfaction</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Improved service delivery</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Transparent pricing and contracts</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Reliable equipment availability</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-black mb-4 text-[#000000]">Compliance & Security</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>ZATCA-compliant invoicing</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Digital contracts and documentation</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Secure data management</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-black mb-6">
              Ready to Transform Your Rental Business?
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Get in touch with our team of certified Odoo experts today to learn how our Equipment Rental Management solution can help streamline your operations and boost your bottom line.
            </p>
            <Button asChild size="lg" className="rounded-full bg-white text-primary hover:bg-gray-100 font-medium px-8">
              <Link href="/contact">Schedule a Demo</Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  Calculator, 
  BarChart2, 
  DollarSign,
  TrendingUp,
  Star,
  Clock,
  CheckCircle2,
  FileText,
  Briefcase,
  PieChart,
  LayoutDashboard
} from "lucide-react";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";

export default function FinanceManagement() {
  // Define the key features
  const features = [
    {
      title: "Invoicing",
      description: "Create and manage invoices with ease, including customizable templates and automatic delivery.",
      icon: <FileText className="h-5 w-5" />
    },
    {
      title: "Multi-currency Support",
      description: "Handle transactions in multiple currencies with automatic exchange rate updates.",
      icon: <DollarSign className="h-5 w-5" />
    },
    {
      title: "Financial Reports",
      description: "Generate comprehensive financial reports including balance sheets, P&L statements, and cash flow.",
      icon: <BarChart2 className="h-5 w-5" />
    },
    {
      title: "Budget Management",
      description: "Create and track budgets across departments and projects.",
      icon: <Calculator className="h-5 w-5" />
    },
    {
      title: "Asset Management",
      description: "Track fixed assets, depreciation schedules, and maintenance costs.",
      icon: <Briefcase className="h-5 w-5" />
    },
    {
      title: "Real-time Dashboard",
      description: "Get instant insights into your financial performance with customizable dashboards.",
      icon: <LayoutDashboard className="h-5 w-5" />
    }
  ];

  // Define benefits
  const benefits = [
    {
      title: "Automation of Financial Tasks",
      description: "Reduce manual work and errors by automating recurring financial processes",
      icon: <Clock className="h-6 w-6 text-primary" />
    },
    {
      title: "Enhanced Decision Making",
      description: "Access accurate financial data in real-time to make informed business decisions",
      icon: <TrendingUp className="h-6 w-6 text-primary" />
    },
    {
      title: "Integrated Business Processes",
      description: "Connect finance operations with sales, procurement, and inventory management",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: "Flexible Insights",
      description: "Customize reports and analyses to fit your specific business needs",
      icon: <PieChart className="h-6 w-6 text-primary" />
    }
  ];

  return (
    <>
      <SEO
        title="Odoo Finance Management | Accurate - Certified Odoo Partner"
        description="Streamline your finances with our Odoo Finance Management solution. Comprehensive accounting, invoicing, and financial reporting tools for businesses in Saudi Arabia."
        keywords={[
          "Odoo Finance Management",
          "Odoo Accounting Saudi Arabia",
          "Financial management software",
          "ERP financial solutions",
          "Odoo invoicing system",
          "Business finance software",
          "Financial reporting tools"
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
                  Accounting & Finance Management
                </h1>
                <p className="text-lg mb-6 max-w-xl">
                  Streamline your finances with Odoo's comprehensive accounting and finance management solutions tailored for businesses in Saudi Arabia.
                </p>
              </div>
              <div className="md:w-1/2 flex justify-center">
                <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20 max-w-md">
                  <h3 className="text-xl font-bold mb-3">Streamline Your Finances</h3>
                  <p className="mb-6">
                    Odoo Finance Management offers comprehensive accounting and financial management tools that simplify financial operations for businesses of all sizes. With integrated invoicing, reporting, and budgeting capabilities, you can gain complete control over your company's finances.
                  </p>
                  <Button asChild size="lg" className="w-full rounded-full bg-white text-primary hover:bg-gray-100">
                    <Link href="/contact">Request Demo</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Overview Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-6">
                Streamline Your Finances with Odoo Finance Management Software
              </h2>
              <p className="text-lg text-gray-700">
                Efficient accounting and financial management for every business. Our Odoo Finance Management solution provides all the tools you need to effectively track, analyze, and optimize your company's financial performance. From bookkeeping to financial reporting and analysis, our solution helps businesses of all sizes achieve greater financial clarity and control.
              </p>
            </div>

            <div className="mt-12">
              <div className="bg-gray-50 p-8 rounded-xl">
                <h3 className="text-2xl font-black text-[#000000] mb-6">Why Choose Odoo Finance Management Software?</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    </div>
                    <p>A comprehensive solution for accounting, invoicing, financial reporting, and analysis</p>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    </div>
                    <p>Integrates seamlessly with other Odoo modules for a unified business management system</p>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    </div>
                    <p>Built-in multi-currency and multi-company capabilities for businesses of any size</p>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    </div>
                    <p>Enhances decision making by providing real-time financial insights and customizable reporting</p>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    </div>
                    <p>Streamlined auditing with detailed transaction histories and audit trails</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] mb-12 text-center">
              Unique Features of Odoo Finance Management Software
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition duration-300">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <div className="text-primary">
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="font-black text-lg mb-2 text-[#000000]">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section with Illustration */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] mb-12 text-center">
              Key Benefits of Odoo Finance Management Software
            </h2>

            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/2">
                <div className="relative">
                  <div className="w-full h-auto">
                    <img 
                      src="/images/finance-illustration.svg" 
                      alt="Finance Management Illustration" 
                      className="w-full h-auto"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.onerror = null;
                        target.src = "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400' viewBox='0 0 500 400' fill='none'%3E%3Crect width='500' height='400' fill='%23f0f9ff'/%3E%3Cpath d='M250 180C275.376 180 296 159.376 296 134C296 108.624 275.376 88 250 88C224.624 88 204 108.624 204 134C204 159.376 224.624 180 250 180Z' fill='%231ea18c' fill-opacity='0.2'/%3E%3Cpath d='M318 284C318 306.091 288.66 324 250 324C211.34 324 182 306.091 182 284C182 261.909 211.34 244 250 244C288.66 244 318 261.909 318 284Z' fill='%231ea18c' fill-opacity='0.2'/%3E%3Cpath d='M250 244V180M250 180C275.376 180 296 159.376 296 134C296 108.624 275.376 88 250 88C224.624 88 204 108.624 204 134C204 159.376 224.624 180 250 180ZM318 284C318 306.091 288.66 324 250 324C211.34 324 182 306.091 182 284C182 261.909 211.34 244 250 244C288.66 244 318 261.909 318 284Z' stroke='%231ea18c' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpath d='M350 200L370 220M150 200L130 220' stroke='%231ea18c' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E";
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="lg:w-1/2">
                <div className="space-y-8">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start">
                      <div className="bg-primary/10 p-3 rounded-lg mr-4 shrink-0">
                        {benefit.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-black text-[#000000] mb-2">{benefit.title}</h3>
                        <p className="text-gray-700">{benefit.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-black text-[#000000] mb-8">
              Empower Your Business with Odoo Finance Management
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-10">
              By combining intuitive financial tools with powerful analytics, Odoo Finance Management Software allows businesses to:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="bg-white p-8 rounded-xl shadow-md flex flex-col items-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Star className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-3">Manage the accounting needs with great accuracy</h3>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-md flex flex-col items-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <BarChart2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-3">Operate with Enhanced Efficiency</h3>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-md flex flex-col items-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-3">Gain Ease and confidence in financial Management</h3>
              </div>
            </div>

            <div className="mt-12">
              <Button asChild size="lg" className="rounded-full px-8">
                <Link href="/contact">Get Started with Odoo Finance Management</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
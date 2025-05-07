import { useLanguage } from "@/contexts/LanguageContext";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ManufacturingIllustration } from "@/assets/svg/SolutionIllustrations";
import { 
  DesignPlanIcon, 
  ManufactureIcon, 
  DistributeIcon, 
  OptimizeIcon, 
  QualityIcon,
  StockControlIcon,
  OrderTrackerIcon,
  MRPIcon,
  QualityControlIcon,
  ProductionAnalysisIcon,
  MassOrderIcon,
  CheckIcon
} from "@/assets/svg/ServiceIcons";

export default function Manufacturing() {
  const { t, language } = useLanguage();
  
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
      
      <main>
        {/* Hero Section */}
        <section className="relative bg-neutral-700 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center">
              <div className="lg:w-2/3 mb-10 lg:mb-0">
                <h1 className="text-4xl md:text-5xl font-black text-[#000000] mb-6">
                  Odoo Manufacturing Management
                </h1>
                <h2 className="text-xl md:text-2xl font-black text-[#000000] mb-8">
                  Streamline, Plan, and Deliver with End-to-End Production
                </h2>
                <p className="text-neutral-200 mb-8 max-w-2xl">
                  Accurate's Odoo Manufacturing Solutions provide a complete suite of tools for managing your entire manufacturing process. 
                  From planning and procurement to production and delivery, our solutions offer real-time insights into your operations, 
                  help optimize resource utilization, and ensure quality at every step.
                </p>
                <Button asChild size="lg" className="rounded-full">
                  <Link href="/contact">Request Manufacturing Demo</Link>
                </Button>
              </div>
              <div className="lg:w-1/3">
                <ManufacturingIllustration className="w-full h-auto" />
              </div>
            </div>
          </div>
        </section>
        
        {/* Core Capabilities Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] text-center mb-12">Core Capabilities of Odoo Manufacturing</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="inline-flex p-4 rounded-full bg-teal-50 mb-4">
                  <DesignPlanIcon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-black text-[#000000] mb-3">Design & Plan</h3>
                <ul className="text-left space-y-2">
                  <li className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Bill of Materials management</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Product routing</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Work center definitions</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Production planning</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="inline-flex p-4 rounded-full bg-teal-50 mb-4">
                  <ManufactureIcon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-black text-[#000000] mb-3">Manufacture</h3>
                <ul className="text-left space-y-2">
                  <li className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Work order management</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Production execution</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Quality control</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Machine integration</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="inline-flex p-4 rounded-full bg-teal-50 mb-4">
                  <DistributeIcon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-black text-[#000000] mb-3">Distribute</h3>
                <ul className="text-left space-y-2">
                  <li className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Inventory management</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Shipping logistics</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Barcode scanning</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Delivery management</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="inline-flex p-4 rounded-full bg-teal-50 mb-4">
                  <OptimizeIcon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-black text-[#000000] mb-3">Optimize Resources</h3>
                <ul className="text-left space-y-2">
                  <li className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Material requirement planning</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Resource allocation</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Maintenance scheduling</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Cost optimization</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="inline-flex p-4 rounded-full bg-teal-50 mb-4">
                  <QualityIcon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-black text-[#000000] mb-3">Quality & Delivery</h3>
                <ul className="text-left space-y-2">
                  <li className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Quality inspection points</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Compliance checks</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Delivery scheduling</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Customer satisfaction tracking</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        
        {/* Features with Screenshots Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            {/* Stock Control Feature */}
            <div className="mb-20">
              <div className="flex flex-col md:flex-row items-center mb-8">
                <div className="md:w-1/2 lg:pr-12 mb-8 md:mb-0">
                  <div className="flex items-center mb-4">
                    <StockControlIcon className="h-6 w-6 text-primary mr-2" />
                    <h3 className="text-2xl font-black text-[#000000]">Stock Control</h3>
                  </div>
                  <p className="text-gray-700 mb-6">
                    Monitor inventory levels in real-time and ensure you always have the right amount of raw materials for production. Odoo Manufacturing helps you:
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Track raw materials, work in progress, and finished goods</span>
                    </li>
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Set reordering rules based on production schedules</span>
                    </li>
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Multi-location inventory management</span>
                    </li>
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Barcode scanning for efficient inventory movements</span>
                    </li>
                  </ul>
                  <div className="mt-6">
                    <a href="#" className="text-primary font-medium hover:underline inline-flex items-center">
                      Learn more about inventory management
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>
                <div className="md:w-1/2">
                  <div className="bg-white rounded-lg shadow-lg p-2">
                    <img 
                      src="https://www.odoo.com/web/image/33659722/inventory-features.png" 
                      alt="Odoo Inventory Management Dashboard" 
                      className="rounded-md w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Order Tracking Feature */}
            <div className="mb-20">
              <div className="flex flex-col md:flex-row-reverse items-center mb-8">
                <div className="md:w-1/2 lg:pl-12 mb-8 md:mb-0">
                  <div className="flex items-center mb-4">
                    <OrderTrackerIcon className="h-6 w-6 text-primary mr-2" />
                    <h3 className="text-2xl font-black text-[#000000]">Manufacturing Orders</h3>
                  </div>
                  <p className="text-gray-700 mb-6">
                    Create, schedule and track manufacturing orders through every stage of the production process with powerful tools that provide:
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Clear visibility of all production orders</span>
                    </li>
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Drag-and-drop scheduling capabilities</span>
                    </li>
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Resource allocation and optimization</span>
                    </li>
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Production bottleneck identification</span>
                    </li>
                  </ul>
                  <div className="mt-6">
                    <a href="#" className="text-primary font-medium hover:underline inline-flex items-center">
                      See how order tracking works
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>
                <div className="md:w-1/2">
                  <div className="bg-white rounded-lg shadow-lg p-2">
                    <img 
                      src="https://www.odoo.com/web/image/33659723/mrp-features.png" 
                      alt="Odoo Manufacturing Orders Screen" 
                      className="rounded-md w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
            
            {/* MRP Feature */}
            <div className="mb-20">
              <div className="flex flex-col md:flex-row items-center mb-8">
                <div className="md:w-1/2 lg:pr-12 mb-8 md:mb-0">
                  <div className="flex items-center mb-4">
                    <MRPIcon className="h-6 w-6 text-primary mr-2" />
                    <h3 className="text-2xl font-black text-[#000000]">Material Requirements Planning</h3>
                  </div>
                  <p className="text-gray-700 mb-6">
                    Ensure you have the right materials at the right time with Odoo's powerful MRP system that:
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Automatically calculates material requirements based on demand</span>
                    </li>
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Creates purchase orders for needed materials</span>
                    </li>
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Forecasts material needs based on sales predictions</span>
                    </li>
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Optimizes inventory levels to reduce carrying costs</span>
                    </li>
                  </ul>
                  <div className="mt-6">
                    <a href="#" className="text-primary font-medium hover:underline inline-flex items-center">
                      Discover MRP capabilities
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>
                <div className="md:w-1/2">
                  <div className="bg-white rounded-lg shadow-lg p-2">
                    <img 
                      src="https://www.odoo.com/web/image/33659724/purchase-features.png" 
                      alt="Odoo MRP Planning Screen" 
                      className="rounded-md w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Quality Control Feature */}
            <div className="mb-20">
              <div className="flex flex-col md:flex-row-reverse items-center mb-8">
                <div className="md:w-1/2 lg:pl-12 mb-8 md:mb-0">
                  <div className="flex items-center mb-4">
                    <QualityControlIcon className="h-6 w-6 text-primary mr-2" />
                    <h3 className="text-2xl font-black text-[#000000]">Quality Control & Assurance</h3>
                  </div>
                  <p className="text-gray-700 mb-6">
                    Maintain product quality and minimize defects with Odoo's quality management tools:
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Define quality check points throughout production</span>
                    </li>
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Record test results and track quality metrics</span>
                    </li>
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Manage non-conformities and corrective actions</span>
                    </li>
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Generate quality certificates for finished products</span>
                    </li>
                  </ul>
                  <div className="mt-6">
                    <a href="#" className="text-primary font-medium hover:underline inline-flex items-center">
                      Explore quality control features
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>
                <div className="md:w-1/2">
                  <div className="bg-white rounded-lg shadow-lg p-2">
                    <img 
                      src="https://www.odoo.com/web/image/33659732/quality-features.png" 
                      alt="Odoo Quality Control Screen" 
                      className="rounded-md w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Production Analysis Feature */}
            <div className="mb-20">
              <div className="flex flex-col md:flex-row items-center mb-8">
                <div className="md:w-1/2 lg:pr-12 mb-8 md:mb-0">
                  <div className="flex items-center mb-4">
                    <ProductionAnalysisIcon className="h-6 w-6 text-primary mr-2" />
                    <h3 className="text-2xl font-black text-[#000000]">Production Analysis Report</h3>
                  </div>
                  <p className="text-gray-700 mb-6">
                    Gain insights into your manufacturing performance with comprehensive reporting:
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Track production efficiency and throughput</span>
                    </li>
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Monitor work center utilization and capacity</span>
                    </li>
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Analyze production costs and variances</span>
                    </li>
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Identify improvement opportunities with data-driven insights</span>
                    </li>
                  </ul>
                  <div className="mt-6">
                    <a href="#" className="text-primary font-medium hover:underline inline-flex items-center">
                      View sample reports
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>
                <div className="md:w-1/2">
                  <div className="bg-white rounded-lg shadow-lg p-2">
                    <img 
                      src="https://www.odoo.com/web/image/33659730/reporting-features.png" 
                      alt="Odoo Production Analysis Screen" 
                      className="rounded-md w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Mass Order Feature */}
            <div className="mb-16">
              <div className="flex flex-col md:flex-row-reverse items-center mb-8">
                <div className="md:w-1/2 lg:pl-12 mb-8 md:mb-0">
                  <div className="flex items-center mb-4">
                    <MassOrderIcon className="h-6 w-6 text-primary mr-2" />
                    <h3 className="text-2xl font-black text-[#000000]">Mass Order Processing</h3>
                  </div>
                  <p className="text-gray-700 mb-6">
                    Handle large production volumes efficiently with tools designed for high throughput operations:
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Create and manage multiple production orders at once</span>
                    </li>
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Batch process operations for greater efficiency</span>
                    </li>
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Optimize workload distribution across work centers</span>
                    </li>
                    <li className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Scale production up or down based on demand</span>
                    </li>
                  </ul>
                  <div className="mt-6">
                    <a href="#" className="text-primary font-medium hover:underline inline-flex items-center">
                      Learn about batch processing
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>
                <div className="md:w-1/2">
                  <div className="bg-white rounded-lg shadow-lg p-2">
                    <img 
                      src="https://www.odoo.com/web/image/33659726/planning-features.png" 
                      alt="Odoo Mass Order Processing Screen" 
                      className="rounded-md w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Additional Advantages */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] text-center mb-12">Additional Advantages</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-black text-[#000000] mb-4">Complete ERP Integration</h3>
                <p className="text-gray-700">
                  Seamlessly connect manufacturing with accounting, sales, purchase, and other business functions for full operational visibility.
                </p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-black text-[#000000] mb-4">Saudi Localization</h3>
                <p className="text-gray-700">
                  Fully localized for Saudi requirements including Arabic language support, ZATCA compliance, and local business processes.
                </p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-black text-[#000000] mb-4">IoT Ready</h3>
                <p className="text-gray-700">
                  Connect manufacturing equipment directly to Odoo for real-time monitoring, automated data collection, and predictive maintenance.
                </p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-black text-[#000000] mb-4">Mobile Accessibility</h3>
                <p className="text-gray-700">
                  Access manufacturing data from anywhere with mobile apps that enable floor workers to update production status in real-time.
                </p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-black text-[#000000] mb-4">Advanced Security</h3>
                <p className="text-gray-700">
                  Protect your manufacturing data with role-based access controls and comprehensive security protocols.
                </p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-black text-[#000000] mb-4">Customizable Workflows</h3>
                <p className="text-gray-700">
                  Adapt Odoo Manufacturing to your specific processes with custom workflows, automation rules, and approval processes.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        {/* Transform Your Manufacturing Section */}
        <section className="py-16 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-black text-white mb-6">Transform Your Manufacturing Process</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Ready to streamline your manufacturing operations? Partner with Accurate's certified Odoo experts to implement the perfect manufacturing solution for your business.
            </p>
            <Button asChild size="lg" className="rounded-full bg-white text-primary hover:bg-gray-100">
              <Link href="/contact">Request Consultation</Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/useAuth";
import { useEffect, lazy, Suspense } from "react";
import { initGA } from "./lib/analytics";
import { useAnalytics } from "./hooks/use-analytics";
import { useSEO } from "./hooks/useSEO";
import { useScrollToTop } from "./hooks/use-scroll-to-top";
import { initPerformanceOptimizations } from "./utils/preload";
import { usePerformance, useResourceOptimization } from "./hooks/usePerformance";
import { logBundleSize, monitorLargestChunks } from "./utils/bundleAnalyzer";
import { initAllPerformanceOptimizations } from "./utils/performanceOptimizations";
import { initImageOptimizations } from "./utils/imageOptimization";
import { initImageCompression } from "./utils/imageCompression";
import { initMobileOptimizations } from "./utils/mobileOptimizations";

// Core pages loaded immediately
import Home from "@/pages/Home";
import NotFound from "@/pages/not-found";

// Lazy load most pages to improve initial loading
const About = lazy(() => import("@/pages/About"));
const Services = lazy(() => import("@/pages/Services"));
const Solutions = lazy(() => import("@/pages/Solutions"));
const Manufacturing = lazy(() => import("@/pages/Manufacturing"));
const Contact = lazy(() => import("@/pages/Contact"));
const Blog = lazy(() => import("@/pages/Blog"));
const BlogPost = lazy(() => import("@/pages/BlogPost"));
const BenefitsOfOdooBlogPost = lazy(() => import("@/pages/BenefitsOfOdooBlogPost"));
const ZatcaBlogPost = lazy(() => import("@/pages/ZatcaBlogPost"));
const OdooImplementationServicesBlogPost = lazy(() => import("@/pages/OdooImplementationServicesBlogPost"));
const OdooPartnerBlogPost = lazy(() => import("@/pages/OdooPartnerBlogPost"));
const ImplementationStepsBlogPost = lazy(() => import("@/pages/ImplementationStepsBlogPost"));
const InventoryValuationBlogPost = lazy(() => import("@/pages/InventoryValuationBlogPost"));
const ImplementationCostsBlogPost = lazy(() => import("@/pages/ImplementationCostsBlogPost"));
const ImplementationApproachesBlogPost = lazy(() => import("@/pages/ImplementationApproachesBlogPost"));
const OdooVsErpnextBlogPost = lazy(() => import("@/pages/OdooVsErpnextBlogPost"));
const OdooProjectGuideBlogPost = lazy(() => import("@/pages/OdooProjectGuideBlogPost"));
const OdooConsultation = lazy(() => import("@/pages/OdooConsultation"));
const OdooGapAnalysis = lazy(() => import("@/pages/OdooGapAnalysis"));
const OdooCustomization = lazy(() => import("@/pages/OdooCustomization"));
const OdooImplementation = lazy(() => import("@/pages/OdooImplementation"));
const OdooMigration = lazy(() => import("@/pages/OdooMigration"));
const OdooTrainingSupport = lazy(() => import("@/pages/OdooTrainingSupport"));
const OdooTraining = lazy(() => import("@/pages/OdooTraining"));
const OdooTrainingService = lazy(() => import("@/pages/OdooTrainingService"));
const OdooImplementationPricing = lazy(() => import("@/pages/OdooImplementationPricing"));
const Resources = lazy(() => import("@/pages/Resources"));
const Downloads = lazy(() => import("@/pages/Downloads"));
const Industries = lazy(() => import("@/pages/Industries"));

// Industry pages - lazy loaded
const OdooRetail = lazy(() => import("@/pages/industries/OdooRetail"));
const OdooConstruction = lazy(() => import("@/pages/industries/OdooConstruction"));
const OdooManufacturing = lazy(() => import("@/pages/industries/OdooManufacturing"));
const OdooContracting = lazy(() => import("@/pages/industries/OdooContracting"));
const OdooRental = lazy(() => import("@/pages/industries/OdooRental"));
const OdooTransportation = lazy(() => import("@/pages/industries/OdooTransportation"));

// Location-specific pages - lazy loaded
const OdooIntegration = lazy(() => import("@/pages/OdooIntegration"));
const OdooRiyadh = lazy(() => import("@/pages/OdooRiyadh"));
const OdooNairyah = lazy(() => import("@/pages/OdooNairyah"));
const OdooKhobar = lazy(() => import("@/pages/OdooKhobar"));
const OdooDammam = lazy(() => import("@/pages/OdooDammam"));
const OdooJubail = lazy(() => import("@/pages/OdooJubail"));
const OdooJeddah = lazy(() => import("@/pages/OdooJeddah"));
const OdooRasTanura = lazy(() => import("@/pages/OdooRasTanura"));
const OdooHafuf = lazy(() => import("@/pages/OdooHafuf"));
const OdooConsultationAlAhsa = lazy(() => import("@/pages/OdooConsultationAlAhsa"));
const OdooConsultationDhahran = lazy(() => import("@/pages/OdooConsultationDhahran"));
const OdooConsultationQatif = lazy(() => import("@/pages/OdooConsultationQatif"));
const OdooImplementationNairyah = lazy(() => import("@/pages/OdooImplementationNairyah"));
const OdooImplementationAlAhsa = lazy(() => import("@/pages/OdooImplementationAlAhsa"));
const OdooImplementationJubail = lazy(() => import("@/pages/OdooImplementationJubail"));
const OdooImplementationDharan = lazy(() => import("@/pages/OdooImplementationDharan"));
const OdooImplementationDammam = lazy(() => import("@/pages/OdooImplementationDammam"));
const Implementations = lazy(() => import("@/pages/Implementations"));

// Service pages - lazy loaded
const AramcoAribaIntegration = lazy(() => import("@/pages/AramcoAribaIntegration"));
const ZatcaInvoicing = lazy(() => import("@/pages/ZatcaInvoicing"));
const FinanceManagement = lazy(() => import("@/pages/FinanceManagement"));
const HrmsManagement = lazy(() => import("@/pages/HrmsManagement"));
const FleetManagement = lazy(() => import("@/pages/FleetManagement"));
const PlmManagement = lazy(() => import("@/pages/PlmManagement"));
const EquipmentRental = lazy(() => import("@/pages/EquipmentRental"));
const Clients = lazy(() => import("@/pages/Clients"));
const Locations = lazy(() => import("@/pages/Locations"));

// Admin pages - lazy loaded
const Admin = lazy(() => import("@/pages/Admin"));
const DatabaseManager = lazy(() => import("@/pages/DatabaseManager"));
const SchemaValidation = lazy(() => import("@/pages/SchemaValidation"));
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/shared/WhatsAppFloat";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ScrollToTop } from "@/components/ScrollToTop";
import { CriticalCSS } from "@/components/shared/CriticalCSS";

// Loading fallback component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[400px]">
    <div className="flex flex-col items-center space-y-4">
      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      <p className="text-sm text-gray-600">Loading...</p>
    </div>
  </div>
);

function Router() {
  // Track page views when routes change
  useAnalytics();
  
  // Update SEO meta tags for current page
  useSEO();
  
  // Scroll to top when navigating between pages
  useScrollToTop();
  
  // Track performance metrics
  usePerformance();
  useResourceOptimization();
  
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-grow">
        <Suspense fallback={<PageLoader />}>
          <Switch>
          {/* English Routes */}
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/services" component={Services} />
          <Route path="/services/odoo-consultation" component={OdooConsultation} />
          <Route path="/services/odoo-gap-analysis" component={OdooGapAnalysis} />
          <Route path="/services/odoo-customization" component={OdooCustomization} />
          <Route path="/services/odoo-implementation" component={OdooImplementation} />
          <Route path="/services/odoo-migration" component={OdooMigration} />
          <Route path="/services/odoo-training-support" component={OdooTrainingSupport} />
          <Route path="/services/odoo-training" component={OdooTrainingService} />
          <Route path="/services/odoo-implementation-pricing" component={OdooImplementationPricing} />
          <Route path="/resources" component={Resources} />
          <Route path="/resources/training-materials" component={OdooTraining} />
          <Route path="/resources/downloads" component={Downloads} />
          <Route path="/resources/training-videos" component={() => { 
            window.location.replace('/resources/training-materials'); 
            return null; 
          }} />

          {/* Industry Pages */}
          <Route path="/industries" component={Industries} />
          <Route path="/industries/retail" component={OdooRetail} />
          <Route path="/industries/construction" component={OdooConstruction} />
          <Route path="/industries/manufacturing" component={OdooManufacturing} />
          <Route path="/industries/contracting" component={OdooContracting} />
          <Route path="/industries/rental" component={OdooRental} />
          <Route path="/industries/transportation" component={OdooTransportation} />

          <Route path="/services/odoo-integration" component={OdooIntegration} />
          <Route path="/services/aramco-ariba-integration" component={AramcoAribaIntegration} />
          <Route path="/services/zatca-e-invoicing" component={ZatcaInvoicing} />
          <Route path="/solutions" component={Solutions} />
          <Route path="/solutions/manufacturing" component={Manufacturing} />
          <Route path="/solutions/finance-management" component={FinanceManagement} />
          <Route path="/solutions/hrms" component={HrmsManagement} />
          <Route path="/solutions/fleet-management" component={FleetManagement} />
          <Route path="/solutions/plm" component={PlmManagement} />
          <Route path="/solutions/equipment-rental" component={EquipmentRental} />
          <Route path="/clients" component={Clients} />
          <Route path="/locations" component={Locations} />
          <Route path="/odoo-riyadh" component={OdooRiyadh} />
          <Route path="/odoo-nairyah" component={OdooNairyah} />
          <Route path="/odoo-khobar" component={OdooKhobar} />
          <Route path="/odoo-dammam" component={OdooDammam} />
          <Route path="/odoo-consultation-in-jubail" component={OdooJubail} />
          <Route path="/odoo-jeddah" component={OdooJeddah} />
          <Route path="/odoo-ras-tanura" component={OdooRasTanura} />
          <Route path="/odoo-hafuf" component={OdooHafuf} />
          <Route path="/odoo-consultation-in-al-ahsa" component={OdooConsultationAlAhsa} />
          <Route path="/odoo-consultation-in-dhahran" component={OdooConsultationDhahran} />
          <Route path="/odoo-consultation-in-qatif" component={OdooConsultationQatif} />
          <Route path="/implementations" component={Implementations} />
          <Route path="/odoo-implementation-in-nairyah" component={OdooImplementationNairyah} />
          <Route path="/odoo-implementation-in-al-ahsa" component={OdooImplementationAlAhsa} />
          <Route path="/odoo-implementation-in-jubail" component={OdooImplementationJubail} />
          <Route path="/odoo-implementation-in-dharan" component={OdooImplementationDharan} />
          <Route path="/odoo-implementation-in-dammam" component={OdooImplementationDammam} />
          <Route path="/contact" component={Contact} />
          <Route path="/admin" component={Admin} />
          <Route path="/database" component={DatabaseManager} />
          <Route path="/blog" component={Blog} />
          <Route path="/blog/odoo-implementation-steps-guide" component={ImplementationStepsBlogPost} />
          <Route path="/blog/inventory-valuation-odoo-14" component={InventoryValuationBlogPost} />
          <Route path="/blog/odoo-erp-implementation-costs" component={ImplementationCostsBlogPost} />
          <Route path="/blog/erp-implementation-approaches" component={ImplementationApproachesBlogPost} />
          <Route path="/blog/odoo-vs-erpnext-comparison" component={OdooVsErpnextBlogPost} />
          <Route path="/blog/odoo-project-example-guide" component={OdooProjectGuideBlogPost} />
          <Route path="/blog/odoo-project-guide" component={OdooProjectGuideBlogPost} />
          <Route path="/blog/choosing-odoo-partner-saudi-arabia" component={OdooPartnerBlogPost} />
          <Route path="/blog/odoo-implementation-services-saudi-arabia" component={OdooImplementationServicesBlogPost} />
          <Route path="/blog/benefits-odoo-implementation-saudi-arabia" component={BenefitsOfOdooBlogPost} />
          <Route path="/blog/odoo-implementation-guide" component={BlogPost} />
          <Route path="/blog/zatca-compliance-odoo" component={BlogPost} />
          <Route path="/admin" component={Admin} />
          <Route path="/schema-validation" component={SchemaValidation} />
          
          {/* Arabic Routes */}
          <Route path="/ar" component={Home} />
          <Route path="/ar/about" component={About} />
          <Route path="/ar/services" component={Services} />
          <Route path="/ar/services/odoo-consultation" component={OdooConsultation} />
          <Route path="/ar/services/odoo-gap-analysis" component={OdooGapAnalysis} />
          <Route path="/ar/services/odoo-customization" component={OdooCustomization} />
          <Route path="/ar/services/odoo-implementation" component={OdooImplementation} />
          <Route path="/ar/services/odoo-migration" component={OdooMigration} />
          <Route path="/ar/services/odoo-training-support" component={OdooTrainingSupport} />
          <Route path="/ar/services/odoo-training" component={OdooTrainingService} />
          <Route path="/ar/services/odoo-implementation-pricing" component={OdooImplementationPricing} />
          <Route path="/ar/resources" component={Resources} />
          <Route path="/ar/resources/training-materials" component={OdooTraining} />
          <Route path="/ar/resources/downloads" component={Downloads} />
          <Route path="/ar/resources/training-videos" component={() => { 
            window.location.replace('/ar/resources/training-materials'); 
            return null; 
          }} />

          {/* Arabic Industry Pages */}
          <Route path="/ar/industries" component={Industries} />
          <Route path="/ar/industries/retail" component={OdooRetail} />
          <Route path="/ar/industries/construction" component={OdooConstruction} />
          <Route path="/ar/industries/manufacturing" component={OdooManufacturing} />
          <Route path="/ar/industries/contracting" component={OdooContracting} />
          <Route path="/ar/industries/rental" component={OdooRental} />
          <Route path="/ar/industries/transportation" component={OdooTransportation} />

          <Route path="/ar/services/odoo-integration" component={OdooIntegration} />
          <Route path="/ar/services/aramco-ariba-integration" component={AramcoAribaIntegration} />
          <Route path="/ar/services/zatca-e-invoicing" component={ZatcaInvoicing} />
          <Route path="/ar/solutions" component={Solutions} />
          <Route path="/ar/solutions/manufacturing" component={Manufacturing} />
          <Route path="/ar/solutions/finance-management" component={FinanceManagement} />
          <Route path="/ar/solutions/hrms" component={HrmsManagement} />
          <Route path="/ar/solutions/fleet-management" component={FleetManagement} />
          <Route path="/ar/solutions/plm" component={PlmManagement} />
          <Route path="/ar/solutions/equipment-rental" component={EquipmentRental} />
          <Route path="/ar/clients" component={Clients} />
          <Route path="/ar/locations" component={Locations} />
          <Route path="/ar/odoo-riyadh" component={OdooRiyadh} />
          <Route path="/ar/odoo-nairyah" component={OdooNairyah} />
          <Route path="/ar/odoo-khobar" component={OdooKhobar} />
          <Route path="/ar/odoo-dammam" component={OdooDammam} />
          <Route path="/ar/odoo-consultation-in-jubail" component={OdooJubail} />
          <Route path="/ar/odoo-jeddah" component={OdooJeddah} />
          <Route path="/ar/odoo-ras-tanura" component={OdooRasTanura} />
          <Route path="/ar/odoo-hafuf" component={OdooHafuf} />
          <Route path="/ar/odoo-consultation-in-al-ahsa" component={OdooConsultationAlAhsa} />
          <Route path="/ar/odoo-consultation-in-dhahran" component={OdooConsultationDhahran} />
          <Route path="/ar/odoo-consultation-in-qatif" component={OdooConsultationQatif} />
          <Route path="/ar/implementations" component={Implementations} />
          <Route path="/ar/odoo-implementation-in-nairyah" component={OdooImplementationNairyah} />
          <Route path="/ar/odoo-implementation-in-al-ahsa" component={OdooImplementationAlAhsa} />
          <Route path="/ar/odoo-implementation-in-jubail" component={OdooImplementationJubail} />
          <Route path="/ar/odoo-implementation-in-dharan" component={OdooImplementationDharan} />
          <Route path="/ar/odoo-implementation-in-dammam" component={OdooImplementationDammam} />
          <Route path="/ar/contact" component={Contact} />
          <Route path="/ar/blog" component={Blog} />
          <Route path="/ar/blog/odoo-implementation-steps-guide" component={ImplementationStepsBlogPost} />
          <Route path="/ar/blog/inventory-valuation-odoo-14" component={InventoryValuationBlogPost} />
          <Route path="/ar/blog/odoo-erp-implementation-costs" component={ImplementationCostsBlogPost} />
          <Route path="/ar/blog/erp-implementation-approaches" component={ImplementationApproachesBlogPost} />
          <Route path="/ar/blog/odoo-vs-erpnext-comparison" component={OdooVsErpnextBlogPost} />
          <Route path="/ar/blog/odoo-project-example-guide" component={OdooProjectGuideBlogPost} />
          <Route path="/ar/blog/odoo-project-guide" component={OdooProjectGuideBlogPost} />
          <Route path="/ar/blog/choosing-odoo-partner-saudi-arabia" component={OdooPartnerBlogPost} />
          <Route path="/ar/blog/odoo-implementation-services-saudi-arabia" component={OdooImplementationServicesBlogPost} />
          <Route path="/ar/blog/benefits-odoo-implementation-saudi-arabia" component={BenefitsOfOdooBlogPost} />
          <Route path="/ar/blog/odoo-implementation-guide" component={BlogPost} />
          <Route path="/ar/blog/zatca-compliance-odoo" component={ZatcaBlogPost} />
          <Route component={NotFound} />
        </Switch>
        </Suspense>
      </div>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

function App() {
  // Initialize Google Analytics and performance optimizations when app loads
  useEffect(() => {
    // Initialize comprehensive performance optimizations
    initPerformanceOptimizations();
    initAllPerformanceOptimizations();
    initImageOptimizations();
    initImageCompression();
    
    // Initialize mobile-specific optimizations
    initMobileOptimizations();
    
    // Verify required environment variable is present
    if (!import.meta.env.VITE_GA_MEASUREMENT_ID) {
      console.warn('Missing required Google Analytics key: VITE_GA_MEASUREMENT_ID');
    } else {
      initGA();
    }

    // Monitor bundle size in development
    if (import.meta.env.DEV) {
      setTimeout(() => {
        logBundleSize();
        monitorLargestChunks();
      }, 2000);
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <LanguageProvider>
          <TooltipProvider>
            <CriticalCSS />
            <ScrollToTop />
            <Toaster />
            <Router />
          </TooltipProvider>
        </LanguageProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;

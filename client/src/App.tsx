import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/useAuth";
import NotFound from "@/pages/not-found";
import { useEffect } from "react";
import { initGA } from "./lib/analytics";
import { useAnalytics } from "./hooks/use-analytics";
import { useSEO } from "./hooks/useSEO";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Solutions from "@/pages/Solutions";
import Manufacturing from "@/pages/Manufacturing";
import Contact from "@/pages/Contact";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import BenefitsOfOdooBlogPost from "@/pages/BenefitsOfOdooBlogPost";
import ZatcaBlogPost from "@/pages/ZatcaBlogPost";
import OdooImplementationServicesBlogPost from "@/pages/OdooImplementationServicesBlogPost";
import OdooPartnerBlogPost from "@/pages/OdooPartnerBlogPost";
import ImplementationStepsBlogPost from "@/pages/ImplementationStepsBlogPost";
import InventoryValuationBlogPost from "@/pages/InventoryValuationBlogPost";
import ImplementationCostsBlogPost from "@/pages/ImplementationCostsBlogPost";
import ImplementationApproachesBlogPost from "@/pages/ImplementationApproachesBlogPost";
import OdooVsErpnextBlogPost from "@/pages/OdooVsErpnextBlogPost";
import OdooProjectGuideBlogPost from "@/pages/OdooProjectGuideBlogPost";
import OdooConsultation from "@/pages/OdooConsultation";
import OdooGapAnalysis from "@/pages/OdooGapAnalysis";
import OdooCustomization from "@/pages/OdooCustomization";
import OdooImplementation from "@/pages/OdooImplementation";
import OdooMigration from "@/pages/OdooMigration";
import OdooTrainingSupport from "@/pages/OdooTrainingSupport";
import OdooTraining from "@/pages/OdooTraining";
import OdooTrainingService from "@/pages/OdooTrainingService";
import Resources from "@/pages/Resources";
import Downloads from "@/pages/Downloads";

import OdooIntegration from "@/pages/OdooIntegration";
import OdooRiyadh from "@/pages/OdooRiyadh";
import OdooNairyah from "@/pages/OdooNairyah";
import OdooKhobar from "@/pages/OdooKhobar";
import OdooDammam from "@/pages/OdooDammam";
import OdooJubail from "@/pages/OdooJubail";
import OdooJeddah from "@/pages/OdooJeddah";
import OdooRasTanura from "@/pages/OdooRasTanura";
import OdooHafuf from "@/pages/OdooHafuf";
import OdooConsultationAlAhsa from "@/pages/OdooConsultationAlAhsa";
import OdooConsultationDhahran from "@/pages/OdooConsultationDhahran";
import OdooConsultationQatif from "@/pages/OdooConsultationQatif";
import OdooImplementationNairyah from "@/pages/OdooImplementationNairyah";
import OdooImplementationAlAhsa from "@/pages/OdooImplementationAlAhsa";
import OdooImplementationJubail from "@/pages/OdooImplementationJubail";
import OdooImplementationDharan from "@/pages/OdooImplementationDharan";
import OdooImplementationDammam from "@/pages/OdooImplementationDammam";
import Implementations from "@/pages/Implementations";
import AramcoAribaIntegration from "@/pages/AramcoAribaIntegration";
import ZatcaInvoicing from "@/pages/ZatcaInvoicing";
import FinanceManagement from "@/pages/FinanceManagement";
import HrmsManagement from "@/pages/HrmsManagement";
import FleetManagement from "@/pages/FleetManagement";
import PlmManagement from "@/pages/PlmManagement";
import EquipmentRental from "@/pages/EquipmentRental";
import Clients from "@/pages/Clients";
import Locations from "@/pages/Locations";
import Admin from "@/pages/Admin";
import DatabaseManager from "@/pages/DatabaseManager";
import SchemaValidation from "@/pages/SchemaValidation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/shared/WhatsAppFloat";
import { LanguageProvider } from "@/contexts/LanguageContext";
import ScrollToTop from "@/components/ScrollToTop";

function Router() {
  // Track page views when routes change
  useAnalytics();
  
  // Update SEO meta tags for current page
  useSEO();
  
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Header />
      <div className="flex-grow">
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
          <Route path="/resources" component={Resources} />
          <Route path="/resources/training-materials" component={OdooTraining} />
          <Route path="/resources/downloads" component={Downloads} />
          <Route path="/resources/training-videos" component={() => { 
            window.location.replace('/resources/training-materials'); 
            return null; 
          }} />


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
          <Route path="/ar/resources" component={Resources} />
          <Route path="/ar/resources/training-materials" component={OdooTraining} />
          <Route path="/ar/resources/downloads" component={Downloads} />
          <Route path="/ar/resources/training-videos" component={() => { 
            window.location.replace('/ar/resources/training-materials'); 
            return null; 
          }} />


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
      </div>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

function App() {
  // Initialize Google Analytics when app loads
  useEffect(() => {
    // Verify required environment variable is present
    if (!import.meta.env.VITE_GA_MEASUREMENT_ID) {
      console.warn('Missing required Google Analytics key: VITE_GA_MEASUREMENT_ID');
    } else {
      initGA();
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <LanguageProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </LanguageProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;

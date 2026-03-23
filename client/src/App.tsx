import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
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
const Contact = lazy(() => import("@/pages/Contact"));
const Blog = lazy(() => import("@/pages/Blog"));
const BlogPost = lazy(() => import("@/pages/BlogPost"));
const BenefitsOfOdooBlogPost = lazy(() => import("@/pages/BenefitsOfOdooBlogPost"));
const ZatcaBlogPost = lazy(() => import("@/pages/ZatcaBlogPost"));
const ZatcaEInvoicingBlogPost = lazy(() => import("@/pages/ZatcaEInvoicingBlogPost"));
const OdooImplementationServicesBlogPost = lazy(() => import("@/pages/OdooImplementationServicesBlogPost"));
const OdooPartnerBlogPost = lazy(() => import("@/pages/OdooPartnerBlogPost"));
const ImplementationStepsBlogPost = lazy(() => import("@/pages/ImplementationStepsBlogPost"));
const InventoryValuationBlogPost = lazy(() => import("@/pages/InventoryValuationBlogPost"));
const ImplementationCostsBlogPost = lazy(() => import("@/pages/ImplementationCostsBlogPost"));
const ImplementationApproachesBlogPost = lazy(() => import("@/pages/ImplementationApproachesBlogPost"));
const OdooVsErpnextBlogPost = lazy(() => import("@/pages/OdooVsErpnextBlogPost"));
const OdooVsSapBlogPost = lazy(() => import("@/pages/OdooVsSapBlogPost"));
const OdooVsOracleBlogPost = lazy(() => import("@/pages/OdooVsOracleBlogPost"));
const OdooProjectGuideBlogPost = lazy(() => import("@/pages/OdooProjectGuideBlogPost"));
const OdooManufacturingBlogPost = lazy(() => import("@/pages/OdooManufacturingBlogPost"));
const OdooHrmsBlogPost = lazy(() => import("@/pages/OdooHrmsBlogPost"));
const OdooRentalManagementBlogPost = lazy(() => import("@/pages/OdooRentalManagementBlogPost"));
const OdooGeneralTradingBlogPost = lazy(() => import("@/pages/OdooGeneralTradingBlogPost"));
const OdooContractingBlogPost = lazy(() => import("@/pages/OdooContractingBlogPost"));
const OdooIntegrationsBlogPost = lazy(() => import("@/pages/OdooIntegrationsBlogPost"));
const Odoo19BlogPost = lazy(() => import("@/pages/Odoo19BlogPost"));
const OdooPlmBlogPost = lazy(() => import("@/pages/OdooPlmBlogPost"));
const OdooCrmBlogPost = lazy(() => import("@/pages/OdooCrmBlogPost"));
const OdooFleetBlogPost = lazy(() => import("@/pages/OdooFleetBlogPost"));
const OdooConstructionBlogPost = lazy(() => import("@/pages/OdooConstructionBlogPost"));
const OdooAccountingBlogPost = lazy(() => import("@/pages/OdooAccountingBlogPost"));
const OdooSalesBlogPost = lazy(() => import("@/pages/OdooSalesBlogPost"));
const CustomWebAppBlogPost = lazy(() => import("@/pages/CustomWebAppBlogPost"));
const SAPOracleToOdooBlogPost = lazy(() => import("@/pages/SAPOracleToOdooBlogPost"));
const CustomWebAppsBlogPost = lazy(() => import("@/pages/CustomWebAppsBlogPost"));
const OdooImplementationDrivingTransformationBlogPost = lazy(() => import("@/pages/OdooImplementationDrivingTransformationBlogPost"));
const OdooCustomizationBlogPost = lazy(() => import("@/pages/OdooCustomizationBlogPost"));
const AISiteSafetyBlogPost = lazy(() => import("@/pages/AISiteSafetyBlogPost"));
const OdooERPSystemBlogPost = lazy(() => import("@/pages/OdooERPSystemBlogPost"));
const FindingRightOdooPartnerBlogPost = lazy(() => import("@/pages/FindingRightOdooPartnerBlogPost"));
const OdooMythsDebunkedBlogPost = lazy(() => import("@/pages/OdooMythsDebunkedBlogPost"));
const WhyOdooPartnersOutperformBlogPost = lazy(() => import("@/pages/WhyOdooPartnersOutperformBlogPost"));
const TransportationManagementBlogPost = lazy(() => import("@/pages/TransportationManagementBlogPost"));
const WhatsAppTicketingBlogPost = lazy(() => import("@/pages/WhatsAppTicketingBlogPost"));
const WorkplaceSafetyBlogPost = lazy(() => import("@/pages/WorkplaceSafetyBlogPost"));
const ServiceDeskManagementSystemBlogPost = lazy(() => import("@/pages/ServiceDeskManagementSystemBlogPost"));
const CalibrationCertificateManagementBlogPost = lazy(() => import("@/pages/CalibrationCertificateManagementBlogPost"));
const RigManagementSystemBlogPost = lazy(() => import("@/pages/RigManagementSystemBlogPost"));
const FreightForwardingSystemBlogPost = lazy(() => import("@/pages/FreightForwardingSystemBlogPost"));
const ERPSystemsDrivingDigitalTransformationBlogPost = lazy(() => import("@/pages/ERPSystemsDrivingDigitalTransformationBlogPost"));
const FiveThingsERP = lazy(() => import("@/pages/FiveThingsERP"));
const ERPImplementationChallenges = lazy(() => import("@/pages/ERPImplementationChallenges"));
const LatestERPFeatures = lazy(() => import("@/pages/LatestERPFeatures"));
const NITICaseStudy = lazy(() => import("@/pages/NITICaseStudy"));
const GCCCaseStudy = lazy(() => import("@/pages/GCCCaseStudy"));
const WhyOdooProjectsFail = lazy(() => import("@/pages/WhyOdooProjectsFailBlogPost"));
const OdooTechVsFunc = lazy(() => import("@/pages/OdooTechVsFuncBlogPost"));
const OdooImplementationChallenges = lazy(() => import("@/pages/OdooImplementationChallengesBlogPost"));
const OdooCustomizationBlog = lazy(() => import("@/pages/OdooCustomizationBlogPost"));
const OdooAPIIntegrationBlogPost = lazy(() => import("@/pages/OdooAPIIntegrationBlogPost"));
const ErpToOdooMigrationBlogPost = lazy(() => import("@/pages/ErpToOdooMigrationBlogPost"));
const OdooPerformanceBlogPost = lazy(() => import("@/pages/OdooPerformanceBlogPost"));
const OdooTestingBlogPost = lazy(() => import("@/pages/OdooTestingBlogPost"));
const OdooUpgradeBlogPost = lazy(() => import("@/pages/OdooUpgradeBlogPost"));
const OdooSecurityBlogPost = lazy(() => import("@/pages/OdooSecurityBlogPost"));
const OdooSupportBlogPost = lazy(() => import("@/pages/OdooSupportBlogPost"));
const OdooAMCBlogPost = lazy(() => import("@/pages/OdooAMCBlogPost"));
const OdooMethodologyBlogPost = lazy(() => import("@/pages/OdooMethodologyBlogPost"));
const OdooHostingBlogPost = lazy(() => import("@/pages/OdooHostingBlogPost"));
const TMSPrivacyPolicyPage = lazy(() => import("@/pages/TMSPrivacyPolicyPage"));
const InvestorDocument = lazy(() => import("@/pages/InvestorDocument"));
const OdooConsultation = lazy(() => import("@/pages/OdooConsultation"));
const OdooGapAnalysis = lazy(() => import("@/pages/OdooGapAnalysis"));
const OdooCustomization = lazy(() => import("@/pages/OdooCustomization"));
const OdooImplementation = lazy(() => import("@/pages/OdooImplementation"));
const OdooMigration = lazy(() => import("@/pages/OdooMigration"));
const OdooTrainingSupport = lazy(() => import("@/pages/OdooTrainingSupport"));
const OdooTraining = lazy(() => import("@/pages/OdooTraining"));
const OdooTrainingService = lazy(() => import("@/pages/OdooTrainingService"));
const Resources = lazy(() => import("@/pages/Resources"));
const Downloads = lazy(() => import("@/pages/Downloads"));


// Industries pages - lazy loaded
const Industries = lazy(() => import("@/pages/Industries"));
const ManufacturingIndustry = lazy(() => import("@/pages/ManufacturingIndustry"));
const HrmsIndustry = lazy(() => import("@/pages/HrmsIndustry"));
const RentalIndustry = lazy(() => import("@/pages/RentalIndustry"));
const GeneralTradingIndustry = lazy(() => import("@/pages/GeneralTradingIndustry"));
const ContractingIndustry = lazy(() => import("@/pages/ContractingIndustry"));
const OdooManufacturingKSA = lazy(() => import("@/pages/OdooManufacturingKSA"));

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
const CustomWebApps = lazy(() => import("@/pages/CustomWebApps"));
const SafetyComplianceSystem = lazy(() => import("@/pages/SafetyComplianceSystem"));
const TransportationManagementSystem = lazy(() => import("@/pages/TransportationManagementSystem"));
const WhatsAppTicketSystem = lazy(() => import("@/pages/WhatsAppTicketSystem"));
const EnterpriseServiceDesk = lazy(() => import("@/pages/EnterpriseServiceDesk"));
const CalibrationCertificateSystem = lazy(() => import("@/pages/CalibrationCertificateSystem"));
const RigManagementSystem = lazy(() => import("@/pages/RigManagementSystem"));
const FreightForwardingSystem = lazy(() => import("@/pages/FreightForwardingSystem"));
const AISolutions = lazy(() => import("@/pages/AISolutions"));
const AIVoiceAgent = lazy(() => import("@/pages/AIVoiceAgent"));
const AIChatbot = lazy(() => import("@/pages/AIChatbot"));
const AIAutomations = lazy(() => import("@/pages/AIAutomations"));
const EmailParser = lazy(() => import("@/pages/EmailParser"));
const VoiceToText = lazy(() => import("@/pages/VoiceToText"));
const DocAI = lazy(() => import("@/pages/DocAI"));
const TextExtract = lazy(() => import("@/pages/TextExtract"));
const SafetyAI = lazy(() => import("@/pages/SafetyAI"));
const Clients = lazy(() => import("@/pages/Clients"));
const Locations = lazy(() => import("@/pages/Locations"));

// Admin pages - lazy loaded
const Admin = lazy(() => import("@/pages/Admin"));
// DatabaseManager and SchemaValidation removed for security - they were publicly accessible

// Landing pages - lazy loaded
const GoogleAdsLanding = lazy(() => import("@/pages/GoogleAdsLanding"));

// Profile pages - lazy loaded
const MuneerBurhanProfile = lazy(() => import("@/pages/MuneerBurhanProfile"));

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/shared/WhatsAppFloat";
import LiveChat from "@/components/shared/LiveChat";
import ActivityPopup from "@/components/shared/ActivityPopup";
import { LanguageProvider } from "@/contexts/LanguageContext";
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
          <Route path="/custom-web-apps" component={CustomWebApps} />
          <Route path="/custom-web-apps/workplace-safety" component={SafetyComplianceSystem} />
          <Route path="/custom-web-apps/transportation-management" component={TransportationManagementSystem} />
          <Route path="/custom-web-apps/whatsapp-ticket-system" component={WhatsAppTicketSystem} />
          <Route path="/custom-web-apps/enterprise-service-desk" component={EnterpriseServiceDesk} />
          <Route path="/custom-web-apps/calibration-certificate-system" component={CalibrationCertificateSystem} />
          <Route path="/custom-web-apps/rig-management-system" component={RigManagementSystem} />
          <Route path="/custom-web-apps/freight-forwarding" component={FreightForwardingSystem} />
          <Route path="/ai-solutions" component={AISolutions} />
          <Route path="/ai-solutions/ai-voice-agent" component={AIVoiceAgent} />
          <Route path="/ai-solutions/chatbot" component={AIChatbot} />
          <Route path="/ai-solutions/ai-automations" component={AIAutomations} />
          <Route path="/ai-solutions/email-parser" component={EmailParser} />
          <Route path="/ai-solutions/voice-to-text" component={VoiceToText} />
          <Route path="/ai-solutions/doc-ai" component={DocAI} />
          <Route path="/ai-solutions/text-extract" component={TextExtract} />
          <Route path="/ai-solutions/safety-ai" component={SafetyAI} />
          
          {/* Landing Pages Routes */}
          <Route path="/odoo-saudi-arabia" component={GoogleAdsLanding} />
          <Route path="/ads/odoo-dammam" component={() => { 
            window.location.replace('/odoo-saudi-arabia'); 
            return null; 
          }} />
          <Route path="/ads/odoo-saudi-arabia" component={() => { 
            window.location.replace('/odoo-saudi-arabia'); 
            return null; 
          }} />
          
          
          {/* Industries Routes */}
          <Route path="/industries" component={Industries} />
          <Route path="/industries/odoo-manufacturing" component={ManufacturingIndustry} />
          <Route path="/industries/odoo-hrms" component={HrmsIndustry} />
          <Route path="/industries/rental" component={RentalIndustry} />
          <Route path="/industries/general-trading" component={GeneralTradingIndustry} />
          <Route path="/industries/contracting" component={ContractingIndustry} />
          <Route path="/industries/odoo-manufacturing-ksa" component={OdooManufacturingKSA} />
          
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
          <Route path="/muneer-burhan-riyadh" component={MuneerBurhanProfile} />
          <Route path="/admin" component={Admin} />
          <Route path="/blog" component={Blog} />
          <Route path="/blog/odoo-implementation-steps-guide" component={ImplementationStepsBlogPost} />
          <Route path="/blog/inventory-valuation-odoo-14" component={InventoryValuationBlogPost} />
          <Route path="/blog/odoo-erp-implementation-costs" component={ImplementationCostsBlogPost} />
          <Route path="/blog/odoo-implementation-costs" component={ImplementationCostsBlogPost} />
          <Route path="/blog/erp-implementation-approaches" component={ImplementationApproachesBlogPost} />
          <Route path="/blog/odoo-vs-erpnext-comparison" component={OdooVsErpnextBlogPost} />
          <Route path="/blog/odoo-vs-sap-2025" component={OdooVsSapBlogPost} />
          <Route path="/blog/odoo-vs-oracle-2025" component={OdooVsOracleBlogPost} />
          <Route path="/blog/odoo-project-example-guide" component={OdooProjectGuideBlogPost} />
          <Route path="/blog/odoo-project-guide" component={OdooProjectGuideBlogPost} />
          <Route path="/blog/odoo-manufacturing-complete-guide" component={OdooManufacturingBlogPost} />
          <Route path="/blog/odoo-hrms-complete-guide" component={OdooHrmsBlogPost} />
          <Route path="/blog/odoo-rental-management-complete-guide" component={OdooRentalManagementBlogPost} />
          <Route path="/blog/odoo-general-trading-complete-guide" component={OdooGeneralTradingBlogPost} />
          <Route path="/blog/odoo-contracting-complete-guide" component={OdooContractingBlogPost} />
          <Route path="/blog/odoo-19-saudi-arabia" component={Odoo19BlogPost} />
          <Route path="/blog/odoo-fleet-complete-guide" component={OdooFleetBlogPost} />
          <Route path="/blog/odoo-construction-complete-guide" component={OdooConstructionBlogPost} />
          <Route path="/blog/odoo-accounting-complete-guide" component={OdooAccountingBlogPost} />
          <Route path="/blog/odoo-sales-complete-guide" component={OdooSalesBlogPost} />
          <Route path="/blog/odoo-crm-complete-guide" component={OdooCrmBlogPost} />
          <Route path="/blog/odoo-plm-complete-guide" component={OdooPlmBlogPost} />
          <Route path="/blog/odoo-integrations-accurates" component={OdooIntegrationsBlogPost} />
          <Route path="/blog/14-real-world-odoo-integrations" component={OdooIntegrationsBlogPost} />
          <Route path="/blog/choosing-odoo-partner-saudi-arabia" component={OdooPartnerBlogPost} />
          <Route path="/blog/odoo-implementation-services-saudi-arabia" component={OdooImplementationServicesBlogPost} />
          <Route path="/blog/benefits-odoo-implementation-saudi-arabia" component={BenefitsOfOdooBlogPost} />
          <Route path="/blog/odoo-implementation-guide" component={BlogPost} />
          <Route path="/blog/zatca-compliance-odoo" component={BlogPost} />
          <Route path="/blog/zatca-e-invoicing-fatoorah-guide-2025" component={ZatcaEInvoicingBlogPost} />
          <Route path="/blog/custom-web-app-development-saudi-arabia" component={CustomWebAppBlogPost} />
          <Route path="/blog/saudi-companies-migrating-sap-oracle-to-odoo" component={SAPOracleToOdooBlogPost} />
          <Route path="/blog/7-custom-web-applications-transforming-saudi-businesses" component={CustomWebAppsBlogPost} />
          <Route path="/blog/odoo-implementation-driving-digital-transformation" component={OdooImplementationDrivingTransformationBlogPost} />
          <Route path="/blog/odoo-customization-services-saudi-arabia" component={OdooCustomizationBlogPost} />
          <Route path="/blog/how-ai-is-transforming-site-safety" component={AISiteSafetyBlogPost} />
          <Route path="/blog/what-is-the-odoo-erp-system--how-saudi-businesses-gain-a-competitive-edge" component={OdooERPSystemBlogPost} />
          <Route path="/blog/finding-the-right-odoo-erp-partner-in-saudi-arabia--key-factors-for-success" component={FindingRightOdooPartnerBlogPost} />
          <Route path="/blog/top-5-myths-about-odoo-erp-services-in-saudi-arabia-debunked" component={OdooMythsDebunkedBlogPost} />
          <Route path="/blog/why-odoo-partners-in-ksa-outperform-generic-erp-vendors" component={WhyOdooPartnersOutperformBlogPost} />
          <Route path="/blog/why-transportation-management-systems-are-crucial-for-saudi-logistics-in-2025" component={TransportationManagementBlogPost} />
          <Route path="/blog/real-conversations-real-help-why-whatsapp-ticketing-just-makes-sense" component={WhatsAppTicketingBlogPost} />
          <Route path="/blog/why-your-company-needs-workplace-safety-reporting-software" component={WorkplaceSafetyBlogPost} />
          <Route path="/blog/service-desk-management-system-for-enterprises-meaning-levels-features-and-real-use-cases" component={ServiceDeskManagementSystemBlogPost} />
          <Route path="/blog/calibration-certificate-management-system-how-enterprises-track-store-and-stay-audit-ready" component={CalibrationCertificateManagementBlogPost} />
          <Route path="/blog/rig-management-system-for-oil-and-gas-operations-features-benefits-and-real-use-cases" component={RigManagementSystemBlogPost} />
          <Route path="/blog/freight-forwarding-system-how-logistics-companies-gain-control-visibility-and-efficiency" component={FreightForwardingSystemBlogPost} />
          <Route path="/blog/how-erp-systems-drive-digital-transformation-for-modern-businesses" component={ERPSystemsDrivingDigitalTransformationBlogPost} />
          <Route path="/blog/5-things-you-need-to-know-before-using-an-erp-system" component={FiveThingsERP} />
          <Route path="/blog/erp-implementation-challenges-and-how-to-solve-them" component={ERPImplementationChallenges} />
          <Route path="/blog/latest-erp-software-features-that-improve-business-automation" component={LatestERPFeatures} />
          <Route path="/blog/case-study-how-niti-reduced-erp-costs-by-90-percent-by-migrating-from-oracle-to-odoo" component={NITICaseStudy} />
          <Route path="/blog/case-study-how-a-saudi-construction-firm-improved-project-visibility-by-migrating-from-sap-to-odoo" component={GCCCaseStudy} />
          <Route path="/blog/odoo-hosting-options-explained-on-premise-vs-cloud-vs-odoo-sh" component={OdooHostingBlogPost} />
          <Route path="/ar/blog/odoo-hosting-options-explained-on-premise-vs-cloud-vs-odoo-sh" component={OdooHostingBlogPost} />
          <Route path="/blog/odoo-implementation-methodology-agile-vs-traditional-erp-approaches" component={OdooMethodologyBlogPost} />
          <Route path="/ar/blog/odoo-implementation-methodology-agile-vs-traditional-erp-approaches" component={OdooMethodologyBlogPost} />
          <Route path="/blog/what-is-odoo-amc-support-maintenance-and-sla-explained" component={OdooAMCBlogPost} />
          <Route path="/privacy-policy-tms-drivers-app" component={TMSPrivacyPolicyPage} />
          <Route path="/ar/privacy-policy-tms-drivers-app" component={TMSPrivacyPolicyPage} />
          <Route path="/investor-document" component={InvestorDocument} />
          <Route path="/ar/investor-document" component={InvestorDocument} />
          <Route path="/ar/blog/what-is-odoo-amc-support-maintenance-and-sla-explained" component={OdooAMCBlogPost} />
          <Route path="/blog/odoo-support-services-explained-what-to-expect-after-go-live" component={OdooSupportBlogPost} />
          <Route path="/ar/blog/odoo-support-services-explained-what-to-expect-after-go-live" component={OdooSupportBlogPost} />
          <Route path="/blog/odoo-security-best-practices-for-enterprise-and-sme-users" component={OdooSecurityBlogPost} />
          <Route path="/ar/blog/odoo-security-best-practices-for-enterprise-and-sme-users" component={OdooSecurityBlogPost} />
          <Route path="/blog/odoo-upgrade-guide-when-why-and-how-to-upgrade-safely" component={OdooUpgradeBlogPost} />
          <Route path="/ar/blog/odoo-upgrade-guide-when-why-and-how-to-upgrade-safely" component={OdooUpgradeBlogPost} />
          <Route path="/blog/why-odoo-testing-matters-before-go-live" component={OdooTestingBlogPost} />
          <Route path="/ar/blog/why-odoo-testing-matters-before-go-live" component={OdooTestingBlogPost} />
          <Route path="/blog/how-to-improve-odoo-performance-for-large-databases" component={OdooPerformanceBlogPost} />
          <Route path="/ar/blog/how-to-improve-odoo-performance-for-large-databases" component={OdooPerformanceBlogPost} />
          <Route path="/blog/why-odoo-projects-fail-without-a-functional-consultant-in-saudi-arabia" component={WhyOdooProjectsFail} />
          <Route path="/blog/odoo-technical-vs-functional-consultant-who-do-saudi-businesses-really-need" component={OdooTechVsFunc} />
          <Route path="/blog/top-odoo-implementation-challenges-in-saudi-arabia-and-how-to-solve-them" component={OdooImplementationChallenges} />
          <Route path="/blog/odoo-customization-when-standard-odoo-is-not-enough-for-saudi-businesses" component={OdooCustomizationBlog} />
          <Route path="/blog/odoo-api-integration-explained-connecting-odoo-with-other-systems" component={OdooAPIIntegrationBlogPost} />
          <Route path="/blog/erp-to-odoo-migration-step-by-step-guide-saudi-companies" component={ErpToOdooMigrationBlogPost} />
          {/* Security: Block dangerous admin routes */}
          <Route path="/database" component={() => <NotFound />} />
          <Route path="/schema-validation" component={() => <NotFound />} />
          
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
          <Route path="/ar/custom-web-apps" component={CustomWebApps} />
          <Route path="/ar/custom-web-apps/workplace-safety" component={SafetyComplianceSystem} />
          <Route path="/ar/custom-web-apps/transportation-management" component={TransportationManagementSystem} />
          <Route path="/ar/custom-web-apps/whatsapp-ticket-system" component={WhatsAppTicketSystem} />
          <Route path="/ar/custom-web-apps/enterprise-service-desk" component={EnterpriseServiceDesk} />
          <Route path="/ar/custom-web-apps/calibration-certificate-system" component={CalibrationCertificateSystem} />
          <Route path="/ar/custom-web-apps/rig-management-system" component={RigManagementSystem} />
          <Route path="/ar/custom-web-apps/freight-forwarding" component={FreightForwardingSystem} />
          <Route path="/ar/ai-solutions" component={AISolutions} />
          <Route path="/ar/ai-solutions/ai-voice-agent" component={AIVoiceAgent} />
          <Route path="/ar/ai-solutions/chatbot" component={AIChatbot} />
          <Route path="/ar/ai-solutions/ai-automations" component={AIAutomations} />
          <Route path="/ar/ai-solutions/email-parser" component={EmailParser} />
          <Route path="/ar/ai-solutions/voice-to-text" component={VoiceToText} />
          <Route path="/ar/ai-solutions/doc-ai" component={DocAI} />
          <Route path="/ar/ai-solutions/text-extract" component={TextExtract} />
          <Route path="/ar/ai-solutions/safety-ai" component={SafetyAI} />
          
          {/* Arabic Landing Pages Routes */}
          <Route path="/ar/odoo-saudi-arabia" component={GoogleAdsLanding} />
          <Route path="/ar/ads/odoo-dammam" component={() => { 
            window.location.replace('/ar/odoo-saudi-arabia'); 
            return null; 
          }} />
          <Route path="/ar/ads/odoo-saudi-arabia" component={() => { 
            window.location.replace('/ar/odoo-saudi-arabia'); 
            return null; 
          }} />
          
          
          {/* Arabic Industries Routes */}
          <Route path="/ar/industries" component={Industries} />
          <Route path="/ar/industries/odoo-manufacturing" component={ManufacturingIndustry} />
          <Route path="/ar/industries/odoo-hrms" component={HrmsIndustry} />
          <Route path="/ar/industries/rental" component={RentalIndustry} />
          <Route path="/ar/industries/general-trading" component={GeneralTradingIndustry} />
          <Route path="/ar/industries/contracting" component={ContractingIndustry} />
          <Route path="/ar/industries/odoo-manufacturing-ksa" component={OdooManufacturingKSA} />
          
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
          <Route path="/ar/blog/odoo-implementation-costs" component={ImplementationCostsBlogPost} />
          <Route path="/ar/blog/erp-implementation-approaches" component={ImplementationApproachesBlogPost} />
          <Route path="/ar/blog/odoo-vs-erpnext-comparison" component={OdooVsErpnextBlogPost} />
          <Route path="/ar/blog/odoo-vs-sap-2025" component={OdooVsSapBlogPost} />
          <Route path="/ar/blog/odoo-vs-oracle-2025" component={OdooVsOracleBlogPost} />
          <Route path="/ar/blog/odoo-project-example-guide" component={OdooProjectGuideBlogPost} />
          <Route path="/ar/blog/odoo-project-guide" component={OdooProjectGuideBlogPost} />
          <Route path="/ar/blog/odoo-manufacturing-complete-guide" component={OdooManufacturingBlogPost} />
          <Route path="/ar/blog/choosing-odoo-partner-saudi-arabia" component={OdooPartnerBlogPost} />
          <Route path="/ar/blog/odoo-implementation-services-saudi-arabia" component={OdooImplementationServicesBlogPost} />
          <Route path="/ar/blog/odoo-rental-management-complete-guide" component={OdooRentalManagementBlogPost} />
          <Route path="/ar/blog/odoo-general-trading-complete-guide" component={OdooGeneralTradingBlogPost} />
          <Route path="/ar/blog/odoo-contracting-complete-guide" component={OdooContractingBlogPost} />
          <Route path="/ar/blog/odoo-integrations-accurates" component={OdooIntegrationsBlogPost} />
          <Route path="/ar/blog/odoo-fleet-complete-guide" component={OdooFleetBlogPost} />
          <Route path="/ar/blog/odoo-construction-complete-guide" component={OdooConstructionBlogPost} />
          <Route path="/ar/blog/odoo-accounting-complete-guide" component={OdooAccountingBlogPost} />
          <Route path="/ar/blog/odoo-sales-complete-guide" component={OdooSalesBlogPost} />
          <Route path="/ar/blog/odoo-crm-complete-guide" component={OdooCrmBlogPost} />
          <Route path="/ar/blog/odoo-plm-complete-guide" component={OdooPlmBlogPost} />
          <Route path="/ar/blog/14-real-world-odoo-integrations" component={OdooIntegrationsBlogPost} />
          <Route path="/ar/blog/benefits-odoo-implementation-saudi-arabia" component={BenefitsOfOdooBlogPost} />
          <Route path="/ar/blog/odoo-implementation-guide" component={BlogPost} />
          <Route path="/ar/blog/zatca-compliance-odoo" component={ZatcaBlogPost} />
          <Route path="/ar/blog/zatca-e-invoicing-fatoorah-guide-2025" component={ZatcaEInvoicingBlogPost} />
          <Route path="/ar/blog/custom-web-app-development-saudi-arabia" component={CustomWebAppBlogPost} />
          <Route path="/ar/blog/saudi-companies-migrating-sap-oracle-to-odoo" component={SAPOracleToOdooBlogPost} />
          <Route path="/ar/blog/7-custom-web-applications-transforming-saudi-businesses" component={CustomWebAppsBlogPost} />
          <Route path="/ar/blog/odoo-implementation-driving-digital-transformation" component={OdooImplementationDrivingTransformationBlogPost} />
          <Route path="/ar/blog/odoo-customization-services-saudi-arabia" component={OdooCustomizationBlogPost} />
          <Route path="/ar/blog/how-ai-is-transforming-site-safety" component={AISiteSafetyBlogPost} />
          <Route path="/ar/blog/odoo-api-integration-explained-connecting-odoo-with-other-systems" component={OdooAPIIntegrationBlogPost} />
          <Route path="/ar/blog/erp-to-odoo-migration-step-by-step-guide-saudi-companies" component={ErpToOdooMigrationBlogPost} />
          <Route path="/ar/blog/odoo-customization-when-standard-odoo-is-not-enough-for-saudi-businesses" component={OdooCustomizationBlog} />
          <Route path="/ar/blog/finding-the-right-odoo-erp-partner-in-saudi-arabia--key-factors-for-success" component={FindingRightOdooPartnerBlogPost} />
          <Route path="/ar/blog/top-5-myths-about-odoo-erp-services-in-saudi-arabia-debunked" component={OdooMythsDebunkedBlogPost} />
          <Route path="/ar/blog/why-odoo-partners-in-ksa-outperform-generic-erp-vendors" component={WhyOdooPartnersOutperformBlogPost} />
          <Route path="/ar/blog/why-transportation-management-systems-are-crucial-for-saudi-logistics-in-2025" component={TransportationManagementBlogPost} />
          <Route path="/ar/blog/real-conversations-real-help-why-whatsapp-ticketing-just-makes-sense" component={WhatsAppTicketingBlogPost} />
          <Route path="/ar/blog/why-your-company-needs-workplace-safety-reporting-software" component={WorkplaceSafetyBlogPost} />
          <Route path="/ar/blog/service-desk-management-system-for-enterprises-meaning-levels-features-and-real-use-cases" component={ServiceDeskManagementSystemBlogPost} />
          <Route path="/ar/blog/calibration-certificate-management-system-how-enterprises-track-store-and-stay-audit-ready" component={CalibrationCertificateManagementBlogPost} />
          <Route path="/ar/blog/rig-management-system-for-oil-and-gas-operations-features-benefits-and-real-use-cases" component={RigManagementSystemBlogPost} />
          <Route path="/ar/blog/freight-forwarding-system-how-logistics-companies-gain-control-visibility-and-efficiency" component={FreightForwardingSystemBlogPost} />
          <Route path="/ar/blog/how-erp-systems-drive-digital-transformation-for-modern-businesses" component={ERPSystemsDrivingDigitalTransformationBlogPost} />
          <Route path="/ar/blog/5-things-you-need-to-know-before-using-an-erp-system" component={FiveThingsERP} />
          <Route path="/ar/blog/erp-implementation-challenges-and-how-to-solve-them" component={ERPImplementationChallenges} />
          <Route path="/ar/blog/latest-erp-software-features-that-improve-business-automation" component={LatestERPFeatures} />
          <Route path="/ar/blog/case-study-how-niti-reduced-erp-costs-by-90-percent-by-migrating-from-oracle-to-odoo" component={NITICaseStudy} />
          <Route path="/ar/blog/case-study-how-a-saudi-construction-firm-improved-project-visibility-by-migrating-from-sap-to-odoo" component={GCCCaseStudy} />
          <Route path="/ar/blog/why-odoo-projects-fail-without-a-functional-consultant-in-saudi-arabia" component={WhyOdooProjectsFail} />
          <Route path="/ar/blog/odoo-technical-vs-functional-consultant-who-do-saudi-businesses-really-need" component={OdooTechVsFunc} />
          <Route path="/ar/blog/top-odoo-implementation-challenges-in-saudi-arabia-and-how-to-solve-them" component={OdooImplementationChallenges} />
          <Route path="/ar/blog/odoo-customization-when-standard-odoo-is-not-enough-for-saudi-businesses" component={OdooCustomization} />
          <Route component={NotFound} />
        </Switch>
        </Suspense>
      </div>
      <Footer />
      <WhatsAppFloat />
      {/* <LiveChat /> */}
      <ActivityPopup />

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
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <LanguageProvider>
            <TooltipProvider>
              <CriticalCSS />
              <Toaster />
              <Router />
            </TooltipProvider>
          </LanguageProvider>
        </AuthProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import BlobShape from "@/assets/svg/BlobShape";
import { CalendarIcon, Clock, ArrowRight, Layers } from "lucide-react";
import { Link } from "wouter";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";

// Type definitions for blog posts
interface BlogPost {
  id: string;
  title: string;
  titleAr?: string;
  excerpt: string;
  excerptAr?: string;
  date: string;
  readTime: string;
  readTimeAr?: string;
  category: string;
  categoryAr?: string;
  thumbnail?: React.ReactNode;
}

// Sample blog posts structure - in production this would come from an API
// Import the blog thumbnail at the top of the file
import BlogThumbnail from "@/assets/svg/BlogThumbnail";
import ImplementationServicesBlogThumbnail from "@/assets/svg/ImplementationServicesBlogThumbnail";
import BenefitsBlogThumbnail from "@/assets/svg/BenefitsBlogThumbnail";

import PartnerBlogThumbnail from "@/assets/svg/PartnerBlogThumbnail";
import ImplementationStepsBlogThumbnail from "@/assets/svg/ImplementationStepsBlogThumbnail";
import inventoryValuationThumbnailPath from "@assets/Inventory Valuation in Odoo 14 Understanding Your Stock Value Thumb_1751451857930.png";
import implementationGuideThumb from "@assets/Complete Guide to Successful Odoo ERP Implementation in Saudi Arabia thumb_1751454059041.png";
import choosingPartnerThumb from "@assets/Choosing the Right Odoo Partner in Saudi Arabia Thumb_1751452286351.png";
import implementationCostsThumbnailImg from "@assets/Comprehensive Breakdown of Odoo ERP Implementation Costs_1751450938529.png";
import ImplementationApproachesBlogThumbnail from "@/assets/svg/ImplementationApproachesBlogThumbnail";
import OdooVsErpnextBlogThumbnail from "@/assets/svg/OdooVsErpnextBlogThumbnail";
import projectGuideThumbnailPath from "@assets/Odoo Project Example  A Step-by-Step Guide with Odoo 17_1750936730429.png";
import erpnextComparisonImagePath from "@assets/Odoo vs ERPNext Which ERP Solution is Right for Your Business blog_1750936315423.png";
import erpImplementationThumbnailPath from "@assets/ERP Implementation Approaches Choosing the Best Strategy for Your Business blog_1750937205311.png";
import odooImplementationServicesThumbnailPath from "@assets/Odoo ERP Implementation Services in Saudi Arabia Streamlining Your Business Thumb_1751452932665.png";
import odooManufacturingThumbnailPath from "@assets/5_1757878563700.png";
import odooHrmsThumbnailPath from "@assets/6_1757878716121.png";
import rentalManagementThumbnailPath from "@assets/7_1757879039107.png";
import generalTradingThumbnailPath from "@assets/8_1757879520964.png";
import contractingThumbnailPath from "@assets/9_1757879782316.png";
import odooIntegrationsThumbnailPath from "@assets/14 Real-World Odoo Integrations That Make Business Smoother Thumbnail_1758490519342.png";
import odoo19ThumbnailPath from "@assets/Odoo 19 is Here What Businesses in Saudi Arabia Should Know Thumbnail_1758628494863.png";
import crmLeadsAnalysisThumbnailPath from "@assets/13_1759085403733.png";
import fleetVehiclesOverviewThumbnailPath from "@assets/14_1759085547671.png";
import plmThumbnailPath from "@assets/12_1759083630085.png";
import constructionThumbnailPath from "@assets/Complete Guide to Successful Odoo ERP Implementation in Saudi Arabia thumb_1760297996829.png";
import accountingThumbnailPath from "@assets/Simplify Your Business Finances with Odoo Accounting and Finance_1760298449557.png";
import salesThumbnailPath from "@assets/Improve Your Sales Operations in Saudi Arabia with Odoo Sales - 1_1760299238657.png";
import zatcaThumbnailPath from "@assets/ZATCA E-Invoicing (FATOORAH) Guide 2025 for Saudi Arabia Thumbnail_1761510035139.png";
import odooVsSapThumbnailPath from "@assets/Odoo vs SAP – Which ERP Makes Sense for Saudi Businesses in 2025 Thumbnail_1761511712797.png";
import odooVsOracleThumbnailPath from "@assets/Odoo vs Oracle – Finding the Right ERP Balance for Saudi Enterprises Banner_1761512444476.png";
import customWebAppThumbnailPath from "@assets/How Custom Web Application Development Solves Key Challenges for Saudi Businesses_1762730251623.png";
import sapOracleToOdooThumbnailPath from "@assets/Why Saudi Companies Are Replacing SAP and Oracle with the Odoo ERP System Thumbnail_1762730631744.png";
import customWebAppsThumbnailPath from "@assets/7 Custom Web Applications Transforming Saudi Businesses Thumbnail_1762732208290.png";
import odooImplementationDrivingTransformationThumbnailPath from "@assets/Odoo Implementation Services in Saudi Arabia – Driving Digital Transformation Thumbnail_1763243173494.png";
import odooCustomizationThumbnailPath from "@assets/Odoo Customization Services in Saudi Arabia – Tailoring ERP to Your Business Needs Thumbnail_1763374353020.png";
import aiSiteSafetyThumbnailPath from "@assets/How AI Is Transforming Site-Safety A New Era of Proactive Protection Thumbnails_1763927648289.png";
import odoERPSystemThumbnailPath from "@assets/What is the Odoo ERP System How Saudi Businesses Gain a Competitive Edge Thumbnail_1764100331646.png";
import findingRightPartnerThumbnailPath from "@assets/Finding the Right Odoo ERP Partner in Saudi Arabia Key Factors for Success Thumbnail_1764530272323.png";
import odoooMythsThumbnailPath from "@assets/Top 5 Myths About Odoo ERP Services in Saudi Arabia (Debunked) Thumbnail_1764530694927.png";
import whyOdooPartnersThumbnailPath from "@assets/Why Odoo Partners in KSA Outperform Generic ERP Vendors Thumbnail_1764531883061.png";
import transportationManagementThumbnailPath from "@assets/Why_Transportation_Management_Systems_Are_Crucial_For_Saudi_Lo_1764767195631.png";
import whatsAppTicketingThumbnailPath from "@assets/Accurates_Thumbnails_1765005491908.png";
import workplaceSafetyThumbnailPath from "@assets/Why_Your_Company_Needs_Workplace_Safety_Reporting_Software_Thu_1765132714560.png";
import serviceDeskThumbnailPath from "@assets/Service_Desk_Management_System_for_Enterprises_Meaning,_Levels_1765730307427.png";
import calibrationCertificateThumbnailPath from "@assets/Calibration_Certificate_Management_System_How_Enterprises_Trac_1765737209032.png";
import rigManagementThumbnailPath from "@assets/Rig_Management_System_for_Oil_and_Gas_Operations_Features,_Ben_1765737938077.png";
import freightForwardingThumbnailPath from "@assets/Freight_Forwarding_System_How_Logistics_Companies_Gain_Control_1765738209920.png";
import erpSystemsThumbnailPath from "../assets/How_ERP_Systems_Drive_Digital_Transformation_1766344931428.png";
import fiveThingsERPThumbnailPath from "../assets/5_Things_ERP_System_Banner_1766346028971.png";
import erpChallengesThumbnailPath from "../assets/ERP_Implementation_Challenges_Banner_1766346553660.png";
import latestERPFeaturesThumbnailPath from "../assets/Latest_ERP_Features_Banner_1766346894289.png";
import nitiCaseStudyThumbnailPath from "../assets/NITI_Case_Study_Banner_1766347969058.png";
import gccCaseStudyThumbnailPath from "../assets/GCC_Case_Study_Banner_1766348564768.png";
import whyOdooFailThumbnailPath from "../assets/Odoo_Functional_Consultant_Banner.png";
import odooTechVsFuncThumbnailPath from "../assets/Odoo_Tech_vs_Func_Banner.png";
import odooChallengesThumbnailPath from "../assets/Odoo_Challenges_Banner.png";
import odooCustomizationThumbnailImg from "../assets/Odoo_Customization_Banner.png";
import odooAPIIntegrationThumbnailPath from "../assets/Odoo_API_Integration_Banner.png";
import erpToOdooMigrationThumbnailPath from "../assets/ERP_to_Odoo_Migration_Banner.png";

import odooPerformanceThumbnailPath from "../assets/Odoo_Performance_Thumbnail.png";
import odooTestingThumbnailPath from "../assets/Odoo_Testing_Thumbnail.png";
import odooUpgradeThumbnailPath from "../assets/Odoo_Upgrade_Thumbnail.png";
import odooSecurityThumbnailPath from "../assets/Odoo_Security_Thumbnail.png";
import odooSupportThumbnailPath from "../assets/Odoo_Support_Thumbnail.png";
import odooAMCThumbnailPath from "../assets/Odoo_AMC_Thumbnail.png";
import odooMethodologyThumbnailPath from "../assets/Odoo_Methodology_Thumbnail.png";
import odooHostingThumbnailPath from "../assets/Odoo_Hosting_Thumbnail.png";

const BLOG_POSTS: BlogPost[] = [
  {
    id: "odoo-hosting-options-explained-on-premise-vs-cloud-vs-odoo-sh",
    title: "Odoo Hosting Options Explained: On-Premise vs Cloud vs Odoo.sh",
    titleAr: "شرح خيارات استضافة أودو: مقارنة بين الاستضافة المحلية والسحابية و Odoo.sh",
    excerpt: "Choose the right hosting environment for your Odoo ERP. Compare the features, control, and maintenance requirements of Online, On-Premise, and Odoo.sh.",
    excerptAr: "اختر بيئة الاستضافة المناسبة لنظام Odoo ERP الخاص بك. قارن بين الميزات والتحكم ومتطلبات الصيانة لكل من Online و On-Premise و Odoo.sh.",
    date: "2026-01-13",
    readTime: "15 min read",
    readTimeAr: "15 دقيقة قراءة",
    category: "Technical",
    categoryAr: "تقني",
    thumbnail: <img src={odooHostingThumbnailPath} alt="Odoo Hosting Options" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-implementation-methodology-agile-vs-traditional-erp-approaches",
    title: "Odoo Implementation Methodology: Agile vs Traditional ERP Approaches",
    titleAr: "منهجية تنفيذ أودو: المقارنة بين منهجية أجايل ومنهجيات ERP التقليدية",
    excerpt: "Discover the pros and cons of Waterfall and Agile methodologies for your Odoo implementation and learn why a hybrid model might be the secret to success.",
    excerptAr: "اكتشف إيجابيات وسلبيات منهجيات Waterfall و Agile لتنفيذ Odoo الخاص بك وتعرف على سبب كون النموذج الهجين هو سر النجاح.",
    date: "2026-01-13",
    readTime: "12 min read",
    readTimeAr: "12 دقيقة قراءة",
    category: "Implementation",
    categoryAr: "التنفيذ",
    thumbnail: <img src={odooMethodologyThumbnailPath} alt="Odoo Implementation Methodology" className="w-full h-full object-cover" />
  },
  {
    id: "what-is-odoo-amc-support-maintenance-and-sla-explained",
    title: "What Is Odoo AMC? Support, Maintenance & SLA Explained",
    titleAr: "ما هو Odoo AMC؟ شرح الدعم والصيانة واتفاقية مستوى الخدمة",
    excerpt: "Understand the value of an Annual Maintenance Contract for Odoo and how it protects your ERP investment through dedicated support and guaranteed response times.",
    excerptAr: "تعرف على قيمة عقد الصيانة السنوي لـ Odoo وكيف يحمي استثمارك في نظام ERP من خلال الدعم المخصص وأوقات الاستجابة المضمونة.",
    date: "2026-01-13",
    readTime: "8 min read",
    readTimeAr: "8 دقائق قراءة",
    category: "Support",
    categoryAr: "دعم",
    thumbnail: <img src={odooAMCThumbnailPath} alt="Odoo AMC Explained" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-support-services-explained-what-to-expect-after-go-live",
    title: "Odoo Support Services Explained: What to Expect After Go-Live",
    titleAr: "شرح خدمات دعم Odoo: ماذا تتوقع بعد الانطلاق المباشر",
    excerpt: "Go-live is just the beginning. Discover the essential support services that ensure long-term stability and growth for your Odoo system.",
    excerptAr: "الانطلاق المباشر هو مجرد البداية. اكتشف خدمات الدعم الأساسية التي تضمن الاستقرار والنمو على المدى الطويل لنظام Odoo الخاص بك.",
    date: "2026-01-13",
    readTime: "10 min read",
    readTimeAr: "10 دقائق قراءة",
    category: "Support",
    categoryAr: "دعم",
    thumbnail: <img src={odooSupportThumbnailPath} alt="Odoo Support Services" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-security-best-practices-for-enterprise-and-sme-users",
    title: "Odoo Security Best Practices for Enterprise & SME Users",
    titleAr: "أفضل ممارسات أمان Odoo لمستخدمي الشركات والمؤسسات الصغيرة والمتوسطة",
    excerpt: "Protect your sensitive business data with our comprehensive guide to Odoo security, from 2FA to advanced access controls.",
    excerptAr: "احمِ بيانات عملك الحساسة من خلال دليلنا الشامل لأمان Odoo، من المصادقة الثنائية إلى ضوابط الوصول المتقدمة.",
    date: "2026-01-13",
    readTime: "12 min read",
    readTimeAr: "12 دقيقة قراءة",
    category: "Security",
    categoryAr: "أمن",
    thumbnail: <img src={odooSecurityThumbnailPath} alt="Odoo Security Best Practices" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-upgrade-guide-when-why-and-how-to-upgrade-safely",
    title: "Odoo Upgrade Guide: When, Why & How to Upgrade Safely",
    titleAr: "دليل ترقية Odoo: متى ولماذا وكيف يتم الترقية بأمان",
    excerpt: "Learn why regular upgrades are critical for Odoo and follow our structured roadmap for a safe, zero-data-loss transition.",
    excerptAr: "تعرف على سبب أهمية الترقيات المنتظمة لـ Odoo واتبع خارطة الطريق المنظمة الخاصة بنا من أجل انتقال آمن وبدون فقدان للبيانات.",
    date: "2026-01-13",
    readTime: "15 min read",
    readTimeAr: "15 دقيقة قراءة",
    category: "Maintenance",
    categoryAr: "صيانة",
    thumbnail: <img src={odooUpgradeThumbnailPath} alt="Odoo Upgrade Guide" className="w-full h-full object-cover" />
  },
  {
    id: "why-odoo-testing-matters-before-go-live",
    title: "Why Odoo Testing Matters Before Go-Live (And How to Do It Right)",
    titleAr: "لماذا يعد اختبار Odoo أمراً بالغ الأهمية قبل الانطلاق (وكيف تفعله بشكل صحيح)",
    excerpt: "Learn why thorough testing is the backbone of a successful Odoo implementation and how to execute a structured test plan.",
    excerptAr: "تعرف على سبب كون الاختبار الشامل هو العمود الفقري لتنفيذ Odoo الناجح وكيفية تنفيذ خطة اختبار منظمة.",
    date: "2026-01-10",
    readTime: "12 min read",
    readTimeAr: "12 دقيقة قراءة",
    category: "Implementation",
    categoryAr: "التنفيذ",
    thumbnail: <img src={odooTestingThumbnailPath} alt="Odoo Testing Before Go-Live" className="w-full h-full object-cover" />
  },
  {
    id: "how-to-improve-odoo-performance-for-large-databases",
    title: "How to Improve Odoo Performance for Large Databases",
    titleAr: "كيفية تحسين أداء Odoo لقواعد البيانات الضخمة",
    excerpt: "Learn the essential strategies for keeping Odoo responsive as your data grows, from database indexing to worker tuning.",
    excerptAr: "تعرف على الاستراتيجيات الأساسية للحفاظ على استجابة Odoo مع نمو بياناتك، من فهرسة قاعدة البيانات إلى ضبط العمال.",
    date: "2026-01-10",
    readTime: "10 min read",
    readTimeAr: "10 دقائق قراءة",
    category: "Technical",
    categoryAr: "تقني",
    thumbnail: <img src={odooPerformanceThumbnailPath} alt="Odoo Performance Optimization" className="w-full h-full object-cover" />
  },
  {
    id: "erp-to-odoo-migration-step-by-step-guide-saudi-companies",
    title: "ERP to Odoo Migration: A Step by Step Guide for Saudi Companies",
    titleAr: "الهجرة من ERP إلى Odoo: دليل خطوة بخطوة للشركات السعودية",
    excerpt: "Learn how Saudi companies should approach ERP to Odoo migration in a structured and realistic way to ensure business transformation success.",
    excerptAr: "تعرف على كيفية تعامل الشركات السعودية مع الهجرة من ERP إلى Odoo بطريقة منظمة وواقعية لضمان نجاح تحول الأعمال.",
    date: "2026-01-03",
    readTime: "15 min read",
    readTimeAr: "15 دقيقة قراءة",
    category: "Migration",
    categoryAr: "الهجرة",
    thumbnail: <img src={erpToOdooMigrationThumbnailPath} alt="ERP to Odoo Migration Guide" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-api-integration-explained-connecting-odoo-with-other-systems",
    title: "Odoo API Integration Explained: Connecting Odoo with Other Systems",
    titleAr: "شرح تكامل Odoo API: ربط Odoo مع الأنظمة الأخرى",
    excerpt: "Learn what Odoo API integration is, why Saudi businesses need it, common integration scenarios, and how to approach it the right way.",
    excerptAr: "تعرف على ماهية تكامل Odoo API، ولماذا تحتاجه الشركات السعودية، وسيناريوهات التكامل الشائعة، وكيفية التعامل معه بالطريقة الصحيحة.",
    date: "2026-01-03",
    readTime: "12 min read",
    readTimeAr: "12 دقيقة قراءة",
    category: "Integration",
    categoryAr: "التكامل",
    thumbnail: <img src={odooAPIIntegrationThumbnailPath} alt="Odoo API Integration Explained" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-customization-when-standard-odoo-is-not-enough-for-saudi-businesses",
    title: "Odoo Customization: When Standard Odoo Is Not Enough for Saudi Businesses",
    titleAr: "تخصيص Odoo: عندما لا يكون Odoo القياسي كافياً للشركات السعودية",
    excerpt: "Learn when Odoo customization makes sense, how to avoid technical debt, and best practices for Saudi companies facing complex requirements.",
    excerptAr: "تعرف على متى يكون تخصيص Odoo منطقياً، وكيفية تجنب الديون التقنية، وأفضل الممارسات للشركات السعودية التي تواجه متطلبات معقدة.",
    date: "2025-12-21",
    readTime: "15 min read",
    readTimeAr: "15 دقيقة قراءة",
    category: "Development",
    categoryAr: "التطوير",
    thumbnail: <img src={odooCustomizationThumbnailImg} alt="Odoo Customization" className="w-full h-full object-cover" />
  },
  {
    id: "top-odoo-implementation-challenges-in-saudi-arabia-and-how-to-solve-them",
    title: "Top Odoo Implementation Challenges in Saudi Arabia and How to Solve Them",
    titleAr: "أبرز تحديات تطبيق Odoo في السعودية وكيفية حلها",
    excerpt: "Discover the most common challenges Saudi companies face when implementing Odoo and how to address them realistically for long-term success.",
    excerptAr: "اكتشف التحديات الأكثر شيوعاً التي تواجه الشركات السعودية عند تطبيق Odoo وكيفية معالجتها لضمان نجاح واستقرار النظام على المدى الطويل.",
    date: "2025-12-21",
    readTime: "12 min read",
    readTimeAr: "12 دقيقة قراءة",
    category: "Implementation",
    categoryAr: "تطبيق النظام",
    thumbnail: <img src={odooChallengesThumbnailPath} alt="Top Odoo Implementation Challenges" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-technical-vs-functional-consultant-who-do-saudi-businesses-really-need",
    title: "Odoo Technical vs Functional Consultant: Who Do Saudi Businesses Really Need?",
    titleAr: "مستشار Odoo التقني مقابل الوظيفي: من الذي تحتاجه الشركات السعودية حقاً؟",
    excerpt: "Understand the critical differences between Odoo technical and functional consultants and how to build the right team for your Saudi implementation.",
    excerptAr: "تعرف على الفروق الجوهرية بين المستشارين التقنيين والوظيفيين في Odoo وكيفية بناء الفريق المناسب لتطبيق نظامك في السعودية.",
    date: "2025-12-21",
    readTime: "10 min read",
    readTimeAr: "10 دقائق قراءة",
    category: "Role Comparison",
    categoryAr: "مقارنة الأدوار",
    thumbnail: <img src={odooTechVsFuncThumbnailPath} alt="Odoo Technical vs Functional Consultant" className="w-full h-full object-cover" />
  },
  {
    id: "why-odoo-projects-fail-without-a-functional-consultant-in-saudi-arabia",
    title: "Why Odoo Projects Fail Without a Functional Consultant in Saudi Arabia",
    titleAr: "لماذا تفشل مشاريع Odoo بدون استشاري وظيفي في المملكة العربية السعودية",
    excerpt: "Discover why Odoo implementations in Saudi Arabia often fail without proper functional guidance and how the right consultant ensures ROI and compliance.",
    excerptAr: "اكتشف لماذا تفشل تطبيقات Odoo في السعودية غالباً بدون توجيه وظيفي مناسب وكيف يضمن الاستشاري الصحيح العائد على الاستثمار والامتثال.",
    date: "2025-12-21",
    readTime: "10 min read",
    readTimeAr: "10 دقائق قراءة",
    category: "Strategic Guide",
    categoryAr: "دليل استراتيجي",
    thumbnail: <img src={whyOdooFailThumbnailPath} alt="Why Odoo Projects Fail Without a Functional Consultant" className="w-full h-full object-cover" />
  },
  {
    id: "case-study-how-a-saudi-construction-firm-improved-project-visibility-by-migrating-from-sap-to-odoo",
    title: "Case Study: How a Saudi Construction Firm Improved Project Visibility by Migrating from SAP to Odoo",
    titleAr: "دراسة حالة: كيف حسنت شركة بناء سعودية رؤية المشاريع بالهجرة من SAP إلى Odoo",
    excerpt: "Discover how Gulf Consolidated Contractors improved project visibility, user adoption, and reporting by migrating from SAP Business One to Odoo with Accurates.",
    excerptAr: "اكتشف كيف حسنت GCC رؤية المشاريع والتبني والإبلاغ بالهجرة من SAP إلى Odoo مع Accurates.",
    date: "2025-12-21",
    readTime: "8 min read",
    readTimeAr: "8 دقائق قراءة",
    category: "Case Study",
    categoryAr: "دراسة حالة",
    thumbnail: <img src={gccCaseStudyThumbnailPath} alt="Case Study: How a Saudi Construction Firm Improved Project Visibility" className="w-full h-full object-cover" />
  },
  {
    id: "case-study-how-niti-reduced-erp-costs-by-90-percent-by-migrating-from-oracle-to-odoo",
    title: "Case Study: How NITI Reduced ERP Costs by 90% by Migrating from Oracle to Odoo",
    titleAr: "دراسة حالة: كيف قللت NITI تكاليف ERP بنسبة 90% بالهجرة من Oracle إلى Odoo",
    excerpt: "Discover how NITI, a leading industrial training institute in Saudi Arabia, reduced ERP costs from 1M SAR to 100K SAR with a successful Oracle to Odoo migration with Accurates.",
    excerptAr: "اكتشف كيف قللت NITI، معهد التدريب الصناعي الرائد في المملكة العربية السعودية، تكاليف ERP من 1 مليون ريال إلى 100 ألف ريال مع هجرة ناجحة من Oracle إلى Odoo.",
    date: "2025-12-21",
    readTime: "8 min read",
    readTimeAr: "8 دقائق قراءة",
    category: "Case Study",
    categoryAr: "دراسة حالة",
    thumbnail: <img src={nitiCaseStudyThumbnailPath} alt="Case Study: How NITI Reduced ERP Costs by 90%" className="w-full h-full object-cover" />
  },
  {
    id: "latest-erp-software-features-that-improve-business-automation",
    title: "Latest ERP Software Features That Improve Business Automation",
    titleAr: "أحدث ميزات برامج ERP التي تحسن أتمتة الأعمال",
    excerpt: "Discover the latest ERP features including automation, cloud access, advanced analytics, mobile access, and customization. Learn how modern ERP improves efficiency and drives growth.",
    excerptAr: "اكتشف أحدث ميزات ERP بما في ذلك الأتمتة والوصول السحابي والتحليلات المتقدمة والوصول عبر الجوال والتخصيص.",
    date: "2025-12-21",
    readTime: "6 min read",
    readTimeAr: "6 دقائق قراءة",
    category: "ERP System",
    categoryAr: "نظام ERP",
    thumbnail: <img src={latestERPFeaturesThumbnailPath} alt="Latest ERP Software Features That Improve Business Automation" className="w-full h-full object-cover" />
  },
  {
    id: "erp-implementation-challenges-and-how-to-solve-them",
    title: "ERP Implementation Challenges and How to Solve Them",
    titleAr: "تحديات تطبيق ERP وكيفية حلها",
    excerpt: "Navigate the 5 key ERP implementation challenges. Learn proven solutions for unclear requirements, change resistance, data migration, integration issues, and unrealistic timelines.",
    excerptAr: "تنقل عبر 5 تحديات رئيسية لتطبيق ERP. تعرف على الحلول المثبتة للمتطلبات غير الواضحة والمقاومة والترحيل والتكامل والمواعيد.",
    date: "2025-12-21",
    readTime: "7 min read",
    readTimeAr: "7 دقائق قراءة",
    category: "ERP System",
    categoryAr: "نظام ERP",
    thumbnail: <img src={erpChallengesThumbnailPath} alt="ERP Implementation Challenges and How to Solve Them" className="w-full h-full object-cover" />
  },
  {
    id: "5-things-you-need-to-know-before-using-an-erp-system",
    title: "5 Things You Need to Know Before Using an ERP System",
    titleAr: "5 أشياء يجب أن تعرفها قبل استخدام نظام ERP",
    excerpt: "Before investing in ERP, understand these essentials: defining objectives, choosing the right modules, planning customization, preparing data, and training users.",
    excerptAr: "قبل الاستثمار في ERP، افهم هذه الأساسيات: تحديد الأهداف واختيار الوحدات الصحيحة وتخطيط التخصيص وتحضير البيانات وتدريب المستخدمين.",
    date: "2025-12-21",
    readTime: "8 min read",
    readTimeAr: "8 دقائق قراءة",
    category: "ERP System",
    categoryAr: "نظام ERP",
    thumbnail: <img src={fiveThingsERPThumbnailPath} alt="5 Things You Need to Know Before Using an ERP System" className="w-full h-full object-cover" />
  },
  {
    id: "how-erp-systems-drive-digital-transformation-for-modern-businesses",
    title: "How ERP Systems Drive Digital Transformation for Modern Businesses",
    titleAr: "كيف تدفع أنظمة ERP التحول الرقمي للشركات الحديثة",
    excerpt: "Digital transformation is no longer optional. Learn how ERP systems centralize data, automate processes, and drive business growth for Saudi enterprises.",
    excerptAr: "التحول الرقمي لم يعد اختيارياً. تعرف على كيف تدفع أنظمة ERP مركزة البيانات وأتمتة العمليات ونمو الأعمال للمؤسسات السعودية.",
    date: "2025-12-21",
    readTime: "10 min read",
    readTimeAr: "10 دقائق قراءة",
    category: "ERP System",
    categoryAr: "نظام ERP",
    thumbnail: <img src={erpSystemsThumbnailPath} alt="How ERP Systems Drive Digital Transformation for Modern Businesses" className="w-full h-full object-cover" />
  },
  {
    id: "freight-forwarding-system-how-logistics-companies-gain-control-visibility-and-efficiency",
    title: "Freight Forwarding System: How Logistics Companies Gain Control, Visibility and Efficiency",
    titleAr: "نظام الشحن والخدمات اللوجستية: كيف تكتسب شركات الخدمات اللوجستية التحكم والرؤية والكفاءة",
    excerpt: "Manage freight operations digitally. From shipment tracking to compliance and operational visibility.",
    excerptAr: "إدارة عمليات الشحن بشكل رقمي. من تتبع الشحنات إلى الامتثال والرؤية التشغيلية.",
    date: "2025-12-14",
    readTime: "10 min read",
    readTimeAr: "10 دقائق قراءة",
    category: "Logistics",
    categoryAr: "الخدمات اللوجستية",
    thumbnail: <img src={freightForwardingThumbnailPath} alt="Freight Forwarding System for Logistics" className="w-full h-full object-cover" />
  },
  {
    id: "rig-management-system-for-oil-and-gas-operations-features-benefits-and-real-use-cases",
    title: "Rig Management System for Oil and Gas Operations: Features, Benefits and Real Use Cases",
    titleAr: "نظام إدارة الحفارات للنفط والغاز: الميزات والفوائد وحالات الاستخدام الفعلية",
    excerpt: "Manage drilling rigs digitally. From asset tracking to safety compliance and operational visibility.",
    excerptAr: "إدارة الحفارات بشكل رقمي. من تتبع الأصول إلى الامتثال للسلامة والرؤية التشغيلية.",
    date: "2025-12-14",
    readTime: "11 min read",
    readTimeAr: "11 دقيقة قراءة",
    category: "Operations Management",
    categoryAr: "إدارة العمليات",
    thumbnail: <img src={rigManagementThumbnailPath} alt="Rig Management System for Oil and Gas" className="w-full h-full object-cover" />
  },
  {
    id: "calibration-certificate-management-system-how-enterprises-track-store-and-stay-audit-ready",
    title: "Calibration Certificate Management System: How Enterprises Track, Store, and Stay Audit-Ready",
    titleAr: "نظام إدارة شهادات المعايرة: كيف تتابع المؤسسات وتخزن وتبقى جاهزة للتدقيق",
    excerpt: "Manage calibration certificates professionally and securely. From digital tracking to ISO compliance and audit readiness.",
    excerptAr: "إدارة شهادات المعايرة بشكل احترافي وآمن. من التتبع الرقمي إلى الامتثال ISO والجاهزية للتدقيق.",
    date: "2025-12-14",
    readTime: "10 min read",
    readTimeAr: "10 دقائق قراءة",
    category: "Compliance Management",
    categoryAr: "إدارة الامتثال",
    thumbnail: <img src={calibrationCertificateThumbnailPath} alt="Calibration Certificate Management System for Enterprises" className="w-full h-full object-cover" />
  },
  {
    id: "service-desk-management-system-for-enterprises-meaning-levels-features-and-real-use-cases",
    title: "Service Desk Management System for Enterprises: Meaning, Levels, Features and Real Use Cases",
    titleAr: "نظام إدارة مكتب الخدمات للمؤسسات: المعنى والمستويات والميزات وحالات الاستخدام الفعلية",
    excerpt: "Comprehensive guide to enterprise service desk systems. Learn about levels, key features, and how modern organizations use service desk solutions to improve operations.",
    excerptAr: "دليل شامل لأنظمة مكتب الخدمات للمؤسسات. تعرف على المستويات والميزات الأساسية وكيف تستخدمها المنظمات الحديثة.",
    date: "2025-12-14",
    readTime: "12 min read",
    readTimeAr: "12 دقيقة قراءة",
    category: "Service Management",
    categoryAr: "إدارة الخدمات",
    thumbnail: <img src={serviceDeskThumbnailPath} alt="Service Desk Management System for Enterprises" className="w-full h-full object-cover" />
  },
  {
    id: "why-your-company-needs-workplace-safety-reporting-software",
    title: "Why Your Company Needs Workplace Safety Reporting Software",
    titleAr: "لماذا تحتاج شركتك إلى برنامج تقارير سلامة الموقع",
    excerpt: "Transform incident reporting from paper to digital. Reduce accidents, ensure compliance, and build strong safety culture with workplace safety reporting software.",
    excerptAr: "تحويل الإبلاغ عن الحوادث من ورقي إلى رقمي. تقليل الحوادث وضمان الامتثال وبناء ثقافة سلامة قوية.",
    date: "2025-12-07",
    readTime: "10 min read",
    readTimeAr: "10 دقائق قراءة",
    category: "Workplace Safety",
    categoryAr: "سلامة الموقع",
    thumbnail: <img src={workplaceSafetyThumbnailPath} alt="Why Your Company Needs Workplace Safety Reporting Software" className="w-full h-full object-cover" />
  },
  {
    id: "real-conversations-real-help-why-whatsapp-ticketing-just-makes-sense",
    title: "Real Conversations, Real Help: Why WhatsApp Ticketing Just Makes Sense",
    titleAr: "محادثات حقيقية، مساعدة حقيقية: لماذا تطبيق WhatsApp للتذاكر أمر منطقي",
    excerpt: "Transform your customer support with WhatsApp Ticketing. Organize customer conversations into traceable, professional support tickets. The simple way to improve customer service efficiency.",
    excerptAr: "حول محادثات العملاء إلى تذاكر دعم منظمة واحترافية. الطريقة البسيطة لتحسين كفاءة خدمة العملاء باستخدام WhatsApp.",
    date: "2025-12-06",
    readTime: "8 min read",
    readTimeAr: "8 دقائق قراءة",
    category: "Customer Support",
    categoryAr: "دعم العملاء",
    thumbnail: <img src={whatsAppTicketingThumbnailPath} alt="Real Conversations, Real Help: Why WhatsApp Ticketing Just Makes Sense" className="w-full h-full object-cover" />
  },
  {
    id: "why-transportation-management-systems-are-crucial-for-saudi-logistics-in-2025",
    title: "Why Transportation Management Systems Are Crucial For Saudi Logistics in 2025",
    titleAr: "لماذا أنظمة إدارة النقل حاسمة للخدمات اللوجستية السعودية في 2025",
    excerpt: "Discover why custom Transportation Management Systems are crucial for Saudi logistics companies. From route optimization to ZATCA compliance, solutions designed for KSA.",
    excerptAr: "اكتشف لماذا أنظمة إدارة النقل المخصصة حاسمة للشركات اللوجستية السعودية. من إدارة المسارات إلى الامتثال ZATCA، حلول مصممة للملكة.",
    date: "2025-12-03",
    readTime: "10 min read",
    readTimeAr: "10 دقائق قراءة",
    category: "Transportation",
    categoryAr: "النقل واللوجستيات",
    thumbnail: <img src={transportationManagementThumbnailPath} alt="Why Transportation Management Systems Are Crucial For Saudi Logistics in 2025" className="w-full h-full object-cover" />
  },
  {
    id: "why-odoo-partners-in-ksa-outperform-generic-erp-vendors",
    title: "Why Odoo Partners in KSA Outperform Generic ERP Vendors",
    titleAr: "لماذا شركاء Odoo في المملكة العربية السعودية يتفوقون على بائعي ERP العام",
    excerpt: "Discover why Saudi companies choose certified Odoo partners over generic ERP vendors. Learn about local expertise, faster implementation, enhanced support, and guaranteed compliance.",
    excerptAr: "اكتشف السبب وراء اختيار الشركات السعودية لشركاء Odoo المعتمدين على بائعي ERP العام. تعرف على الخبرة المحلية والتطبيق الأسرع والدعم المحسّن والامتثال المضمون.",
    date: "2025-11-30",
    readTime: "9 min read",
    readTimeAr: "9 دقائق قراءة",
    category: "Odoo Partners",
    categoryAr: "شركاء أودو",
    thumbnail: <img src={whyOdooPartnersThumbnailPath} alt="Why Odoo Partners in KSA Outperform Generic ERP Vendors" className="w-full h-full object-cover" />
  },
  {
    id: "top-5-myths-about-odoo-erp-services-in-saudi-arabia-debunked",
    title: "Top 5 Myths About Odoo ERP Services in Saudi Arabia (Debunked)",
    titleAr: "أفضل 5 أساطير حول خدمات Odoo ERP في المملكة العربية السعودية - مفندة",
    excerpt: "Debunk common myths about Odoo ERP in Saudi Arabia. Learn the truth about scalability, compliance, cost-effectiveness, and implementation speed.",
    excerptAr: "فند الأساطير الشائعة حول Odoo ERP في المملكة العربية السعودية. تعرف على الحقيقة حول قابلية التوسع والامتثال والفعالية من حيث التكلفة.",
    date: "2025-11-30",
    readTime: "9 min read",
    readTimeAr: "9 دقائق قراءة",
    category: "ERP Knowledge",
    categoryAr: "معلومات ERP",
    thumbnail: <img src={odoooMythsThumbnailPath} alt="Top 5 Myths About Odoo ERP Services in Saudi Arabia (Debunked)" className="w-full h-full object-cover" />
  },
  {
    id: "finding-the-right-odoo-erp-partner-in-saudi-arabia--key-factors-for-success",
    title: "Finding the Right Odoo ERP Partner in Saudi Arabia: Key Factors for Success",
    titleAr: "اختيار شريك Odoo ERP المناسب في المملكة العربية السعودية: العوامل الرئيسية للنجاح",
    excerpt: "Learn how to evaluate and select the best Odoo ERP partner in KSA for successful implementation, support, and local compliance.",
    excerptAr: "تعرف على كيفية تقييم واختيار أفضل شريك Odoo ERP في المملكة العربية السعودية لنجاح التطبيق والدعم والامتثال المحلي.",
    date: "2025-11-30",
    readTime: "11 min read",
    readTimeAr: "11 دقيقة قراءة",
    category: "Partner Selection",
    categoryAr: "اختيار الشريك",
    thumbnail: <img src={findingRightPartnerThumbnailPath} alt="Finding the Right Odoo ERP Partner in Saudi Arabia: Key Factors for Success" className="w-full h-full object-cover" />
  },
  {
    id: "what-is-the-odoo-erp-system--how-saudi-businesses-gain-a-competitive-edge",
    title: "What is the Odoo ERP System? How Saudi Businesses Gain a Competitive Edge",
    titleAr: "ما هو نظام أودو ERP؟ كيف تحصل الشركات السعودية على أفضلية تنافسية",
    excerpt: "Explore how Odoo ERP helps Saudi companies gain efficiency, reduce costs, and comply with ZATCA. Learn modules, use cases, and localization.",
    excerptAr: "استكشف كيف يساعد نظام أودو ERP الشركات السعودية على تحقيق الكفاءة وتقليل التكاليف والامتثال لـ ZATCA. تعرف على الوحدات وحالات الاستخدام والتوطين.",
    date: "2025-11-25",
    readTime: "10 min read",
    readTimeAr: "10 دقائق قراءة",
    category: "ERP System",
    categoryAr: "نظام ERP",
    thumbnail: <img src={odoERPSystemThumbnailPath} alt="What is the Odoo ERP System? How Saudi Businesses Gain a Competitive Edge" className="w-full h-full object-cover" />
  },
  {
    id: "how-ai-is-transforming-site-safety",
    title: "How AI Is Transforming Site-Safety: A New Era of Proactive Protection",
    titleAr: "كيف يحول الذكاء الاصطناعي سلامة الموقع: عصر جديد من الحماية الاستباقية",
    excerpt: "From reactive incident tracking to intelligent hazard prevention — how AI is redefining workplace safety. Discover core capabilities, business value, and implementation strategies.",
    excerptAr: "من المراقبة التفاعلية إلى الحماية الاستباقية - كيف يعيد الذكاء الاصطناعي تعريف سلامة مكان العمل. إمكانيات أساسية وقيمة تجارية واستراتيجيات تطبيق.",
    date: "2025-11-22",
    readTime: "12 min read",
    readTimeAr: "١٢ دقيقة قراءة",
    category: "Site Safety",
    categoryAr: "سلامة الموقع",
    thumbnail: <img src={aiSiteSafetyThumbnailPath} alt="How AI Is Transforming Site-Safety: A New Era of Proactive Protection" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-customization-services-saudi-arabia",
    title: "Odoo Customization Services in Saudi Arabia – Tailoring ERP to Your Business Needs",
    titleAr: "خدمات تخصيص Odoo في المملكة العربية السعودية - تصميم نظام ERP لاحتياجات عملك",
    excerpt: "Discover how Odoo customization services in Saudi Arabia can transform your ERP system to perfectly fit your unique business processes, local compliance needs, and competitive advantages.",
    excerptAr: "اكتشف كيف يمكن لخدمات تخصيص Odoo في المملكة العربية السعودية تحويل نظام ERP الخاص بك ليتناسب تمامًا مع عملياتك التجارية الفريدة واحتياجات الامتثال المحلية والمزايا التنافسية.",
    date: "2025-11-17",
    readTime: "8 min read",
    readTimeAr: "٨ دقائق قراءة",
    category: "Odoo Customization",
    categoryAr: "تخصيص Odoo",
    thumbnail: <img src={odooCustomizationThumbnailPath} alt="Odoo Customization Services in Saudi Arabia – Tailoring ERP to Your Business Needs" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-implementation-driving-digital-transformation",
    title: "Odoo Implementation Services in Saudi Arabia – Driving Digital Transformation",
    titleAr: "خدمات تنفيذ Odoo في المملكة العربية السعودية - قيادة التحول الرقمي",
    excerpt: "Discover how Odoo ERP implementation services can drive digital transformation for your business in Saudi Arabia. Expert implementation, customization, and support from Accurates.",
    excerptAr: "اكتشف كيف يمكن لخدمات تنفيذ Odoo ERP أن تقود التحول الرقمي لأعمالك في المملكة العربية السعودية. تنفيذ احترافي وتخصيص ودعم من أكيوريتس.",
    date: "2025-11-15",
    readTime: "8 min read",
    readTimeAr: "8 دقائق قراءة",
    category: "ERP Implementation",
    categoryAr: "تنفيذ ERP",
    thumbnail: <img src={odooImplementationDrivingTransformationThumbnailPath} alt="Odoo Implementation Services in Saudi Arabia – Driving Digital Transformation" className="w-full h-full object-cover" />
  },
  {
    id: "7-custom-web-applications-transforming-saudi-businesses",
    title: "7 Custom Web Applications Transforming Saudi Businesses",
    titleAr: "7 تطبيقات ويب مخصصة تحول الشركات السعودية",
    excerpt: "Discover 7 Odoo-integrated custom web applications transforming Saudi business operations. Solutions for safety, transportation, customer support, and logistics designed for KSA.",
    excerptAr: "اكتشف 7 تطبيقات ويب مخصصة متكاملة مع Odoo تحول العمليات التجارية السعودية. حلول للسلامة، النقل، دعم العملاء، والخدمات اللوجستية مصممة للمملكة.",
    date: "2025-11-09",
    readTime: "12 min read",
    readTimeAr: "١٢ دقيقة قراءة",
    category: "Custom Apps",
    categoryAr: "تطبيقات مخصصة",
    thumbnail: <img src={customWebAppsThumbnailPath} alt="7 Custom Web Applications Transforming Saudi Businesses" className="w-full h-full object-cover" />
  },
  {
    id: "saudi-companies-migrating-sap-oracle-to-odoo",
    title: "Why Saudi Companies are Migrating from SAP & Oracle to Odoo ERP System",
    titleAr: "لماذا تنتقل الشركات السعودية من SAP و Oracle إلى نظام Odoo ERP",
    excerpt: "Discover why Saudi companies are leaving legacy SAP & Oracle systems for Odoo ERP. Up to 90% cost savings, faster deployment, and full local compliance with real case studies.",
    excerptAr: "اكتشف لماذا تتخلى الشركات السعودية عن أنظمة SAP و Oracle القديمة لصالح Odoo ERP. وفورات تصل إلى 90٪، نشر أسرع، وامتثال محلي كامل.",
    date: "2025-11-09",
    readTime: "15 min read",
    readTimeAr: "15 دقيقة قراءة",
    category: "ERP Migration",
    categoryAr: "ترحيل ERP",
    thumbnail: <img src={sapOracleToOdooThumbnailPath} alt="Why Saudi Companies are Migrating from SAP & Oracle to Odoo ERP System" className="w-full h-full object-cover" />
  },
  {
    id: "custom-web-app-development-saudi-arabia",
    title: "How Custom Web Application Development Solves Key Challenges for Saudi Businesses",
    titleAr: "كيف يحل تطوير تطبيقات الويب المخصصة التحديات الرئيسية للشركات السعودية",
    excerpt: "A guide to achieving tailored workflows, ZATCA compliance, and true operational efficiency beyond generic software.",
    excerptAr: "دليل لتحقيق سير العمل المخصص، والامتثال لـ ZATCA، والكفاءة التشغيلية الحقيقية بما يتجاوز البرامج العامة.",
    date: "2025-11-09",
    readTime: "12 min read",
    readTimeAr: "12 دقيقة قراءة",
    category: "Custom Development",
    categoryAr: "التطوير المخصص",
    thumbnail: <img src={customWebAppThumbnailPath} alt="How Custom Web Application Development Solves Key Challenges for Saudi Businesses" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-vs-oracle-2025",
    title: "Odoo vs Oracle – Finding the Right ERP Balance for Saudi Enterprises",
    titleAr: "أودو مقابل Oracle - إيجاد التوازن الصحيح لنظام تخطيط موارد المؤسسات للشركات السعودية",
    excerpt: "Detailed comparison of Odoo vs Oracle ERP for Saudi enterprises. Discover differences in cost, speed, flexibility, and local compliance with a 90% savings case study.",
    excerptAr: "مقارنة تفصيلية بين أودو و Oracle ERP للمؤسسات السعودية. اكتشف الفروقات في التكلفة، السرعة، المرونة، والامتثال المحلي مع دراسة حالة توفير 90%.",
    date: "2025-10-26",
    readTime: "9 min read",
    readTimeAr: "9 دقائق قراءة",
    category: "ERP Comparison",
    categoryAr: "مقارنة ERP",
    thumbnail: <img src={odooVsOracleThumbnailPath} alt="Odoo vs Oracle – Finding the Right ERP Balance for Saudi Enterprises" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-vs-sap-2025",
    title: "Odoo vs SAP – Which ERP Makes Sense for Saudi Businesses in 2025?",
    titleAr: "أودو مقابل SAP - أي نظام تخطيط موارد المؤسسات يناسب الشركات السعودية في 2025؟",
    excerpt: "Comprehensive comparison of Odoo vs SAP for Saudi businesses. Discover differences in cost, implementation, flexibility, and local compliance with a real case study.",
    excerptAr: "مقارنة شاملة بين أودو و SAP للشركات السعودية. اكتشف الفروقات في التكلفة، التنفيذ، المرونة، والامتثال المحلي مع دراسة حالة حقيقية.",
    date: "2025-10-26",
    readTime: "10 min read",
    readTimeAr: "10 دقائق قراءة",
    category: "ERP Comparison",
    categoryAr: "مقارنة ERP",
    thumbnail: <img src={odooVsSapThumbnailPath} alt="Odoo vs SAP – Which ERP Makes Sense for Saudi Businesses in 2025?" className="w-full h-full object-cover" />
  },
  {
    id: "zatca-e-invoicing-fatoorah-guide-2025",
    title: "ZATCA E-Invoicing (FATOORAH) Guide 2025 for Saudi Arabia",
    titleAr: "دليل فاتورة الزكاة والضريبة والجمارك 2025 للمملكة العربية السعودية",
    excerpt: "ZATCA's e-invoicing mandate, known as FATOORAH, continues in 2025 with ongoing Phase Two integration waves. Complete guide to XML UBL 2.1, PDF/A-3, QR codes, and API integration.",
    excerptAr: "تستمر لائحة الفوترة الإلكترونية من هيئة الزكاة والضريبة والجمارك، والمعروفة باسم فاتورة، في عام 2025 مع موجات التكامل المستمرة للمرحلة الثانية. دليل كامل لـ XML UBL 2.1 و PDF/A-3 ورموز QR وتكامل API.",
    date: "2025-10-26",
    readTime: "12 min read",
    readTimeAr: "12 دقيقة قراءة",
    category: "Accounting & Finance",
    categoryAr: "المحاسبة والمالية",
    thumbnail: <img src={zatcaThumbnailPath} alt="ZATCA E-Invoicing (FATOORAH) Guide 2025 for Saudi Arabia" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-sales-complete-guide",
    title: "Improve Your Sales Operations in Saudi Arabia with Odoo Sales",
    titleAr: "تحسين عمليات المبيعات في المملكة العربية السعودية مع أودو المبيعات",
    excerpt: "Learn how Odoo Sales helps Saudi businesses manage quotations, pricing, and invoicing in one system. Designed for local VAT and ZATCA compliance.",
    excerptAr: "تعلم كيف يساعد أودو المبيعات الشركات السعودية في إدارة عروض الأسعار والتسعير والفواتير في نظام واحد. مصمم للامتثال لضريبة القيمة المضافة وهيئة الزكاة والضريبة والجمارك المحلية.",
    date: "2025-10-13",
    readTime: "8 min read",
    readTimeAr: "8 دقائق قراءة",
    category: "Sales",
    categoryAr: "المبيعات",
    thumbnail: <img src={salesThumbnailPath} alt="Improve Your Sales Operations in Saudi Arabia with Odoo Sales" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-accounting-complete-guide",
    title: "Simplify Your Business Finances with Odoo Accounting and Finance",
    titleAr: "تبسيط أموال عملك مع أودو المحاسبة والمالية",
    excerpt: "Discover how Odoo Accounting helps Saudi companies handle invoicing, bank reconciliation, and VAT compliance with one simple system.",
    excerptAr: "اكتشف كيف تساعد أودو المحاسبة الشركات السعودية في التعامل مع الفواتير والتسوية المصرفية والامتثال لضريبة القيمة المضافة بنظام بسيط واحد.",
    date: "2025-10-13",
    readTime: "10 min read",
    readTimeAr: "10 دقائق قراءة",
    category: "Accounting & Finance",
    categoryAr: "المحاسبة والمالية",
    thumbnail: <img src={accountingThumbnailPath} alt="Simplify Your Business Finances with Odoo Accounting and Finance" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-construction-complete-guide",
    title: "Odoo Construction: Building Smarter Projects in Saudi Arabia",
    titleAr: "أودو البناء: بناء مشاريع أذكى في المملكة العربية السعودية",
    excerpt: "Discover how Odoo Construction helps Saudi contractors manage projects, materials, invoicing, and fieldwork — all in one system. Localized for VAT & ZATCA compliance.",
    excerptAr: "اكتشف كيف يساعد أودو البناء المقاولين السعوديين على إدارة المشاريع والمواد والفواتير والعمل الميداني - كل ذلك في نظام واحد. محلي لضريبة القيمة المضافة والامتثال لهيئة الزكاة والضريبة والجمارك.",
    date: "2025-10-12",
    readTime: "12 min read",
    readTimeAr: "12 دقيقة قراءة",
    category: "Construction",
    categoryAr: "البناء والتشييد",
    thumbnail: <img src={constructionThumbnailPath} alt="Odoo Construction: Building Smarter Projects in Saudi Arabia" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-fleet-complete-guide",
    title: "Complete Guide to Odoo Fleet Management: Optimizing Transportation Operations & Vehicle Management",
    titleAr: "دليل شامل لنظام أودو إدارة الأسطول: تحسين عمليات النقل وإدارة المركبات",
    excerpt: "Discover how to use Odoo Fleet Management for vehicle tracking, contract management, fleet maintenance, and cost analysis. Comprehensive guide with real screenshots and practical insights.",
    excerptAr: "اكتشف كيفية استخدام نظام أودو إدارة الأسطول لتتبع المركبات، إدارة العقود، صيانة الأسطول، وتحليل التكاليف. دليل شامل مع لقطات شاشة حقيقية.",
    date: "2025-09-28",
    readTime: "15 min read",
    readTimeAr: "15 دقيقة قراءة",
    category: "Fleet Management",
    categoryAr: "إدارة الأسطول",
    thumbnail: <img src={fleetVehiclesOverviewThumbnailPath} alt="Complete Guide to Odoo Fleet Management" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-crm-complete-guide",
    title: "Complete Guide to Odoo CRM (Customer Relationship Management): Boosting Sales & Business Growth",
    titleAr: "دليل شامل لنظام أودو CRM (إدارة علاقات العملاء): تعزيز المبيعات ونمو الأعمال",
    excerpt: "Discover how to use Odoo CRM for lead management, sales analytics, revenue forecasting, and sales team management. Comprehensive guide with real screenshots and practical insights.",
    excerptAr: "اكتشف كيفية استخدام نظام أودو CRM لإدارة العملاء المحتملين، تحليل المبيعات، توقع الإيرادات، وإدارة فرق المبيعات. دليل شامل مع لقطات شاشة حقيقية.",
    date: "2025-09-28",
    readTime: "14 min read",
    readTimeAr: "14 دقيقة قراءة",
    category: "Customer Relationship Management",
    categoryAr: "إدارة علاقات العملاء",
    thumbnail: <img src={crmLeadsAnalysisThumbnailPath} alt="Complete Guide to Odoo CRM" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-plm-complete-guide",
    title: "Complete Guide to Odoo PLM (Product Lifecycle Management): Streamlining Development & Manufacturing",
    titleAr: "دليل شامل لنظام أودو PLM (إدارة دورة حياة المنتج): تبسيط التطوير والتصنيع",
    excerpt: "Discover how to use Odoo PLM for product lifecycle management, engineering change orders (ECO), bills of materials (BOM), and work centers. Comprehensive guide with real screenshots.",
    excerptAr: "اكتشف كيفية استخدام نظام أودو PLM لإدارة دورة حياة المنتج، أوامر التغيير الهندسية (ECO)، قوائم المواد (BOM)، ومراكز العمل. دليل شامل مع لقطات شاشة حقيقية.",
    date: "2025-09-28",
    readTime: "12 min read",
    readTimeAr: "12 دقيقة قراءة",
    category: "Product Lifecycle Management",
    categoryAr: "إدارة دورة حياة المنتج",
    thumbnail: <img src={plmThumbnailPath} alt="Complete Guide to Odoo PLM" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-19-saudi-arabia",
    title: "Odoo 19 is Here: What Businesses in Saudi Arabia Should Know",
    titleAr: "أودو 19 هنا: ما يجب أن تعرفه الشركات في المملكة العربية السعودية",
    excerpt: "Discover the latest Odoo 19 features and what they mean for businesses in Saudi Arabia. Improvements in VAT compliance, user experience, and industry-specific tools.",
    excerptAr: "اكتشف أحدث ميزات أودو 19 وما يعنيه للشركات في المملكة العربية السعودية. تحسينات في الامتثال لضريبة القيمة المضافة، تجربة المستخدم، والأدوات الجديدة المخصصة للصناعات.",
    date: "2025-09-21",
    readTime: "8 min read", 
    readTimeAr: "8 دقائق قراءة",
    category: "New Release",
    categoryAr: "إصدار جديد",
    thumbnail: <img src={odoo19ThumbnailPath} alt="Odoo 19 is Here: What Businesses in Saudi Arabia Should Know" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-integrations-accurates",
    title: "14 Real-World Odoo Integrations That Make Business Smoother",
    titleAr: "14 تكاملات أودو حقيقية تجعل الأعمال أكثر سلاسة | Accurates (شريك أودو الرسمي)",
    excerpt: "See 14 practical Odoo integrations delivered by Accurates, an Official Odoo Partner. From WooCommerce and Aramco Ariba to GLS, Tookan, GPS, EDI, PrintNode, and more.",
    excerptAr: "شاهد 14 تكامل أودو عملي تم تنفيذه بواسطة Accurates، شريك أودو الرسمي. من WooCommerce وAriba إلى GLS وTookan وGPS وEDI وPrintNode والمزيد.",
    date: "2025-09-21",
    readTime: "15 min read",
    readTimeAr: "15 دقيقة قراءة",
    category: "Odoo Integrations",
    categoryAr: "تكاملات أودو",
    thumbnail: <img src={odooIntegrationsThumbnailPath} alt="14 Real-World Odoo Integrations That Make Business Smoother" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-contracting-complete-guide",
    title: "Complete Guide to Odoo Contracting & Project Management: Real Screenshots & Use Cases",
    titleAr: "دليل شامل لأودو المقاولات وإدارة المشاريع: لقطات شاشة حقيقية وحالات استخدام",
    excerpt: "A comprehensive guide to Odoo Contracting and Project Management with real screenshots and practical explanations of every interface. Learn about project estimation, cost tracking, labor timesheets, and margin analysis.",
    excerptAr: "دليل شامل لأودو المقاولات وإدارة المشاريع مع لقطات شاشة حقيقية وتوضيحات عملية لكل واجهة. تعلم عن تقدير المشاريع، تتبع التكاليف، جداول العمالة، وتحليل الهوامش.",
    date: "2025-09-08",
    readTime: "20 min read",
    readTimeAr: "20 دقيقة قراءة",
    category: "Contracting",
    categoryAr: "المقاولات",
    thumbnail: <img src={contractingThumbnailPath} alt="Complete Guide to Odoo Contracting" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-general-trading-complete-guide",
    title: "Complete Guide to Odoo General Trading: Real Screenshots & Practical Use Cases",
    titleAr: "دليل شامل لأودو التجارة العامة: لقطات شاشة حقيقية وحالات استخدام عملية",
    excerpt: "A comprehensive guide to Odoo General Trading and Sales Management with real screenshots and practical explanations of every interface. Learn about CRM pipelines, customer management, sales analytics, and invoice management.",
    excerptAr: "دليل شامل لأودو التجارة العامة وإدارة المبيعات مع لقطات شاشة حقيقية وتوضيحات عملية لكل واجهة. تعلم عن أنابيب CRM، إدارة العملاء، تحليلات المبيعات، وإدارة الفواتير.",
    date: "2025-09-08",
    readTime: "16 min read",
    readTimeAr: "16 دقيقة قراءة",
    category: "General Trading",
    categoryAr: "التجارة العامة",
    thumbnail: <img src={generalTradingThumbnailPath} alt="Complete Guide to Odoo General Trading" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-rental-management-complete-guide",
    title: "Complete Guide to Odoo Rental Management: Real Screenshots & Practical Use Cases",
    titleAr: "دليل شامل لإدارة أودو الإيجار: لقطات شاشة حقيقية وحالات استخدام عملية",
    excerpt: "A comprehensive guide to Odoo Rental Management with real screenshots and practical explanations of every interface. Learn about equipment tracking, pricing, delivery management, and utilization reports.",
    excerptAr: "دليل شامل لإدارة أودو الإيجار مع لقطات شاشة حقيقية وتوضيحات عملية لكل واجهة. تعلم عن تتبع المعدات، التسعير، إدارة التسليم، وتقارير الاستخدام.",
    date: "2025-09-08",
    readTime: "18 min read",
    readTimeAr: "18 دقيقة قراءة",
    category: "Rental Management",
    categoryAr: "إدارة الإيجار",
    thumbnail: <img src={rentalManagementThumbnailPath} alt="Complete Guide to Odoo Rental Management" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-hrms-complete-guide",
    title: "Complete Guide to Odoo HRMS: Real Screenshots & Practical Use Cases",
    titleAr: "دليل شامل لأودو HRMS: لقطات شاشة حقيقية وحالات استخدام عملية",
    excerpt: "A detailed walkthrough of Odoo HRMS with real screenshots and practical explanations of every interface. Learn about attendance management, recruitment, overtime tracking, and HR analytics.",
    excerptAr: "شرح تفصيلي لنظام أودو HRMS مع لقطات شاشة حقيقية وتوضيحات عملية لكل واجهة. تعلم عن إدارة الحضور والتوظيف وتتبع الوقت الإضافي وتحليلات الموارد البشرية.",
    date: "2025-09-08",
    readTime: "12 min read",
    readTimeAr: "12 دقيقة قراءة",
    category: "Human Resources",
    categoryAr: "الموارد البشرية",
    thumbnail: <img src={odooHrmsThumbnailPath} alt="Complete Guide to Odoo HRMS" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-manufacturing-complete-guide",
    title: "Complete Guide to Odoo Manufacturing: Real Screenshots & Practical Use Cases",
    titleAr: "دليل شامل لأودو التصنيع: لقطات شاشة حقيقية وحالات استخدام عملية",
    excerpt: "A detailed walkthrough of Odoo Manufacturing with real screenshots and practical explanations of every interface. Learn about production management, work centers, OEE analysis, and quality control.",
    excerptAr: "شرح تفصيلي لنظام أودو التصنيع مع لقطات شاشة حقيقية وتوضيحات عملية لكل واجهة. تعلم عن إدارة الإنتاج ومراكز العمل وتحليل OEE ومراقبة الجودة.",
    date: "2025-01-07",
    readTime: "15 min read",
    readTimeAr: "15 دقيقة قراءة",
    category: "Manufacturing",
    categoryAr: "التصنيع",
    thumbnail: <img src={odooManufacturingThumbnailPath} alt="Complete Guide to Odoo Manufacturing" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-project-example-guide",
    title: "Odoo Project Example: A Step-by-Step Guide with Odoo 17",
    titleAr: "مثال مشروع أودو: دليل خطوة بخطوة مع أودو 17",
    excerpt: "A practical walkthrough of implementing an Odoo 17 project, featuring a retail business case study and detailed implementation steps to help you understand Odoo's project management capabilities.",
    excerptAr: "جولة عملية لتطبيق مشروع أودو 17، تتضمن دراسة حالة لأعمال التجارة والخطوات التفصيلية للتطبيق لمساعدتك على فهم قدرات إدارة المشاريع في أودو.",
    date: "2025-05-17",
    readTime: "8 min read",
    readTimeAr: "8 دقائق قراءة",
    category: "Odoo Implementation",
    categoryAr: "تطبيق أودو",
    thumbnail: <img src={projectGuideThumbnailPath} alt="Odoo Project Guide" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-vs-erpnext-comparison",
    title: "Odoo vs ERPNext: Which ERP Solution is Right for Your Business?",
    titleAr: "أودو مقابل ERPNext: أي حل تخطيط موارد المؤسسات مناسب لعملك؟",
    excerpt: "A detailed comparison of Odoo and ERPNext ERP systems, covering licensing costs, customization options, scalability, performance, integrations, and community support.",
    excerptAr: "مقارنة تفصيلية بين أنظمة تخطيط موارد المؤسسات أودو و ERPNext، تغطي تكاليف الترخيص وخيارات التخصيص وقابلية التوسع والأداء والتكامل والدعم المجتمعي.",
    date: "2025-05-15",
    readTime: "7 min read",
    readTimeAr: "7 دقائق قراءة",
    category: "ERP Comparison",
    categoryAr: "مقارنة تخطيط موارد المؤسسات",
    thumbnail: <img src={erpnextComparisonImagePath} alt="Odoo vs ERPNext Comparison" className="w-full h-full object-cover" />
  },
  {
    id: "erp-implementation-approaches",
    title: "ERP Implementation Approaches: Choosing the Best Strategy for Your Business",
    titleAr: "مناهج تطبيق تخطيط موارد المؤسسات: اختيار أفضل استراتيجية لعملك",
    excerpt: "Explore different ERP implementation strategies and methodologies to determine which approach aligns best with your organization's goals, resources, and timelines.",
    excerptAr: "استكشف استراتيجيات ومنهجيات تطبيق تخطيط موارد المؤسسات المختلفة لتحديد النهج الذي يتماشى بشكل أفضل مع أهداف مؤسستك ومواردها والجداول الزمنية.",
    date: "2025-05-10",
    readTime: "6 min read",
    readTimeAr: "6 دقائق قراءة",
    category: "ERP Strategy",
    categoryAr: "استراتيجية تخطيط موارد المؤسسات",
    thumbnail: <img src={erpImplementationThumbnailPath} alt="ERP Implementation Approaches" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-erp-implementation-costs",
    title: "Comprehensive Breakdown of Odoo ERP Implementation Costs",
    titleAr: "تحليل شامل لتكاليف تطبيق نظام أودو لتخطيط موارد المؤسسات",
    excerpt: "Understanding the factors that influence Odoo ERP implementation costs and how to budget effectively for your digital transformation project.",
    excerptAr: "فهم العوامل التي تؤثر على تكاليف تطبيق نظام أودو لتخطيط موارد المؤسسات وكيفية وضع ميزانية فعالة لمشروع التحول الرقمي الخاص بك.",
    date: "2025-05-08",
    readTime: "8 min read",
    readTimeAr: "8 دقائق قراءة",
    category: "ERP Implementation",
    categoryAr: "تطبيق تخطيط موارد المؤسسات",
    thumbnail: <img src={implementationCostsThumbnailImg} alt="Comprehensive Breakdown of Odoo ERP Implementation Costs" className="w-full h-full object-cover" />
  },
  {
    id: "inventory-valuation-odoo-14",
    title: "Inventory Valuation in Odoo 14: Understanding Your Stock Value",
    titleAr: "تقييم المخزون في أودو 14: فهم قيمة مخزونك",
    excerpt: "Discover how Odoo 14 handles inventory valuation, the different valuation methods available, and how to configure and use them to accurately track and manage your stock value.",
    excerptAr: "اكتشف كيف يتعامل أودو 14 مع تقييم المخزون، وطرق التقييم المختلفة المتاحة، وكيفية تكوينها واستخدامها لتتبع وإدارة قيمة مخزونك بدقة.",
    date: "2025-05-05",
    readTime: "7 min read",
    readTimeAr: "7 دقائق قراءة",
    category: "Inventory Management",
    categoryAr: "إدارة المخزون",
    thumbnail: <img src={inventoryValuationThumbnailPath} alt="Inventory Valuation in Odoo 14: Understanding Your Stock Value" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-implementation-steps-guide",
    title: "Streamlined Odoo ERP Implementation: Your Complete Guide",
    titleAr: "تطبيق أودو لتخطيط موارد المؤسسات المبسط: دليلك الشامل",
    excerpt: "A step-by-step guide to implementing Odoo ERP successfully in your organization. From preparation to go-live and beyond, learn the critical steps for a smooth Odoo deployment.",
    excerptAr: "دليل خطوة بخطوة لتطبيق نظام أودو لتخطيط موارد المؤسسات بنجاح في مؤسستك. من التحضير إلى التشغيل المباشر وما بعده، تعلم الخطوات الحاسمة لنشر أودو بسلاسة.",
    date: "2025-05-03",
    readTime: "9 min read",
    readTimeAr: "9 دقائق قراءة",
    category: "Odoo Implementation",
    categoryAr: "تطبيق أودو",
    thumbnail: <img src={implementationGuideThumb} alt="Streamlined Odoo ERP Implementation: Your Complete Guide" className="w-full h-full object-cover" />
  },
  {
    id: "choosing-odoo-partner-saudi-arabia",
    title: "Choosing the Right Odoo Partner in Saudi Arabia",
    titleAr: "اختيار شريك أودو المناسب في المملكة العربية السعودية",
    excerpt: "Selecting the right Odoo implementation partner is crucial for ERP success. Learn the key factors to consider when choosing a certified Odoo partner in Saudi Arabia.",
    excerptAr: "اختيار شريك تطبيق أودو المناسب أمر بالغ الأهمية لنجاح تخطيط موارد المؤسسات. تعلم العوامل الرئيسية التي يجب مراعاتها عند اختيار شريك أودو معتمد في المملكة العربية السعودية.",
    date: "2025-04-30",
    readTime: "8 min read",
    readTimeAr: "8 دقائق قراءة",
    category: "Odoo Partner Selection",
    categoryAr: "اختيار شريك أودو",
    thumbnail: <img src={choosingPartnerThumb} alt="Choosing the Right Odoo Partner in Saudi Arabia" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-implementation-services-saudi-arabia",
    title: "Odoo ERP Implementation Services in Saudi Arabia: Streamlining Your Business",
    titleAr: "خدمات تطبيق أودو لتخطيط موارد المؤسسات في السعودية: تبسيط أعمالك",
    excerpt: "Discover how Odoo ERP implementation services can streamline your business operations in Saudi Arabia with tailored solutions for local business requirements.",
    excerptAr: "اكتشف كيف يمكن لخدمات تطبيق أودو لتخطيط موارد المؤسسات تبسيط عمليات أعمالك في المملكة العربية السعودية مع حلول مصممة خصيصاً لمتطلبات الأعمال المحلية.",
    date: "2025-04-28",
    readTime: "5 min read",
    readTimeAr: "5 دقائق قراءة",
    category: "Odoo Implementation",
    categoryAr: "تطبيق أودو",
    thumbnail: <img src={odooImplementationServicesThumbnailPath} alt="Odoo ERP Implementation Services in Saudi Arabia" className="w-full h-full object-cover" />
  },
  {
    id: "benefits-odoo-implementation-saudi-arabia",
    title: "Benefits of Odoo ERP Implementation Services in Saudi Arabia",
    titleAr: "فوائد خدمات تطبيق أودو لتخطيط موارد المؤسسات في السعودية",
    excerpt: "Discover how Odoo ERP implementation can improve efficiency, streamline operations, and drive growth for businesses in Saudi Arabia with localized solutions and expert support.",
    excerptAr: "اكتشف كيف يمكن لتطبيق أودو لتخطيط موارد المؤسسات تحسين الكفاءة وتبسيط العمليات ودفع النمو للشركات في المملكة العربية السعودية مع حلول محلية ودعم خبراء.",
    date: "2025-04-25",
    readTime: "7 min read",
    readTimeAr: "7 دقائق قراءة",
    category: "Odoo Implementation",
    categoryAr: "تطبيق أودو",
    thumbnail: <img src="/attached_assets/Benefits of Odoo ERP Implementation Services in Saudi Arabia Thumb_1751453426533.png" alt="Benefits of Odoo ERP Implementation Services in Saudi Arabia" className="w-full h-full object-cover" />
  },
  {
    id: "odoo-implementation-guide",
    title: "Complete Guide to Successful Odoo ERP Implementation in Saudi Arabia",
    titleAr: "دليل شامل لتطبيق أودو لتخطيط موارد المؤسسات بنجاح في السعودية",
    excerpt: "Implementing Odoo ERP can transform your business operations. Learn the key steps to ensure a smooth and successful implementation process from certified Odoo Silver Partners.",
    excerptAr: "يمكن لتطبيق أودو لتخطيط موارد المؤسسات تحويل عمليات أعمالك. تعلم الخطوات الرئيسية لضمان عملية تطبيق سلسة وناجحة من شركاء أودو الفضيين المعتمدين.",
    date: "2025-04-20",
    readTime: "8 min read",
    readTimeAr: "8 دقائق قراءة",
    category: "Odoo Implementation",
    categoryAr: "تطبيق أودو",
    thumbnail: <img src={implementationGuideThumb} alt="Complete Guide to Successful Odoo ERP Implementation in Saudi Arabia" className="w-full h-full object-cover" />
  },


];

// Blog categories for filtering
const CATEGORIES = [
  { en: "All", ar: "الكل" },
  { en: "Sales", ar: "المبيعات" },
  { en: "Accounting & Finance", ar: "المحاسبة والمالية" },
  { en: "Construction", ar: "البناء والتشييد" },
  { en: "Fleet Management", ar: "إدارة الأسطول" },
  { en: "Customer Relationship Management", ar: "إدارة علاقات العملاء" },
  { en: "Product Lifecycle Management", ar: "إدارة دورة حياة المنتج" },
  { en: "Odoo Integrations", ar: "تكاملات أودو" },
  { en: "Odoo Implementation", ar: "تطبيق أودو" },
  { en: "ERP Comparison", ar: "مقارنة تخطيط موارد المؤسسات" },
  { en: "ERP Strategy", ar: "استراتيجية تخطيط موارد المؤسسات" },
  { en: "ERP Implementation", ar: "تطبيق تخطيط موارد المؤسسات" },
  { en: "Inventory Management", ar: "إدارة المخزون" },
  { en: "Odoo Partner Selection", ar: "اختيار شريك أودو" }
];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { language } = useLanguage();
  
  // Filter posts based on selected category
  const filteredPosts = activeCategory === "All" 
    ? BLOG_POSTS 
    : BLOG_POSTS.filter(post => post.category === activeCategory);

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "مدونة أودو - رؤى تخطيط موارد المؤسسات من شركاء معتمدين"
          : "Odoo Blog - ERP Insights from Certified Partners"
        }
        description={language === 'ar'
          ? "ابق على اطلاع بأحدث الرؤى حول تطبيق تخطيط موارد المؤسسات أودو، وأفضل الممارسات، واستراتيجيات التطبيق من شركاء أودو الفضيين المعتمدين في المملكة العربية السعودية."
          : "Stay updated with the latest insights on Odoo ERP implementation, best practices, and implementation strategies from certified Odoo Silver Partners in Saudi Arabia."
        }
        keywords={language === 'ar'
          ? [
              "مدونة أودو",
              "تخطيط موارد المؤسسات أودو المملكة العربية السعودية",
              "نصائح تطبيق أودو",
              "مدونة شريك أودو الفضي",
              "دعم أودو العربي",
              "أفضل ممارسات أودو السعودية",
              "استراتيجيات تطبيق أودو",
              "إدارة المخزون أودو",
              "مقارنة أنظمة تخطيط موارد المؤسسات"
            ]
          : [
              "Odoo blog", 
              "Odoo ERP Saudi Arabia", 
              "Odoo implementation tips", 
              "Odoo Silver Partner blog", 
              "Odoo Arabic support", 
              "Odoo Saudi best practices",
              "Odoo implementation strategies",
              "Odoo inventory management",
              "ERP system comparison"
            ]
        }
        ogType="website"
      />
      <main>
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white py-20 px-4">
          <div className="container mx-auto">
            <div className={`max-w-4xl mx-auto text-center ${language === 'ar' ? 'rtl' : ''}`}>
              <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                {language === 'ar' ? 'شريك أودو الفضي المعتمد' : 'CERTIFIED ODOO SILVER PARTNER'}
              </span>
              <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
                {language === 'ar' ? 'مدونة رؤى أودو' : 'Odoo Insights Blog'}
              </h1>
              <p className="text-lg mb-8 max-w-2xl mx-auto">
                {language === 'ar'
                  ? 'رؤى الخبراء ونصائح التطبيق وأفضل ممارسات أودو من شركاء أودو الفضيين المعتمدين المتخصصين في متطلبات الأعمال السعودية.'
                  : 'Expert insights, implementation tips, and Odoo best practices from certified Odoo Silver Partners specializing in Saudi Arabia business requirements.'
                }
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            {/* Category filters */}
            <div className="mb-12 flex flex-wrap gap-2 justify-center">
              {CATEGORIES.map((category) => (
                <Button
                  key={category.en}
                  variant={activeCategory === category.en ? "default" : "outline"}
                  className={`rounded-full ${activeCategory === category.en ? "" : "hover:bg-primary/5 border-primary text-primary"}`}
                  onClick={() => setActiveCategory(category.en)}
                >
                  {language === 'ar' ? category.ar : category.en}
                </Button>
              ))}
            </div>

            {/* Blog posts grid */}
            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${language === 'ar' ? 'rtl' : ''}`}>
              {filteredPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden border-0 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:translate-y-[-5px]">
                  {post.thumbnail && (
                    <div className="w-full h-[180px] overflow-hidden bg-gray-50 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        {post.thumbnail}
                      </div>
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-[#714B67]"></div>
                    </div>
                  )}
                  <CardContent className="p-6">
                    <div className="mb-2">
                      <span className="inline-block bg-primary/10 text-primary text-xs px-3 py-1 rounded-full font-medium">
                        {language === 'ar' ? post.categoryAr : post.category}
                      </span>
                    </div>
                    <h3 className={`text-xl font-black text-[#000000] mb-3 line-clamp-2 hover:text-primary transition-colors ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? post.titleAr : post.title}
                    </h3>
                    <p className={`text-gray-600 mb-4 line-clamp-3 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? post.excerptAr : post.excerpt}
                    </p>
                    <div className={`flex items-center ${language === 'ar' ? 'justify-start' : 'justify-end'} pt-4 border-t border-gray-100 mt-4 text-sm text-gray-500`}>
                      <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Clock className={`h-4 w-4 text-primary/70 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                        <span>{language === 'ar' ? post.readTimeAr : post.readTime}</span>
                      </div>
                    </div>
                    <div className="mt-6">
                      <Button variant="outline" className="w-full rounded-full border-primary text-primary hover:bg-primary hover:text-white transition-colors" asChild>
                        <Link href={language === 'ar' ? `/ar/blog/${post.id}` : `/blog/${post.id}`}>
                          {language === 'ar' ? 'اقرأ المقال' : 'Read Article'} 
                          <ArrowRight className={`h-4 w-4 ${language === 'ar' ? 'mr-2' : 'ml-2'}`} />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Empty state */}
            {filteredPosts.length === 0 && (
              <div className={`text-center py-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h3 className="text-xl font-black text-[#000000] mb-2">
                  {language === 'ar' ? 'لم يتم العثور على مقالات' : 'No articles found'}
                </h3>
                <p className="text-gray-600">
                  {language === 'ar' 
                    ? 'لم يتم العثور على مقالات للفئة المحددة. يرجى المحاولة مع فئة أخرى.'
                    : 'No articles found for the selected category. Please try another category.'
                  }
                </p>
              </div>
            )}

            {/* Pagination placeholder */}
            <div className="flex justify-center mt-12">
              <Button variant="outline" className="rounded-full mx-1 w-10 h-10 p-0 flex items-center justify-center">1</Button>
              <Button variant="outline" className="rounded-full mx-1 w-10 h-10 p-0 flex items-center justify-center">2</Button>
              <Button variant="outline" className="rounded-full mx-1 w-10 h-10 p-0 flex items-center justify-center">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>

        
      </main>
    </>
  );
}

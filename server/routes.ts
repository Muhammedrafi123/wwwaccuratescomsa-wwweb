import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { sendContactFormEmail, sendAutoReply } from "./gmail";
import { generateSitemap } from "./sitemap";
import { insertContactSubmissionSchema } from "@shared/schema";
import { z } from "zod";
import fs from "fs";
import path from "path";

// Generate database-driven meta tags for SEO
export async function generatePageMetaTags(urlPath: string): Promise<{ title: string; description: string; keywords: string }> {
  try {
    // Try to get page data from database first
    const page = await storage.getPageBySlug(urlPath);
    if (page && page.isActive) {
      return {
        title: page.seoTitle || page.title || "Accurate Management System",
        description: page.seoDescription || "Professional Odoo ERP solutions from official Partner in Saudi Arabia",
        keywords: page.seoKeywords || "Odoo Saudi Arabia, ERP implementation, business management"
      };
    }
  } catch (error) {
    console.warn('Failed to get page data from database:', error);
  }
  // Comprehensive meta data for all pages
  const pageMetaData: { [key: string]: { title: string; description: string; keywords: string } } = {
    "/": {
      title: "Accurate Management System | Official Odoo Partner in Saudi Arabia",
      description: "Leading Official Odoo Partner in Saudi Arabia offering ERP implementation, customization & support. Transform your business with our certified Odoo solutions.",
      keywords: "Odoo Saudi Arabia, ERP implementation, Odoo partner, business management, Accurate Management Systems"
    },
    "/about": {
      title: "About Us | Accurate Management Systems - Your Trusted Odoo Partner",
      description: "Learn about Accurate Management Systems, your trusted Official Odoo Partner in Saudi Arabia with years of ERP implementation experience.",
      keywords: "About Accurate, Odoo partner, ERP consulting, Saudi Arabia"
    },
    "/services": {
      title: "Odoo ERP Services | Implementation, Customization & Support",
      description: "Comprehensive Odoo ERP services including implementation, customization, migration, training and ongoing support for Saudi businesses.",
      keywords: "Odoo services, ERP implementation, Odoo customization, business consulting"
    },
    "/services/odoo-consultation": {
      title: "Odoo Consultation Services | Expert ERP Advisory in Saudi Arabia",
      description: "Professional Odoo consultation services from certified experts. Get strategic ERP guidance and implementation planning for your business.",
      keywords: "Odoo consultation, ERP advisory, business analysis, implementation planning"
    },
    "/services/odoo-implementation": {
      title: "Odoo Implementation Services | Professional ERP Setup & Configuration",
      description: "Expert Odoo implementation services with full project management, data migration, and system configuration for Saudi businesses.",
      keywords: "Odoo implementation, ERP setup, system configuration, data migration"
    },
    "/services/odoo-training": {
      title: "Odoo Training Services | Professional ERP Training Programs",
      description: "Comprehensive Odoo training programs for end-users, administrators, and developers. Professional training from certified experts in Saudi Arabia.",
      keywords: "Odoo training, ERP training, user training, administrator training, developer training"
    },
    "/services/odoo-customization": {
      title: "Odoo Customization Services | Tailored ERP Solutions",
      description: "Professional Odoo customization services to tailor your ERP system to specific business requirements and industry needs.",
      keywords: "Odoo customization, ERP customization, business requirements, tailored solutions"
    },
    "/services/odoo-migration": {
      title: "Odoo Migration Services | Seamless ERP System Upgrades",
      description: "Professional Odoo migration services for version upgrades and system transitions with minimal business disruption.",
      keywords: "Odoo migration, ERP migration, system upgrade, version migration"
    },
    "/services/zatca-e-invoicing": {
      title: "ZATCA E-Invoicing | Odoo ZATCA Compliance Solutions",
      description: "Complete ZATCA e-invoicing compliance solutions for Odoo ERP. Ensure your business meets Saudi Arabia's electronic invoicing requirements.",
      keywords: "ZATCA e-invoicing, electronic invoicing Saudi Arabia, Odoo ZATCA, tax compliance"
    },
    "/services/odoo-implementation-pricing": {
      title: "Odoo Implementation Pricing | Transparent ERP Costs in Saudi Arabia",
      description: "Get transparent Odoo implementation pricing with our interactive calculator. Core modules from SAR 7,000 with progressive discounts. Professional ERP solutions tailored for your business.",
      keywords: "Odoo implementation pricing, ERP costs Saudi Arabia, Odoo pricing calculator, implementation costs, Odoo modules pricing"
    },
    "/resources": {
      title: "Odoo Resources | Training Videos, Blog Articles & Demos",
      description: "Comprehensive Odoo resources including professional training videos, expert blog articles, live demos, and implementation samples from official Partner.",
      keywords: "Odoo resources, training videos, blog articles, demos, implementation samples, ERP resources Saudi Arabia"
    },
    "/resources/training-materials": {
      title: "Odoo Training Materials | Comprehensive Learning Resources",
      description: "Access comprehensive Odoo training materials, videos and documentation covering all modules. Learn Odoo from basic to advanced levels.",
      keywords: "Odoo training materials, training videos, ERP tutorials, Odoo documentation, learning resources"
    },
    "/resources/downloads": {
      title: "Downloads | Odoo PDF Resources & Implementation Guides",
      description: "Download comprehensive PDF guides, comparisons, and implementation resources for Odoo ERP. Access expert insights and best practices for successful Odoo deployment.",
      keywords: "Odoo downloads, PDF resources, implementation guides, ERP documentation, Odoo vs SAP, system comparison guides"
    },
    "/blog": {
      title: "Odoo Blog | ERP Insights & Best Practices",
      description: "Latest insights, tips and best practices for Odoo ERP implementation and business management from our expert consultants.",
      keywords: "Odoo blog, ERP insights, business management tips, Odoo tutorials"
    },
    "/contact": {
      title: "Contact Us | Get Your Odoo ERP Consultation Today",
      description: "Get in touch with our Odoo experts in Saudi Arabia. Contact us for ERP consultation, implementation and support services.",
      keywords: "Contact Odoo partner, ERP consultation, Saudi Arabia contact"
    },
    "/clients": {
      title: "Our Clients | Successful Odoo ERP Implementations",
      description: "Discover successful Odoo ERP implementations across various industries in Saudi Arabia. Read client success stories and case studies.",
      keywords: "Odoo clients, success stories, case studies, ERP implementations"
    },
    "/services/odoo-gap-analysis": {
      title: "Odoo GAP Analysis | Business Process Assessment Services",
      description: "Comprehensive GAP analysis services to identify business process improvements and Odoo customization requirements for optimal ERP implementation.",
      keywords: "Odoo GAP analysis, business process assessment, ERP analysis, process improvement"
    },
    "/services/aramco-ariba-integration": {
      title: "Aramco Ariba Integration | SAP Ariba Odoo Integration Services",
      description: "Professional Aramco Ariba integration with Odoo ERP. Streamline procurement processes and vendor management for Saudi Aramco suppliers.",
      keywords: "Aramco Ariba integration, SAP Ariba Odoo, procurement integration, vendor management"
    },
    "/blog/comprehensive-breakdown-of-odoo-erp-implementation-costs": {
      title: "Comprehensive Breakdown of Odoo ERP Implementation Costs",
      description: "Detailed analysis of Odoo ERP implementation costs including licensing, customization, training, and ongoing maintenance expenses in Saudi Arabia.",
      keywords: "Odoo implementation costs, ERP pricing, implementation expenses, Odoo licensing costs"
    },
    "/blog/benefits-of-odoo-erp-implementation-services-in-saudi-arabia": {
      title: "Benefits of Odoo ERP Implementation Services in Saudi Arabia",
      description: "Discover the key benefits of implementing Odoo ERP in Saudi Arabia including operational efficiency, cost reduction, and business growth.",
      keywords: "Odoo benefits Saudi Arabia, ERP implementation benefits, business efficiency, operational improvement"
    },
    "/blog/complete-guide-to-successful-odoo-erp-implementation-in-saudi-arabia": {
      title: "Complete Guide to Successful Odoo ERP Implementation in Saudi Arabia",
      description: "Step-by-step guide to successful Odoo ERP implementation in Saudi Arabia covering planning, execution, and best practices for business success.",
      keywords: "Odoo implementation guide, ERP implementation Saudi Arabia, Odoo best practices, implementation steps"
    },
    "/blog/zatca-e-invoicing-in-odoo": {
      title: "ZATCA E-Invoicing in Odoo | Complete Implementation Guide",
      description: "Complete guide to implementing ZATCA e-invoicing compliance in Odoo ERP including configuration, integration, and compliance requirements.",
      keywords: "ZATCA e-invoicing Odoo, electronic invoicing compliance, ZATCA implementation, tax compliance Saudi Arabia"
    },
    "/blog/choosing-the-right-odoo-partner-in-saudi-arabia": {
      title: "Choosing the Right Odoo Partner in Saudi Arabia",
      description: "Essential guide to selecting the best Odoo implementation partner in Saudi Arabia including evaluation criteria and selection tips.",
      keywords: "Odoo partner selection, ERP implementation partner, Odoo consultant Saudi Arabia, partner evaluation"
    },
    "/blog/odoo-implementation-services-in-saudi-arabia": {
      title: "Odoo Implementation Services in Saudi Arabia",
      description: "Professional Odoo implementation services in Saudi Arabia covering full project lifecycle from planning to go-live support.",
      keywords: "Odoo implementation services, ERP implementation Saudi Arabia, Odoo project management, implementation support"
    },
    "/blog/6-step-odoo-implementation-process": {
      title: "6-Step Odoo Implementation Process | Professional ERP Deployment",
      description: "Comprehensive 6-step Odoo implementation methodology ensuring successful ERP deployment with minimal business disruption.",
      keywords: "Odoo implementation process, ERP implementation steps, implementation methodology, project management"
    },
    "/blog/odoo-inventory-valuation-methods": {
      title: "Odoo Inventory Valuation Methods | Complete Configuration Guide",
      description: "Complete guide to Odoo inventory valuation methods including FIFO, LIFO, and average cost with configuration and reporting insights.",
      keywords: "Odoo inventory valuation, inventory costing methods, FIFO LIFO configuration, inventory management"
    },
    "/blog/erp-implementation-approaches": {
      title: "ERP Implementation Approaches | Choosing the Best Strategy",
      description: "Comprehensive comparison of ERP implementation approaches including Big Bang, Phased, and Parallel implementations with pros and cons.",
      keywords: "ERP implementation approaches, implementation strategies, Big Bang vs Phased, implementation planning"
    },
    "/blog/odoo-vs-erpnext": {
      title: "Odoo vs ERPNext | Complete ERP Comparison Guide",
      description: "Detailed comparison between Odoo and ERPNext ERP systems covering features, pricing, customization, and implementation considerations.",
      keywords: "Odoo vs ERPNext, ERP comparison, business software comparison, ERP selection guide"
    },
    "/blog/odoo-project-example": {
      title: "Odoo Project Example | Step-by-Step Implementation Guide",
      description: "Real-world Odoo project implementation example with detailed steps, timeline, and best practices for successful ERP deployment.",
      keywords: "Odoo project example, implementation case study, ERP project management, implementation timeline"
    },
    "/custom-web-apps": {
      title: "Custom Web Apps | Enterprise Solutions for Saudi Businesses",
      description: "Enterprise-grade custom web applications tailored for Saudi businesses. Industry.sa government-supported solutions for workplace safety, transportation, service desk, and more.",
      keywords: "custom web applications Saudi Arabia, enterprise web development, Industry.sa solutions, business web apps, government-supported software"
    },
    "/custom-web-apps/workplace-safety": {
      title: "Workplace Safety Management System | Custom Web App",
      description: "Comprehensive workplace safety management system for Saudi businesses. Track incidents, monitor compliance, manage risk assessments, and ensure regulatory adherence.",
      keywords: "workplace safety management, incident tracking, safety compliance, risk assessment, workplace safety Saudi Arabia"
    },
    "/custom-web-apps/transportation-management": {
      title: "Transportation Management System | Fleet & Logistics Solution",
      description: "Advanced transportation management system with real-time fleet tracking, route optimization, driver performance analytics, and comprehensive logistics management.",
      keywords: "transportation management system, fleet tracking, route optimization, logistics software, fleet management Saudi Arabia"
    },
    "/custom-web-apps/whatsapp-ticket-system": {
      title: "WhatsApp Ticket Management System | Automated Customer Support",
      description: "Intelligent WhatsApp ticket management system with automated ticket creation, multi-channel support, real-time notifications, and seamless customer communication.",
      keywords: "WhatsApp ticket system, customer support automation, ticket management, WhatsApp integration, helpdesk software"
    },
    "/custom-web-apps/enterprise-service-desk": {
      title: "Enterprise Service Desk Platform | IT Service Management",
      description: "Comprehensive enterprise service desk platform with IT service management, asset tracking, knowledge base integration, and incident management capabilities.",
      keywords: "enterprise service desk, IT service management, ITSM, asset tracking, IT helpdesk, incident management"
    },
    "/custom-web-apps/calibration-certificate-system": {
      title: "Calibration Certificate Management | Compliance & Tracking System",
      description: "Professional calibration certificate management system with automated tracking, calibration scheduling, compliance reporting, and certification workflows.",
      keywords: "calibration certificate management, calibration tracking, compliance management, certificate system, quality management"
    },
    "/custom-web-apps/rig-management-system": {
      title: "Rig Management System | Oil & Gas Equipment Management",
      description: "Comprehensive rig management system for oil and gas operations with equipment monitoring, maintenance scheduling, performance analytics, and operational oversight.",
      keywords: "rig management system, oil and gas software, equipment management, maintenance scheduling, rig monitoring"
    },
    "/blog/odoo-hosting-options-explained-on-premise-vs-cloud-vs-odoo-sh": {
      title: "Odoo Hosting Options Explained: On-Premise vs Cloud vs Odoo.sh | Accurates",
      description: "Compare Odoo hosting options: Online, On-Premise, and Odoo.sh. Understand the trade-offs in control, maintenance, and scalability for your business.",
      keywords: "Odoo hosting, Odoo Online vs Odoo.sh, self-hosted Odoo, ERP scalability, cloud vs on-premise Saudi Arabia"
    },
    "/blog/odoo-implementation-methodology-agile-vs-traditional-erp-approaches": {
      title: "Odoo Implementation Methodology: Agile vs Traditional ERP Approaches | Accurates",
      description: "Compare Waterfall and Agile methodologies for Odoo implementation. Learn which approach fits your business requirements and compliance needs.",
      keywords: "Odoo implementation methodology, Agile ERP, Waterfall vs Agile, Odoo project management, Saudi ERP implementation"
    },
    "/blog/what-is-odoo-amc-support-maintenance-and-sla-explained": {
      title: "What Is Odoo AMC? Support, Maintenance & SLA Explained | Accurates",
      description: "Learn about Odoo Annual Maintenance Contracts. Discover the benefits of dedicated support teams, regular updates, and guaranteed response times.",
      keywords: "Odoo AMC, Annual Maintenance Contract, Odoo support Saudi Arabia, ERP maintenance, Odoo SLA"
    },
    "/blog/odoo-support-services-explained-what-to-expect-after-go-live": {
      title: "Odoo Support Services Explained: What to Expect After Go-Live | Accurates",
      description: "Understand the importance of post-go-live Odoo support. Learn about helpdesk resolution, maintenance, training, and continuous improvements.",
      keywords: "Odoo support, ERP maintenance, post-implementation support, Odoo SLAs, helpdesk services"
    },
    "/blog/odoo-security-best-practices-for-enterprise-and-sme-users": {
      title: "Odoo Security Best Practices for Enterprise & SME Users | Accurates",
      description: "Ensure your Odoo data is safe with our security best practices. Covers RBAC, 2FA, encryption, and regular security audits.",
      keywords: "Odoo security, ERP data protection, 2FA Odoo, RBAC, cybersecurity Saudi Arabia"
    },
    "/blog/odoo-upgrade-guide-when-why-and-how-to-upgrade-safely": {
      title: "Odoo Upgrade Guide: When, Why & How to Upgrade Safely | Accurates",
      description: "Complete guide on Odoo upgrades. Learn when to upgrade, the benefits of staying current, and our 7-step safe upgrade roadmap.",
      keywords: "Odoo upgrade, Odoo 18 migration, ERP update, database backup, custom module compatibility"
    },
    "/blog/why-odoo-testing-matters-before-go-live": {
      title: "Why Odoo Testing Matters Before Go-Live | Accurates",
      description: "Thorough guide on Odoo testing strategies including UAT, performance testing, and system validation to ensure a successful ERP launch.",
      keywords: "Odoo testing, ERP go-live testing, UAT Odoo, Odoo performance testing, system validation"
    },
    "/blog/how-to-improve-odoo-performance-for-large-databases": {
      title: "How to Improve Odoo Performance for Large Databases | Accurates",
      description: "Expert guide on Odoo performance optimization. Learn about indexing, worker settings, lazy loading, and PostgreSQL tuning for large datasets.",
      keywords: "Odoo performance, Odoo optimization, large database ERP, Odoo workers, PostgreSQL tuning Saudi Arabia"
    },
    "/blog/odoo-api-integration-explained-connecting-odoo-with-other-systems": {
      title: "Odoo API Integration Explained: Connecting Odoo with Other Systems | Accurates",
      description: "Learn how to connect Odoo with e-commerce, logistics, banking, and compliance systems. Comprehensive API integration guide for Saudi businesses.",
      keywords: "Odoo API integration, Odoo integration Saudi Arabia, e-commerce integration, ZATCA integration, logistics integration, ERP API"
    },
    "/blog/erp-to-odoo-migration-step-by-step-guide-saudi-companies": {
      title: "ERP to Odoo Migration: Step-by-Step Guide for Saudi Companies | Accurates",
      description: "Structured roadmap for migrating from legacy ERP to Odoo. Data preparation, compliance validation, and best practices for Saudi enterprises.",
      keywords: "ERP migration to Odoo, Odoo migration Saudi Arabia, legacy ERP transition, SAP to Odoo migration, Oracle to Odoo migration, ERP transformation"
    }
  };

  // Arabic pages
  const arabicMetaData: { [key: string]: { title: string; description: string; keywords: string } } = {
    "/ar": {
      title: "أكيوريت لأنظمة الإدارة | شريك أودو الرسمي في السعودية",
      description: "الشريك الرائد لأودو في السعودية يقدم تنفيذ أنظمة تخطيط موارد المؤسسات والتخصيص والدعم. حوّل عملك بحلول أودو المعتمدة.",
      keywords: "أودو السعودية, تنفيذ ERP, شريك أودو, إدارة الأعمال"
    },
    "/ar/about": {
      title: "من نحن | أكيوريت لأنظمة الإدارة - شريك أودو الموثوق",
      description: "تعرف على أكيوريت لأنظمة الإدارة، شريك أودو الرسمي الموثوق في السعودية مع سنوات من الخبرة في تنفيذ أنظمة تخطيط موارد المؤسسات.",
      keywords: "عن أكيوريت, شريك أودو, استشارات ERP, السعودية"
    },
    "/ar/services": {
      title: "خدمات أودو ERP | التنفيذ والتخصيص والدعم",
      description: "خدمات أودو الشاملة تتضمن التنفيذ والتخصيص والهجرة والتدريب والدعم المستمر للشركات السعودية.",
      keywords: "خدمات أودو, تنفيذ ERP, تخصيص أودو, استشارات الأعمال"
    },
    "/ar/resources": {
      title: "موارد أودو | فيديوهات التدريب ومقالات المدونة والعروض التوضيحية",
      description: "موارد أودو الشاملة تتضمن فيديوهات تدريبية احترافية ومقالات خبراء وعروض مباشرة ونماذج تنفيذ من الشريك الرسمي.",
      keywords: "موارد أودو, فيديوهات تدريبية, مقالات المدونة, عروض توضيحية, نماذج التنفيذ, موارد ERP السعودية"
    },
    "/ar/contact": {
      title: "اتصل بنا | احصل على استشارة أودو اليوم",
      description: "تواصل مع خبراء أودو لدينا في السعودية. اتصل بنا للحصول على استشارة وتنفيذ وخدمات دعم أنظمة تخطيط موارد المؤسسات.",
      keywords: "تواصل مع شريك أودو, استشارة ERP, اتصال السعودية"
    },
    "/ar/services/odoo-implementation-pricing": {
      title: "أسعار تنفيذ أودو | تكاليف ERP الشفافة في السعودية",
      description: "احصل على أسعار تنفيذ أودو الشفافة مع حاسبة التكلفة التفاعلية. وحدات أساسية من 7,000 ريال مع خصومات متدرجة. حلول ERP احترافية مصممة لعملك.",
      keywords: "أسعار تنفيذ أودو, تكاليف ERP السعودية, حاسبة أسعار أودو, تكاليف التنفيذ, أسعار وحدات أودو"
    },
    "/ar/custom-web-apps": {
      title: "تطبيقات ويب مخصصة | حلول مؤسسية للشركات السعودية",
      description: "تطبيقات ويب مخصصة على مستوى المؤسسات مصممة للشركات السعودية. حلول مدعومة من Industry.sa للسلامة المهنية والنقل ومكتب الخدمة والمزيد.",
      keywords: "تطبيقات ويب مخصصة السعودية, تطوير ويب للمؤسسات, حلول Industry.sa, تطبيقات أعمال, برمجيات مدعومة حكومياً"
    },
    "/ar/custom-web-apps/workplace-safety": {
      title: "نظام إدارة السلامة في مكان العمل | تطبيق ويب مخصص",
      description: "نظام شامل لإدارة السلامة في مكان العمل للشركات السعودية. تتبع الحوادث ومراقبة الامتثال وإدارة تقييم المخاطر وضمان الالتزام التنظيمي.",
      keywords: "إدارة السلامة المهنية, تتبع الحوادث, الامتثال للسلامة, تقييم المخاطر, السلامة المهنية السعودية"
    },
    "/ar/custom-web-apps/transportation-management": {
      title: "نظام إدارة النقل | حل الأسطول والخدمات اللوجستية",
      description: "نظام متقدم لإدارة النقل مع تتبع الأسطول في الوقت الفعلي وتحسين المسار وتحليلات أداء السائق وإدارة لوجستية شاملة.",
      keywords: "نظام إدارة النقل, تتبع الأسطول, تحسين المسار, برمجيات اللوجستيات, إدارة الأسطول السعودية"
    },
    "/ar/custom-web-apps/whatsapp-ticket-system": {
      title: "نظام إدارة تذاكر الواتساب | دعم العملاء الآلي",
      description: "نظام ذكي لإدارة تذاكر الواتساب مع إنشاء تذاكر آلي ودعم متعدد القنوات وإشعارات في الوقت الفعلي وتواصل سلس مع العملاء.",
      keywords: "نظام تذاكر واتساب, أتمتة دعم العملاء, إدارة التذاكر, تكامل واتساب, برنامج مكتب المساعدة"
    },
    "/ar/custom-web-apps/enterprise-service-desk": {
      title: "منصة مكتب خدمة المؤسسات | إدارة خدمات تكنولوجيا المعلومات",
      description: "منصة شاملة لمكتب خدمة المؤسسات مع إدارة خدمات تكنولوجيا المعلومات وتتبع الأصول وتكامل قاعدة المعرفة وإمكانيات إدارة الحوادث.",
      keywords: "مكتب خدمة المؤسسات, إدارة خدمات تكنولوجيا المعلومات, ITSM, تتبع الأصول, مكتب مساعدة تكنولوجيا المعلومات"
    },
    "/ar/custom-web-apps/calibration-certificate-system": {
      title: "إدارة شهادات المعايرة | نظام الامتثال والتتبع",
      description: "نظام احترافي لإدارة شهادات المعايرة مع التتبع الآلي وجدولة المعايرة وتقارير الامتثال وسير عمل الشهادات.",
      keywords: "إدارة شهادات المعايرة, تتبع المعايرة, إدارة الامتثال, نظام الشهادات, إدارة الجودة"
    },
    "/ar/custom-web-apps/rig-management-system": {
      title: "نظام إدارة المنصات | إدارة معدات النفط والغاز",
      description: "نظام شامل لإدارة المنصات لعمليات النفط والغاز مع مراقبة المعدات وجدولة الصيانة وتحليلات الأداء والإشراف التشغيلي.",
      keywords: "نظام إدارة المنصات, برمجيات النفط والغاز, إدارة المعدات, جدولة الصيانة, مراقبة المنصات"
    },
    "/ar/blog/odoo-hosting-options-explained-on-premise-vs-cloud-vs-odoo-sh": {
      title: "شرح خيارات استضافة أودو | أكيوريت",
      description: "قارن بين خيارات استضافة أودو: أونلاين، في الموقع، و Odoo.sh. تعرف على المقايضات في التحكم والصيانة وقابلية التوسع لعملك.",
      keywords: "استضافة أودو, أودو أونلاين مقابل Odoo.sh, استضافة ذاتية أودو, توسيع ERP, سحابي مقابل محلي السعودية"
    },
    "/ar/blog/odoo-implementation-methodology-agile-vs-traditional-erp-approaches": {
      title: "منهجية تنفيذ أودو | أكيوريت",
      description: "قارن بين منهجيات Waterfall و Agile لتنفيذ أودو. تعرف على النهج الذي يناسب متطلبات عملك واحتياجات الامتثال.",
      keywords: "منهجية تنفيذ أودو, أجايل ERP, ووترفول مقابل أجايل, إدارة مشاريع أودو, تنفيذ ERP السعودية"
    },
    "/ar/blog/what-is-odoo-amc-support-maintenance-and-sla-explained": {
      title: "ما هو Odoo AMC؟ شرح الدعم والصيانة | أكيوريت",
      description: "تعرف على عقود الصيانة السنوية لـ Odoo. اكتشف فوائد فرق الدعم المخصصة والتحديثات المنتظمة وأوقات الاستجابة المضمونة.",
      keywords: "أودو AMC, عقد صيانة سنوي, دعم أودو السعودية, صيانة ERP, اتفاقية مستوى الخدمة أودو"
    },
    "/ar/blog/odoo-support-services-explained-what-to-expect-after-go-live": {
      title: "شرح خدمات دعم Odoo بعد الانطلاق | أكيوريت",
      description: "تعرف على أهمية دعم Odoo بعد الانطلاق المباشر. اكتشف خدمات مكتب المساعدة، والصيانة، والتدريب، والتحسينات المستمرة.",
      keywords: "دعم أودو, صيانة ERP, دعم ما بعد التنفيذ, اتفاقيات مستوى الخدمة أودو, خدمات مكتب المساعدة"
    },
    "/ar/blog/odoo-security-best-practices-for-enterprise-and-sme-users": {
      title: "أفضل ممارسات أمان Odoo | أكيوريت",
      description: "تأكد من سلامة بيانات Odoo الخاصة بك من خلال أفضل ممارسات الأمان لدينا. تغطي RBAC و 2FA والتشفير والمراجعات الأمنية المنتظمة.",
      keywords: "أمان أودو, حماية بيانات ERP, المصادقة الثنائية أودو, التحكم في الوصول, الأمن السيبراني السعودية"
    },
    "/ar/blog/odoo-upgrade-guide-when-why-and-how-to-upgrade-safely": {
      title: "دليل ترقية Odoo | أكيوريت",
      description: "دليل كامل حول ترقيات Odoo. تعرف على متى يجب الترقية، وفوائد البقاء على اطلاع، وخارطة طريق الترقية الآمنة المكونة من 7 خطوات.",
      keywords: "ترقية أودو, هجرة أودو 18, تحديث ERP, نسخ احتياطي لقاعدة البيانات, توافق الوحدات المخصصة"
    },
    "/ar/blog/why-odoo-testing-matters-before-go-live": {
      title: "أهمية اختبار Odoo قبل الانطلاق | أكيوريت",
      description: "دليل شامل حول استراتيجيات اختبار Odoo بما في ذلك اختبار قبول المستخدم، واختبار الأداء، والتحقق من النظام لضمان انطلاق ناجح.",
      keywords: "اختبار أودو, اختبار انطلاق ERP, UAT أودو, اختبار أداء أودو, التحقق من النظام"
    },
    "/ar/blog/how-to-improve-odoo-performance-for-large-databases": {
      title: "تحسين أداء Odoo لقواعد البيانات الضخمة | أكيوريت",
      description: "دليل الخبراء حول تحسين أداء Odoo. تعرف على الفهرسة، إعدادات العمال، التحميل الكسول، وضبط PostgreSQL للبيانات الضخمة.",
      keywords: "أداء أودو, تحسين أودو, قاعدة بيانات ضخمة, عمال أودو, ضبط PostgreSQL السعودية"
    },
    "/ar/blog/odoo-api-integration-explained-connecting-odoo-with-other-systems": {
      title: "شرح تكامل Odoo API: ربط Odoo مع الأنظمة الأخرى | Accurates",
      description: "تعرف على كيفية ربط Odoo بأنظمة التجارة الإلكترونية والخدمات اللوجستية والبنوك وبوابات الامتثال. دليل شامل لتكامل API للشركات السعودية.",
      keywords: "تكامل Odoo API, ربط أودو السعودية, تكامل التجارة الإلكترونية, تكامل زاتكا, تكامل الخدمات اللوجستية"
    },
    "/ar/blog/erp-to-odoo-migration-step-by-step-guide-saudi-companies": {
      title: "الهجرة من ERP إلى Odoo: دليل خطوة بخطوة للشركات السعودية | Accurates",
      description: "خارطة طريق منظمة للهجرة من أنظمة ERP القديمة إلى Odoo. تجهيز البيانات، التحقق من الامتثال، وأفضل الممارسات للمؤسسات السعودية.",
      keywords: "الهجرة إلى أودو, انتقال ERP السعودية, هجرة ساب إلى أودو, هجرة أوراكل إلى أودو, تحول رقمي"
    },
    "/ar/blog/odoo-customization-when-standard-odoo-is-not-enough-for-saudi-businesses": {
      title: "تخصيص Odoo للشركات السعودية | متى لا يكفي Odoo القياسي | Accurates",
      description: "دليل حول متى يكون تخصيص Odoo ضرورياً وكيفية القيام به بشكل صحيح لتجنب الديون التقنية في الشركات السعودية.",
      keywords: "تخصيص أودو السعودية, تطوير أودو, استشارات أودو, حلول مخصصة"
    }
  };

  // Check for Arabic pages first
  if (arabicMetaData[urlPath]) {
    return arabicMetaData[urlPath];
  }

  // Check for English pages
  if (pageMetaData[urlPath]) {
    return pageMetaData[urlPath];
  }

  // Handle dynamic location pages
  if (urlPath.includes("odoo-") && urlPath.includes("-in-")) {
    const location = urlPath.split("-in-")[1].replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());
    if (urlPath.includes("consultation")) {
      return {
        title: `Odoo Consultation in ${location} | Expert ERP Advisory Services`,
        description: `Professional Odoo consultation services in ${location}. Expert ERP advisory and implementation planning from certified Odoo partners.`,
        keywords: `Odoo consultation ${location}, ERP advisory ${location}, Odoo partner ${location}`
      };
    } else if (urlPath.includes("implementation")) {
      return {
        title: `Odoo Implementation in ${location} | Professional ERP Setup`,
        description: `Expert Odoo implementation services in ${location}. Professional ERP setup, configuration, and deployment by certified partners.`,
        keywords: `Odoo implementation ${location}, ERP setup ${location}, Odoo partner ${location}`
      };
    }
  }

  // Handle blog posts
  if (urlPath.includes("/blog/")) {
    return {
      title: "Odoo ERP Blog | Implementation Insights & Best Practices",
      description: "Expert insights on Odoo ERP implementation, best practices, and business optimization strategies from certified Odoo consultants.",
      keywords: "Odoo blog, ERP implementation, business optimization, Odoo best practices"
    };
  }

  // Handle Privacy Policy for TMS Drivers App
  if (urlPath.includes("/privacy-policy-tms-drivers-app")) {
    return {
      title: "Privacy Policy - TMS Drivers App | Accurate Management Systems",
      description: "Google Play compliant privacy policy for Accurate TMS Drivers App. Learn how we collect, use, and protect driver data.",
      keywords: "TMS Drivers app privacy policy, Google Play compliant, data protection, transport management"
    };
  }

  // Handle Investor Document
  if (urlPath.includes("/investor-document")) {
    return {
      title: "AI-Driven Managed Transportation Platform | Investor Document",
      description: "Comprehensive investor document for AI-driven managed transportation coordination platform. 4PL model, asset-light, scalable logistics solution.",
      keywords: "managed transportation platform, 4PL, investment opportunity, logistics, Saudi Arabia"
    };
  }

  // Default fallback
  return {
    title: "Accurate Management Systems | Official Odoo Partner in Saudi Arabia",
    description: "Professional Odoo ERP services from Accurate Management Systems, your trusted Odoo partner in Saudi Arabia.",
    keywords: "Odoo Saudi Arabia, ERP solutions, business management"
  };
}

export function registerSeoMiddleware(app: Express): void {
  // SEO Meta Tag Injection Middleware - must be before Vite middleware
  app.use("*", async (req, res, next) => {
    try {
      // Skip API routes, static files, and special routes
      if (req.path.startsWith("/api/") || 
          req.path.startsWith("/attached_assets/") || 
          req.path.includes(".") ||
          req.path === "/sitemap.xml" ||
          req.path === "/robots.txt") {
        return next();
      }

      // Generate dynamic meta tags for the page
      const metaTags = await generatePageMetaTags(req.path);
      
      // Override the response to inject meta tags into HTML
      const originalSend = res.send;
      res.send = function(data: any) {
        // Only process HTML responses with proper DOCTYPE
        if (typeof data === 'string' && 
            data.includes('<!DOCTYPE html') && 
            data.includes('<html') &&
            (res.get('Content-Type') || '').includes('text/html')) {
          
          // Escape quotes for safe injection
          const safeTitle = metaTags.title.replace(/"/g, '&quot;');
          const safeDescription = metaTags.description.replace(/"/g, '&quot;');
          const safeKeywords = metaTags.keywords.replace(/"/g, '&quot;');
          
          // CRITICAL SEO FIX: Set HTML lang attribute based on path for proper search engine language detection
          const isArabicPage = req.path.startsWith('/ar');
          const langAttribute = isArabicPage ? 'ar' : 'en';
          data = data.replace(
            /<html lang="[^"]*">/,
            `<html lang="${langAttribute}">`
          );
          
          // Replace default meta tags with page-specific ones
          data = data.replace(
            /<title>.*?<\/title>/,
            `<title>${safeTitle}</title>`
          );
          
          data = data.replace(
            /<meta name="description" content=".*?" \/>/,
            `<meta name="description" content="${safeDescription}" />`
          );
          
          data = data.replace(
            /<meta name="keywords" content=".*?" \/>/,
            `<meta name="keywords" content="${safeKeywords}" />`
          );
          
          // Add Open Graph and Twitter Card meta tags
          const socialMetaTags = `
    <meta property="og:title" content="${safeTitle}" />
    <meta property="og:description" content="${safeDescription}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://accurates.com.sa${req.path}" />
    <meta property="og:image" content="https://accurates.com.sa/accurate-logo.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${safeTitle}" />
    <meta name="twitter:description" content="${safeDescription}" />
    <meta name="twitter:image" content="https://accurates.com.sa/accurate-logo.png" />`;
          
          // Insert social meta tags after the existing meta tags
          data = data.replace(
            /(<meta name="keywords"[^>]*>)/,
            `$1${socialMetaTags}`
          );
        }
        return originalSend.call(this, data);
      };
      
      next();
    } catch (error) {
      console.error('SEO middleware error:', error);
      next();
    }
  });
}

export async function registerRoutes(app: Express): Promise<Server> {

  // Redirect old training-videos URLs to new training-materials URLs
  app.get('/resources/training-videos', (req, res) => {
    res.redirect(301, '/resources/training-materials');
  });
  
  app.get('/ar/resources/training-videos', (req, res) => {
    res.redirect(301, '/ar/resources/training-materials');
  });

  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, phone, company, service, message } = req.body;
      
      if (!name || !email || !message) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      // Save to database
      await storage.createContactSubmission({
        name,
        email,
        phone: phone || null,
        company: company || null,
        service: service || "General Inquiry",
        message
      });

      // Send email notification
      await sendContactFormEmail({
        name,
        email,
        phone: phone || "Not provided",
        company: company || "Not provided", 
        service: service || "General Inquiry",
        message
      });

      // Send auto-reply
      await sendAutoReply(email, name);

      res.json({ success: true });
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(500).json({ error: "Failed to send message" });
    }
  });

  // Create new contact submission with validation
  app.post("/api/contact-submissions", async (req, res) => {
    try {
      // Enhanced validation schema for required fields
      const leadSubmissionSchema = insertContactSubmissionSchema.extend({
        name: z.string().min(2, "Name must be at least 2 characters").max(100),
        phone: z.string().min(8, "Phone number must be at least 8 characters").max(20),
        company: z.string().min(2, "Company name is required").max(100),
        city: z.string().min(2, "City is required").max(50),
        service: z.string().min(1, "Service selection is required").max(50),
      });

      // Validate request body
      const validationResult = leadSubmissionSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: "Validation failed", 
          details: validationResult.error.issues.map(issue => ({
            field: issue.path.join('.'),
            message: issue.message
          }))
        });
      }

      const validatedData = validationResult.data;

      // Save to database
      const submission = await storage.createContactSubmission({
        name: validatedData.name,
        email: validatedData.email || null,
        phone: validatedData.phone,
        company: validatedData.company,
        service: validatedData.service,
        message: validatedData.message || null,
        city: validatedData.city,
        utmSource: validatedData.utmSource || null,
        utmMedium: validatedData.utmMedium || null,
        utmCampaign: validatedData.utmCampaign || null,
        utmTerm: validatedData.utmTerm || null,
        utmContent: validatedData.utmContent || null,
        gclid: validatedData.gclid || null
      });

      // Send email notification
      await sendContactFormEmail({
        name: validatedData.name,
        email: validatedData.email || "Not provided",
        phone: validatedData.phone,
        company: validatedData.company, 
        service: validatedData.service,
        message: validatedData.message || "No additional message provided"
      });

      // Send auto-reply (only if email is provided)
      if (validatedData.email) {
        await sendAutoReply(validatedData.email, validatedData.name);
      }

      res.json({ success: true, id: submission.id });
    } catch (error) {
      console.error("Contact submission error:", error);
      res.status(500).json({ error: "Failed to create submission" });
    }
  });

  // Get all contact submissions (admin)
  app.get("/api/contact-submissions", async (req, res) => {
    try {
      const submissions = await storage.getAllContactSubmissions();
      res.json(submissions);
    } catch (error) {
      console.error("Error fetching contact submissions:", error);
      res.status(500).json({ error: "Failed to fetch submissions" });
    }
  });

  // Get hreflang links for a specific page
  app.get("/api/hreflang/:path(*)", async (req, res) => {
    try {
      const path = req.params.path;
      const slug = path.startsWith('/') ? path : '/' + path;
      
      const pageData = await storage.getPageWithAlternate(slug);
      
      if (!pageData) {
        return res.json({ alternateLanguages: [] });
      }
      
      const alternateLanguages = [];
      
      // Add current page
      alternateLanguages.push({
        lang: pageData.page.language,
        url: `https://accurates.com.sa${pageData.page.slug}`
      });
      
      // Add alternate page if it exists
      if (pageData.alternate) {
        alternateLanguages.push({
          lang: pageData.alternate.language,
          url: `https://accurates.com.sa${pageData.alternate.slug}`
        });
      }
      
      res.json({ alternateLanguages });
    } catch (error) {
      console.error("Error fetching hreflang data:", error);
      res.status(500).json({ error: "Failed to fetch hreflang data" });
    }
  });

  // Sitemap generation
  app.get("/sitemap.xml", async (req, res) => {
    try {
      const sitemap = await generateSitemap();
      res.setHeader('Content-Type', 'application/xml');
      res.send(sitemap);
    } catch (error) {
      console.error("Error generating sitemap:", error);
      res.status(500).send("Error generating sitemap");
    }
  });

  // Serve static files
  app.use('/attached_assets', (req, res, next) => {
    const filePath = path.join(process.cwd(), 'attached_assets', req.path);
    if (fs.existsSync(filePath)) {
      res.sendFile(filePath);
    } else {
      next();
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { sendContactFormEmail, sendAutoReply } from "./gmail";
import { generateSitemap } from "./sitemap";
import fs from "fs";
import path from "path";

// Generate page-specific meta tags for SEO
function generatePageMetaTags(path: string): { title: string; description: string; keywords: string } {
  // Comprehensive meta data for all pages
  const pageMetaData: { [key: string]: { title: string; description: string; keywords: string } } = {
    "/": {
      title: "Accurate Management System | Certified Odoo Silver Partner in Saudi Arabia",
      description: "Leading Odoo Silver Partner in Saudi Arabia offering ERP implementation, customization & support. Transform your business with our certified Odoo solutions.",
      keywords: "Odoo Saudi Arabia, ERP implementation, Odoo partner, business management, Accurate Management Systems"
    },
    "/about": {
      title: "About Us | Accurate Management Systems - Your Trusted Odoo Partner",
      description: "Learn about Accurate Management Systems, your trusted Odoo Silver Partner in Saudi Arabia with years of ERP implementation experience.",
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
    "/solutions": {
      title: "Odoo ERP Solutions | Industry-Specific Business Solutions",
      description: "Discover comprehensive Odoo ERP solutions tailored for various industries including manufacturing, finance, healthcare, and retail.",
      keywords: "Odoo solutions, ERP solutions, industry solutions, business solutions"
    },
    "/solutions/manufacturing": {
      title: "Odoo Manufacturing Solutions | Production Management ERP",
      description: "Comprehensive Odoo manufacturing solutions for production planning, inventory management, quality control, and supply chain optimization.",
      keywords: "Odoo manufacturing, production management, inventory control, supply chain"
    },
    "/solutions/finance-management": {
      title: "Odoo Finance Management | Accounting & Financial ERP Solutions",
      description: "Complete financial management solutions with Odoo ERP including accounting, invoicing, budgeting, and financial reporting.",
      keywords: "Odoo accounting, financial management, invoicing, budgeting, financial reporting"
    },
    "/solutions/hrms": {
      title: "Odoo HRMS | Human Resource Management Solutions",
      description: "Comprehensive HR management solutions with Odoo including employee management, payroll, attendance, and performance tracking.",
      keywords: "Odoo HRMS, human resources, payroll management, employee management, attendance tracking"
    },
    "/resources/training-videos": {
      title: "Odoo Training Videos | Comprehensive Learning Resources",
      description: "Access comprehensive Odoo training videos and documentation covering all modules. Learn Odoo from basic to advanced levels.",
      keywords: "Odoo training videos, ERP tutorials, Odoo documentation, learning resources"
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
    }
  };

  // Arabic pages
  const arabicMetaData: { [key: string]: { title: string; description: string; keywords: string } } = {
    "/ar": {
      title: "أكيوريت لأنظمة الإدارة | شريك أودو الفضي المعتمد في السعودية",
      description: "الشريك الرائد لأودو في السعودية يقدم تنفيذ أنظمة تخطيط موارد المؤسسات والتخصيص والدعم. حوّل عملك بحلول أودو المعتمدة.",
      keywords: "أودو السعودية, تنفيذ ERP, شريك أودو, إدارة الأعمال"
    },
    "/ar/about": {
      title: "من نحن | أكيوريت لأنظمة الإدارة - شريك أودو الموثوق",
      description: "تعرف على أكيوريت لأنظمة الإدارة، شريك أودو الفضي الموثوق في السعودية مع سنوات من الخبرة في تنفيذ أنظمة تخطيط موارد المؤسسات.",
      keywords: "عن أكيوريت, شريك أودو, استشارات ERP, السعودية"
    },
    "/ar/services": {
      title: "خدمات أودو ERP | التنفيذ والتخصيص والدعم",
      description: "خدمات أودو الشاملة تتضمن التنفيذ والتخصيص والهجرة والتدريب والدعم المستمر للشركات السعودية.",
      keywords: "خدمات أودو, تنفيذ ERP, تخصيص أودو, استشارات الأعمال"
    },
    "/ar/contact": {
      title: "اتصل بنا | احصل على استشارة أودو اليوم",
      description: "تواصل مع خبراء أودو لدينا في السعودية. اتصل بنا للحصول على استشارة وتنفيذ وخدمات دعم أنظمة تخطيط موارد المؤسسات.",
      keywords: "تواصل مع شريك أودو, استشارة ERP, اتصال السعودية"
    }
  };

  // Check for Arabic pages first
  if (arabicMetaData[path]) {
    return arabicMetaData[path];
  }

  // Check for English pages
  if (pageMetaData[path]) {
    return pageMetaData[path];
  }

  // Handle dynamic location pages
  if (path.includes("odoo-") && path.includes("-in-")) {
    const location = path.split("-in-")[1].replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());
    if (path.includes("consultation")) {
      return {
        title: `Odoo Consultation in ${location} | Expert ERP Advisory Services`,
        description: `Professional Odoo consultation services in ${location}. Expert ERP advisory and implementation planning from certified Odoo partners.`,
        keywords: `Odoo consultation ${location}, ERP advisory ${location}, Odoo partner ${location}`
      };
    } else if (path.includes("implementation")) {
      return {
        title: `Odoo Implementation in ${location} | Professional ERP Setup`,
        description: `Expert Odoo implementation services in ${location}. Professional ERP setup, configuration, and deployment by certified partners.`,
        keywords: `Odoo implementation ${location}, ERP setup ${location}, Odoo partner ${location}`
      };
    }
  }

  // Handle blog posts
  if (path.includes("/blog/")) {
    return {
      title: "Odoo ERP Blog | Implementation Insights & Best Practices",
      description: "Expert insights on Odoo ERP implementation, best practices, and business optimization strategies from certified Odoo consultants.",
      keywords: "Odoo blog, ERP implementation, business optimization, Odoo best practices"
    };
  }

  // Default fallback
  return {
    title: "Accurate Management Systems | Certified Odoo Silver Partner in Saudi Arabia",
    description: "Professional Odoo ERP services from Accurate Management Systems, your trusted Odoo partner in Saudi Arabia.",
    keywords: "Odoo Saudi Arabia, ERP solutions, business management"
  };
}

export async function registerRoutes(app: Express): Promise<Server> {
  // SEO Meta Tag Injection Middleware - must be before other routes
  app.get("*", (req, res, next) => {
    // Skip API routes, static files, and special routes
    if (req.path.startsWith("/api/") || 
        req.path.startsWith("/assets/") || 
        req.path.includes(".") ||
        req.path === "/sitemap.xml" ||
        req.path === "/robots.txt") {
      return next();
    }

    // Generate dynamic meta tags for the page
    const metaTags = generatePageMetaTags(req.path);
    
    // Read the index.html template
    const fs = require('fs');
    const path = require('path');
    
    try {
      const indexPath = path.resolve(process.cwd(), "client/index.html");
      let html = fs.readFileSync(indexPath, 'utf-8');
      
      // Replace default meta tags with page-specific ones
      html = html.replace(
        /<title>.*?<\/title>/,
        `<title>${metaTags.title}</title>`
      );
      
      html = html.replace(
        /<meta name="description" content=".*?" \/>/,
        `<meta name="description" content="${metaTags.description}" />`
      );
      
      html = html.replace(
        /<meta name="keywords" content=".*?" \/>/,
        `<meta name="keywords" content="${metaTags.keywords}" />`
      );
      
      // Add Open Graph and Twitter Card meta tags
      const ogTags = `
    <meta property="og:title" content="${metaTags.title}" />
    <meta property="og:description" content="${metaTags.description}" />
    <meta property="og:url" content="https://accurates.com.sa${req.path}" />
    <meta property="og:type" content="website" />
    <meta property="og:image" content="https://accurates.com.sa/accurate-logo.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${metaTags.title}" />
    <meta name="twitter:description" content="${metaTags.description}" />
    <meta name="twitter:image" content="https://accurates.com.sa/accurate-logo.png" />`;
      
      html = html.replace('</head>', `${ogTags}\n  </head>`);
      
      res.set('Content-Type', 'text/html');
      res.send(html);
    } catch (error) {
      console.error("Error serving dynamic meta tags:", error);
      next();
    }
  });

  // Direct redirects
  app.get("/training", (req, res) => {
    return res.redirect(301, "/services/odoo-training");
  });

  app.get("/ar/training", (req, res) => {
    return res.redirect(301, "/ar/services/odoo-training");
  });

  // Redirect middleware - handle redirects before other routes
  // Temporarily disabled to resolve database connection issues
  // app.use(async (req, res, next) => {
  //   try {
  //     const redirect = await storage.getRedirectByFromPath(req.path);
  //     if (redirect && redirect.isActive) {
  //       return res.redirect(redirect.statusCode || 301, redirect.toPath);
  //     }
  //   } catch (error) {
  //     console.error("Redirect check error:", error);
  //   }
  //   next();
  // });

  // Simple session storage for admin authentication
  let isAdminAuthenticated = false;

  // Authentication endpoints
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      // Admin credentials
      const ADMIN_USERNAME = "admin";
      const ADMIN_PASSWORD = "Acc#786";
      
      if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        isAdminAuthenticated = true;
        return res.status(200).json({ message: "Login successful" });
      } else {
        return res.status(401).json({ message: "Invalid credentials" });
      }
    } catch (error) {
      console.error("Login error:", error);
      return res.status(500).json({ message: "Login failed" });
    }
  });

  app.get("/api/auth/check", async (req, res) => {
    if (isAdminAuthenticated) {
      return res.status(200).json({ authenticated: true });
    } else {
      return res.status(401).json({ authenticated: false });
    }
  });

  app.post("/api/auth/logout", async (req, res) => {
    isAdminAuthenticated = false;
    return res.status(200).json({ message: "Logged out successfully" });
  });

  // Admin middleware
  const adminAuth = (req: any, res: any, next: any) => {
    if (!isAdminAuthenticated) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    next();
  };

  // Sitemap.xml for SEO optimization
  app.get('/sitemap.xml', async (req, res) => {
    try {
      res.set('Content-Type', 'application/xml');
      const sitemapContent = await generateSitemap();
      res.send(sitemapContent);
    } catch (error) {
      console.error('Error generating sitemap:', error);
      res.status(500).send('Error generating sitemap');
    }
  });

  // Robots.txt for search engine crawling instructions
  app.get('/robots.txt', (req, res) => {
    res.set('Content-Type', 'text/plain');
    res.send(`User-agent: *
Allow: /

# Sitemaps
Sitemap: https://accurates.com.sa/sitemap.xml

# Crawl-delay for respectful crawling
Crawl-delay: 1

# Disallow admin areas
Disallow: /admin
Disallow: /api/

# Allow important pages
Allow: /
Allow: /about
Allow: /services
Allow: /solutions
Allow: /contact
Allow: /clients
Allow: /blog
Allow: /ar/`);
  });

  // Admin route to view contact submissions
  app.get("/api/admin/contacts", async (req, res) => {
    try {
      const submissions = await storage.getAllContactSubmissions();
      res.json(submissions);
    } catch (error) {
      console.error("Error fetching contact submissions:", error);
      res.status(500).json({ message: "Failed to fetch contact submissions" });
    }
  });

  // Pages API endpoints
  app.get("/api/pages", async (req, res) => {
    try {
      const pages = await storage.getAllPages();
      res.json(pages);
    } catch (error) {
      console.error("Error fetching pages:", error);
      res.status(500).json({ message: "Failed to fetch pages" });
    }
  });

  app.post("/api/pages", async (req, res) => {
    try {
      const page = await storage.createPage(req.body);
      res.status(201).json(page);
    } catch (error) {
      console.error("Error creating page:", error);
      res.status(500).json({ message: "Failed to create page" });
    }
  });

  app.patch("/api/pages/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const page = await storage.updatePage(id, req.body);
      res.json(page);
    } catch (error) {
      console.error("Error updating page:", error);
      res.status(500).json({ message: "Failed to update page" });
    }
  });

  app.delete("/api/pages/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deletePage(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting page:", error);
      res.status(500).json({ message: "Failed to delete page" });
    }
  });

  app.post("/api/pages/populate", async (req, res) => {
    try {
      // Define all the website pages with their SEO information
      const websitePages = [
        // English pages
        { title: "Home", slug: "/", component: "Home", seoTitle: "Accurate Management System - Certified Odoo Silver Partner in Saudi Arabia", seoDescription: "Leading Odoo ERP solutions provider in Saudi Arabia. Certified Silver Partner offering implementation, customization, and support services for digital transformation.", seoKeywords: "Odoo Saudi Arabia, ERP implementation, Odoo Silver Partner, business automation", isActive: true, language: "en" },
        { title: "About Us", slug: "/about", component: "About", seoTitle: "About Accurate Management System - Odoo Experts in Saudi Arabia", seoDescription: "Learn about our expertise in Odoo ERP solutions, certified team, and commitment to digital transformation in Saudi Arabia.", seoKeywords: "Odoo experts, ERP consultants, Saudi Arabia, digital transformation", isActive: true, language: "en" },
        { title: "Services", slug: "/services", component: "Services", seoTitle: "Odoo ERP Services - Implementation, Customization & Support", seoDescription: "Comprehensive Odoo ERP services including implementation, customization, migration, training, and ongoing support for businesses in Saudi Arabia.", seoKeywords: "Odoo services, ERP implementation, customization, migration, support", isActive: true, language: "en" },
        { title: "Training Videos", slug: "/resources/training-videos", component: "OdooTraining", seoTitle: "Odoo Training Videos - Comprehensive Video Tutorials & Documentation", seoDescription: "Comprehensive Odoo training materials with video tutorials covering all modules. Learn Odoo from basic to advanced level.", seoKeywords: "Odoo training, video tutorials, documentation, learning, resources", isActive: true, language: "en" },
        { title: "Contact", slug: "/contact", component: "Contact", seoTitle: "Contact Accurate Management System - Get Your Odoo Quote", seoDescription: "Contact our Odoo experts for consultation, implementation quotes, and support. Serving businesses across Saudi Arabia.", seoKeywords: "contact Odoo partner, consultation, quote, Saudi Arabia", isActive: true, language: "en" },
        { title: "Blog", slug: "/blog", component: "Blog", seoTitle: "Odoo ERP Blog - Tips, Guides & Best Practices", seoDescription: "Stay updated with latest Odoo tips, implementation guides, and ERP best practices from our certified experts.", seoKeywords: "Odoo blog, ERP tips, implementation guides, best practices", isActive: true, language: "en" },
        
        // Service pages
        { title: "Odoo Consultation", slug: "/services/odoo-consultation", component: "OdooConsultation", seoTitle: "Expert Odoo Consultation Services in Saudi Arabia", seoDescription: "Professional Odoo consultation services to assess your business needs and design the perfect ERP solution.", seoKeywords: "Odoo consultation, ERP assessment, business analysis", isActive: true, language: "en" },
        { title: "Odoo Implementation", slug: "/services/odoo-implementation", component: "OdooImplementation", seoTitle: "Professional Odoo ERP Implementation Services", seoDescription: "End-to-end Odoo implementation services with guaranteed success and minimal business disruption.", seoKeywords: "Odoo implementation, ERP deployment, system integration", isActive: true, language: "en" },
        { title: "Odoo Customization", slug: "/services/odoo-customization", component: "OdooCustomization", seoTitle: "Custom Odoo Development & Modification Services", seoDescription: "Tailor Odoo to your specific business needs with our expert customization and development services.", seoKeywords: "Odoo customization, custom development, business requirements", isActive: true, language: "en" },
        { title: "Odoo Training & Support", slug: "/services/odoo-training-support", component: "OdooTrainingSupport", seoTitle: "Odoo Training & Ongoing Support Services", seoDescription: "Comprehensive Odoo training programs and ongoing support to ensure your team masters the system.", seoKeywords: "Odoo training, support services, user education", isActive: true, language: "en" },
        { title: "Odoo Training Services", slug: "/services/odoo-training", component: "OdooTrainingService", seoTitle: "Professional Odoo Training Services - Certified Programs in Saudi Arabia", seoDescription: "Comprehensive Odoo training programs for users, administrators, and developers. Certified training with hands-on experience and ongoing support in Saudi Arabia.", seoKeywords: "Odoo training Saudi Arabia, ERP training programs, Odoo certification, user training, administrator training", isActive: true, language: "en" },
        { title: "ZATCA E-Invoicing", slug: "/services/zatca-e-invoicing", component: "ZatcaInvoicing", seoTitle: "ZATCA E-Invoicing Compliance with Odoo", seoDescription: "Ensure ZATCA compliance with our specialized Odoo e-invoicing solutions for Saudi Arabian businesses.", seoKeywords: "ZATCA compliance, e-invoicing, Saudi Arabia, Odoo integration", isActive: true, language: "en" },
        
        // Location pages
        { title: "Odoo Riyadh", slug: "/odoo-riyadh", component: "OdooRiyadh", seoTitle: "Odoo ERP Services in Riyadh - Implementation & Support", seoDescription: "Leading Odoo ERP services in Riyadh. Professional implementation, customization, and support for businesses.", seoKeywords: "Odoo Riyadh, ERP services Riyadh, Odoo implementation", isActive: true, language: "en" },
        { title: "Odoo Dammam", slug: "/odoo-dammam", component: "OdooDammam", seoTitle: "Odoo ERP Solutions in Dammam - Expert Implementation", seoDescription: "Professional Odoo ERP services in Dammam. Certified partner providing implementation and ongoing support.", seoKeywords: "Odoo Dammam, ERP Dammam, Odoo services", isActive: true, language: "en" },
        { title: "Odoo Jeddah", slug: "/odoo-jeddah", component: "OdooJeddah", seoTitle: "Odoo ERP Services in Jeddah - Professional Implementation", seoDescription: "Expert Odoo ERP services in Jeddah. Complete implementation, customization, and support solutions.", seoKeywords: "Odoo Jeddah, ERP services Jeddah, implementation", isActive: true, language: "en" },
        
        // Arabic pages
        { title: "الرئيسية", slug: "/ar", component: "Home", seoTitle: "شركة أكيوريت للإدارة - شريك أودو الفضي المعتمد في السعودية", seoDescription: "مزود حلول أودو الرائد في السعودية. شريك فضي معتمد يقدم خدمات التنفيذ والتخصيص والدعم للتحول الرقمي.", seoKeywords: "أودو السعودية, تنفيذ ERP, شريك أودو فضي, أتمتة الأعمال", isActive: true, language: "ar" },
        { title: "معلومات عنا", slug: "/ar/about", component: "About", seoTitle: "معلومات عن أكيوريت - خبراء أودو في السعودية", seoDescription: "تعرف على خبرتنا في حلول أودو ERP وفريقنا المعتمد والتزامنا بالتحول الرقمي في السعودية.", seoKeywords: "خبراء أودو, استشاريو ERP, السعودية, التحول الرقمي", isActive: true, language: "ar" },
        { title: "خدمات تدريب أودو", slug: "/ar/services/odoo-training", component: "OdooTrainingService", seoTitle: "خدمات تدريب أودو الاحترافية - برامج معتمدة في السعودية", seoDescription: "برامج تدريب أودو شاملة للمستخدمين ومديري النظام والمطورين. تدريب معتمد مع خبرة عملية ودعم مستمر في السعودية.", seoKeywords: "تدريب أودو السعودية, برامج تدريب ERP, شهادة أودو, تدريب المستخدمين, تدريب المديرين", isActive: true, language: "ar" },
        { title: "فيديوهات التدريب", slug: "/ar/resources/training-videos", component: "OdooTraining", seoTitle: "فيديوهات تدريب أودو - دروس فيديو شاملة ووثائق", seoDescription: "مواد تدريبية شاملة لأودو مع دروس فيديو تغطي جميع الوحدات. تعلم أودو من المستوى الأساسي إلى المتقدم.", seoKeywords: "تدريب أودو, دروس فيديو, وثائق, تعلم, موارد", isActive: true, language: "ar" },
        { title: "اتصل بنا", slug: "/ar/contact", component: "Contact", seoTitle: "اتصل بأكيوريت - احصل على عرض أسعار أودو", seoDescription: "تواصل مع خبراء أودو لدينا للاستشارة وعروض أسعار التنفيذ والدعم. نخدم الشركات في جميع أنحاء السعودية.", seoKeywords: "تواصل مع شريك أودو, استشارة, عرض أسعار, السعودية", isActive: true, language: "ar" }
      ];

      // Insert all pages
      for (const pageData of websitePages) {
        await storage.createPage(pageData);
      }

      res.json({ message: `Successfully populated ${websitePages.length} pages` });
    } catch (error) {
      console.error("Error populating pages:", error);
      res.status(500).json({ message: "Failed to populate pages" });
    }
  });

  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, phone, company, service, message } = req.body;
      
      // Validate required fields
      if (!name || !email || !message) {
        return res.status(400).json({ 
          message: "Missing required fields. Please provide name, email and message." 
        });
      }
      
      // Store contact submission in database FIRST (always succeeds)
      const submission = await storage.createContactSubmission({
        name,
        email,
        phone: phone || null,
        company: company || null,
        service: service || null,
        message
      });
      
      console.log("Contact submission saved to database:", {
        id: submission.id,
        name: submission.name,
        email: submission.email,
        timestamp: submission.createdAt
      });
      
      // Try to send email notification (optional - contact is already saved)
      let emailSent = false;
      try {
        await sendContactFormEmail({
          name,
          email,
          phone,
          company,
          service,
          message
        });
        await sendAutoReply(email, name);
        emailSent = true;
        console.log("Email notifications sent successfully");
      } catch (emailError) {
        console.log("Email notification failed, but contact saved to database. Email service needs proper API key.");
      }
      
      // Always return success since contact is saved to database
      return res.status(200).json({ 
        message: "Thank you for your message. We have received your inquiry and will get back to you within 24 hours.",
        emailSent
      });
      
    } catch (error) {
      console.error("Error processing contact form:", error);
      return res.status(500).json({ 
        message: "An error occurred while processing your request. Please try again later." 
      });
    }
  });

  // Newsletter subscription endpoint
  app.post("/api/subscribe", async (req, res) => {
    try {
      const { email } = req.body;
      
      if (!email) {
        return res.status(400).json({ 
          message: "Email address is required." 
        });
      }
      
      // In a production environment, this would:
      // 1. Validate the email format
      // 2. Check if the email is already subscribed
      // 3. Add the email to a newsletter service like Mailchimp
      
      console.log("Newsletter subscription:", {
        email,
        timestamp: new Date().toISOString()
      });
      
      return res.status(200).json({ 
        message: "Thank you for subscribing to our newsletter!" 
      });
    } catch (error) {
      console.error("Error processing subscription:", error);
      return res.status(500).json({ 
        message: "An error occurred while processing your subscription. Please try again later." 
      });
    }
  });

  // Example endpoint for demo request
  app.post("/api/schedule-demo", async (req, res) => {
    try {
      const { name, email, phone, company, preferredDate, message } = req.body;
      
      if (!name || !email || !phone || !preferredDate) {
        return res.status(400).json({ 
          message: "Missing required fields. Please provide name, email, phone and preferred date." 
        });
      }
      
      console.log("Demo request received:", {
        name,
        email,
        phone,
        company: company || "Not provided",
        preferredDate,
        message: message || "No additional message",
        timestamp: new Date().toISOString()
      });
      
      return res.status(200).json({ 
        message: "Thank you for your interest! We'll contact you to confirm your demo appointment." 
      });
    } catch (error) {
      console.error("Error processing demo request:", error);
      return res.status(500).json({ 
        message: "An error occurred while scheduling your demo. Please try again later." 
      });
    }
  });

  // Auto-update routing endpoint
  app.post("/api/update-route", async (req, res) => {
    try {
      const { oldPath, newPath, component } = req.body;
      
      // Read the current App.tsx file
      const appTsxPath = path.join(process.cwd(), "client/src/App.tsx");
      let content = fs.readFileSync(appTsxPath, "utf8");
      
      // Update the English route
      const oldRoutePattern = `<Route path="${oldPath}" component={${component}} />`;
      const newRoutePattern = `<Route path="${newPath}" component={${component}} />`;
      content = content.replace(oldRoutePattern, newRoutePattern);
      
      // Update the Arabic route
      const oldArRoutePattern = `<Route path="/ar${oldPath}" component={${component}} />`;
      const newArRoutePattern = `<Route path="/ar${newPath}" component={${component}} />`;
      content = content.replace(oldArRoutePattern, newArRoutePattern);
      
      // Write the updated file
      fs.writeFileSync(appTsxPath, content, "utf8");
      
      res.json({ success: true, message: "Routes updated successfully" });
    } catch (error) {
      console.error("Error updating routes:", error);
      res.status(500).json({ success: false, error: "Failed to update routes" });
    }
  });

  // Helper functions for page data generation
  function getPageTitle(path: string, component: string): string {
    const titleMap: { [key: string]: string } = {
      "/": "Home Page",
      "/about": "About Us", 
      "/services": "Services",
      "/contact": "Contact Us",
      "/blog": "Blog",
      "/clients": "Clients",
      "/locations": "Locations",
      "/solutions": "Solutions",
      "/solutions/manufacturing": "Manufacturing Solutions",
      "/solutions/finance-management": "Finance Management",
      "/solutions/hrms": "HRMS Management",
      "/solutions/fleet-management": "Fleet Management",
      "/solutions/plm": "PLM Management",
      "/solutions/equipment-rental": "Equipment Rental",
      "/services/odoo-consultation": "Odoo Consultation",
      "/services/odoo-implementation": "Odoo Implementation",
      "/services/odoo-customization": "Odoo Customization",
      "/services/odoo-migration": "Odoo Migration",
      "/services/odoo-training-support": "Odoo Training & Support",
      "/services/odoo-training": "Odoo Training",
      "/services/odoo-support": "Odoo Support",
      "/services/odoo-integration": "Odoo Integration",
      "/services/aramco-ariba-integration": "Aramco Ariba Integration",
      "/services/zatca-e-invoicing": "ZATCA E-Invoicing"
    };
    
    // Generate title for location pages
    if (path.includes("odoo-") && path.includes("-in-")) {
      const location = path.split("-in-")[1].replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());
      if (path.includes("consultation")) {
        return `Odoo Consultation in ${location}`;
      } else if (path.includes("implementation")) {
        return `Odoo Implementation in ${location}`;
      }
    }
    
    return titleMap[path] || component.replace(/([A-Z])/g, ' $1').trim();
  }

  function generateSEOTitle(path: string, component: string): string {
    const title = getPageTitle(path, component);
    return `${title} | Accurate Management Systems`;
  }

  function generateSEODescription(path: string, component: string): string {
    const descriptions: { [key: string]: string } = {
      "/": "Leading Odoo Silver Partner in Saudi Arabia offering ERP implementation, customization & support. Transform your business with our certified Odoo solutions.",
      "/about": "Learn about Accurate Management Systems, your trusted Odoo Silver Partner in Saudi Arabia with years of ERP implementation experience.",
      "/services": "Comprehensive Odoo ERP services including implementation, customization, migration, training and ongoing support for Saudi businesses.",
      "/contact": "Get in touch with our Odoo experts in Saudi Arabia. Contact us for ERP consultation, implementation and support services.",
      "/blog": "Latest insights, tips and best practices for Odoo ERP implementation and business management from our expert consultants.",
      "/clients": "Discover successful Odoo ERP implementations across various industries in Saudi Arabia. Read client success stories and case studies."
    };
    
    return descriptions[path] || `Professional ${getPageTitle(path, component)} services from Accurate Management Systems, your trusted Odoo partner in Saudi Arabia.`;
  }

  function generateKeywords(path: string, component: string): string {
    const keywords: { [key: string]: string } = {
      "/": "Odoo Saudi Arabia, ERP implementation, Odoo partner, business management",
      "/about": "About Accurate, Odoo partner, ERP consulting, Saudi Arabia",
      "/services": "Odoo services, ERP implementation, Odoo customization, business consulting",
      "/contact": "Contact Odoo partner, ERP consultation, Saudi Arabia contact",
      "/blog": "Odoo blog, ERP insights, business management tips, Odoo tutorials"
    };
    
    return keywords[path] || `${getPageTitle(path, component)}, Odoo Saudi Arabia, ERP solutions`;
  }

  // Get all pages endpoint
  app.get("/api/pages", async (req, res) => {
    try {
      // Read App.tsx to extract all routes
      const appTsxPath = path.join(process.cwd(), "client/src/App.tsx");
      const content = fs.readFileSync(appTsxPath, "utf8");
      
      // Extract routes using a simpler regex that matches the actual format
      const routePattern = /<Route path="([^"]+)" component=\{([^}]+)\} \/>/g;
      const routes = [];
      let match;
      
      while ((match = routePattern.exec(content)) !== null) {
        const [, path, component] = match;
        
        // Skip Arabic routes (they start with /ar)
        if (!path.startsWith("/ar")) {
          routes.push({
            path,
            component,
            title: getPageTitle(path, component),
            seoTitle: generateSEOTitle(path, component),
            seoDescription: generateSEODescription(path, component),
            keywords: generateKeywords(path, component)
          });
        }
      }
      
      res.json(routes);
    } catch (error) {
      console.error("Error reading pages:", error);
      res.status(500).json({ error: "Failed to read pages" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

// Helper functions for page data generation
function getPageTitle(path: string, component: string): string {
  const titleMap: { [key: string]: string } = {
    "/": "Home Page",
    "/about": "About Us", 
    "/services": "Services",
    "/contact": "Contact Us",
    "/blog": "Blog",
    "/clients": "Clients",
    "/locations": "Locations",
    "/solutions": "Solutions",
    "/solutions/manufacturing": "Manufacturing Solutions",
    "/solutions/finance-management": "Finance Management",
    "/solutions/hrms": "HRMS Management",
    "/solutions/fleet-management": "Fleet Management",
    "/solutions/plm": "PLM Management",
    "/solutions/equipment-rental": "Equipment Rental",
    "/services/odoo-consultation": "Odoo Consultation",
    "/services/odoo-implementation": "Odoo Implementation",
    "/services/odoo-customization": "Odoo Customization",
    "/services/odoo-migration": "Odoo Migration",
    "/services/odoo-training-support": "Odoo Training & Support",
    "/services/odoo-training": "Odoo Training",
    "/services/odoo-support": "Odoo Support",
    "/services/odoo-integration": "Odoo Integration",
    "/services/aramco-ariba-integration": "Aramco Ariba Integration",
    "/services/zatca-e-invoicing": "ZATCA E-Invoicing"
  };
  
  // Generate title for location pages
  if (path.includes("odoo-") && path.includes("-in-")) {
    const location = path.split("-in-")[1].replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());
    if (path.includes("consultation")) {
      return `Odoo Consultation in ${location}`;
    } else if (path.includes("implementation")) {
      return `Odoo Implementation in ${location}`;
    }
  }
  
  return titleMap[path] || component.replace(/([A-Z])/g, ' $1').trim();
}

function generateSEOTitle(path: string, component: string): string {
  const title = getPageTitle(path, component);
  return `${title} | Accurate Management Systems`;
}

function generateSEODescription(path: string, component: string): string {
  const descriptions: { [key: string]: string } = {
    "/": "Leading Odoo Silver Partner in Saudi Arabia offering ERP implementation, customization & support. Transform your business with our certified Odoo solutions.",
    "/about": "Learn about Accurate Management Systems, your trusted Odoo Silver Partner in Saudi Arabia with years of ERP implementation experience.",
    "/services": "Comprehensive Odoo ERP services including implementation, customization, migration, training and ongoing support for Saudi businesses.",
    "/contact": "Get in touch with our Odoo experts in Saudi Arabia. Contact us for ERP consultation, implementation and support services.",
    "/blog": "Latest insights, tips and best practices for Odoo ERP implementation and business management from our expert consultants.",
    "/clients": "Discover successful Odoo ERP implementations across various industries in Saudi Arabia. Read client success stories and case studies."
  };
  
  return descriptions[path] || `Professional ${getPageTitle(path, component)} services from Accurate Management Systems, your trusted Odoo partner in Saudi Arabia.`;
}

function generateKeywords(path: string, component: string): string {
  const keywords: { [key: string]: string } = {
    "/": "Odoo Saudi Arabia, ERP implementation, Odoo partner, business management",
    "/about": "About Accurate, Odoo partner, ERP consulting, Saudi Arabia",
    "/services": "Odoo services, ERP implementation, Odoo customization, business consulting",
    "/contact": "Contact Odoo partner, ERP consultation, Saudi Arabia contact",
    "/blog": "Odoo blog, ERP insights, business management tips, Odoo tutorials"
  };
  
  return keywords[path] || `${getPageTitle(path, component)}, Odoo Saudi Arabia, ERP solutions`;
}

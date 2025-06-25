import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { sendContactFormEmail, sendAutoReply } from "./gmail";
import { generateSitemap } from "./sitemap";
import fs from "fs";
import path from "path";

// Generate page-specific meta tags for SEO
export function generatePageMetaTags(urlPath: string): { title: string; description: string; keywords: string } {
  // Comprehensive meta data for all pages
  const pageMetaData: { [key: string]: { title: string; description: string; keywords: string } } = {
    "/": {
      title: "Accurate Management Systems | Certified Odoo Silver Partner in Saudi Arabia",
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
    "/resources": {
      title: "Odoo Resources | Training Videos, Blog Articles & Demos",
      description: "Comprehensive Odoo resources including professional training videos, expert blog articles, live demos, and implementation samples from certified Silver Partner.",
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
    "/ar/resources": {
      title: "موارد أودو | فيديوهات التدريب ومقالات المدونة والعروض التوضيحية",
      description: "موارد أودو الشاملة تتضمن فيديوهات تدريبية احترافية ومقالات خبراء وعروض مباشرة ونماذج تنفيذ من الشريك الفضي المعتمد.",
      keywords: "موارد أودو, فيديوهات تدريبية, مقالات المدونة, عروض توضيحية, نماذج التنفيذ, موارد ERP السعودية"
    },
    "/ar/contact": {
      title: "اتصل بنا | احصل على استشارة أودو اليوم",
      description: "تواصل مع خبراء أودو لدينا في السعودية. اتصل بنا للحصول على استشارة وتنفيذ وخدمات دعم أنظمة تخطيط موارد المؤسسات.",
      keywords: "تواصل مع شريك أودو, استشارة ERP, اتصال السعودية"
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

  // Default fallback
  return {
    title: "Accurate Management Systems | Certified Odoo Silver Partner in Saudi Arabia",
    description: "Professional Odoo ERP services from Accurate Management Systems, your trusted Odoo partner in Saudi Arabia.",
    keywords: "Odoo Saudi Arabia, ERP solutions, business management"
  };
}

export function registerSeoMiddleware(app: Express): void {
  // SEO Meta Tag Injection Middleware - must be before Vite middleware
  app.use("*", (req, res, next) => {
    // Skip API routes, static files, and special routes
    if (req.path.startsWith("/api/") || 
        req.path.startsWith("/attached_assets/") || 
        req.path.includes(".") ||
        req.path === "/sitemap.xml" ||
        req.path === "/robots.txt") {
      return next();
    }

    // Generate dynamic meta tags for the page
    const metaTags = generatePageMetaTags(req.path);
    
    // Override the response to inject meta tags into HTML
    const originalSend = res.send;
    res.send = function(data: any) {
      if (typeof data === 'string' && data.includes('<html')) {
        // Replace default meta tags with page-specific ones
        data = data.replace(
          /<title>.*?<\/title>/,
          `<title>${metaTags.title}</title>`
        );
        
        data = data.replace(
          /<meta name="description" content=".*?" \/>/,
          `<meta name="description" content="${metaTags.description}" />`
        );
        
        data = data.replace(
          /<meta name="keywords" content=".*?" \/>/,
          `<meta name="keywords" content="${metaTags.keywords}" />`
        );
        
        // Add Open Graph and Twitter Card meta tags after existing meta tags
        const socialMetaTags = `
    <meta property="og:title" content="${metaTags.title}" />
    <meta property="og:description" content="${metaTags.description}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://accurates.com.sa${req.path}" />
    <meta property="og:image" content="https://accurates.com.sa/accurate-logo.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${metaTags.title}" />
    <meta name="twitter:description" content="${metaTags.description}" />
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
      const { name, email, phone, company, subject, message } = req.body;
      
      if (!name || !email || !message) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      // Save to database
      await storage.createContactSubmission({
        name,
        email,
        phone: phone || null,
        company: company || null,
        subject: subject || "General Inquiry",
        message
      });

      // Send email notification
      await sendContactFormEmail({
        name,
        email,
        phone: phone || "Not provided",
        company: company || "Not provided", 
        subject: subject || "General Inquiry",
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
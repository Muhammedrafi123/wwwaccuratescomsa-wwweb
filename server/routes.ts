import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { sendContactFormEmail, sendAutoReply } from "./gmail";
import { generateSitemap } from "./sitemap";
import fs from "fs";
import path from "path";

export async function registerRoutes(app: Express): Promise<Server> {
  // Redirect middleware - handle redirects before other routes
  app.use(async (req, res, next) => {
    try {
      const redirect = await storage.getRedirectByFromPath(req.path);
      if (redirect && redirect.isActive) {
        return res.redirect(redirect.statusCode || 301, redirect.toPath);
      }
    } catch (error) {
      console.error("Redirect check error:", error);
    }
    next();
  });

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
  app.get('/sitemap.xml', (req, res) => {
    res.set('Content-Type', 'application/xml');
    res.send(generateSitemap());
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

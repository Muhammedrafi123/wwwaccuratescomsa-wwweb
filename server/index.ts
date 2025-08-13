import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { updateSitemapDates } from "./updateSitemap";
import path from "path";
import compression from "compression";

const app = express();

// Enable gzip compression for all responses (fixes Google Search Console issue)
app.use(compression());

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// WWW redirect middleware - redirect www.accurates.com.sa to https://accurates.com.sa/
app.use((req, res, next) => {
  const host = req.get('host');
  
  // Check if the request is coming from www subdomain
  if (host && host.startsWith('www.')) {
    const newHost = host.slice(4); // Remove 'www.' prefix
    const redirectUrl = `https://${newHost}${req.originalUrl}`;
    
    // 301 permanent redirect to non-www version
    return res.redirect(301, redirectUrl);
  }
  
  next();
});

// Serve attached assets statically
app.use('/attached_assets', express.static(path.join(process.cwd(), 'attached_assets')));

// Serve static assets (favicon, logo, etc.)
app.use('/static', express.static(path.join(process.cwd(), 'static')));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  // Google Search Console verification file (must be before Vite setup)
  app.get("/google70c30ca0cfae315a.html", (req, res) => {
    res.setHeader('Content-Type', 'text/html');
    res.send('google-site-verification: google70c30ca0cfae315a.html');
  });

  // Update sitemap dates on server startup
  await updateSitemapDates();
  
  // Database redirects middleware - handle redirects from database
  app.use(async (req, res, next) => {
    // Skip API routes, static files, and special routes
    if (req.path.startsWith("/api/") || 
        req.path.startsWith("/attached_assets/") || 
        req.path.includes(".") ||
        req.path === "/sitemap.xml" ||
        req.path === "/robots.txt") {
      return next();
    }

    try {
      // Check if there's a redirect for this path
      const redirects = await import("./storage");
      const redirect = await redirects.storage.getRedirectByPath(req.path);
      
      if (redirect && redirect.isActive) {
        return res.redirect(redirect.statusCode || 301, redirect.toPath);
      }
    } catch (error) {
      console.error("Error checking redirects:", error);
    }
    
    next();
  });

  // SEO meta tag injection for social media crawlers
  app.use(async (req, res, next) => {
    // Skip API routes, static files, and special routes
    if (req.path.startsWith("/api/") || 
        req.path.startsWith("/attached_assets/") || 
        req.path.includes(".") ||
        req.path === "/sitemap.xml" ||
        req.path === "/robots.txt") {
      return next();
    }

    // Detect social media crawlers and Google bot
    const userAgent = req.get('User-Agent') || '';
    const isCrawler = /facebookexternalhit|twitterbot|whatsapp|linkedinbot|slackbot|telegrambot|googlebot|bingbot/i.test(userAgent);
    
    if (isCrawler) {
      try {
        const { generatePageMetaTags } = await import("./routes");
        const metaTags = await generatePageMetaTags(req.path);
        
        // Comprehensive organization schema markup for crawlers
        const organizationSchema = {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "name": "Accurate Management System",
              "alternateName": "Accurate",
              "description": "Certified Odoo Silver Partner in Saudi Arabia specializing in ERP implementation, customization, and digital transformation solutions for businesses across various industries.",
              "url": "https://accurates.com.sa",
              "logo": "https://accurates.com.sa/accurate-logo.png",
              "image": "https://accurates.com.sa/accurate-logo.png",
              "foundingDate": "2014",
              "numberOfEmployees": "50-100",
              "slogan": "Your Trusted ERP Implementation Partner",
              "knowsAbout": [
                "Odoo ERP Implementation",
                "Business Process Optimization",
                "Digital Transformation",
                "ZATCA E-Invoicing Compliance",
                "Manufacturing Management",
                "Inventory Management",
                "Financial Management",
                "CRM Solutions",
                "Arabic Localization"
              ],
              "areaServed": {
                "@type": "Country",
                "name": "Saudi Arabia"
              },
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "3rd Floor, Bldg No 2869, King Faisal St, At Tubayshi",
                "addressLocality": "Ad Dammam",
                "addressRegion": "Eastern Province",
                "addressCountry": "SA"
              },
              "contactPoint": [
                {
                  "@type": "ContactPoint",
                  "telephone": "+966 53 632 6303",
                  "contactType": "customer service",
                  "areaServed": "SA",
                  "availableLanguage": ["English", "Arabic"]
                },
                {
                  "@type": "ContactPoint",
                  "email": "info@accurates.com.sa",
                  "contactType": "customer service",
                  "areaServed": "SA"
                }
              ],
              "hasCredential": {
                "@type": "EducationalOccupationalCredential",
                "credentialCategory": "certification",
                "recognizedBy": {
                  "@type": "Organization",
                  "name": "Odoo S.A.",
                  "url": "https://www.odoo.com"
                },
                "name": "Odoo Silver Partner Certification"
              }
            },
            {
              "@type": "WebSite",
              "name": "Accurate Management System",
              "url": "https://accurates.com.sa",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://accurates.com.sa/search?q={search_term_string}",
                "query-input": "required name=search_term_string"
              },
              "publisher": {
                "@type": "Organization",
                "name": "Accurate Management System"
              }
            },
            {
              "@type": "ProfessionalService",
              "name": "Accurate Management System",
              "description": "Certified Odoo Silver Partner providing comprehensive ERP implementation and business transformation services in Saudi Arabia",
              "url": "https://accurates.com.sa",
              "serviceType": "ERP Implementation and Consulting",
              "areaServed": {
                "@type": "Country",
                "name": "Saudi Arabia"
              }
            }
          ]
        };

        // Escape HTML entities for safe injection
        const safeTitle = metaTags.title.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
        const safeDescription = metaTags.description.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
        const safeKeywords = metaTags.keywords.replace(/"/g, '&quot;').replace(/'/g, '&#39;');

        // Detect language from URL for proper lang attribute
        const isArabic = req.path.startsWith('/ar/') || req.path === '/ar';
        const langCode = isArabic ? 'ar' : 'en';
        
        // Generate hreflang tags based on current path
        const hreflangLinks = [];
        if (isArabic) {
          const englishPath = req.path.replace('/ar', '') || '/';
          hreflangLinks.push(`<link rel="alternate" hreflang="en" href="https://accurates.com.sa${englishPath}" />`);
          hreflangLinks.push(`<link rel="alternate" hreflang="ar" href="https://accurates.com.sa${req.path}" />`);
        } else {
          hreflangLinks.push(`<link rel="alternate" hreflang="en" href="https://accurates.com.sa${req.path}" />`);
          hreflangLinks.push(`<link rel="alternate" hreflang="ar" href="https://accurates.com.sa/ar${req.path}" />`);
        }
        hreflangLinks.push(`<link rel="alternate" hreflang="x-default" href="https://accurates.com.sa/" />`);

        // Send custom HTML for crawlers with proper meta tags and schema markup
        const crawlerHtml = `<!DOCTYPE html>
<html lang="${langCode}">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${safeTitle}</title>
    <meta name="description" content="${safeDescription}" />
    <meta name="keywords" content="${safeKeywords}" />
    <meta property="og:title" content="${safeTitle}" />
    <meta property="og:description" content="${safeDescription}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://accurates.com.sa${req.path}" />
    <meta property="og:image" content="https://accurates.com.sa/accurate-logo.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${safeTitle}" />
    <meta name="twitter:description" content="${safeDescription}" />
    <meta name="twitter:image" content="https://accurates.com.sa/accurate-logo.png" />
    <link rel="canonical" href="https://accurates.com.sa${req.path}" />
    ${hreflangLinks.join('\n    ')}
    <script type="application/ld+json">
      ${JSON.stringify(organizationSchema, null, 2)}
    </script>
</head>
<body>
    <header>
      <h1>${safeTitle}</h1>
    </header>
    <main>
      <section>
        <p>${safeDescription}</p>
        <p>For the full interactive experience, please enable JavaScript or visit: <a href="https://accurates.com.sa${req.path}">https://accurates.com.sa${req.path}</a></p>
        <h2>About Accurate Management System</h2>
        <p>Accurate Management System is a certified Odoo Silver Partner in Saudi Arabia with over 10 years of expertise in ERP implementation, customization, and digital transformation. We specialize in helping Saudi businesses optimize their operations through tailored Odoo solutions.</p>
        <h2>Our Services</h2>
        <ul>
          <li>Odoo ERP Implementation</li>
          <li>Business Process Optimization</li>
          <li>ZATCA E-Invoicing Compliance</li>
          <li>Manufacturing Management</li>
          <li>Inventory Management</li>
          <li>Financial Management</li>
          <li>CRM Solutions</li>
          <li>Arabic Localization</li>
        </ul>
      </section>
    </main>
    <noscript>
      <meta http-equiv="refresh" content="0; url=https://accurates.com.sa${req.path}" />
    </noscript>
</body>
</html>`;
        
        res.setHeader('Content-Type', 'text/html');
        return res.send(crawlerHtml);
      } catch (error) {
        console.error('Error generating crawler HTML:', error);
      }
    }
    
    next();
  });
  
  const server = await registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // ALWAYS serve the app on port 5000
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = 5000;
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true,
  }, () => {
    log(`serving on port ${port}`);
  });
})();

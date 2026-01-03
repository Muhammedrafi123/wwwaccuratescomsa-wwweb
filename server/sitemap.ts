import { storage } from "./storage";

// Hardcoded blog posts that are not in the database
const BLOG_POSTS = [
  { slug: '/blog/odoo-customization-when-standard-odoo-is-not-enough-for-saudi-businesses', date: '2025-12-21' },
  { slug: '/blog/top-odoo-implementation-challenges-in-saudi-arabia-and-how-to-solve-them', date: '2025-12-21' },
  { slug: '/blog/odoo-technical-vs-functional-consultant-who-do-saudi-businesses-really-need', date: '2025-12-21' },
  { slug: '/blog/why-odoo-projects-fail-without-a-functional-consultant-in-saudi-arabia', date: '2025-12-21' },
  { slug: '/blog/case-study-how-a-saudi-construction-firm-improved-project-visibility-by-migrating-from-sap-to-odoo', date: '2025-12-21' },
  { slug: '/blog/case-study-how-niti-reduced-erp-costs-by-90-percent-by-migrating-from-oracle-to-odoo', date: '2025-12-21' },
  { slug: '/blog/latest-erp-software-features-that-improve-business-automation', date: '2025-12-21' },
  { slug: '/blog/erp-implementation-challenges-and-how-to-solve-them', date: '2025-12-21' },
  { slug: '/blog/5-things-you-need-to-know-before-using-an-erp-system', date: '2025-12-21' },
  { slug: '/blog/how-erp-systems-drive-digital-transformation-for-modern-businesses', date: '2025-12-21' },
  { slug: '/blog/freight-forwarding-system-how-logistics-companies-gain-control-visibility-and-efficiency', date: '2025-12-14' },
  { slug: '/blog/rig-management-system-for-oil-and-gas-operations-features-benefits-and-real-use-cases', date: '2025-12-14' },
  { slug: '/blog/calibration-certificate-management-system-how-enterprises-track-store-and-stay-audit-ready', date: '2025-12-14' },
  { slug: '/blog/service-desk-management-system-for-enterprises-meaning-levels-features-and-real-use-cases', date: '2025-12-14' },
  { slug: '/blog/why-your-company-needs-workplace-safety-reporting-software', date: '2025-12-07' },
  { slug: '/blog/real-conversations-real-help-why-whatsapp-ticketing-just-makes-sense', date: '2025-12-06' },
  { slug: '/blog/why-transportation-management-systems-are-crucial-for-saudi-logistics-in-2025', date: '2025-12-03' },
  { slug: '/blog/how-ai-is-transforming-site-safety', date: '2025-11-22' },
  { slug: '/blog/odoo-customization-services-saudi-arabia', date: '2025-11-17' },
  { slug: '/blog/odoo-implementation-driving-digital-transformation', date: '2025-11-15' },
  { slug: '/blog/7-custom-web-applications-transforming-saudi-businesses', date: '2025-11-09' },
  { slug: '/blog/saudi-companies-migrating-sap-oracle-to-odoo', date: '2025-11-09' },
  { slug: '/blog/custom-web-app-development-saudi-arabia', date: '2025-11-09' },
  { slug: '/blog/odoo-sales-complete-guide', date: '2025-10-13' },
  { slug: '/blog/odoo-accounting-complete-guide', date: '2025-10-13' },
  { slug: '/blog/odoo-construction-complete-guide', date: '2025-10-12' },
  { slug: '/blog/odoo-fleet-complete-guide', date: '2025-09-28' },
  { slug: '/blog/odoo-crm-complete-guide', date: '2025-09-28' },
  { slug: '/blog/odoo-plm-complete-guide', date: '2025-09-28' },
  { slug: '/blog/odoo-integrations-accurates', date: '2025-09-21' },
  { slug: '/blog/odoo-19-saudi-arabia', date: '2025-09-21' },
  { slug: '/blog/odoo-contracting-complete-guide', date: '2025-09-08' },
  { slug: '/blog/odoo-general-trading-complete-guide', date: '2025-09-08' },
  { slug: '/blog/odoo-rental-management-complete-guide', date: '2025-09-08' },
  { slug: '/blog/odoo-hrms-complete-guide', date: '2025-09-08' },
  { slug: '/blog/odoo-manufacturing-complete-guide', date: '2025-01-07' },
  { slug: '/blog/odoo-project-example-guide', date: '2025-05-17' },
  { slug: '/blog/odoo-vs-erpnext-comparison', date: '2025-05-15' },
  { slug: '/blog/erp-implementation-approaches', date: '2025-05-10' },
  { slug: '/blog/odoo-erp-implementation-costs', date: '2025-05-08' },
  { slug: '/blog/inventory-valuation-odoo-14', date: '2025-05-05' },
  { slug: '/blog/odoo-implementation-steps-guide', date: '2025-05-03' },
  { slug: '/blog/choosing-odoo-partner-saudi-arabia', date: '2025-04-30' },
  { slug: '/blog/odoo-implementation-services-saudi-arabia', date: '2025-04-28' },
  { slug: '/blog/benefits-odoo-implementation-saudi-arabia', date: '2025-04-25' },
  { slug: '/blog/odoo-implementation-guide', date: '2025-04-20' },
];

export async function generateSitemap(): Promise<string> {
  const baseUrl = 'https://accurates.com.sa';
  const currentDate = new Date().toISOString();

  try {
    // Get all active pages from database
    const pages = await storage.getAllPages();
    const activePages = pages.filter(page => 
      page.isActive && 
      !page.slug.includes('/admin') && 
      !page.slug.includes('/database') && 
      !page.slug.includes('/schema-validation')
    );

    // Convert database pages to sitemap format with dynamic priorities
    const dbRoutes = activePages.map(page => {
      let priority = '0.5'; // default priority
      let changefreq = 'monthly'; // default change frequency

      // Set priorities based on page type and importance
      if (page.slug === '/' || page.slug === '/ar') {
        priority = '1.0';
        changefreq = 'weekly';
      } else if (page.slug.includes('/about') || page.slug.includes('/services')) {
        priority = '0.9';
        changefreq = page.slug.includes('/services') ? 'weekly' : 'monthly';
      } else if (page.slug.includes('/training') || page.slug.includes('/contact') || page.slug.includes('/clients') || page.slug.includes('/locations') || page.slug.includes('/implementations') || page.slug.includes('/industries') || (page.slug.includes('/blog') && !page.slug.includes('/blog/'))) {
        priority = '0.8';
        changefreq = page.slug.includes('/training') || page.slug.includes('/blog') || page.slug.includes('/implementations') || page.slug.includes('/industries') ? 'weekly' : 'monthly';
      } else if (page.slug.includes('/services/')) {
        priority = '0.8';
        changefreq = 'monthly';
      } else if (page.slug.includes('/odoo-') && !page.slug.includes('/blog/')) {
        priority = '0.7';
        changefreq = 'monthly';
      } else if (page.slug.includes('/blog/')) {
        priority = '0.7';
        changefreq = 'weekly';
      }

      return {
        url: page.slug,
        priority,
        changefreq,
        lastmod: page.updatedAt || page.createdAt || currentDate
      };
    });

    // Add hardcoded blog posts (not in database)
    const blogRoutes = BLOG_POSTS.flatMap(post => [
      {
        url: post.slug,
        priority: '0.7',
        changefreq: 'weekly',
        lastmod: post.date
      },
      {
        url: `/ar${post.slug}`,
        priority: '0.7',
        changefreq: 'weekly',
        lastmod: post.date
      }
    ]);

    // Combine database routes and blog routes
    const routes = [...dbRoutes, ...blogRoutes];

    // Sort routes by priority (highest first) and then by URL
    routes.sort((a, b) => {
      if (a.priority !== b.priority) {
        return parseFloat(b.priority) - parseFloat(a.priority);
      }
      return a.url.localeCompare(b.url);
    });

    // Build URL entries with hreflang support
    const urlEntries = await Promise.all(routes.map(async route => {
      let hreflangLinks = '';
      
      // Find alternate language version for this page
      if (route.url === '/' || route.url === '/ar') {
        // Special case for home pages - they reference each other
        hreflangLinks = `
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}/" />
    <xhtml:link rel="alternate" hreflang="ar" href="${baseUrl}/ar" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}/" />`;
      } else if (route.url.includes('/blog/')) {
        // Blog posts have English/Arabic versions
        const isArabic = route.url.startsWith('/ar');
        const englishUrl = isArabic ? route.url.replace('/ar', '') : route.url;
        const arabicUrl = isArabic ? route.url : `/ar${route.url}`;
        
        hreflangLinks = `
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}${englishUrl}" />
    <xhtml:link rel="alternate" hreflang="ar" href="${baseUrl}${arabicUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${englishUrl}" />`;
      } else {
        // Find alternate page in database
        const currentPage = activePages.find(p => p.slug === route.url);
        if (currentPage?.alternatePageId) {
          const alternatePage = activePages.find(p => p.id === currentPage.alternatePageId);
          if (alternatePage) {
            const isArabic = currentPage.slug.startsWith('/ar');
            const englishUrl = isArabic ? alternatePage.slug : currentPage.slug;
            const arabicUrl = isArabic ? currentPage.slug : alternatePage.slug;
            
            hreflangLinks = `
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}${englishUrl}" />
    <xhtml:link rel="alternate" hreflang="ar" href="${baseUrl}${arabicUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${englishUrl}" />`;
          }
        }
      }
      
      return `
  <url>
    <loc>${baseUrl}${route.url}</loc>
    <lastmod>${typeof route.lastmod === 'string' ? route.lastmod : new Date(route.lastmod).toISOString()}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>${hreflangLinks}
  </url>`;
    }));

    const urlEntriesString = (await Promise.all(urlEntries)).join('');

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">${urlEntriesString}
</urlset>`;
  } catch (error) {
    console.error('Error generating sitemap from database:', error);
    
    // Fallback to minimal static sitemap if database fails
    const fallbackRoutes = [
      { url: '/', priority: '1.0', changefreq: 'weekly' },
      { url: '/about', priority: '0.9', changefreq: 'monthly' },
      { url: '/services', priority: '0.9', changefreq: 'weekly' },
      { url: '/contact', priority: '0.8', changefreq: 'monthly' },
      { url: '/ar', priority: '1.0', changefreq: 'weekly' },
    ];

    const urlEntries = fallbackRoutes.map(route => `
  <url>
    <loc>${baseUrl}${route.url}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`).join('');

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">${urlEntries}
</urlset>`;
  }
}
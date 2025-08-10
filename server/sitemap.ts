import { storage } from "./storage";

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
    const routes = activePages.map(page => {
      let priority = '0.5'; // default priority
      let changefreq = 'monthly'; // default change frequency

      // Set priorities based on page type and importance
      if (page.slug === '/' || page.slug === '/ar') {
        priority = '1.0';
        changefreq = 'weekly';
      } else if (page.slug.includes('/about') || page.slug.includes('/services') || page.slug.includes('/solutions')) {
        priority = '0.9';
        changefreq = page.slug.includes('/services') || page.slug.includes('/solutions') ? 'weekly' : 'monthly';
      } else if (page.slug.includes('/training') || page.slug.includes('/contact') || page.slug.includes('/clients') || page.slug.includes('/locations') || page.slug.includes('/implementations') || (page.slug.includes('/blog') && !page.slug.includes('/blog/'))) {
        priority = '0.8';
        changefreq = page.slug.includes('/training') || page.slug.includes('/blog') || page.slug.includes('/implementations') ? 'weekly' : 'monthly';
      } else if (page.slug.includes('/services/') || page.slug.includes('/solutions/')) {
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
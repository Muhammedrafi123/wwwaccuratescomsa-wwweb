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
        priority = '0.6';
        changefreq = 'monthly';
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

    const urlEntries = routes.map(route => `
  <url>
    <loc>${baseUrl}${route.url}</loc>
    <lastmod>${typeof route.lastmod === 'string' ? route.lastmod : new Date(route.lastmod).toISOString()}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`).join('');

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">${urlEntries}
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
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">${urlEntries}
</urlset>`;
  }
}
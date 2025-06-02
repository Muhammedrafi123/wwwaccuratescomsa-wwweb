export function generateSitemap(): string {
  const baseUrl = 'https://accurates.com.sa';
  const currentDate = new Date().toISOString();

  // Define all routes with their priorities and change frequencies
  const routes = [
    // Main pages
    { url: '/', priority: '1.0', changefreq: 'weekly' },
    { url: '/about', priority: '0.9', changefreq: 'monthly' },
    { url: '/services', priority: '0.9', changefreq: 'weekly' },
    { url: '/solutions', priority: '0.9', changefreq: 'weekly' },
    { url: '/contact', priority: '0.8', changefreq: 'monthly' },
    { url: '/clients', priority: '0.8', changefreq: 'monthly' },
    { url: '/locations', priority: '0.8', changefreq: 'monthly' },
    { url: '/implementations', priority: '0.8', changefreq: 'weekly' },
    { url: '/blog', priority: '0.8', changefreq: 'weekly' },

    // Services pages
    { url: '/services/odoo-consultation', priority: '0.8', changefreq: 'monthly' },
    { url: '/services/odoo-gap-analysis', priority: '0.8', changefreq: 'monthly' },
    { url: '/services/odoo-customization', priority: '0.8', changefreq: 'monthly' },
    { url: '/services/odoo-implementation', priority: '0.8', changefreq: 'monthly' },
    { url: '/services/odoo-migration', priority: '0.8', changefreq: 'monthly' },
    { url: '/services/odoo-training-support', priority: '0.8', changefreq: 'monthly' },
    { url: '/services/odoo-integration', priority: '0.8', changefreq: 'monthly' },
    { url: '/services/aramco-ariba-integration', priority: '0.8', changefreq: 'monthly' },
    { url: '/services/zatca-e-invoicing', priority: '0.8', changefreq: 'monthly' },

    // Solutions pages
    { url: '/solutions/manufacturing', priority: '0.8', changefreq: 'monthly' },
    { url: '/solutions/finance-management', priority: '0.8', changefreq: 'monthly' },
    { url: '/solutions/hrms', priority: '0.8', changefreq: 'monthly' },
    { url: '/solutions/fleet-management', priority: '0.8', changefreq: 'monthly' },
    { url: '/solutions/plm', priority: '0.8', changefreq: 'monthly' },
    { url: '/solutions/equipment-rental', priority: '0.8', changefreq: 'monthly' },

    // Location-based pages (Saudi Arabia cities)
    { url: '/odoo-riyadh', priority: '0.7', changefreq: 'monthly' },
    { url: '/odoo-nairyah', priority: '0.7', changefreq: 'monthly' },
    { url: '/odoo-khobar', priority: '0.7', changefreq: 'monthly' },
    { url: '/odoo-dammam', priority: '0.7', changefreq: 'monthly' },
    { url: '/odoo-consultation-in-jubail', priority: '0.7', changefreq: 'monthly' },
    { url: '/odoo-jeddah', priority: '0.7', changefreq: 'monthly' },
    { url: '/odoo-ras-tanura', priority: '0.7', changefreq: 'monthly' },
    { url: '/odoo-hafuf', priority: '0.7', changefreq: 'monthly' },
    { url: '/odoo-consultation-in-al-ahsa', priority: '0.7', changefreq: 'monthly' },
    { url: '/odoo-consultation-in-dhahran', priority: '0.7', changefreq: 'monthly' },
    { url: '/odoo-consultation-in-qatif', priority: '0.7', changefreq: 'monthly' },

    // Implementation pages
    { url: '/odoo-implementation-in-nairyah', priority: '0.7', changefreq: 'monthly' },
    { url: '/odoo-implementation-in-al-ahsa', priority: '0.7', changefreq: 'monthly' },
    { url: '/odoo-implementation-in-jubail', priority: '0.7', changefreq: 'monthly' },
    { url: '/odoo-implementation-in-dharan', priority: '0.7', changefreq: 'monthly' },
    { url: '/odoo-implementation-in-dammam', priority: '0.7', changefreq: 'monthly' },

    // Blog posts
    { url: '/blog/odoo-implementation-steps-guide', priority: '0.6', changefreq: 'monthly' },
    { url: '/blog/inventory-valuation-odoo-14', priority: '0.6', changefreq: 'monthly' },
    { url: '/blog/odoo-erp-implementation-costs', priority: '0.6', changefreq: 'monthly' },
    { url: '/blog/benefits-of-odoo-erp-implementation-services-in-saudi-arabia', priority: '0.6', changefreq: 'monthly' },
    { url: '/blog/odoo-implementation-services-saudi-arabia', priority: '0.6', changefreq: 'monthly' },
    { url: '/blog/odoo-silver-partner', priority: '0.6', changefreq: 'monthly' },

    // Arabic routes
    { url: '/ar', priority: '1.0', changefreq: 'weekly' },
    { url: '/ar/about', priority: '0.9', changefreq: 'monthly' },
    { url: '/ar/services', priority: '0.9', changefreq: 'weekly' },
    { url: '/ar/solutions', priority: '0.9', changefreq: 'weekly' },
    { url: '/ar/contact', priority: '0.8', changefreq: 'monthly' },
    { url: '/ar/clients', priority: '0.8', changefreq: 'monthly' },
    { url: '/ar/locations', priority: '0.8', changefreq: 'monthly' },
    { url: '/ar/blog', priority: '0.8', changefreq: 'weekly' },
  ];

  const urlEntries = routes.map(route => `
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
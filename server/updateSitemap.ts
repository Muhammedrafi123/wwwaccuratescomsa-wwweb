import { readFile, writeFile } from 'fs/promises';
import { existsSync } from 'fs';

export async function updateSitemapDates() {
  const sitemapPath = 'client/public/sitemap.xml';
  
  if (!existsSync(sitemapPath)) {
    console.log('Sitemap not found, skipping date update');
    return;
  }

  try {
    const sitemapContent = await readFile(sitemapPath, 'utf-8');
    const currentDate = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
    
    // Update all lastmod dates to current date
    const updatedContent = sitemapContent.replace(
      /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g,
      `<lastmod>${currentDate}</lastmod>`
    );
    
    if (updatedContent !== sitemapContent) {
      await writeFile(sitemapPath, updatedContent, 'utf-8');
      console.log(`Sitemap dates updated to ${currentDate}`);
    }
  } catch (error) {
    console.error('Error updating sitemap dates:', error);
  }
}
import type { Language } from '@/contexts/LanguageContext';

interface HreflangLink {
  hrefLang: string;
  href: string;
}

/**
 * Generate hreflang links for a given path
 * @param currentPath - The current path without language prefix
 * @param baseUrl - The base URL of the website (defaults to current origin)
 * @returns Array of hreflang links for English and Arabic versions
 */
export function generateHreflangLinks(currentPath: string, baseUrl?: string): HreflangLink[] {
  const base = baseUrl || (typeof window !== 'undefined' ? window.location.origin : '');
  
  // Remove leading slash and any existing language prefix
  const cleanPath = currentPath.replace(/^\/?(ar\/)?/, '');
  
  // Generate English and Arabic URLs
  const englishUrl = `${base}/${cleanPath}`.replace(/\/+$/, '') || base;
  const arabicUrl = `${base}/ar/${cleanPath}`.replace(/\/+$/, '') || `${base}/ar`;
  
  return [
    {
      hrefLang: 'en',
      href: englishUrl
    },
    {
      hrefLang: 'ar', 
      href: arabicUrl
    },
    {
      hrefLang: 'x-default',
      href: englishUrl // English as default
    }
  ];
}

/**
 * Get the current language from the URL path
 * @param path - Current URL path
 * @returns Language code ('en' or 'ar')
 */
export function getLanguageFromPath(path: string): Language {
  return path.startsWith('/ar') ? 'ar' : 'en';
}

/**
 * Get the clean path without language prefix
 * @param path - Current URL path
 * @returns Clean path without language prefix
 */
export function getCleanPath(path: string): string {
  return path.replace(/^\/ar/, '');
}

/**
 * Generate language-specific URL
 * @param path - The path without language prefix
 * @param language - Target language
 * @returns Full URL with language prefix
 */
export function getLanguageUrl(path: string, language: Language): string {
  const cleanPath = getCleanPath(path);
  return language === 'ar' ? `/ar${cleanPath}` : cleanPath;
}
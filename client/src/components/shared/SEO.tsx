import React from "react";
import { Helmet } from "react-helmet-async";
import { useLanguage } from "@/contexts/LanguageContext";
import { generateHreflangLinks } from "@/utils/hreflang";

interface SEOProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  keywords?: string[];
  ogImage?: string;
  ogType?: "website" | "article";
  twitterCard?: "summary" | "summary_large_image";
  structuredData?: object; // For JSON-LD structured data
  alternateLanguages?: Array<{ hrefLang: string; href: string }>;
  noIndex?: boolean; // Control indexing of specific pages
  publishedTime?: string; // For articles, publication time
  modifiedTime?: string; // For articles, last update time
  enableAutoHreflang?: boolean; // Auto-generate hreflang tags based on current path
}

export function SEO({
  title,
  description,
  canonicalUrl,
  keywords = [],
  ogImage = "/og-image.jpg", // Default OG image
  ogType = "website",
  twitterCard = "summary_large_image",
  structuredData,
  alternateLanguages = [],
  noIndex = false,
  publishedTime,
  modifiedTime,
  enableAutoHreflang = true,
}: SEOProps) {
  const { language } = useLanguage();
  
  // For regular browsers, use optimized titles that match our database-driven SEO
  // This ensures consistency between search engines and user experience
  const fullTitle = title.includes("Accurates Management") ? title : `${title} | Accurates Management System`;
  
  // Join keywords
  const keywordsString = keywords.join(", ");
  
  // Build proper canonical URL - always use production domain
  const currentUrl = typeof window !== "undefined" 
    ? window.location.href 
    : "";
  
  // Force canonical URLs to production domain to resolve conflicts with old erp.accurates.com.sa
  const buildCanonicalUrl = (url: string) => {
    if (canonicalUrl) return canonicalUrl;
    if (typeof window === "undefined") return "https://accurates.com.sa/";
    
    const currentPath = window.location.pathname;
    return `https://accurates.com.sa${currentPath}`;
  };
  
  const canonical = buildCanonicalUrl(currentUrl);

  // Determine robots content based on noIndex
  const robotsContent = noIndex ? "noindex, nofollow" : "index, follow";

  // Auto-generate hreflang links if enabled and none provided
  const hreflangLinks = alternateLanguages.length > 0 
    ? alternateLanguages 
    : enableAutoHreflang 
      ? generateHreflangLinks(currentUrl.replace(window.location.origin, ''))
      : [];

  // Get language-specific values
  const languageName = language === 'ar' ? 'Arabic' : 'English';
  const languageCode = language === 'ar' ? 'ar-SA' : 'en-US';

  // Direct DOM manipulation as fallback if Helmet fails
  React.useEffect(() => {
    if (typeof document !== "undefined") {
      // Update title
      document.title = fullTitle;
      
      // Update description
      let descMeta = document.querySelector('meta[name="description"]');
      if (descMeta) {
        descMeta.setAttribute('content', description);
      }
      
      // Update canonical - this is critical for SEO
      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (canonicalLink) {
        canonicalLink.setAttribute('href', canonical);
      }
      
      // Update keywords if provided
      if (keywordsString) {
        let keywordsMeta = document.querySelector('meta[name="keywords"]');
        if (keywordsMeta) {
          keywordsMeta.setAttribute('content', keywordsString);
        }
      }
    }
  }, [fullTitle, description, canonical, keywordsString]);

  return (
    <Helmet>
      {/* Basic meta tags - always override for proper SEO */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywordsString && <meta name="keywords" content={keywordsString} />}
      
      {/* Canonical URL - always override the static one */}
      <link rel="canonical" href={canonical} />
      
      {/* Alternate language links (hreflang) */}
      {hreflangLinks.map((lang) => (
        <link 
          key={lang.hrefLang}
          rel="alternate" 
          hrefLang={lang.hrefLang} 
          href={lang.href} 
        />
      ))}
      
      {/* Language and locale meta tags */}
      <meta httpEquiv="content-language" content={languageCode} />
      <meta name="language" content={languageName} />
      
      {/* Open Graph tags for social sharing */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical} />
      {ogImage && <meta property="og:image" content={ogImage} />}
      
      {/* Article specific Open Graph tags */}
      {ogType === "article" && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {ogType === "article" && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      
      {/* Twitter card tags */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {ogImage && <meta name="twitter:image" content={ogImage} />}
      
      {/* Favicon links for better search result display */}
      <link rel="icon" type="image/x-icon" href="/favicon.ico?v=3" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png?v=3" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=3" />
      
      {/* Additional SEO-friendly tags */}
      <meta name="robots" content={robotsContent} />
      <meta name="author" content="Accurates Management System - Odoo Silver Partner" />
      <meta name="geo.region" content="SA" />
      <meta name="geo.placename" content="Riyadh, Dammam, Jeddah" />
      <meta name="geo.position" content="24.7136;46.6753" />
      
      {/* Open Graph locale */}
      <meta property="og:locale" content={languageCode} />
      {language === 'ar' && <meta property="og:locale:alternate" content="en-US" />}
      {language === 'en' && <meta property="og:locale:alternate" content="ar-SA" />}
      
      {/* JSON-LD structured data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
}
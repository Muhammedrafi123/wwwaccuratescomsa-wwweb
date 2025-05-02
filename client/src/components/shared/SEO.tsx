import { Helmet } from "react-helmet";

interface SEOProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  keywords?: string[];
  ogImage?: string;
  ogType?: "website" | "article";
  twitterCard?: "summary" | "summary_large_image";
}

export function SEO({
  title,
  description,
  canonicalUrl,
  keywords = [],
  ogImage = "/og-image.jpg", // Default OG image
  ogType = "website",
  twitterCard = "summary_large_image",
}: SEOProps) {
  // Prepare the full title with company name
  const fullTitle = `${title} | Accurate Management System`;
  
  // Join keywords
  const keywordsString = keywords.join(", ");
  
  // Use window.location if canonicalUrl is not provided
  const currentUrl = typeof window !== "undefined" 
    ? window.location.href 
    : "";
  const canonical = canonicalUrl || currentUrl;

  return (
    <Helmet>
      {/* Basic meta tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywordsString && <meta name="keywords" content={keywordsString} />}
      
      {/* Canonical URL */}
      <link rel="canonical" href={canonical} />
      
      {/* Open Graph tags for social sharing */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical} />
      {ogImage && <meta property="og:image" content={ogImage} />}
      
      {/* Twitter card tags */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {ogImage && <meta name="twitter:image" content={ogImage} />}
      
      {/* Additional SEO-friendly tags */}
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="author" content="Accurate Management System" />
    </Helmet>
  );
}
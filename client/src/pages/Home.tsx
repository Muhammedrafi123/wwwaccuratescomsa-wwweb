import { lazy, Suspense } from "react";
import Hero from "@/components/home/Hero";
import { SEO } from "@/components/shared/SEO";
import { useHreflang } from "@/hooks/useHreflang";
import { useLanguage } from "@/contexts/LanguageContext";

// Lazy load components that are below the fold
const Services = lazy(() => import("@/components/home/Services"));
const WhyChooseUs = lazy(() => import("@/components/home/WhyChooseUs"));
const Solutions = lazy(() => import("@/components/home/Solutions"));
const GovtSubsidy = lazy(() => import("@/components/home/GovtSubsidy"));
const ClientsSlider = lazy(() => import("@/components/home/ClientsSlider"));
const Stats = lazy(() => import("@/components/home/Stats"));
const Strengths = lazy(() => import("@/components/home/Strengths"));
const Testimonials = lazy(() => import("@/components/home/Testimonials"));
const CallToAction = lazy(() => import("@/components/home/CallToAction"));

// Loading skeleton component
const SectionSkeleton = ({ height = "h-64" }: { height?: string }) => (
  <div className={`animate-pulse bg-gray-100 rounded-lg ${height} w-full flex items-center justify-center`}>
    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
  </div>
);

export default function Home() {
  const { language } = useLanguage();
  const hreflangData = useHreflang();
  
  // Transform hreflang data to match SEO component interface
  const hreflangLinks = hreflangData.map(link => ({
    hrefLang: link.lang,
    href: link.url
  }));
  
  // Comprehensive schema markup for Accurate Management Systems
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Accurate Management System",
    "alternateName": "Accurate",
    "description": "Official Odoo Partner in Saudi Arabia specializing in ERP implementation, customization, and digital transformation solutions for businesses across various industries.",
    "url": "https://accurates.com.sa",
    "logo": "https://accurates.com.sa/assets/accurate-logo-CCMRPRCd.png",
    "foundingDate": "2014",
    "numberOfEmployees": {
      "@type": "QuantitativeValue",
      "minValue": 50,
      "maxValue": 100
    },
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
      "postalCode": "32415",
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
      "name": "Odoo Partner Certification"
    },
    "sameAs": [
      "https://www.linkedin.com/company/accurate-management-system"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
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
  };

  const professionalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Accurate Management System",
    "description": "Official Odoo Partner providing ERP implementation and business transformation services in Saudi Arabia",
    "url": "https://accurates.com.sa",
    "serviceType": "ERP Implementation and Consulting",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "3rd Floor, Bldg No 2869, King Faisal St, At Tubayshi",
      "addressLocality": "Ad Dammam",
      "addressRegion": "Eastern Province",
      "postalCode": "32415",
      "addressCountry": "SA"
    },
    "areaServed": {
      "@type": "Country",
      "name": "Saudi Arabia"
    }
  };

  // Combine all schemas
  const combinedSchema = {
    "@context": "https://schema.org",
    "@graph": [organizationSchema, websiteSchema, professionalServiceSchema]
  };

  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "نظام الإدارة الدقيقة - شريك أودو الرسمي"
          : "Accurate Management System - Official Odoo Partner"
        }
        description={language === 'ar'
          ? "شريك أودو الرسمي في المملكة العربية السعودية مع خبرة تزيد عن 10 سنوات. نتخصص في تنفيذ تخطيط موارد المؤسسات لقطاعات البناء والتجارة والتصنيع والخدمات. أكثر من 130 عميل سعيد."
          : "Official Odoo Partner in Saudi Arabia with 10+ years of expertise. Specializing in ERP implementation for Construction, Trading, Manufacturing, and Service industries. 130+ Happy Clients."
        }
        keywords={language === 'ar'
          ? [
              "شريك أودو المملكة العربية السعودية", 
              "شريك أودو الرسمي السعودية", 
              "نظام الإدارة الدقيقة",
              "تنفيذ أودو المملكة العربية السعودية",
              "الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك أودو", 
              "دعم أودو بالعربية", 
              "تخطيط موارد المؤسسات السعودية",
              "أودو الدمام", 
              "أودو الرياض", 
              "أودو جدة",
              "أودو متوافق مع الزكاة والضريبة والجمارك",
              "تخطيط موارد المؤسسات للتصنيع السعودية",
              "تخطيط موارد المؤسسات للبناء السعودية"
            ]
          : [
              "Odoo Partner Saudi Arabia", 
              "Official Odoo Partner KSA", 
              "Accurate Management System",
              "Odoo Implementation Saudi Arabia",
              "ZATCA E-Invoicing Odoo", 
              "Arabic Odoo Support", 
              "ERP Saudi Arabia",
              "Odoo Dammam", 
              "Odoo Riyadh", 
              "Odoo Jeddah",
              "ZATCA Compliant Odoo",
              "Manufacturing ERP Saudi Arabia",
              "Construction ERP KSA"
            ]
        }
        ogType="website"
        structuredData={combinedSchema}
        alternateLanguages={hreflangLinks}
      />
      <main>
        <Hero />
        <Suspense fallback={<SectionSkeleton height="h-80" />}>
          <Services />
        </Suspense>
        <Suspense fallback={<SectionSkeleton height="h-96" />}>
          <WhyChooseUs />
        </Suspense>
        <Suspense fallback={<SectionSkeleton height="h-80" />}>
          <Solutions />
        </Suspense>
        <Suspense fallback={<SectionSkeleton height="h-96" />}>
          <GovtSubsidy />
        </Suspense>
        <Suspense fallback={<SectionSkeleton height="h-64" />}>
          <ClientsSlider />
        </Suspense>
        <Suspense fallback={<SectionSkeleton height="h-72" />}>
          <Stats />
        </Suspense>
        <Suspense fallback={<SectionSkeleton height="h-80" />}>
          <Strengths />
        </Suspense>
        <Suspense fallback={<SectionSkeleton height="h-96" />}>
          <Testimonials />
        </Suspense>
        <Suspense fallback={<SectionSkeleton height="h-64" />}>
          <CallToAction />
        </Suspense>
      </main>
    </>
  );
}

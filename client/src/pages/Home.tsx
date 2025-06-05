import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Solutions from "@/components/home/Solutions";
import ClientsSlider from "@/components/home/ClientsSlider";
import Stats from "@/components/home/Stats";
import Testimonials from "@/components/home/Testimonials";
import CallToAction from "@/components/home/CallToAction";
import { SEO } from "@/components/shared/SEO";

export default function Home() {
  // Comprehensive schema markup for Accurate Management System
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Accurate Management System",
    "alternateName": "Accurate",
    "description": "Certified Odoo Silver Partner in Saudi Arabia specializing in ERP implementation, customization, and digital transformation solutions for businesses across various industries.",
    "url": "https://accurates.com.sa",
    "logo": "https://accurates.com.sa/assets/accurate-logo-CCMRPRCd.png",
    "image": "https://accurates.com.sa/assets/accurate-logo-CCMRPRCd.png",
    "foundingDate": "2014",

    "areaServed": {
      "@type": "Country",
      "name": "Saudi Arabia"
    },
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "SA",
      "addressRegion": "Eastern Province",
      "addressLocality": "Dammam"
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
    "description": "Certified Odoo Silver Partner providing comprehensive ERP implementation and business transformation services in Saudi Arabia",
    "url": "https://accurates.com.sa",
    "telephone": "+966 53 632 6303",
    "email": "info@accurates.com.sa",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "3rd Floor, Bldg No 2869, King Faisal St, At Tubayshi",
      "addressLocality": "Ad Dammam",
      "addressRegion": "Eastern Province",
      "addressCountry": "SA"
    },
    "priceRange": "$$",
    "paymentAccepted": ["Cash", "Credit Card", "Bank Transfer"],
    "currenciesAccepted": "SAR",
    "serviceType": "ERP Implementation and Consulting",
    "areaServed": {
      "@type": "Country",
      "name": "Saudi Arabia"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "ERP Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Odoo Implementation"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "ERP Customization"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Business Consulting"
          }
        }
      ]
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
        title="Accurate Management System - Certified Odoo Silver Partner"
        description="Certified Odoo Silver Partner in Saudi Arabia with 10+ years of expertise. Specializing in ERP implementation for Construction, Trading, Manufacturing, and Service industries. 100+ Happy Clients."
        keywords={[
          "Odoo Partner Saudi Arabia", 
          "Odoo Silver Partner KSA", 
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
        ]}
        ogType="website"
        structuredData={combinedSchema}
      />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Solutions />
        <ClientsSlider />
        <Stats />
        <Testimonials />
        <CallToAction />
      </main>
    </>
  );
}

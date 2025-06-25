import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SchemaValidation() {
  const [activeSchema, setActiveSchema] = useState<'home' | 'about' | 'services'>('home');

  // Home page schema - Organization and Website
  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "name": "Accurate Management Systems",
        "alternateName": "Accurate",
        "description": "Certified Odoo Silver Partner in Saudi Arabia specializing in ERP implementation, customization, and digital transformation solutions for businesses across various industries.",
        "url": "https://accurates.com.sa",
        "logo": "https://accurates.com.sa/assets/accurate-logo-CCMRPRCd.png",
        "image": "https://accurates.com.sa/assets/accurate-logo-CCMRPRCd.png",
        "foundingDate": "2014",
        "numberOfEmployees": "50-100",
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
        "hasCredential": {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "certification",
          "recognizedBy": {
            "@type": "Organization",
            "name": "Odoo S.A.",
            "url": "https://www.odoo.com"
          },
          "name": "Odoo Silver Partner Certification"
        }
      },
      {
        "@type": "WebSite",
        "name": "Accurate Management Systems",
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
      },
      {
        "@type": "ProfessionalService",
        "name": "Accurate Management System",
        "description": "Certified Odoo Silver Partner providing comprehensive ERP implementation and business transformation services in Saudi Arabia",
        "url": "https://accurates.com.sa",
        "serviceType": "ERP Implementation and Consulting",
        "areaServed": {
          "@type": "Country",
          "name": "Saudi Arabia"
        }
      }
    ]
  };

  // About page schema
  const aboutSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "mainEntity": {
          "@type": "Organization",
          "name": "Accurate Management System",
          "alternateName": "Accurate",
          "description": "Certified Odoo Silver Partner in Saudi Arabia with over 10 years of experience in ERP implementation and business digital transformation",
          "url": "https://accurates.com.sa",
          "logo": "https://accurates.com.sa/accurate-logo.png",
          "foundingDate": "2014",
          "hasCredential": {
            "@type": "EducationalOccupationalCredential",
            "credentialCategory": "Professional Certification",
            "name": "Odoo Silver Partner",
            "recognizedBy": {
              "@type": "Organization",
              "name": "Odoo S.A.",
              "url": "https://www.odoo.com"
            }
          }
        }
      }
    ]
  };

  // Services page schema
  const servicesSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "provider": {
          "@type": "Organization",
          "name": "Accurate Management Systems",
          "url": "https://accurates.com.sa"
        },
        "serviceType": "ERP Implementation and Consulting",
        "name": "Odoo ERP Services",
        "description": "Comprehensive Odoo ERP implementation and consulting services for businesses in Saudi Arabia",
        "areaServed": {
          "@type": "Country",
          "name": "Saudi Arabia"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Odoo Services Catalog",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Odoo Consultation",
                "description": "Free consultation to understand business requirements and plan Odoo implementation strategy"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "ZATCA E-Invoicing Integration",
                "description": "Saudi Arabia ZATCA compliant e-invoicing integration with Odoo ERP systems"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Odoo Implementation",
                "description": "Complete Odoo ERP implementation including configuration, customization, and deployment"
              }
            }
          ]
        }
      }
    ]
  };

  const getActiveSchema = () => {
    switch (activeSchema) {
      case 'home': return homeSchema;
      case 'about': return aboutSchema;
      case 'services': return servicesSchema;
      default: return homeSchema;
    }
  };

  const validateSchema = () => {
    const schemaUrl = `https://validator.schema.org/#url=https://accurates.com.sa${activeSchema === 'home' ? '' : `/${activeSchema}`}`;
    window.open(schemaUrl, '_blank');
  };

  const testRichResults = () => {
    const testUrl = `https://search.google.com/test/rich-results?url=https://accurates.com.sa${activeSchema === 'home' ? '' : `/${activeSchema}`}`;
    window.open(testUrl, '_blank');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Schema Markup Validation</h1>
      
      <div className="mb-6">
        <div className="flex gap-2 mb-4">
          <Button 
            onClick={() => setActiveSchema('home')}
            variant={activeSchema === 'home' ? 'default' : 'outline'}
          >
            Home Page
          </Button>
          <Button 
            onClick={() => setActiveSchema('about')}
            variant={activeSchema === 'about' ? 'default' : 'outline'}
          >
            About Page
          </Button>
          <Button 
            onClick={() => setActiveSchema('services')}
            variant={activeSchema === 'services' ? 'default' : 'outline'}
          >
            Services Page
          </Button>
        </div>

        <div className="flex gap-2 mb-4">
          <Button onClick={validateSchema} className="bg-blue-600 hover:bg-blue-700">
            Validate with Schema.org
          </Button>
          <Button onClick={testRichResults} className="bg-green-600 hover:bg-green-700">
            Test Rich Results (Google)
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            {activeSchema.charAt(0).toUpperCase() + activeSchema.slice(1)} Page Schema
          </CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="bg-gray-100 p-4 rounded overflow-auto text-sm">
            {JSON.stringify(getActiveSchema(), null, 2)}
          </pre>
        </CardContent>
      </Card>

      <div className="mt-6 bg-blue-50 p-4 rounded-lg">
        <h3 className="font-semibold mb-2">Validation Instructions:</h3>
        <ol className="list-decimal list-inside space-y-1 text-sm">
          <li>Click "Validate with Schema.org" to check syntax and structure</li>
          <li>Click "Test Rich Results" to see how Google will display your content</li>
          <li>Look for any warnings or errors in the validation results</li>
          <li>Ensure all required properties are present for each schema type</li>
        </ol>
      </div>

      <div className="mt-4 bg-green-50 p-4 rounded-lg">
        <h3 className="font-semibold mb-2">Key Benefits of This Schema:</h3>
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li>Displays "Accurate Management System" as official company name</li>
          <li>Shows Odoo Silver Partner certification prominently</li>
          <li>Lists all service offerings in search results</li>
          <li>Provides contact information and service areas</li>
          <li>Establishes credibility with years of experience</li>
          <li>Supports both English and Arabic content</li>
        </ul>
      </div>
    </div>
  );
}
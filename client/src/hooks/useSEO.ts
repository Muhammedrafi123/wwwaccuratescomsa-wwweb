import { useEffect } from 'react';
import { useLocation } from 'wouter';

interface SEOData {
  title: string;
  description: string;
  keywords: string;
  canonical?: string;
}

// Comprehensive SEO data for all pages
const seoData: { [key: string]: SEOData } = {
  "/": {
    title: "Accurate Management - Leading Odoo Silver Partner SA",
    description: "Transform your business with Saudi Arabia's leading Odoo ERP solutions provider. Certified Silver Partner offering comprehensive implementation, customization, and support services for digital transformation.",
    keywords: "Odoo Saudi Arabia, ERP implementation, Odoo Silver Partner, business automation, digital transformation, ZATCA compliance",
    canonical: "https://accurates.com.sa/"
  },
  "/about": {
    title: "About Accurate Management - Certified Odoo Experts SA",
    description: "Learn about Accurate Management System, your trusted Odoo Silver Partner in Saudi Arabia with over 10 years of ERP implementation expertise and proven track record.",
    keywords: "About Accurate, Odoo partner, ERP consulting, Saudi Arabia",
    canonical: "https://accurates.com.sa/about"
  },
  "/services": {
    title: "Odoo ERP Services - Implementation & Customization",
    description: "Comprehensive Odoo ERP services including implementation, customization, migration, training and ongoing support for Saudi businesses.",
    keywords: "Odoo services, ERP implementation, Odoo customization, business consulting",
    canonical: "https://accurates.com.sa/services"
  },
  "/services/odoo-consultation": {
    title: "Expert Odoo Consultation - Free Business Assessment SA",
    description: "Professional Odoo consultation services to assess your business needs and design the perfect ERP solution. Free initial consultation with certified experts.",
    keywords: "Odoo consultation, ERP advisory, business analysis, implementation planning",
    canonical: "https://accurates.com.sa/services/odoo-consultation"
  },
  "/services/odoo-implementation": {
    title: "Professional Odoo Implementation - Success Guaranteed",
    description: "End-to-end Odoo implementation services with guaranteed success and minimal business disruption. Certified Silver Partner with proven track record.",
    keywords: "Odoo implementation Saudi Arabia, ERP deployment, system integration, guaranteed success",
    canonical: "https://accurates.com.sa/services/odoo-implementation"
  },
  "/services/odoo-training": {
    title: "Odoo Training Services | Professional ERP Training Programs",
    description: "Comprehensive Odoo training programs for end-users, administrators, and developers. Professional training from certified experts in Saudi Arabia.",
    keywords: "Odoo training, ERP training, user training, administrator training, developer training",
    canonical: "https://accurates.com.sa/services/odoo-training"
  },
  "/services/odoo-customization": {
    title: "Odoo Customization Services | Tailored ERP Solutions",
    description: "Professional Odoo customization services to tailor your ERP system to specific business requirements and industry needs.",
    keywords: "Odoo customization, ERP customization, business requirements, tailored solutions",
    canonical: "https://accurates.com.sa/services/odoo-customization"
  },
  "/services/odoo-migration": {
    title: "Odoo Migration Services | Seamless ERP System Upgrades",
    description: "Professional Odoo migration services for version upgrades and system transitions with minimal business disruption.",
    keywords: "Odoo migration, ERP migration, system upgrade, version migration",
    canonical: "https://accurates.com.sa/services/odoo-migration"
  },
  "/services/zatca-e-invoicing": {
    title: "ZATCA E-Invoicing | Odoo ZATCA Compliance Solutions",
    description: "Complete ZATCA e-invoicing compliance solutions for Odoo ERP. Ensure your business meets Saudi Arabia's electronic invoicing requirements.",
    keywords: "ZATCA e-invoicing, electronic invoicing Saudi Arabia, Odoo ZATCA, tax compliance",
    canonical: "https://accurates.com.sa/services/zatca-e-invoicing"
  },
  "/resources/training-videos": {
    title: "Odoo Training Videos | Comprehensive Learning Resources",
    description: "Access comprehensive Odoo training videos and documentation covering all modules. Learn Odoo from basic to advanced levels.",
    keywords: "Odoo training videos, ERP tutorials, Odoo documentation, learning resources",
    canonical: "https://accurates.com.sa/resources/training-videos"
  },
  "/muneer-burhan-riyadh": {
    title: "Muneer Burhan - ERP Expert Riyadh | Odoo & Microsoft Dynamics Consultant",
    description: "Muneer Burhan - 27+ years of ERP expertise in Odoo, Microsoft Dynamics 365, and D365 F&O. Regional Odoo Representative for Riyadh, Saudi Arabia.",
    keywords: "Muneer Burhan, ERP Expert Riyadh, Odoo Consultant, Microsoft Dynamics 365, D365 Consultant Saudi Arabia, Odoo Riyadh",
    canonical: "https://accurates.com.sa/muneer-burhan-riyadh"
  },
  "/blog": {
    title: "Odoo Blog | ERP Insights & Best Practices",
    description: "Latest insights, tips and best practices for Odoo ERP implementation and business management from our expert consultants.",
    keywords: "Odoo blog, ERP insights, business management tips, Odoo tutorials",
    canonical: "https://accurates.com.sa/blog"
  },
  "/contact": {
    title: "Contact Us | Get Your Odoo ERP Consultation Today",
    description: "Get in touch with our Odoo experts in Saudi Arabia. Contact us for ERP consultation, implementation and support services.",
    keywords: "Contact Odoo partner, ERP consultation, Saudi Arabia contact",
    canonical: "https://accurates.com.sa/contact"
  },
  "/clients": {
    title: "Our Clients | Successful Odoo ERP Implementations",
    description: "Discover successful Odoo ERP implementations across various industries in Saudi Arabia. Read client success stories and case studies.",
    keywords: "Odoo clients, success stories, case studies, ERP implementations",
    canonical: "https://accurates.com.sa/clients"
  },
  // Industries pages
  "/industries": {
    title: "Odoo Industry Solutions for Saudi Arabia | Manufacturing, HRMS, Rental, Trading & Contracting | Accurate Management System",
    description: "Odoo implementations across 5 industries in Saudi Arabia: Manufacturing, HRMS, Rental Management, General Trading, and Contracting with real interface screenshots.",
    keywords: "Odoo industries, manufacturing ERP, HRMS Saudi Arabia, rental management, general trading software, contracting project management, industry-specific Odoo",
    canonical: "https://accurates.com.sa/industries"
  },
  "/industries/odoo-manufacturing": {
    title: "Odoo Manufacturing for Saudi Arabia | Screenshot Tour | Accurate Management System",
    description: "Comprehensive Odoo Manufacturing implementation with real screenshots: production planning, work centers, quality control, and OEE analysis for Saudi manufacturing companies.",
    keywords: "Odoo Manufacturing, production planning Saudi Arabia, work centers management, quality control ERP, manufacturing analytics, OEE analysis",
    canonical: "https://accurates.com.sa/industries/odoo-manufacturing"
  },
  "/industries/odoo-hrms": {
    title: "Odoo HRMS for Saudi Arabia | Screenshot Tour | Accurate Management System",
    description: "Complete Odoo HRMS implementation with real screenshots: attendance tracking, recruitment pipeline, employee management, and payroll integration for Saudi companies.",
    keywords: "Odoo HRMS, human resources Saudi Arabia, attendance tracking, recruitment software, employee management ERP, payroll integration",
    canonical: "https://accurates.com.sa/industries/odoo-hrms"
  },
  "/industries/rental": {
    title: "Odoo Rental Management for Saudi Arabia | Screenshot Tour | Accurate Management System",
    description: "Comprehensive Odoo Rental Management with real screenshots: equipment tracking, rental pricing, delivery management, and utilization reports for Saudi rental companies.",
    keywords: "Odoo Rental Management, equipment tracking Saudi Arabia, rental pricing software, delivery management, utilization reports ERP",
    canonical: "https://accurates.com.sa/industries/rental"
  },
  "/industries/general-trading": {
    title: "Odoo General Trading for Saudi Arabia | Screenshot Tour | Accurate Management System",
    description: "Complete Odoo General Trading implementation with real screenshots: CRM pipelines, lead management, sales analytics, and customer database for Saudi trading companies.",
    keywords: "Odoo General Trading, CRM pipelines Saudi Arabia, lead management software, sales analytics, customer database ERP",
    canonical: "https://accurates.com.sa/industries/general-trading"
  },
  "/industries/contracting": {
    title: "Odoo Contracting for Saudi Arabia | Screenshot Tour | Accurate Management System",
    description: "Comprehensive Odoo Contracting implementation with real screenshots: project management, cost control, timesheet tracking, and financial reports for Saudi contracting companies.",
    keywords: "Odoo Contracting, project management Saudi Arabia, cost control software, timesheet tracking, contracting ERP",
    canonical: "https://accurates.com.sa/industries/contracting"
  },
  "/industries/odoo-manufacturing-ksa": {
    title: "Odoo Manufacturing KSA | Specialized Solutions for Saudi Arabia | Accurate Management System",
    description: "Specialized Odoo Manufacturing solutions designed specifically for Saudi Arabian manufacturing sector with compliance, localization, and industry best practices.",
    keywords: "Odoo Manufacturing KSA, Saudi manufacturing ERP, manufacturing compliance, localization, industry solutions",
    canonical: "https://accurates.com.sa/industries/odoo-manufacturing-ksa"
  }
};

// Arabic pages
const arabicSeoData: { [key: string]: SEOData } = {
  "/ar": {
    title: "أكيوريت لأنظمة الإدارة | شريك أودو الفضي المعتمد في السعودية",
    description: "الشريك الرائد لأودو في السعودية يقدم تنفيذ أنظمة تخطيط موارد المؤسسات والتخصيص والدعم. حوّل عملك بحلول أودو المعتمدة.",
    keywords: "أودو السعودية, تنفيذ ERP, شريك أودو, إدارة الأعمال",
    canonical: "https://accurates.com.sa/ar"
  },
  "/ar/about": {
    title: "من نحن | أكيوريت لأنظمة الإدارة - شريك أودو الموثوق",
    description: "تعرف على أكيوريت لأنظمة الإدارة، شريك أودو الفضي الموثوق في السعودية مع سنوات من الخبرة في تنفيذ أنظمة تخطيط موارد المؤسسات.",
    keywords: "عن أكيوريت, شريك أودو, استشارات ERP, السعودية",
    canonical: "https://accurates.com.sa/ar/about"
  },
  "/ar/services": {
    title: "خدمات أودو ERP | التنفيذ والتخصيص والدعم",
    description: "خدمات أودو الشاملة تتضمن التنفيذ والتخصيص والهجرة والتدريب والدعم المستمر للشركات السعودية.",
    keywords: "خدمات أودو, تنفيذ ERP, تخصيص أودو, استشارات الأعمال",
    canonical: "https://accurates.com.sa/ar/services"
  },
  "/ar/contact": {
    title: "اتصل بنا | احصل على استشارة أودو اليوم",
    description: "تواصل مع خبراء أودو لدينا في السعودية. اتصل بنا للحصول على استشارة وتنفيذ وخدمات دعم أنظمة تخطيط موارد المؤسسات.",
    keywords: "تواصل مع شريك أودو, استشارة ERP, اتصال السعودية",
    canonical: "https://accurates.com.sa/ar/contact"
  },
  // Arabic Industries pages
  "/ar/industries": {
    title: "حلول أودو الصناعية للمملكة العربية السعودية | التصنيع وإدارة الموارد البشرية والتأجير والتجارة والمقاولات | أكيوريت لأنظمة الإدارة",
    description: "تنفيذ أودو عبر 5 صناعات في المملكة العربية السعودية: التصنيع، إدارة الموارد البشرية، إدارة التأجير، التجارة العامة، والمقاولات مع لقطات شاشة حقيقية.",
    keywords: "صناعات أودو، تخطيط موارد التصنيع، إدارة الموارد البشرية السعودية، إدارة التأجير، برمجيات التجارة العامة، إدارة مشاريع المقاولات",
    canonical: "https://accurates.com.sa/ar/industries"
  },
  "/ar/industries/odoo-manufacturing": {
    title: "أودو التصنيع للمملكة العربية السعودية | جولة لقطات الشاشة | أكيوريت لأنظمة الإدارة",
    description: "تنفيذ شامل لأودو التصنيع مع لقطات شاشة حقيقية: تخطيط الإنتاج، مراكز العمل، مراقبة الجودة، وتحليل فعالية المعدات الإجمالية للشركات السعودية.",
    keywords: "أودو التصنيع، تخطيط الإنتاج السعودية، إدارة مراكز العمل، مراقبة الجودة، تحليلات التصنيع، تحليل فعالية المعدات",
    canonical: "https://accurates.com.sa/ar/industries/odoo-manufacturing"
  },
  "/ar/industries/odoo-hrms": {
    title: "أودو إدارة الموارد البشرية للمملكة العربية السعودية | جولة لقطات الشاشة | أكيوريت لأنظمة الإدارة",
    description: "تنفيذ كامل لأودو إدارة الموارد البشرية مع لقطات شاشة حقيقية: تتبع الحضور، خط توظيف، إدارة الموظفين، وتكامل كشوف المرتبات للشركات السعودية.",
    keywords: "أودو إدارة الموارد البشرية، الموارد البشرية السعودية، تتبع الحضور، برمجيات التوظيف، إدارة الموظفين، تكامل كشوف المرتبات",
    canonical: "https://accurates.com.sa/ar/industries/odoo-hrms"
  },
  "/ar/industries/rental": {
    title: "إدارة تأجير أودو للمملكة العربية السعودية | جولة لقطات الشاشة | أكيوريت لأنظمة الإدارة",
    description: "إدارة شاملة لتأجير أودو مع لقطات شاشة حقيقية: تتبع المعدات، تسعير التأجير، إدارة التسليم، وتقارير الاستخدام لشركات التأجير السعودية.",
    keywords: "إدارة تأجير أودو، تتبع المعدات السعودية، برمجيات تسعير التأجير، إدارة التسليم، تقارير الاستخدام",
    canonical: "https://accurates.com.sa/ar/industries/rental"
  },
  "/ar/industries/general-trading": {
    title: "أودو التجارة العامة للمملكة العربية السعودية | جولة لقطات الشاشة | أكيوريت لأنظمة الإدارة",
    description: "تنفيذ كامل لأودو التجارة العامة مع لقطات شاشة حقيقية: خطوط إدارة علاقات العملاء، إدارة العملاء المحتملين، تحليلات المبيعات، وقاعدة بيانات العملاء للشركات التجارية السعودية.",
    keywords: "أودو التجارة العامة، خطوط إدارة علاقات العملاء السعودية، برمجيات إدارة العملاء المحتملين، تحليلات المبيعات، قاعدة بيانات العملاء",
    canonical: "https://accurates.com.sa/ar/industries/general-trading"
  },
  "/ar/industries/contracting": {
    title: "أودو المقاولات للمملكة العربية السعودية | جولة لقطات الشاشة | أكيوريت لأنظمة الإدارة",
    description: "تنفيذ شامل لأودو المقاولات مع لقطات شاشة حقيقية: إدارة المشاريع، مراقبة التكاليف، تتبع الجداول الزمنية، والتقارير المالية لشركات المقاولات السعودية.",
    keywords: "أودو المقاولات، إدارة المشاريع السعودية، برمجيات مراقبة التكاليف، تتبع الجداول الزمنية، تخطيط موارد المقاولات",
    canonical: "https://accurates.com.sa/ar/industries/contracting"
  },
  "/ar/industries/odoo-manufacturing-ksa": {
    title: "أودو التصنيع السعودية | حلول متخصصة للمملكة العربية السعودية | أكيوريت لأنظمة الإدارة",
    description: "حلول أودو التصنيع المتخصصة المصممة خصيصاً لقطاع التصنيع السعودي مع الامتثال والتوطين وأفضل الممارسات الصناعية.",
    keywords: "أودو التصنيع السعودية، تخطيط موارد التصنيع السعودي، امتثال التصنيع، التوطين، الحلول الصناعية",
    canonical: "https://accurates.com.sa/ar/industries/odoo-manufacturing-ksa"
  }
};

function updateMetaTag(name: string, content: string, isProperty = false) {
  const selector = isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let meta = document.querySelector(selector) as HTMLMetaElement;
  
  if (!meta) {
    meta = document.createElement('meta');
    if (isProperty) {
      meta.setAttribute('property', name);
    } else {
      meta.setAttribute('name', name);
    }
    document.head.appendChild(meta);
  }
  
  meta.setAttribute('content', content);
}

function updateCanonicalLink(href: string) {
  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
  
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  
  canonical.setAttribute('href', href);
}

function getDynamicSeoData(path: string): SEOData {
  // Handle dynamic location pages
  if (path.includes("odoo-") && path.includes("-in-")) {
    const location = path.split("-in-")[1].replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());
    if (path.includes("consultation")) {
      return {
        title: `Odoo Consultation in ${location} | Expert ERP Advisory Services`,
        description: `Professional Odoo consultation services in ${location}. Expert ERP advisory and implementation planning from certified Odoo partners.`,
        keywords: `Odoo consultation ${location}, ERP advisory ${location}, Odoo partner ${location}`,
        canonical: `https://accurates.com.sa${path}`
      };
    } else if (path.includes("implementation")) {
      return {
        title: `Odoo Implementation in ${location} | Professional ERP Setup`,
        description: `Expert Odoo implementation services in ${location}. Professional ERP setup, configuration, and deployment by certified partners.`,
        keywords: `Odoo implementation ${location}, ERP setup ${location}, Odoo partner ${location}`,
        canonical: `https://accurates.com.sa${path}`
      };
    }
  }

  // Handle blog posts
  if (path.includes("/blog/")) {
    return {
      title: "Odoo ERP Blog | Implementation Insights & Best Practices",
      description: "Expert insights on Odoo ERP implementation, best practices, and business optimization strategies from certified Odoo consultants.",
      keywords: "Odoo blog, ERP implementation, business optimization, Odoo best practices",
      canonical: `https://accurates.com.sa${path}`
    };
  }

  // Default fallback
  return {
    title: "Accurate Management System | Certified Odoo Silver Partner in Saudi Arabia",
    description: "Professional Odoo ERP services from Accurate Management System, your trusted Odoo partner in Saudi Arabia.",
    keywords: "Odoo Saudi Arabia, ERP solutions, business management",
    canonical: "https://accurates.com.sa/"
  };
}

export function useSEO() {
  const [location] = useLocation();

  useEffect(() => {
    // Get SEO data for current route
    let currentSeoData: SEOData;
    
    // Check Arabic pages first
    if (arabicSeoData[location]) {
      currentSeoData = arabicSeoData[location];
    }
    // Check English pages
    else if (seoData[location]) {
      currentSeoData = seoData[location];
    }
    // Handle dynamic pages
    else {
      currentSeoData = getDynamicSeoData(location);
    }

    // Update document title
    document.title = currentSeoData.title;

    // Update meta tags
    updateMetaTag('description', currentSeoData.description);
    updateMetaTag('keywords', currentSeoData.keywords);

    // Update Open Graph tags
    updateMetaTag('og:title', currentSeoData.title, true);
    updateMetaTag('og:description', currentSeoData.description, true);
    updateMetaTag('og:type', 'website', true);
    updateMetaTag('og:url', currentSeoData.canonical || `https://accurates.com.sa${location}`, true);

    // Update Twitter Card tags
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', currentSeoData.title);
    updateMetaTag('twitter:description', currentSeoData.description);

    // Update canonical link
    if (currentSeoData.canonical) {
      updateCanonicalLink(currentSeoData.canonical);
    }

  }, [location]);
}
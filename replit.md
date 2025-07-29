# Replit.md - Accurate Management System

## Overview

This is a full-stack web application for Accurate Management System, a certified Odoo Silver Partner in Saudi Arabia. The application is built with React (frontend) and Express.js (backend), serving as a comprehensive business website and client management platform with multi-language support (English/Arabic).

## System Architecture

**Frontend Architecture:**
- React with TypeScript using Vite as the build tool
- TailwindCSS with custom design system and RTL support for Arabic
- Wouter for client-side routing
- React Query for state management and API calls
- React Hook Form with Zod validation for forms
- Shadcn/ui component library with Radix UI primitives

**Backend Architecture:**
- Express.js server with TypeScript
- RESTful API design with middleware for logging and error handling
- Email service integration (Gmail SMTP and SendGrid)
- Static file serving for assets and attachments
- SEO optimization with sitemap generation

**Styling & UI:**
- Custom CSS variables for consistent theming
- Primary color: #1EA18C (teal), Secondary: #714B67 (purple)
- Responsive design with mobile-first approach
- Arabic RTL support with proper text alignment and layout

## Key Components

**Database Layer:**
- Drizzle ORM with PostgreSQL
- Schema includes: users, pages, redirects, contact submissions
- Configured for Neon serverless PostgreSQL

**Content Management:**
- Dynamic page management system
- SEO-optimized pages with meta tags and structured data
- Multi-language content support
- Contact form with email notifications

**Authentication:**
- Simple admin authentication for content management
- Session-based authentication (currently in-memory)

**Email System:**
- Dual email provider setup (Gmail and SendGrid)
- Contact form auto-responses
- HTML email templates

## Data Flow

1. **Client Request Flow:**
   - Vite dev server handles client-side routing
   - API requests go to Express backend at `/api/*`
   - Static assets served from `/attached_assets`

2. **Form Submission Flow:**
   - React Hook Form → Zod validation → API endpoint
   - Database storage → Email notification → Success response

3. **Content Delivery:**
   - Static pages rendered with React components
   - Dynamic content from database via API
   - SEO data injected at component level

## External Dependencies

**Core Dependencies:**
- React ecosystem: react, react-dom, wouter
- UI Components: @radix-ui/* components, class-variance-authority
- Backend: express, drizzle-orm, @neondatabase/serverless
- Email: nodemailer, @sendgrid/mail
- Validation: zod, @hookform/resolvers
- Styling: tailwindcss, @tailwindcss/vite

**Analytics & SEO:**
- Google Analytics integration (GA4)
- Google Search Console verification
- Structured data markup for SEO

**Development Tools:**
- TypeScript for type safety
- ESBuild for production bundling
- TSX for development server

## Deployment Strategy

**Build Process:**
- Frontend: Vite builds to `dist/public`
- Backend: ESBuild bundles server to `dist/index.js`
- Assets: Static files served from `attached_assets`

**Environment Configuration:**
- DATABASE_URL for PostgreSQL connection
- Email credentials (GMAIL_EMAIL, GMAIL_APP_PASSWORD, SENDGRID_API_KEY)
- VITE_GA_MEASUREMENT_ID for analytics

**Replit Deployment:**
- Configured for Replit autoscale deployment
- PostgreSQL-16 module for database
- Port 5000 mapped to external port 80

## Changelog

- July 29, 2025. REMOVED pricing functionality from website: Hidden PricingPromo component from home page by removing it from Home.tsx imports and JSX structure. Removed "Pricing" menu item from main navigation in Header.tsx for both English and Arabic versions. Deleted all pricing page routes (/services/odoo-implementation-pricing and /ar/services/odoo-implementation-pricing) from App.tsx routing configuration. Removed OdooImplementationPricing component import from App.tsx. Website no longer displays pricing calculator, pricing promotional content, or pricing navigation menu items, focusing on consultation-based sales approach.
- July 28, 2025. REMOVED all industry-specific pages and components from the website. Deleted complete Industries section including main Industries.tsx page and all 6 industry sub-pages (Retail, Manufacturing, Construction, Contracting, Rental, Transportation). Removed all related routes from App.tsx for both English and Arabic versions. Also implemented automatic scroll-to-top functionality across the entire website by adding useScrollToTop hook to Router component, ensuring smooth page navigation with proper accessibility support for users with reduced motion preferences. Website now focuses on core ERP solutions and services without industry-specific categorization.
- July 26, 2025. UPDATED OdooRetail.tsx to follow consistent hero section template structure used by other industry pages. Changed from left-right grid layout to centered max-width layout (max-w-4xl mx-auto text-center). Standardized h1 heading to use text-5xl font-bold mb-6 leading-tight for consistency. Removed redundant visual elements section that was causing layout issues. Fixed equipment rental link from /solutions/manufacturing to /solutions/equipment-rental. Applied proper Key Benefits section with 6 retail-specific benefits using consistent teal primary color theme. Page now matches template structure of Construction, Manufacturing, and other industry pages while maintaining retail-specific content and authentic client showcases.
- July 26, 2025. APPLIED consistent website color theme across all 6 industry pages using primary teal color (#1EA18C). Updated hero sections from individual color schemes (blue, green, orange, purple, indigo, gray) to unified primary gradient backgrounds. Standardized Key Benefits section styling with primary color accents, icons, and hover effects. All pages now follow cohesive brand identity while maintaining unique industry-specific content and authentic client showcases.
- July 26, 2025. COMPLETED industry-specific Related Solutions mapping across all 6 industry pages following user specifications. Construction page links to PLM & Project, Fleet Management, and Finance Management. Manufacturing page features 4 solutions in grid layout: Manufacturing Suite, PLM, Finance Management, and HRMS. Contracting page connects to Finance Management, Fleet Management, and Equipment Rental. Rental page highlights Equipment Rental Module, Fleet Management, and Finance Management. Transportation page focuses on Fleet Management, Finance Management, and HRMS. Each industry page now has properly customized solution recommendations that align with actual business needs and complement industry operations.
- July 11, 2025. ADDED scroll-to-top button across all pages with smooth scrolling functionality. Component appears in bottom-right corner with teal branding (#1EA18C), dynamic opacity based on scroll position, and hover effects. Button is always visible with 70% opacity when at top and full opacity when scrolled down 200px. Features accessible design with proper ARIA labels and smooth scroll behavior. Integrated globally in App.tsx for consistent user experience across entire website.
- July 11, 2025. IMPLEMENTED comprehensive redirect system with both server-level and database-level redirect handling. Added www subdomain redirect middleware in server/index.ts to automatically redirect www.accurates.com.sa to https://accurates.com.sa/ using 301 permanent redirects. Implemented database redirects middleware to handle all 89+ database redirects including /training-material to https://accurates.com.sa/resources/training-materials. Updated storage interface with getRedirectByPath method for proper redirect lookup. System ensures consistent domain canonicalization and improves SEO by consolidating domain authority while maintaining comprehensive redirect coverage for all legacy URLs.
- July 3, 2025. IMPLEMENTED geolocation-based content restriction system with GeolocationGuard component. Applied restrictions to pricing page and pricing promo section, making them visible only to Saudi Arabian visitors. For preview environments (Replit, localhost, dev mode), system automatically shows Saudi Arabian version to enable proper testing and demonstration. Non-Saudi visitors see either nothing (for promo section) or restriction message (for pricing page), while maintaining full functionality for target audience.
- July 2, 2025. FIXED critical Google search results issue where organization name displayed as "accurates.com.sa" instead of "Accurate Management System". Added comprehensive JSON-LD schema markup directly to base HTML template ensuring Google crawlers properly identify organization name. Implemented server-side schema injection for all crawlers (Google, Facebook, Twitter, etc.) with complete organization details including Silver Partner certification, contact information, and service offerings. Created robots.txt for proper crawler guidance.
- July 2, 2025. FIXED major CSS loading bug and logo loading glitch affecting live deployed website. Disabled aggressive performance optimizations that were causing Flash of Unstyled Content (FOUC) and poor user experience. Specifically disabled `eliminateRenderBlocking()` function that was manipulating CSS link elements from "stylesheet" to "preload" and back, causing styling to load improperly. Also disabled `reduceMobileUnusedCSS()` function that was removing animations and applying aggressive CSS transitions. RESOLVED logo loading glitch by replacing LazyImage component with direct img tag using eager loading and synchronous decoding, removing conflicting CSS optimizations that were causing visual artifacts. Simplified performance optimizations to only include safe, essential features while maintaining stable website functionality and visual consistency across mobile and desktop.
- July 1, 2025. ROLLED BACK aggressive mobile performance optimizations due to CSS loading issues and visual problems. Simplified mobile optimizations to include only essential, safe features: basic viewport optimization with pinch-to-zoom enabled, DNS prefetch for external domains, and minimal font smoothing. Removed problematic optimizations including CSS/JS manipulation, animation disabling, render-blocking elimination, and critical CSS injection that were causing FOUC, layout issues, and loading problems. Maintained client slider animation functionality while ensuring stable website loading and styling.
- June 30, 2025. UPDATED navigation menu structure: Added dedicated "Pricing" menu entry positioned between Solutions and Clients in main navigation, linking to correct URL `/services/odoo-implementation-pricing` with full bilingual support (English "Pricing" / Arabic "التسعير"). Removed duplicate pricing entry from services dropdown menu to eliminate navigation redundancy. Implemented inline video playback in Hero section replacing modal overlay - video now plays directly in frame with clean thumbnail display, branded play button, and seamless user experience.
- June 27, 2025. COMPREHENSIVE SOCIAL MEDIA META TAG UPDATE: Fixed social share snippets across ALL pages by adding 40+ missing pages to generatePageMetaTags function including pricing page, all service pages, all blog posts, and additional solution pages. Updated server/routes.ts with specific meta tags for each page ensuring WhatsApp, Facebook, Twitter, and LinkedIn display correct page-specific titles and descriptions instead of generic fallback content. Verified functionality with social media crawler testing.
- June 26, 2025. ADDED 6 missing static React component pages to database including Resources, Training Materials, and Downloads pages for both English and Arabic versions. Updated from 107 to 113 total pages with comprehensive SEO optimization. All static components now properly indexed in sitemap with optimized metadata for improved search visibility.
- June 26, 2025. OPTIMIZED sitemap configuration with enhanced SEO priorities and updated all 110 legitimate pages. Improved blog post priority from 0.6 to 0.7 with weekly update frequency for better search rankings. Sitemap now properly reflects recent database updates with optimal priority distribution across all page types.
- June 26, 2025. COMPLETELY UPDATED all 107 pages in database with comprehensive SEO optimization including enhanced titles, descriptions, and keywords for improved search engine visibility. Updated both English (40 pages) and Arabic (67 pages) with industry-specific terminology, location-based optimization, and consistent "Accurate Management System" branding. Enhanced meta descriptions now include value propositions, service benefits, and clear calls-to-action while incorporating relevant keywords for better search rankings and user engagement.
- June 26, 2025. REPLACED multiple blog thumbnails and banners with new branded images featuring consistent teal color scheme. Updated ERPNext comparison blog (both thumbnail in Blog.tsx and banner in OdooVsErpnextBlogPost.tsx), Odoo Project Guide thumbnail, and ERP Implementation Approaches (both thumbnail in Blog.tsx and banner in ImplementationApproachesBlogPost.tsx) with professional branded designs. Applied object-cover styling for thumbnails and object-contain for banners to ensure optimal display and visual branding consistency across all blog content.
- June 26, 2025. FIXED website schema markup across all files to display "Accurate Management System" (without 's') in Google search results. Updated organization names in Home.tsx, SchemaValidation.tsx, server/routes.ts, and schema-markup-example.json for consistent brand representation in search engine displays.
- June 17, 2025. COMPLETED comprehensive Arabic translation of ENTIRE "Complete Guide to Successful Odoo ERP Implementation in Saudi Arabia" blog post (BlogPost.tsx) with full bilingual functionality and RTL formatting. Translated ALL sections including hero banner, back button, metadata (date, read time, sharing), main title and description, author information, certified partner badge, table of contents, introduction section, pre-implementation planning, module selection for Saudi businesses (Sales & CRM, Inventory, Accounting, ZATCA E-Invoicing, HR & Payroll, Manufacturing, Project Management), implementation process (expanded to 11-step detailed process), key benefits section with 6 benefit cards, challenges and solutions table, best practices for Saudi Arabia, conclusion, related articles, and call-to-action. Features complete English/Arabic switching with specialized ERP implementation terminology covering business streamlining, digital transformation, modular architecture, Saudi compliance, ZATCA requirements, and technical capabilities with professional RTL layout implementation across all implementation guide content.
- June 17, 2025. COMPLETED comprehensive Arabic translation of ENTIRE "ZATCA E-Invoicing in Odoo" blog post (ZatcaBlogPost.tsx) with full bilingual functionality and RTL formatting. Translated ALL sections including hero banner, back button, metadata (date, read time, sharing), main title and description, author information, certified partner badge, table of contents, introduction section, ZATCA compliance requirements, implementation phases (Phase 1: Generation and Storage, Phase 2: Integration and Clearance), Odoo implementation steps (6-step process: module installation, company configuration, digital certificates, invoice templates, API integration, testing), challenges and solutions (Arabic language support, QR code generation, API connections, certificate management), benefits section (7 key advantages), conclusion, call-to-action sections, related articles, and final CTA. Features complete English/Arabic switching with specialized ZATCA compliance terminology covering e-invoicing regulations, digital certificates, API integration, QR codes, electronic signatures, and technical implementation with professional RTL layout across all ZATCA compliance content.
- June 17, 2025. COMPLETED comprehensive Arabic translation of ENTIRE "Complete Guide to Successful Odoo ERP Implementation in Saudi Arabia" blog post (BlogPost.tsx) with full bilingual functionality and RTL formatting. Translated ALL sections including hero banner, back button, metadata (date, read time, sharing), main title and description, author information, certified partner badge, table of contents, introduction section, pre-implementation planning, module selection for Saudi businesses (Sales & CRM, Inventory, Accounting, ZATCA E-Invoicing, HR & Payroll, Manufacturing, Project Management), implementation process (11-step detailed process), key benefits section, challenges and solutions table, best practices for Saudi Arabia, conclusion, related articles, and call-to-action. Features complete English/Arabic switching with specialized ERP implementation terminology covering business streamlining, digital transformation, modular architecture, Saudi compliance, ZATCA requirements, and technical capabilities with professional RTL layout implementation across all implementation guide content.
- June 17, 2025. COMPLETED comprehensive Arabic translation of ENTIRE "Benefits of Odoo ERP Implementation Services in Saudi Arabia" blog post (BenefitsOfOdooBlogPost.tsx) with full bilingual functionality and RTL formatting. Translated ALL sections including hero banner, back button, metadata (date, read time, sharing), main title and description, author information, table of contents, introduction paragraphs, complete operational efficiency section (process automation, streamlined workflows), cost reduction and ROI section (operational costs, licensing model), centralized data management (unified repository, real-time access), enhanced decision-making (analytics, business intelligence), Saudi compliance (ZATCA e-invoicing, localization features), scalability and flexibility (modular architecture, customization), conclusion, call-to-action, and related articles. Features complete English/Arabic switching with specialized ERP implementation terminology covering business streamlining, digital transformation, modular architecture, Saudi compliance, ZATCA requirements, and technical capabilities with professional RTL layout implementation across all content.
- June 17, 2025. CREATED comprehensive Downloads page under Resources section featuring PDF resources including "Odoo vs SAP Comparison Guide" and placeholders for additional materials. Downloads open in new tab for optimal user experience. Added Downloads to both desktop and mobile navigation menus under Resources dropdown. Implemented full bilingual support with search functionality, category filtering, and professional layout with download statistics and metadata.
- June 17, 2025. REPLACED "Live Demos" with "Odoo Use Cases" section featuring 6 industry-specific solutions (E-commerce, Manufacturing, Project Management, HR, Accounting, Inventory) with direct links to corresponding service pages. Each use case includes industry context, key benefits, and clear CTAs to drive traffic from Resources to solution pages. Enhanced user journey from educational content to service offerings.
- June 17, 2025. UPDATED Resources page styling to match parent Training Materials and Blog pages for design consistency. Videos now use embedded YouTube iframes with clean card layouts matching training-materials page. Blog articles use the same elegant card design from the main blog page with proper RTL support, gradient hover effects, and consistent typography. Maintains authentic content while ensuring visual consistency across all resource sections.
- June 17, 2025. RENAMED training videos URL from `/resources/training-videos` to `/resources/training-materials` with proper redirects. Updated all navigation links, SEO metadata, and routing configuration for both English and Arabic versions. Added server-side 301 redirects and client-side fallback redirects to maintain SEO value and prevent broken links.
- June 16, 2025. IMPLEMENTED comprehensive SEO meta tag injection system with social media crawler detection. Fixed critical issue where all page URLs showed homepage metadata when shared on WhatsApp, Facebook, Twitter, etc. System now detects social media crawlers and serves page-specific metadata for all 47+ English pages, 12+ Arabic pages, and dynamic location pages. Includes proper Open Graph and Twitter Card tags for optimal social sharing appearance.
- June 16, 2025. RENAMED "Training Services" to "Odoo Training" in navigation menu for clearer branding consistency with other Odoo services. Updated both desktop and mobile navigation with Arabic translation "تدريب أودو" for better service identification.
- June 16, 2025. MOVED training videos from Services dropdown to Resources dropdown, organizing educational content under Resources section. Updated both desktop and mobile navigation to include Training Videos and Blog under Resources menu for better content categorization.
- June 16, 2025. REMOVED training videos from navigation menu, keeping only Blog under Resources dropdown. Simplified menu structure while maintaining logical content organization with Resources section containing blog content only.
- June 16, 2025. RESTRUCTURED navigation menu to organize content under "Resources" dropdown, moving training videos and blog from top-level navigation to Resources submenu. Updated Header component to include Resources dropdown with Training Videos and Blog options in both desktop and mobile navigation. Enhanced menu organization for better user experience with logical content grouping under Resources section.
- June 16, 2025. CREATED reusable generic service components architecture by extracting training page sections into modular components: ServicePrograms, ServiceBenefits, ServiceMethods, ServiceCurriculum, and ServiceCTA. These components accept configurable props for title, subtitle, data arrays, and styling options, enabling reuse across all service pages. Updated OdooTrainingService.tsx to use new generic components, significantly reducing code duplication and improving maintainability. Components support full bilingual functionality and customizable styling.
- June 16, 2025. CREATED comprehensive dedicated Odoo training service page (OdooTrainingService.tsx) with detailed training programs, benefits, methodology, and curriculum. Added professional training programs including End-User Training, System Administrator Training, Developer Training, and Business Module Training with complete bilingual support. Updated routing configuration for both English (/services/odoo-training) and Arabic (/ar/services/odoo-training) paths. Enhanced navigation menus to include both Training Services and Training Videos options with proper Arabic translations.
- June 16, 2025. COMPLETED restructuring of training content from `/services/odoo-training` to `/resources/training-videos` with updated routing configuration. Updated both client-side (App.tsx) and server-side (routes.ts) routing, modified navigation links in Header component to point to new training videos location with bilingual support (/resources/training-videos for English, /ar/resources/training-videos for Arabic). All navigation references updated including mobile menu and dropdown menu links with proper Arabic translations.
- June 16, 2025. COMPLETED comprehensive Arabic translation of ENTIRE "Odoo Implementation Services in Saudi Arabia" blog post (OdooImplementationServicesBlogPost.tsx) with full bilingual functionality and RTL formatting. Translated ALL sections including hero banner, back button, metadata (date, read time, sharing), main title and description, author information, table of contents, introduction paragraphs, complete "Why Choose Odoo ERP?" section, comprehensive benefits list (5 key advantages), complete features section (Accounting, Inventory, CRM, HR), industries section (6 major sectors), FAQ section (4 detailed Q&As), call-to-action boxes, related articles, and final call-to-action. Features complete English/Arabic switching with specialized ERP implementation terminology covering business streamlining, digital transformation, modular architecture, Saudi compliance, ZATCA requirements, and technical capabilities with professional RTL layout implementation across all implementation service content.
- June 16, 2025. COMPLETED comprehensive Arabic translation of ENTIRE "Choosing the Right Odoo Partner in Saudi Arabia" blog post (OdooPartnerBlogPost.tsx) with full bilingual functionality and RTL formatting. Translated ALL sections including hero, metadata, author info, table of contents, introduction, complete partner evaluation criteria (Industry Expertise, Certified Partner levels, Local Presence, Customization Capabilities, Support Services, References, Project Management, Training Capabilities, Cost Transparency), conclusion paragraphs, CTAs, related articles, and final call-to-action. Features complete English/Arabic switching with specialized Odoo partner selection terminology covering certification requirements, local market understanding, technical capabilities, support methodologies, and project management with professional RTL layout implementation across all partner evaluation content.
- June 16, 2025. COMPLETED comprehensive Arabic translation of ENTIRE Implementation Steps blog post (ImplementationStepsBlogPost.tsx) with full bilingual functionality and RTL formatting. Translated ALL sections including hero, metadata, author info, table of contents, introduction, complete six-step implementation process (Pre-Implementation Preparation, GAP Analysis, Project Kick-off, Implementation, Go Live, Post-Implementation Support), best practices section, why choose Odoo section, conclusion paragraphs, CTAs, related articles, and final call-to-action. Features complete English/Arabic switching with specialized ERP implementation terminology covering project management, system configuration, data migration, testing, training, and ongoing support with professional RTL layout implementation across all technical implementation content.
- June 16, 2025. COMPLETED comprehensive Arabic translation of ENTIRE Inventory Valuation blog post (InventoryValuationBlogPost.tsx) with full bilingual functionality and RTL formatting. Translated ALL sections including hero, metadata, author info, table of contents, introduction, three valuation methods (Standard Price, FIFO, Average Cost), complete configuration steps (enabling valuation, product categories, cost setup), comprehensive reporting section (valuation reports, stock move reports, accounting reports), real-time valuation features, system advantages (integration, flexibility, automation), common issues and solutions with detailed troubleshooting, conclusion, CTAs, related articles, and final call-to-action. Features complete English/Arabic switching with specialized inventory valuation and cost accounting terminology and professional RTL layout implementation across all technical content.
- June 16, 2025. COMPLETED comprehensive Arabic translation of ENTIRE Odoo ERP Implementation Costs blog post (ImplementationCostsBlogPost.tsx) with full bilingual functionality and RTL formatting. Translated ALL sections including hero, metadata, author info, table of contents, introduction, key cost factors (business complexity, deployment options, customization, implementation approach, training), complete cost breakdown table with business size categories, detailed cost component explanations (licensing, implementation services, customization, data migration, training, ongoing support), ROI highlights with cost savings and revenue enhancement metrics, Accurate's services help section, why choose section, conclusion, CTAs, and related articles. Features complete English/Arabic switching with specialized ERP cost terminology and professional RTL layout implementation across all cost tables and technical content.
- June 16, 2025. COMPLETED comprehensive Arabic translation of ENTIRE ERP Implementation Approaches blog post (ImplementationApproachesBlogPost.tsx) with full bilingual functionality and RTL formatting. Translated ALL sections including hero, metadata, author info, table of contents, introduction, four implementation approaches (Big Bang, Phased Rollout, Parallel, Hybrid), comparison matrix with all factors, decision framework with key questions, conclusion, CTA, and related articles. Features complete English/Arabic switching with proper ERP terminology and professional RTL layout implementation.
- June 16, 2025. COMPLETED comprehensive Arabic translation of ENTIRE Odoo Project Guide blog post (OdooProjectGuideBlogPost.tsx) with full bilingual functionality and RTL formatting. Translated ALL sections including hero, author info, table of contents, introduction, step-by-step implementation process (planning, system setup, configuration, data migration), Odoo project management features, benefits with metrics, conclusion, CTA, and related articles. Blog content now features COMPLETE English/Arabic switching with proper specialized Odoo terminology and professional RTL layout implementation.
- June 16, 2025. Completed comprehensive Arabic translation of Jubail Odoo implementation page (OdooImplementationJubail.tsx) with specialized industrial focus, bringing total translated location pages to 12. Added industry-specific content for petrochemicals, manufacturing, and industrial services with complete RTL formatting including hero section, benefits, implementation process, case studies, statistics, FAQ, and CTA sections.
- June 16, 2025. Completed comprehensive Arabic translation of Dhahran Odoo implementation page (OdooImplementationDharan.tsx) with specialized knowledge economy focus, bringing total translated location pages to 11. Added knowledge-specific content for educational institutions, research organizations, healthcare facilities, and corporate knowledge centers with complete RTL formatting.
- June 16, 2025. Completed comprehensive Arabic translation of Al-Ahsa Odoo consultation page (OdooConsultationAlAhsa.tsx) with full RTL support, bringing total translated location pages to 10. All major location pages now feature complete bilingual functionality.
- June 15, 2025. Completed Arabic translations for 9 location-specific Odoo pages (Riyadh, Khobar, Dammam, Jubail, Jeddah, Ras Tanura, Hafuf, Nairyah) with RTL formatting and industry-specific content.
- June 13, 2025. Initial setup

## User Preferences

Preferred communication style: Simple, everyday language.
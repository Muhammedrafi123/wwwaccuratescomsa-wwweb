# Accurates Management System

## Overview
This is a full-stack web application for Accurates Management System, an Official Odoo Partner in Saudi Arabia. The application serves as a comprehensive business website and client management platform, built with React (frontend) and Express.js (backend), offering multi-language support (English/Arabic). Its purpose is to provide a robust online presence, streamline client interactions, and manage business content effectively.

## User Preferences
Preferred communication style: Simple, everyday language.

### Blog Post Standard Format
**MANDATORY for all blog posts created on this website:**

#### Content Requirements:
- Write in natural, human language without AI/marketing buzzwords
- Use real screenshots and data, never mock/placeholder content
- Focus on practical explanations and real-world use cases
- Provide detailed, technical depth without being overwhelming
- Include bilingual content (English/Arabic) with proper RTL support

#### Template Structure (REQUIRED):
1. **Custom SVG Banner**: Manufacturing/topic-themed illustration
2. **Hero Section**: Title, description, author info, CTA buttons
3. **Author Section**: Mohammed Roshan profile with:
   - Name: "Mohammed Roshan" / "محمد روشان"
   - Title: "Odoo Functional Consultant | Accurate Management Systems"
   - LinkedIn: https://www.linkedin.com/in/mohammed-roshan-056b2bb4/
   - Email: info@accurates.com.sa
4. **Table of Contents**: Numbered sections with icons
5. **Detailed Content Sections**: Each with screenshot, explanation, bullet points
6. **SEO Optimization**: Meta tags, structured data, keyword optimization

#### Technical Implementation:
- React TypeScript component with Wouter routing
- Tailwind CSS responsive design with brand colors
- Custom SVG assets (banner + thumbnail)
- Integration with existing blog listing page
- Proper route registration in App.tsx

#### Content Quality Standards:
- 1,000+ lines of comprehensive content
- Real screenshots with descriptive alt text
- Practical feature breakdowns with benefits
- Mobile-responsive design
- Fast loading optimization

## System Architecture

### Frontend
- **Framework:** React with TypeScript
- **Build Tool:** Vite
- **Styling:** TailwindCSS (custom design system, RTL support for Arabic)
- **Routing:** Wouter
- **State Management & API Calls:** React Query
- **Forms:** React Hook Form with Zod validation
- **Component Library:** Shadcn/ui (with Radix UI primitives)

### Backend
- **Framework:** Express.js with TypeScript
- **API Style:** RESTful with middleware for logging and error handling
- **Email Services:** Gmail SMTP and SendGrid integration
- **File Serving:** Static assets and attachments
- **SEO:** Sitemap generation

### Database
- **ORM:** Drizzle ORM
- **Database:** PostgreSQL (configured for Neon serverless)
- **Schema:** Includes users, pages, redirects, contact submissions.

### UI/UX Decisions
- **Color Scheme:** Primary: #1EA18C (teal), Secondary: #714B67 (purple)
- **Design Principles:** Responsive, mobile-first approach.
- **Localization:** Full Arabic RTL support with proper text alignment and layout.
- **Theming:** Custom CSS variables for consistent theming.

### Key Features
- **Content Management:** Dynamic page management, multi-language content, SEO optimization with meta tags and structured data.
- **Contact Management:** Contact form with email notifications and auto-responses.
- **Authentication:** Simple admin authentication for content management (session-based, in-memory).
- **Redirection System:** Comprehensive server-level and database-level redirects (e.g., www subdomain redirection, legacy URL handling).
- **Geolocation Restriction:** Content restriction for specific regions (e.g., pricing visible only to Saudi Arabian visitors).
- **SEO Enhancements:** JSON-LD schema markup for organization details, optimized sitemap, comprehensive social media meta tag injection for all pages.
- **Security Enhancement:** Removed publicly accessible Database Manager and Schema Validation pages that posed security risks (January 2025).
- **SEO Crisis Resolution:** Fixed critical meta tag duplication issue where all 110+ pages showed identical titles/descriptions to search engines. Implemented database-driven server-side meta tag injection specifically for search engine crawlers, ensuring each page serves unique, optimized content (August 2025).
- **SEO Content Optimization:** Optimized 97 out of 111 page titles (87.4%) to be under 60 characters, added proper H1 headings and structured content for crawlers, and implemented gzip compression for improved performance scores.
- **Hreflang Implementation:** Complete multilingual SEO with proper Arabic/English language detection and hreflang tags. Arabic pages correctly served with lang="ar" attribute and proper alternate language links (August 2025).
- **SEO Validation Success:** Ubersuggest and search engines now successfully indexing unique, optimized content for all pages, confirming resolution of the meta tag duplication crisis.
- **Company Name Correction:** Fixed all references from "Accurates Management System" to correct "Accurate Management System" across database entries, server-side content, email templates, and client components. Search engines now display the correct company name consistently (August 2025).
- **Custom Web Apps Section SEO:** Added proper server-side meta tag injection for /custom-web-apps and /ar/custom-web-apps pages to ensure correct title and description when shared on social media platforms. Implemented bilingual SEO with unique titles highlighting "Enterprise Solutions for Saudi Businesses" and Industry.sa government-supported solutions (October 2025).

## External Dependencies

- **React Ecosystem:** react, react-dom, wouter
- **UI Components:** @radix-ui/* components, class-variance-authority
- **Backend:** express, drizzle-orm, @neondatabase/serverless
- **Email:** nodemailer, @sendgrid/mail
- **Validation:** zod, @hookform/resolvers
- **Styling:** tailwindcss, @tailwindcss/vite
- **Analytics:** Google Analytics (GA4)
- **SEO Tools:** Google Search Console
- **Build & Dev Tools:** TypeScript, ESBuild, TSX
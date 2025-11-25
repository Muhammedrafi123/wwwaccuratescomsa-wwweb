import { db } from "./db";
import { blogs } from "@shared/schema";
import { sql } from "drizzle-orm";

const blogsData = [
  {
    title: "What is the Odoo ERP System - How Saudi businesses gain a competitive edge",
    slug: "/blog/what-is-the-odoo-erp-system--how-saudi-businesses-gain-a-competitive-edge",
    description: "Learn how Odoo ERP helps Saudi companies gain efficiency, reduce costs, and comply with ZATCA. Learn modules, use cases, and localization.",
    author: "Accurate Management Systems",
    status: "draft"
  },
  {
    title: "Finding the Right Odoo ERP Partner in Saudi Arabia - Key factors for success",
    slug: "/blog/finding-the-right-odoo-erp-partner-in-saudi-arabia--key-factors-for-success",
    description: "How to evaluate and select the best Odoo ERP partner in KSA for successful implementation, support, and local compliance.",
    author: "Accurate Management Systems",
    status: "draft"
  },
  {
    title: "Top 5 myths about Odoo ERP services in Saudi Arabia - Debunked",
    slug: "/blog/top-5-myths-about-odoo-erp-services-in-saudi-arabia-debunked",
    description: "Common myths about Odoo ERP in Saudi Arabia. Learn the truth about scalability, Arabic support, compliance and more.",
    author: "Accurate Management Systems",
    status: "draft"
  },
  {
    title: "Why Odoo partners in KSA outperform generic ERP vendors",
    slug: "/blog/why-odoo-partners-in-ksa-outperform-generic-erp-vendors",
    description: "How certified Odoo partners in Saudi Arabia provide localized implementation, VAT compliance, and faster ROI than generic ERP vendors.",
    author: "Accurate Management Systems",
    status: "draft"
  },
  {
    title: "How to build a winning ERP implementation plan in Saudi Arabia",
    slug: "/blog/how-to-build-a-winning-erp-implementation-plan-in-saudi-arabia",
    description: "Step-by-step ERP project plan for Saudi businesses implementing Odoo. Covers scoping, UAT, training, and rollout.",
    author: "Accurate Management Systems",
    status: "draft"
  },
  {
    title: "Odoo API Tutorial - Integrating 3rd-party apps in Saudi workflows",
    slug: "/blog/odoo-api-tutorial--integrating-3rd-party-apps-in-saudi-workflows",
    description: "How to connect Odoo ERP to your custom apps using the API. Saudi-specific examples included.",
    author: "Accurate Management Systems",
    status: "draft"
  },
  {
    title: "Saudi Arabia's top ZATCA-approved accounting software - Why Odoo leads",
    slug: "/blog/saudi-arabia-s-top-zatca-approved-accounting-software---why-odoo-leads",
    description: "Odoo meets ZATCA's Phase 2 compliance with e-invoicing, UBL XML and API. Fully localized for Saudi businesses.",
    author: "Accurate Management Systems",
    status: "draft"
  },
  {
    title: "Odoo workflow automation - Real examples from Saudi companies",
    slug: "/blog/odoo-workflow-automation--real-examples-from-saudi-companies",
    description: "How Saudi companies automate HR, procurement, and finance using Odoo workflow automation tools.",
    author: "Accurate Management Systems",
    status: "draft"
  },
  {
    title: "ERP best practices for Saudi businesses migrating to Odoo",
    slug: "/blog/erp-best-practices-for-saudi-businesses-migrating-to-odoo",
    description: "Avoid rollout failure with proven best practices tailored for Saudi companies adopting Odoo ERP.",
    author: "Accurate Management Systems",
    status: "draft"
  },
  {
    title: "Choosing the best Odoo ERP implementation company in Saudi Arabia",
    slug: "/blog/choosing-the-best-odoo-erp-implementation-company-in-saudi-arabia",
    description: "What makes an Odoo ERP implementation firm ideal for Saudi markets: industry fit, ZATCA knowledge, and change management.",
    author: "Accurate Management Systems",
    status: "draft"
  },
  {
    title: "Inside Saudi Arabia's ERP transformation with Odoo",
    slug: "/blog/inside-saudi-arabias-erp-transformation-with-odoo",
    description: "A close look at how Saudi businesses modernize with Odoo ERP to align with Vision 2030 and market competition.",
    author: "Accurate Management Systems",
    status: "draft"
  },
  {
    title: "The Developer's guide to Odoo integration in KSA",
    slug: "/blog/the-developers-guide-to-odoo-integration-in-ksa",
    description: "Practical developer-focused blog on integrating Odoo with KSA payment gateways, logistics APIs and e-invoicing.",
    author: "Accurate Management Systems",
    status: "draft"
  },
  {
    title: "ZATCA API integration with Odoo - Step-by-step setup for Saudi SMEs",
    slug: "/blog/zatca-api-integration-with-odoo---step-by-step-setup-for-saudi-smes",
    description: "Integrate ZATCA's e-invoicing API with Odoo ERP. A practical, updated guide for compliance.",
    author: "Accurate Management Systems",
    status: "draft"
  },
  {
    title: "From quote to invoice - Automating the Odoo ERP sales journey in KSA",
    slug: "/blog/from-quote-to-invoice---automating-the-odoo-erp-sales-journey-in-ksa",
    description: "Complete sales journey from quotation to invoice in Odoo – tailored for the Saudi VAT and ZATCA e-invoicing environment.",
    author: "Accurate Management Systems",
    status: "draft"
  },
  {
    title: "Who is the best Odoo development partner in KSA - A technical comparison",
    slug: "/blog/who-is-the-best-odoo-development-partner-in-ksa--a-technical-comparison",
    description: "Best Odoo developers in KSA based on technical stack, localization, and deployment quality. With scorecard.",
    author: "Accurate Management Systems",
    status: "draft"
  }
];

async function seedBlogs() {
  try {
    console.log("Creating blogs table if not exists...");
    
    // Create table if it doesn't exist
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS blogs (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        slug TEXT NOT NULL UNIQUE,
        description TEXT,
        content TEXT,
        author TEXT,
        status VARCHAR(20) DEFAULT 'draft',
        seo_title TEXT,
        seo_description TEXT,
        seo_keywords TEXT,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      )
    `);

    console.log("Seeding 15 draft blog posts...");
    
    for (const blog of blogsData) {
      try {
        // Check if blog already exists
        const existing = await db.select().from(blogs).where(sql`slug = ${blog.slug}`);
        
        if (existing.length === 0) {
          await db.insert(blogs).values({
            title: blog.title,
            slug: blog.slug,
            description: blog.description,
            author: blog.author,
            status: blog.status,
            content: "",
            seoTitle: blog.title,
            seoDescription: blog.description,
            seoKeywords: "",
          });
          console.log(`✓ Created: ${blog.title}`);
        } else {
          console.log(`- Already exists: ${blog.title}`);
        }
      } catch (err) {
        console.error(`Error creating blog "${blog.title}":`, err);
      }
    }

    console.log("\n✓ Blog seeding completed!");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
}

seedBlogs();

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import BlobShape from "@/assets/svg/BlobShape";
import { CalendarIcon, Clock, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";

// Sample blog posts structure - in production this would come from an API
// Import the blog thumbnail at the top of the file
import BlogThumbnail from "@/assets/svg/BlogThumbnail";
import ImplementationServicesBlogThumbnail from "@/assets/svg/ImplementationServicesBlogThumbnail";
import BenefitsBlogThumbnail from "@/assets/svg/BenefitsBlogThumbnail";
import ZatcaBlogThumbnail from "@/assets/svg/ZatcaBlogThumbnail";
import CustomizationBlogThumbnail from "@/assets/svg/CustomizationBlogThumbnail";
import PartnerBlogThumbnail from "@/assets/svg/PartnerBlogThumbnail";
import ImplementationStepsBlogThumbnail from "@/assets/svg/ImplementationStepsBlogThumbnail";
import InventoryValuationBlogThumbnail from "@/assets/svg/InventoryValuationBlogThumbnail";
import ImplementationCostsBlogThumbnail from "@/assets/svg/ImplementationCostsBlogThumbnail";
import ImplementationApproachesBlogThumbnail from "@/assets/svg/ImplementationApproachesBlogThumbnail";
import OdooVsErpnextBlogThumbnail from "@/assets/svg/OdooVsErpnextBlogThumbnail";
import OdooProjectGuideBlogThumbnail from "@/assets/svg/OdooProjectGuideBlogThumbnail";

const BLOG_POSTS = [
  {
    id: "odoo-project-example-guide",
    title: "Odoo Project Example: A Step-by-Step Guide with Odoo 17",
    excerpt: "A practical walkthrough of implementing an Odoo 17 project, featuring a retail business case study and detailed implementation steps to help you understand Odoo's project management capabilities.",
    date: "2025-05-17",
    readTime: "8 min read",
    category: "Odoo Implementation",
    thumbnail: <OdooProjectGuideBlogThumbnail />
  },
  {
    id: "odoo-vs-erpnext-comparison",
    title: "Odoo vs ERPNext: Which ERP Solution is Right for Your Business?",
    excerpt: "A detailed comparison of Odoo and ERPNext ERP systems, covering licensing costs, customization options, scalability, performance, integrations, and community support.",
    date: "2025-05-15",
    readTime: "7 min read",
    category: "ERP Comparison",
    thumbnail: <OdooVsErpnextBlogThumbnail />
  },
  {
    id: "erp-implementation-approaches",
    title: "ERP Implementation Approaches: Choosing the Best Strategy for Your Business",
    excerpt: "Explore different ERP implementation strategies and methodologies to determine which approach aligns best with your organization's goals, resources, and timelines.",
    date: "2025-05-10",
    readTime: "6 min read",
    category: "ERP Strategy",
    thumbnail: <ImplementationApproachesBlogThumbnail />
  },
  {
    id: "odoo-erp-implementation-costs",
    title: "Comprehensive Breakdown of Odoo ERP Implementation Costs",
    excerpt: "Understanding the factors that influence Odoo ERP implementation costs and how to budget effectively for your digital transformation project.",
    date: "2025-05-08",
    readTime: "8 min read",
    category: "ERP Implementation",
    thumbnail: <ImplementationCostsBlogThumbnail />
  },
  {
    id: "inventory-valuation-odoo-14",
    title: "Inventory Valuation in Odoo 14: Understanding Your Stock Value",
    excerpt: "Discover how Odoo 14 handles inventory valuation, the different valuation methods available, and how to configure and use them to accurately track and manage your stock value.",
    date: "2025-05-05",
    readTime: "7 min read",
    category: "Inventory Management",
    thumbnail: <InventoryValuationBlogThumbnail />
  },
  {
    id: "odoo-implementation-steps-guide",
    title: "Streamlined Odoo ERP Implementation: Your Complete Guide",
    excerpt: "A step-by-step guide to implementing Odoo ERP successfully in your organization. From preparation to go-live and beyond, learn the critical steps for a smooth Odoo deployment.",
    date: "2025-05-03",
    readTime: "9 min read",
    category: "Odoo Implementation",
    thumbnail: <ImplementationStepsBlogThumbnail />
  },
  {
    id: "choosing-odoo-partner-saudi-arabia",
    title: "Choosing the Right Odoo Partner in Saudi Arabia",
    excerpt: "Selecting the right Odoo implementation partner is crucial for ERP success. Learn the key factors to consider when choosing a certified Odoo partner in Saudi Arabia.",
    date: "2025-04-30",
    readTime: "8 min read",
    category: "Odoo Partner Selection",
    thumbnail: <PartnerBlogThumbnail />
  },
  {
    id: "odoo-implementation-services-saudi-arabia",
    title: "Odoo ERP Implementation Services in Saudi Arabia: Streamlining Your Business",
    excerpt: "Discover how Odoo ERP implementation services can streamline your business operations in Saudi Arabia with tailored solutions for local business requirements.",
    date: "2025-04-28",
    readTime: "5 min read",
    category: "Odoo Implementation",
    thumbnail: <ImplementationServicesBlogThumbnail />
  },
  {
    id: "benefits-odoo-implementation-saudi-arabia",
    title: "Benefits of Odoo ERP Implementation Services in Saudi Arabia",
    excerpt: "Discover how Odoo ERP implementation can improve efficiency, streamline operations, and drive growth for businesses in Saudi Arabia with localized solutions and expert support.",
    date: "2025-04-25",
    readTime: "7 min read",
    category: "Odoo Implementation",
    thumbnail: <BenefitsBlogThumbnail />
  },
  {
    id: "odoo-implementation-guide",
    title: "Complete Guide to Successful Odoo ERP Implementation in Saudi Arabia",
    excerpt: "Implementing Odoo ERP can transform your business operations. Learn the key steps to ensure a smooth and successful implementation process from certified Odoo Silver Partners.",
    date: "2025-04-20",
    readTime: "8 min read",
    category: "Odoo Implementation",
    thumbnail: <BlogThumbnail />
  },
  {
    id: "zatca-compliance-odoo",
    title: "ZATCA E-Invoicing in Odoo: What Saudi Businesses Need to Know",
    excerpt: "Understanding ZATCA e-invoicing requirements is essential for businesses in Saudi Arabia. This guide covers everything you need to know about achieving compliance with Odoo.",
    date: "2025-04-18",
    readTime: "6 min read",
    category: "ZATCA Compliance",
    thumbnail: <ZatcaBlogThumbnail />
  },
  {
    id: "odoo-customization",
    title: "Customizing Odoo for Saudi Arabian Business Requirements",
    excerpt: "Learn how to tailor Odoo to meet specific business needs in Saudi Arabia, with insights into Arabic localization and compliance considerations from Odoo Silver Partners.",
    date: "2025-04-15",
    readTime: "7 min read",
    category: "Odoo Customization",
    thumbnail: <CustomizationBlogThumbnail />
  },
  {
    id: "odoo-modules-guide",
    title: "Essential Odoo Modules for Saudi Businesses: A Comprehensive Guide",
    excerpt: "Selecting the right Odoo modules is critical for business success. This article outlines the essential modules Saudi businesses should consider for their Odoo implementation.",
    date: "2025-04-12",
    readTime: "5 min read",
    category: "Odoo Modules"
  },
  {
    id: "odoo-rental-management",
    title: "Optimizing Equipment Rental Operations with Odoo in Saudi Arabia",
    excerpt: "Discover how our Odoo-based rental management solutions can streamline your equipment rental business and improve operational efficiency with Arabic support.",
    date: "2025-04-10",
    readTime: "9 min read",
    category: "Industry Solutions"
  },
  {
    id: "odoo-arabic-support",
    title: "Arabic Support in Odoo: Features and Best Practices for Saudi Businesses",
    excerpt: "Explore how businesses in Saudi Arabia can fully leverage Odoo's Arabic language support, right-to-left interface, and localized features for maximum efficiency.",
    date: "2025-04-05",
    readTime: "10 min read",
    category: "Arabic Support"
  }
];

// Blog categories for filtering
const CATEGORIES = [
  "All",
  "Odoo Implementation",
  "ZATCA Compliance",
  "Odoo Customization",
  "Odoo Modules",
  "Industry Solutions",
  "Arabic Support"
];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { language } = useLanguage();
  
  // Filter posts based on selected category
  const filteredPosts = activeCategory === "All" 
    ? BLOG_POSTS 
    : BLOG_POSTS.filter(post => post.category === activeCategory);

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "مدونة أودو - رؤى تخطيط موارد المؤسسات من شركاء معتمدين"
          : "Odoo Blog - ERP Insights from Certified Partners"
        }
        description={language === 'ar'
          ? "ابق على اطلاع بأحدث الرؤى حول تطبيق تخطيط موارد المؤسسات أودو، والامتثال لهيئة الزكاة والضريبة والجمارك، وتخصيص أودو من شركاء أودو الفضيين المعتمدين في المملكة العربية السعودية."
          : "Stay updated with the latest insights on Odoo ERP implementation, ZATCA compliance, and Odoo customization from certified Odoo Silver Partners in Saudi Arabia."
        }
        keywords={language === 'ar'
          ? [
              "مدونة أودو",
              "تخطيط موارد المؤسسات أودو المملكة العربية السعودية",
              "امتثال هيئة الزكاة والضريبة والجمارك أودو",
              "نصائح تطبيق أودو",
              "مدونة شريك أودو الفضي",
              "تخصيص أودو",
              "الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك أودو",
              "دعم أودو العربي",
              "أفضل ممارسات أودو السعودية"
            ]
          : [
              "Odoo blog", 
              "Odoo ERP Saudi Arabia", 
              "ZATCA compliance Odoo", 
              "Odoo implementation tips", 
              "Odoo Silver Partner blog", 
              "Odoo customization", 
              "Odoo ZATCA e-invoicing", 
              "Odoo Arabic support", 
              "Odoo Saudi best practices"
            ]
        }
        ogType="website"
      />
      <main>
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white py-20 px-4">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto text-center">
              <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                CERTIFIED ODOO SILVER PARTNER
              </span>
              <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
                Odoo Insights Blog
              </h1>
              <p className="text-lg mb-8 max-w-2xl mx-auto">
                Expert insights, implementation tips, and Odoo best practices from certified Odoo Silver Partners specializing in Saudi Arabia business requirements.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            {/* Category filters */}
            <div className="mb-12 flex flex-wrap gap-2 justify-center">
              {CATEGORIES.map((category) => (
                <Button
                  key={category}
                  variant={activeCategory === category ? "default" : "outline"}
                  className={`rounded-full ${activeCategory === category ? "" : "hover:bg-primary/5 border-primary text-primary"}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* Blog posts grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden border-0 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:translate-y-[-5px]">
                  {post.thumbnail && (
                    <div className="w-full h-[180px] overflow-hidden bg-gray-50 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        {post.thumbnail}
                      </div>
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-[#714B67]"></div>
                    </div>
                  )}
                  <CardContent className="p-6">
                    <div className="mb-2">
                      <span className="inline-block bg-primary/10 text-primary text-xs px-3 py-1 rounded-full font-medium">
                        {post.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-black text-[#000000] mb-3 line-clamp-2 hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                    <div className="flex items-center justify-end pt-4 border-t border-gray-100 mt-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1 text-primary/70" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <div className="mt-6">
                      <Button variant="outline" className="w-full rounded-full border-primary text-primary hover:bg-primary hover:text-white transition-colors" asChild>
                        <Link href={`/blog/${post.id}`}>
                          Read Article <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Empty state */}
            {filteredPosts.length === 0 && (
              <div className="text-center py-12">
                <h3 className="text-xl font-black text-[#000000] mb-2">No articles found</h3>
                <p className="text-gray-600">No articles found for the selected category. Please try another category.</p>
              </div>
            )}

            {/* Pagination placeholder */}
            <div className="flex justify-center mt-12">
              <Button variant="outline" className="rounded-full mx-1 w-10 h-10 p-0 flex items-center justify-center">1</Button>
              <Button variant="outline" className="rounded-full mx-1 w-10 h-10 p-0 flex items-center justify-center">2</Button>
              <Button variant="outline" className="rounded-full mx-1 w-10 h-10 p-0 flex items-center justify-center">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>

        {/* Newsletter subscription */}
        <section className="py-16 bg-[#714B67] text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto bg-white/10 p-8 md:p-12 rounded-2xl backdrop-blur-sm border border-white/20">
              <div className="text-center">
                <h2 className="text-3xl font-black mb-4">Subscribe to Our Newsletter</h2>
                <p className="text-gray-100 mb-8 max-w-2xl mx-auto">
                  Stay updated with the latest Odoo ERP insights, ZATCA compliance updates, and implementation best practices from our certified Odoo experts.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
                  <input 
                    type="email" 
                    placeholder="Your email address" 
                    className="flex h-12 w-full rounded-full border border-white/30 bg-white/10 px-5 py-3 text-white ring-offset-background placeholder:text-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  />
                  <Button size="lg" className="rounded-full bg-white text-[#714B67] hover:bg-gray-100 font-medium min-w-[120px]">
                    Subscribe
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

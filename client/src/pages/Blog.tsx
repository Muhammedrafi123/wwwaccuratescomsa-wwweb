import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import BlobShape from "@/assets/svg/BlobShape";
import { CalendarIcon, Clock, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";

// Type definitions for blog posts
interface BlogPost {
  id: string;
  title: string;
  titleAr?: string;
  excerpt: string;
  excerptAr?: string;
  date: string;
  readTime: string;
  readTimeAr?: string;
  category: string;
  categoryAr?: string;
  thumbnail?: React.ReactNode;
}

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

const BLOG_POSTS: BlogPost[] = [
  {
    id: "odoo-project-example-guide",
    title: "Odoo Project Example: A Step-by-Step Guide with Odoo 17",
    titleAr: "مثال مشروع أودو: دليل خطوة بخطوة مع أودو 17",
    excerpt: "A practical walkthrough of implementing an Odoo 17 project, featuring a retail business case study and detailed implementation steps to help you understand Odoo's project management capabilities.",
    excerptAr: "جولة عملية لتطبيق مشروع أودو 17، تتضمن دراسة حالة لأعمال التجارة والخطوات التفصيلية للتطبيق لمساعدتك على فهم قدرات إدارة المشاريع في أودو.",
    date: "2025-05-17",
    readTime: "8 min read",
    readTimeAr: "8 دقائق قراءة",
    category: "Odoo Implementation",
    categoryAr: "تطبيق أودو",
    thumbnail: <OdooProjectGuideBlogThumbnail />
  },
  {
    id: "odoo-vs-erpnext-comparison",
    title: "Odoo vs ERPNext: Which ERP Solution is Right for Your Business?",
    titleAr: "أودو مقابل ERPNext: أي حل تخطيط موارد المؤسسات مناسب لعملك؟",
    excerpt: "A detailed comparison of Odoo and ERPNext ERP systems, covering licensing costs, customization options, scalability, performance, integrations, and community support.",
    excerptAr: "مقارنة تفصيلية بين أنظمة تخطيط موارد المؤسسات أودو و ERPNext، تغطي تكاليف الترخيص وخيارات التخصيص وقابلية التوسع والأداء والتكامل والدعم المجتمعي.",
    date: "2025-05-15",
    readTime: "7 min read",
    readTimeAr: "7 دقائق قراءة",
    category: "ERP Comparison",
    categoryAr: "مقارنة تخطيط موارد المؤسسات",
    thumbnail: <OdooVsErpnextBlogThumbnail />
  },
  {
    id: "erp-implementation-approaches",
    title: "ERP Implementation Approaches: Choosing the Best Strategy for Your Business",
    titleAr: "مناهج تطبيق تخطيط موارد المؤسسات: اختيار أفضل استراتيجية لعملك",
    excerpt: "Explore different ERP implementation strategies and methodologies to determine which approach aligns best with your organization's goals, resources, and timelines.",
    excerptAr: "استكشف استراتيجيات ومنهجيات تطبيق تخطيط موارد المؤسسات المختلفة لتحديد النهج الذي يتماشى بشكل أفضل مع أهداف مؤسستك ومواردها والجداول الزمنية.",
    date: "2025-05-10",
    readTime: "6 min read",
    readTimeAr: "6 دقائق قراءة",
    category: "ERP Strategy",
    categoryAr: "استراتيجية تخطيط موارد المؤسسات",
    thumbnail: <ImplementationApproachesBlogThumbnail />
  },
  {
    id: "odoo-erp-implementation-costs",
    title: "Comprehensive Breakdown of Odoo ERP Implementation Costs",
    titleAr: "تحليل شامل لتكاليف تطبيق نظام أودو لتخطيط موارد المؤسسات",
    excerpt: "Understanding the factors that influence Odoo ERP implementation costs and how to budget effectively for your digital transformation project.",
    excerptAr: "فهم العوامل التي تؤثر على تكاليف تطبيق نظام أودو لتخطيط موارد المؤسسات وكيفية وضع ميزانية فعالة لمشروع التحول الرقمي الخاص بك.",
    date: "2025-05-08",
    readTime: "8 min read",
    readTimeAr: "8 دقائق قراءة",
    category: "ERP Implementation",
    categoryAr: "تطبيق تخطيط موارد المؤسسات",
    thumbnail: <ImplementationCostsBlogThumbnail />
  },
  {
    id: "inventory-valuation-odoo-14",
    title: "Inventory Valuation in Odoo 14: Understanding Your Stock Value",
    titleAr: "تقييم المخزون في أودو 14: فهم قيمة مخزونك",
    excerpt: "Discover how Odoo 14 handles inventory valuation, the different valuation methods available, and how to configure and use them to accurately track and manage your stock value.",
    excerptAr: "اكتشف كيف يتعامل أودو 14 مع تقييم المخزون، وطرق التقييم المختلفة المتاحة، وكيفية تكوينها واستخدامها لتتبع وإدارة قيمة مخزونك بدقة.",
    date: "2025-05-05",
    readTime: "7 min read",
    readTimeAr: "7 دقائق قراءة",
    category: "Inventory Management",
    categoryAr: "إدارة المخزون",
    thumbnail: <InventoryValuationBlogThumbnail />
  },
  {
    id: "odoo-implementation-steps-guide",
    title: "Streamlined Odoo ERP Implementation: Your Complete Guide",
    titleAr: "تطبيق أودو لتخطيط موارد المؤسسات المبسط: دليلك الشامل",
    excerpt: "A step-by-step guide to implementing Odoo ERP successfully in your organization. From preparation to go-live and beyond, learn the critical steps for a smooth Odoo deployment.",
    excerptAr: "دليل خطوة بخطوة لتطبيق نظام أودو لتخطيط موارد المؤسسات بنجاح في مؤسستك. من التحضير إلى التشغيل المباشر وما بعده، تعلم الخطوات الحاسمة لنشر أودو بسلاسة.",
    date: "2025-05-03",
    readTime: "9 min read",
    readTimeAr: "9 دقائق قراءة",
    category: "Odoo Implementation",
    categoryAr: "تطبيق أودو",
    thumbnail: <ImplementationStepsBlogThumbnail />
  },
  {
    id: "choosing-odoo-partner-saudi-arabia",
    title: "Choosing the Right Odoo Partner in Saudi Arabia",
    titleAr: "اختيار شريك أودو المناسب في المملكة العربية السعودية",
    excerpt: "Selecting the right Odoo implementation partner is crucial for ERP success. Learn the key factors to consider when choosing a certified Odoo partner in Saudi Arabia.",
    excerptAr: "اختيار شريك تطبيق أودو المناسب أمر بالغ الأهمية لنجاح تخطيط موارد المؤسسات. تعلم العوامل الرئيسية التي يجب مراعاتها عند اختيار شريك أودو معتمد في المملكة العربية السعودية.",
    date: "2025-04-30",
    readTime: "8 min read",
    readTimeAr: "8 دقائق قراءة",
    category: "Odoo Partner Selection",
    categoryAr: "اختيار شريك أودو",
    thumbnail: <PartnerBlogThumbnail />
  },
  {
    id: "odoo-implementation-services-saudi-arabia",
    title: "Odoo ERP Implementation Services in Saudi Arabia: Streamlining Your Business",
    titleAr: "خدمات تطبيق أودو لتخطيط موارد المؤسسات في السعودية: تبسيط أعمالك",
    excerpt: "Discover how Odoo ERP implementation services can streamline your business operations in Saudi Arabia with tailored solutions for local business requirements.",
    excerptAr: "اكتشف كيف يمكن لخدمات تطبيق أودو لتخطيط موارد المؤسسات تبسيط عمليات أعمالك في المملكة العربية السعودية مع حلول مصممة خصيصاً لمتطلبات الأعمال المحلية.",
    date: "2025-04-28",
    readTime: "5 min read",
    readTimeAr: "5 دقائق قراءة",
    category: "Odoo Implementation",
    categoryAr: "تطبيق أودو",
    thumbnail: <ImplementationServicesBlogThumbnail />
  },
  {
    id: "benefits-odoo-implementation-saudi-arabia",
    title: "Benefits of Odoo ERP Implementation Services in Saudi Arabia",
    titleAr: "فوائد خدمات تطبيق أودو لتخطيط موارد المؤسسات في السعودية",
    excerpt: "Discover how Odoo ERP implementation can improve efficiency, streamline operations, and drive growth for businesses in Saudi Arabia with localized solutions and expert support.",
    excerptAr: "اكتشف كيف يمكن لتطبيق أودو لتخطيط موارد المؤسسات تحسين الكفاءة وتبسيط العمليات ودفع النمو للشركات في المملكة العربية السعودية مع حلول محلية ودعم خبراء.",
    date: "2025-04-25",
    readTime: "7 min read",
    readTimeAr: "7 دقائق قراءة",
    category: "Odoo Implementation",
    categoryAr: "تطبيق أودو",
    thumbnail: <BenefitsBlogThumbnail />
  },
  {
    id: "odoo-implementation-guide",
    title: "Complete Guide to Successful Odoo ERP Implementation in Saudi Arabia",
    titleAr: "دليل شامل لتطبيق أودو لتخطيط موارد المؤسسات بنجاح في السعودية",
    excerpt: "Implementing Odoo ERP can transform your business operations. Learn the key steps to ensure a smooth and successful implementation process from certified Odoo Silver Partners.",
    excerptAr: "يمكن لتطبيق أودو لتخطيط موارد المؤسسات تحويل عمليات أعمالك. تعلم الخطوات الرئيسية لضمان عملية تطبيق سلسة وناجحة من شركاء أودو الفضيين المعتمدين.",
    date: "2025-04-20",
    readTime: "8 min read",
    readTimeAr: "8 دقائق قراءة",
    category: "Odoo Implementation",
    categoryAr: "تطبيق أودو",
    thumbnail: <BlogThumbnail />
  },
  {
    id: "zatca-compliance-odoo",
    title: "ZATCA E-Invoicing in Odoo: What Saudi Businesses Need to Know",
    titleAr: "الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك في أودو: ما تحتاج الشركات السعودية معرفته",
    excerpt: "Understanding ZATCA e-invoicing requirements is essential for businesses in Saudi Arabia. This guide covers everything you need to know about achieving compliance with Odoo.",
    excerptAr: "فهم متطلبات الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك أمر ضروري للشركات في المملكة العربية السعودية. يغطي هذا الدليل كل ما تحتاج لمعرفته حول تحقيق الامتثال مع أودو.",
    date: "2025-04-18",
    readTime: "6 min read",
    readTimeAr: "6 دقائق قراءة",
    category: "ZATCA Compliance",
    categoryAr: "امتثال هيئة الزكاة والضريبة والجمارك",
    thumbnail: <ZatcaBlogThumbnail />
  },
  {
    id: "odoo-customization",
    title: "Customizing Odoo for Saudi Arabian Business Requirements",
    titleAr: "تخصيص أودو لمتطلبات الأعمال السعودية",
    excerpt: "Learn how to tailor Odoo to meet specific business needs in Saudi Arabia, with insights into Arabic localization and compliance considerations from Odoo Silver Partners.",
    excerptAr: "تعلم كيفية تخصيص أودو لتلبية احتياجات الأعمال المحددة في المملكة العربية السعودية، مع رؤى حول التوطين العربي واعتبارات الامتثال من شركاء أودو الفضيين.",
    date: "2025-04-15",
    readTime: "7 min read",
    readTimeAr: "7 دقائق قراءة",
    category: "Odoo Customization",
    categoryAr: "تخصيص أودو",
    thumbnail: <CustomizationBlogThumbnail />
  },
  {
    id: "odoo-modules-guide",
    title: "Essential Odoo Modules for Saudi Businesses: A Comprehensive Guide",
    titleAr: "وحدات أودو الأساسية للشركات السعودية: دليل شامل",
    excerpt: "Selecting the right Odoo modules is critical for business success. This article outlines the essential modules Saudi businesses should consider for their Odoo implementation.",
    excerptAr: "اختيار وحدات أودو المناسبة أمر بالغ الأهمية لنجاح الأعمال. يحدد هذا المقال الوحدات الأساسية التي يجب على الشركات السعودية النظر فيها لتطبيق أودو الخاص بها.",
    date: "2025-04-12",
    readTime: "5 min read",
    readTimeAr: "5 دقائق قراءة",
    category: "Odoo Modules",
    categoryAr: "وحدات أودو"
  },
  {
    id: "odoo-rental-management",
    title: "Optimizing Equipment Rental Operations with Odoo in Saudi Arabia",
    titleAr: "تحسين عمليات تأجير المعدات مع أودو في المملكة العربية السعودية",
    excerpt: "Discover how our Odoo-based rental management solutions can streamline your equipment rental business and improve operational efficiency with Arabic support.",
    excerptAr: "اكتشف كيف يمكن لحلول إدارة التأجير القائمة على أودو تبسيط أعمال تأجير المعدات الخاصة بك وتحسين الكفاءة التشغيلية مع الدعم العربي.",
    date: "2025-04-10",
    readTime: "9 min read",
    readTimeAr: "9 دقائق قراءة",
    category: "Industry Solutions",
    categoryAr: "حلول الصناعة"
  },
  {
    id: "odoo-arabic-support",
    title: "Arabic Support in Odoo: Features and Best Practices for Saudi Businesses",
    titleAr: "الدعم العربي في أودو: الميزات وأفضل الممارسات للشركات السعودية",
    excerpt: "Explore how businesses in Saudi Arabia can fully leverage Odoo's Arabic language support, right-to-left interface, and localized features for maximum efficiency.",
    excerptAr: "استكشف كيف يمكن للشركات في المملكة العربية السعودية الاستفادة الكاملة من دعم اللغة العربية في أودو وواجهة من اليمين إلى اليسار والميزات المحلية لتحقيق أقصى كفاءة.",
    date: "2025-04-05",
    readTime: "10 min read",
    readTimeAr: "10 دقائق قراءة",
    category: "Arabic Support",
    categoryAr: "الدعم العربي"
  }
];

// Blog categories for filtering
const CATEGORIES = [
  { en: "All", ar: "الكل" },
  { en: "Odoo Implementation", ar: "تطبيق أودو" },
  { en: "ERP Comparison", ar: "مقارنة تخطيط موارد المؤسسات" },
  { en: "ERP Strategy", ar: "استراتيجية تخطيط موارد المؤسسات" },
  { en: "ERP Implementation", ar: "تطبيق تخطيط موارد المؤسسات" },
  { en: "Inventory Management", ar: "إدارة المخزون" },
  { en: "Odoo Partner Selection", ar: "اختيار شريك أودو" },
  { en: "ZATCA Compliance", ar: "امتثال هيئة الزكاة والضريبة والجمارك" },
  { en: "Odoo Customization", ar: "تخصيص أودو" },
  { en: "Odoo Modules", ar: "وحدات أودو" },
  { en: "Industry Solutions", ar: "حلول الصناعة" },
  { en: "Arabic Support", ar: "الدعم العربي" }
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
            <div className={`max-w-4xl mx-auto text-center ${language === 'ar' ? 'rtl' : ''}`}>
              <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                {language === 'ar' ? 'شريك أودو الفضي المعتمد' : 'CERTIFIED ODOO SILVER PARTNER'}
              </span>
              <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
                {language === 'ar' ? 'مدونة رؤى أودو' : 'Odoo Insights Blog'}
              </h1>
              <p className="text-lg mb-8 max-w-2xl mx-auto">
                {language === 'ar'
                  ? 'رؤى الخبراء ونصائح التطبيق وأفضل ممارسات أودو من شركاء أودو الفضيين المعتمدين المتخصصين في متطلبات الأعمال السعودية.'
                  : 'Expert insights, implementation tips, and Odoo best practices from certified Odoo Silver Partners specializing in Saudi Arabia business requirements.'
                }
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
                  key={category.en}
                  variant={activeCategory === category.en ? "default" : "outline"}
                  className={`rounded-full ${activeCategory === category.en ? "" : "hover:bg-primary/5 border-primary text-primary"}`}
                  onClick={() => setActiveCategory(category.en)}
                >
                  {language === 'ar' ? category.ar : category.en}
                </Button>
              ))}
            </div>

            {/* Blog posts grid */}
            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${language === 'ar' ? 'rtl' : ''}`}>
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
                        {language === 'ar' ? post.categoryAr : post.category}
                      </span>
                    </div>
                    <h3 className={`text-xl font-black text-[#000000] mb-3 line-clamp-2 hover:text-primary transition-colors ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? post.titleAr : post.title}
                    </h3>
                    <p className={`text-gray-600 mb-4 line-clamp-3 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? post.excerptAr : post.excerpt}
                    </p>
                    <div className={`flex items-center ${language === 'ar' ? 'justify-start' : 'justify-end'} pt-4 border-t border-gray-100 mt-4 text-sm text-gray-500`}>
                      <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Clock className={`h-4 w-4 text-primary/70 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                        <span>{language === 'ar' ? post.readTimeAr : post.readTime}</span>
                      </div>
                    </div>
                    <div className="mt-6">
                      <Button variant="outline" className="w-full rounded-full border-primary text-primary hover:bg-primary hover:text-white transition-colors" asChild>
                        <Link href={language === 'ar' ? `/ar/blog/${post.id}` : `/blog/${post.id}`}>
                          {language === 'ar' ? 'اقرأ المقال' : 'Read Article'} 
                          <ArrowRight className={`h-4 w-4 ${language === 'ar' ? 'mr-2' : 'ml-2'}`} />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Empty state */}
            {filteredPosts.length === 0 && (
              <div className={`text-center py-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h3 className="text-xl font-black text-[#000000] mb-2">
                  {language === 'ar' ? 'لم يتم العثور على مقالات' : 'No articles found'}
                </h3>
                <p className="text-gray-600">
                  {language === 'ar' 
                    ? 'لم يتم العثور على مقالات للفئة المحددة. يرجى المحاولة مع فئة أخرى.'
                    : 'No articles found for the selected category. Please try another category.'
                  }
                </p>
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

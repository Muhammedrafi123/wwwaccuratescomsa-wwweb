import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Play, BookOpen, FileText, Search, Calendar, Clock, Users, Award, ChevronRight, ExternalLink, Star, TrendingUp, Eye, ArrowRight, Download } from "lucide-react";
import { Link } from "wouter";

export default function Resources() {
  const { language } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");

  // Real training videos from the training-materials page
  const featuredVideos = [
    {
      id: 1,
      title: language === 'ar' ? 'تغيير لغة المستخدم' : 'Change User Language',
      description: language === 'ar' ? 'تعلم كيفية تغيير لغة واجهة أودو' : 'Learn how to change the Odoo interface language',
      category: language === 'ar' ? 'البدء والإعداد' : 'Onboarding',
      videoId: 'WI0EjLbR4bc',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner',
      views: '2.1K',
      duration: '3:45'
    },
    {
      id: 2,
      title: language === 'ar' ? 'إنشاء منتج' : 'Create a Product',
      description: language === 'ar' ? 'تعلم كيفية إنشاء وإعداد المنتجات في أودو' : 'Learn how to create and configure products in Odoo',
      category: language === 'ar' ? 'إدارة المبيعات' : 'Sales Management',
      videoId: 'AxuWnWiz_HE',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner',
      views: '5.8K',
      duration: '6:22'
    },
    {
      id: 3,
      title: language === 'ar' ? 'إنشاء عميل' : 'Customer Creation',
      description: language === 'ar' ? 'كيفية إضافة عملاء جدد إلى النظام' : 'How to add new customers to the system',
      category: language === 'ar' ? 'إدارة المبيعات' : 'Sales Management',
      videoId: 'Ob-G3LyfHA4',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner',
      views: '3.2K',
      duration: '4:15'
    },
    {
      id: 4,
      title: language === 'ar' ? 'إنشاء عرض أسعار' : 'Create a Quotation',
      description: language === 'ar' ? 'كيفية إنشاء وإدارة عروض الأسعار' : 'How to create and manage quotations',
      category: language === 'ar' ? 'إدارة المبيعات' : 'Sales Management',
      videoId: 'jgsJ1bgvWmk',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner',
      views: '4.7K',
      duration: '8:30'
    },
    {
      id: 5,
      title: language === 'ar' ? 'تسجيل دفعة' : 'Register Payment',
      description: language === 'ar' ? 'كيفية تسجيل المدفوعات في النظام' : 'How to register payments in the system',
      category: language === 'ar' ? 'إدارة الحسابات' : 'Accounting',
      videoId: '1jDgsqIejb4',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner',
      views: '6.1K',
      duration: '5:12'
    },
    {
      id: 6,
      title: language === 'ar' ? 'إنشاء أمر شراء' : 'Create Purchase Order',
      description: language === 'ar' ? 'إنشاء وإدارة أوامر الشراء' : 'Creating and managing purchase orders',
      category: language === 'ar' ? 'إدارة المشتريات' : 'Purchasing',
      videoId: 'zxWrWmMaDME',
      level: language === 'ar' ? 'متوسط' : 'Intermediate',
      views: '3.9K',
      duration: '7:45'
    }
  ];

  // Real blog posts from the blog page
  const featuredBlogs = [
    {
      id: 1,
      title: language === 'ar' ? 'دليل شامل لتنفيذ نظام أودو في السعودية' : 'Complete Guide to Odoo ERP Implementation in Saudi Arabia',
      excerpt: language === 'ar' ? 'دليل شامل يغطي جميع جوانب تنفيذ أودو خصيصاً للشركات السعودية مع متطلبات زاتكا' : 'Comprehensive guide covering all aspects of Odoo implementation specifically for Saudi Arabian businesses with ZATCA requirements',
      category: language === 'ar' ? 'التنفيذ' : 'Implementation',
      readTime: language === 'ar' ? '12 دقيقة قراءة' : '12 min read',
      publishDate: '2024-12-15',
      views: '8.5K',
      link: language === 'ar' ? '/ar/blog/odoo-implementation-services-saudi-arabia' : '/blog/odoo-implementation-services-saudi-arabia',
      featured: true
    },
    {
      id: 2,
      title: language === 'ar' ? 'اختيار شريك أودو المناسب في السعودية' : 'Choosing the Right Odoo Partner in Saudi Arabia',
      excerpt: language === 'ar' ? 'معايير أساسية لاختيار شريك تنفيذ أودو المثالي لاحتياجات عملك' : 'Essential criteria for selecting the perfect Odoo implementation partner for your business needs',
      category: language === 'ar' ? 'الشراكة' : 'Partnership',
      readTime: language === 'ar' ? '8 دقائق قراءة' : '8 min read',
      publishDate: '2024-12-10',
      views: '6.2K',
      link: language === 'ar' ? '/ar/blog/choosing-odoo-partner' : '/blog/choosing-odoo-partner-saudi-arabia',
      featured: true
    },
    {
      id: 3,
      title: language === 'ar' ? 'فهم تكاليف تنفيذ نظام أودو' : 'Understanding Odoo ERP Implementation Costs',
      excerpt: language === 'ar' ? 'تفصيل شامل للتكاليف المتضمنة في تنفيذ نظام أودو وعوامل التسعير' : 'Comprehensive breakdown of costs involved in Odoo ERP implementation and pricing factors',
      category: language === 'ar' ? 'تحليل التكلفة' : 'Cost Analysis',
      readTime: language === 'ar' ? '7 دقائق قراءة' : '7 min read',
      publishDate: '2024-11-15',
      views: '5.8K',
      link: language === 'ar' ? '/ar/blog/implementation-costs' : '/blog/odoo-erp-implementation-costs',
      featured: false
    },
    {
      id: 4,
      title: language === 'ar' ? 'أساليب تنفيذ أودو: أيها الأنسب لك؟' : 'Odoo Implementation Approaches: Which One is Right for You?',
      excerpt: language === 'ar' ? 'مقارنة استراتيجيات التنفيذ المختلفة واختيار أفضل نهج لمؤسستك' : 'Compare different implementation strategies and choose the best approach for your organization',
      category: language === 'ar' ? 'الاستراتيجية' : 'Strategy',
      readTime: language === 'ar' ? '10 دقائق قراءة' : '10 min read',
      publishDate: '2024-12-05',
      views: '4.3K',
      link: language === 'ar' ? '/ar/blog/implementation-approaches' : '/blog/erp-implementation-approaches',
      featured: false
    },
    {
      id: 5,
      title: language === 'ar' ? 'طرق تقييم المخزون في أودو' : 'Inventory Valuation Methods in Odoo',
      excerpt: language === 'ar' ? 'فهم أساليب تقييم المخزون المختلفة وتأثيرها على الأعمال' : 'Understanding different inventory valuation approaches and their business impact',
      category: language === 'ar' ? 'المخزون' : 'Inventory',
      readTime: language === 'ar' ? '6 دقائق قراءة' : '6 min read',
      publishDate: '2024-11-28',
      views: '3.7K',
      link: language === 'ar' ? '/ar/blog/inventory-valuation' : '/blog/inventory-valuation-odoo-14',
      featured: false
    }
  ];

  // Industry use cases linking to solution pages
  const useCases = [
    {
      id: 1,
      title: language === 'ar' ? 'حلول التجارة الإلكترونية' : 'E-commerce Solutions',
      description: language === 'ar' ? 'منصة متكاملة لإدارة المتاجر الإلكترونية مع تكامل المخزون والمحاسبة' : 'Integrated platform for e-commerce management with inventory and accounting integration',
      industry: language === 'ar' ? 'التجارة الإلكترونية' : 'E-commerce',
      benefits: language === 'ar' ? ['إدارة متكاملة للطلبات', 'تتبع المخزون في الوقت الفعلي', 'تقارير مبيعات شاملة'] : ['Integrated order management', 'Real-time inventory tracking', 'Comprehensive sales reporting'],
      link: language === 'ar' ? '/ar/services/odoo-ecommerce' : '/services/odoo-ecommerce',
      icon: '🛒'
    },
    {
      id: 2,
      title: language === 'ar' ? 'حلول التصنيع والإنتاج' : 'Manufacturing & Production',
      description: language === 'ar' ? 'إدارة شاملة لعمليات التصنيع من التخطيط إلى التسليم' : 'Comprehensive manufacturing operations management from planning to delivery',
      industry: language === 'ar' ? 'التصنيع' : 'Manufacturing',
      benefits: language === 'ar' ? ['تخطيط الإنتاج المتقدم', 'إدارة قوائم المواد', 'مراقبة الجودة'] : ['Advanced production planning', 'Bill of materials management', 'Quality control'],
      link: language === 'ar' ? '/ar/services/odoo-manufacturing' : '/services/odoo-manufacturing',
      icon: '🏭'
    },
    {
      id: 3,
      title: language === 'ar' ? 'حلول إدارة المشاريع' : 'Project Management Solutions',
      description: language === 'ar' ? 'أدوات متطورة لإدارة المشاريع وتتبع الوقت والموارد' : 'Advanced tools for project management, time tracking, and resource allocation',
      industry: language === 'ar' ? 'الخدمات المهنية' : 'Professional Services',
      benefits: language === 'ar' ? ['تتبع الوقت والمهام', 'إدارة الموارد', 'تقارير الربحية'] : ['Time and task tracking', 'Resource management', 'Profitability reporting'],
      link: language === 'ar' ? '/ar/services/odoo-project-management' : '/services/odoo-project-management',
      icon: '📊'
    },
    {
      id: 4,
      title: language === 'ar' ? 'حلول إدارة الموارد البشرية' : 'Human Resources Management',
      description: language === 'ar' ? 'نظام شامل لإدارة الموظفين والحضور والرواتب' : 'Comprehensive system for employee management, attendance, and payroll',
      industry: language === 'ar' ? 'الموارد البشرية' : 'Human Resources',
      benefits: language === 'ar' ? ['إدارة الموظفين', 'تتبع الحضور', 'معالجة الرواتب'] : ['Employee management', 'Attendance tracking', 'Payroll processing'],
      link: language === 'ar' ? '/ar/services/odoo-hr' : '/services/odoo-hr',
      icon: '👥'
    },
    {
      id: 5,
      title: language === 'ar' ? 'حلول المحاسبة والمالية' : 'Accounting & Financial Solutions',
      description: language === 'ar' ? 'نظام محاسبي متكامل مع امتثال زاتكا للفوترة الإلكترونية' : 'Integrated accounting system with ZATCA compliance for electronic invoicing',
      industry: language === 'ar' ? 'المحاسبة والمالية' : 'Accounting & Finance',
      benefits: language === 'ar' ? ['الامتثال لزاتكا', 'التقارير المالية', 'إدارة الضرائب'] : ['ZATCA compliance', 'Financial reporting', 'Tax management'],
      link: language === 'ar' ? '/ar/services/odoo-accounting' : '/services/odoo-accounting',
      icon: '💰'
    },
    {
      id: 6,
      title: language === 'ar' ? 'حلول إدارة المخزون' : 'Inventory Management Solutions',
      description: language === 'ar' ? 'إدارة متقدمة للمخزون مع تتبع في الوقت الفعلي وتحسين المخزون' : 'Advanced inventory management with real-time tracking and stock optimization',
      industry: language === 'ar' ? 'إدارة المخزون' : 'Inventory Management',
      benefits: language === 'ar' ? ['تتبع المخزون الآلي', 'تحسين مستويات المخزون', 'إدارة المستودعات'] : ['Automated stock tracking', 'Inventory optimization', 'Warehouse management'],
      link: language === 'ar' ? '/ar/services/odoo-inventory' : '/services/odoo-inventory',
      icon: '📦'
    }
  ];

  const content = {
    en: {
      title: "Resources",
      subtitle: "Professional training videos, expert insights, and comprehensive guides for Odoo ERP mastery",
      searchPlaceholder: "Search resources...",
      tabs: {
        videos: "Training Videos",
        blog: "Blog Articles",
        downloads: "Downloads"
      },
      videos: {
        title: "Featured Training Videos",
        description: "Step-by-step video tutorials from our comprehensive Odoo training library",
        viewAll: "View All Training Materials"
      },
      blog: {
        title: "Latest Blog Articles",
        description: "Expert insights and comprehensive guides from our Odoo specialists",
        viewAll: "View All Blog Posts"
      },
      downloads: {
        title: "PDF Resources & Guides",
        description: "Download comprehensive guides, comparisons, and implementation resources for Odoo ERP",
        viewAll: "View All Downloads"
      },
      cta: {
        title: "Ready to Get Started?",
        description: "Contact our Odoo experts for personalized training and implementation support",
        button: "Contact Us"
      }
    },
    ar: {
      title: "الموارد",
      subtitle: "فيديوهات تدريبية احترافية، رؤى الخبراء، وأدلة شاملة لإتقان نظام أودو",
      searchPlaceholder: "البحث في الموارد...",
      tabs: {
        videos: "فيديوهات التدريب",
        blog: "مقالات المدونة",
        downloads: "التحميلات"
      },
      videos: {
        title: "فيديوهات التدريب المميزة",
        description: "دروس فيديو تفصيلية من مكتبة التدريب الشاملة لدينا",
        viewAll: "عرض جميع مواد التدريب"
      },
      blog: {
        title: "أحدث مقالات المدونة",
        description: "رؤى الخبراء والأدلة الشاملة من متخصصي أودو لدينا",
        viewAll: "عرض جميع منشورات المدونة"
      },
      downloads: {
        title: "موارد PDF والأدلة",
        description: "تحميل الأدلة الشاملة والمقارنات وموارد التنفيذ لنظام أودو",
        viewAll: "عرض جميع التحميلات"
      },
      cta: {
        title: "مستعد للبدء؟",
        description: "تواصل مع خبراء أودو لدينا للحصول على تدريب مخصص ودعم التنفيذ",
        button: "تواصل معنا"
      }
    }
  };

  const t = content[language];
  const isRTL = language === 'ar';

  const filteredVideos = featuredVideos.filter(video => 
    video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    video.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredBlogs = featuredBlogs.filter(blog => 
    blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-50 to-white ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-primary/10 via-primary/5 to-secondary/10 py-20">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="relative container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {t.title}
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {t.subtitle}
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto mb-8">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder={t.searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-4 py-3 text-lg border-2 border-gray-200 focus:border-primary/50 rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <Tabs defaultValue="videos" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-12 bg-gray-100 p-1 rounded-xl">
            <TabsTrigger value="videos" className="text-xs sm:text-sm md:text-base font-medium py-2 sm:py-3 px-1 sm:px-3 md:px-6 rounded-lg flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 min-w-0">
              <Play className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 flex-shrink-0" />
              <span className="text-center leading-tight">{t.tabs.videos}</span>
            </TabsTrigger>
            <TabsTrigger value="blog" className="text-xs sm:text-sm md:text-base font-medium py-2 sm:py-3 px-1 sm:px-3 md:px-6 rounded-lg flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 min-w-0">
              <BookOpen className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 flex-shrink-0" />
              <span className="text-center leading-tight">{t.tabs.blog}</span>
            </TabsTrigger>
            <TabsTrigger value="downloads" className="text-xs sm:text-sm md:text-base font-medium py-2 sm:py-3 px-1 sm:px-3 md:px-6 rounded-lg flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 min-w-0">
              <Download className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 flex-shrink-0" />
              <span className="text-center leading-tight">{t.tabs.downloads}</span>
            </TabsTrigger>
          </TabsList>

          {/* Training Videos Tab */}
          <TabsContent value="videos">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.videos.title}</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">{t.videos.description}</p>
              <Link href={`${language === 'ar' ? '/ar' : ''}/resources/training-materials`}>
                <Button variant="outline" size="lg" className="mb-8">
                  {t.videos.viewAll}
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredVideos.map((video) => (
                <div key={video.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <iframe
                      className="w-full h-48"
                      src={`https://www.youtube.com/embed/${video.videoId}`}
                      title={video.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <div className={`p-4 ${isRTL ? 'text-right' : ''}`}>
                    <h3 className={`font-bold text-lg mb-2 line-clamp-2 text-black ${isRTL ? 'text-right' : ''}`}>
                      {video.title}
                    </h3>
                    <p className={`text-gray-600 text-sm ${isRTL ? 'text-right' : ''}`}>
                      {video.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Blog Articles Tab */}
          <TabsContent value="blog">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.blog.title}</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">{t.blog.description}</p>
              <Link href={`${language === 'ar' ? '/ar' : ''}/blog`}>
                <Button variant="outline" size="lg" className="mb-8">
                  {t.blog.viewAll}
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>

            <div className="grid gap-8 md:gap-12">
              {filteredBlogs.map((blog) => (
                <Card key={blog.id} className={`group relative overflow-hidden transition-all duration-300 hover:shadow-xl border-0 shadow-lg bg-white rounded-2xl ${isRTL ? 'text-right' : ''}`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1ea18c]/5 to-[#714B67]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <CardContent className="relative p-8">
                    <div className={`flex items-start gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className={`flex items-center gap-4 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <Badge 
                            variant="outline" 
                            className="text-[#1ea18c] border-[#1ea18c]/30 bg-[#1ea18c]/10 hover:bg-[#1ea18c]/20 transition-colors"
                          >
                            {blog.category}
                          </Badge>
                          <div className={`flex items-center text-sm text-gray-500 gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                              <Clock className="w-4 h-4" />
                              <span>{blog.readTime}</span>
                            </div>
                          </div>
                        </div>
                        
                        <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 group-hover:text-[#1ea18c] transition-colors line-clamp-2">
                          {blog.title}
                        </h3>
                        
                        <p className="text-gray-600 leading-relaxed mb-6 line-clamp-3">
                          {blog.excerpt}
                        </p>
                        
                        <Link href={blog.link}>
                          <Button 
                            variant="ghost" 
                            className={`group/btn text-[#1ea18c] hover:text-white hover:bg-[#1ea18c] transition-all duration-300 p-0 h-auto font-semibold ${isRTL ? 'flex-row-reverse' : ''}`}
                          >
                            <span>{language === 'ar' ? 'اقرأ المزيد' : 'Read More'}</span>
                            <ArrowRight className={`w-4 h-4 transition-transform group-hover/btn:translate-x-1 ${isRTL ? 'rotate-180 mr-2' : 'ml-2'}`} />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Downloads Tab */}
          <TabsContent value="downloads">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.downloads.title}</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">{t.downloads.description}</p>
              <Link href={`${language === 'ar' ? '/ar' : ''}/resources/downloads`}>
                <Button variant="outline" size="lg" className="mb-8">
                  {t.downloads.viewAll}
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>

            {/* Featured Download */}
            <div className="max-w-4xl mx-auto">
              <Card className={`group hover:shadow-xl transition-all duration-300 border-0 shadow-lg ${isRTL ? 'text-right' : ''}`}>
                <CardContent className="p-8">
                  <div className={`flex items-start gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className="w-16 h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
                        <FileText className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className={`flex items-center gap-4 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <Badge variant="outline" className="text-primary border-primary/30 bg-primary/10">
                          {language === 'ar' ? 'مقارنة الأنظمة' : 'System Comparison'}
                        </Badge>
                      </div>
                      
                      <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                        {language === 'ar' ? 'دليل مقارنة أودو مقابل SAP' : 'Odoo vs SAP Comparison Guide'}
                      </h3>
                      
                      <p className="text-gray-600 leading-relaxed mb-6">
                        {language === 'ar' 
                          ? 'مقارنة شاملة بين نظامي أودو و SAP تساعدك في اتخاذ القرار الصحيح لعملك. يتضمن الدليل تحليل التكاليف والميزات والتنفيذ.'
                          : 'Comprehensive comparison between Odoo and SAP systems to help you make the right decision for your business. Includes cost analysis, features, and implementation details.'
                        }
                      </p>
                      
                      {/* Action Button */}
                      <Button 
                        onClick={() => window.open('/attached_assets/Accurates_Odoo-vs-SAP_1750153321501.pdf', '_blank')}
                        className={`group/btn bg-primary hover:bg-primary/90 text-white transition-all duration-300 ${isRTL ? 'flex-row-reverse' : ''}`}
                      >
                        <Download className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                        <span>{language === 'ar' ? 'تحميل' : 'Download'}</span>
                        <ArrowRight className={`w-4 h-4 transition-transform group-hover/btn:translate-x-1 ${isRTL ? 'rotate-180 mr-2' : 'ml-2'}`} />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary to-secondary py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            {t.cta.title}
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            {t.cta.description}
          </p>
          <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
            <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
              {t.cta.button}
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
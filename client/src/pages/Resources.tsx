import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Play, BookOpen, FileText, Search, Calendar, Clock, Users, Award, ChevronRight, ExternalLink, Star, TrendingUp, Eye } from "lucide-react";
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

  // Screenshots from attached assets
  const sampleScreenshots = [
    {
      id: 1,
      title: language === 'ar' ? 'إدارة الأسطول في أودو' : 'Odoo Fleet Management',
      description: language === 'ar' ? 'إدارة المركبات الشاملة وتتبع التكاليف' : 'Comprehensive vehicle management and cost tracking',
      image: '/attached_assets/Odoo Fleet Management - Vehicles Overview.png',
      module: language === 'ar' ? 'إدارة الأسطول' : 'Fleet Management'
    },
    {
      id: 2,
      title: language === 'ar' ? 'عمليات التصنيع' : 'Manufacturing Operations',
      description: language === 'ar' ? 'تخطيط الإنتاج وإدارة أوامر العمل' : 'Production planning and work order management',
      image: '/attached_assets/Odoo Manufacturing - Manufacturing Orders Overview.png',
      module: language === 'ar' ? 'التصنيع' : 'Manufacturing'
    },
    {
      id: 3,
      title: language === 'ar' ? 'إدارة الحضور' : 'Attendance Management',
      description: language === 'ar' ? 'تتبع حضور الموظفين وسير عمل الموافقات' : 'Employee attendance tracking and approval workflows',
      image: '/attached_assets/Odoo Attendances – Monthly Overview by Employee.png',
      module: language === 'ar' ? 'الموارد البشرية' : 'HR Management'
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
        samples: "Live Demos"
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
      samples: {
        title: "Live Odoo Demonstrations",
        description: "Interactive screenshots and real-world examples of Odoo implementations"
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
        samples: "عروض مباشرة"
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
      samples: {
        title: "عروض أودو المباشرة",
        description: "لقطات شاشة تفاعلية وأمثلة من الواقع لتطبيقات أودو"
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
            <TabsTrigger value="videos" className="text-base font-medium py-3 px-6 rounded-lg">
              <Play className="w-5 h-5 mr-2" />
              {t.tabs.videos}
            </TabsTrigger>
            <TabsTrigger value="blog" className="text-base font-medium py-3 px-6 rounded-lg">
              <BookOpen className="w-5 h-5 mr-2" />
              {t.tabs.blog}
            </TabsTrigger>
            <TabsTrigger value="samples" className="text-base font-medium py-3 px-6 rounded-lg">
              <FileText className="w-5 h-5 mr-2" />
              {t.tabs.samples}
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
                <Card key={video.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                  <CardHeader className="p-0">
                    <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-t-lg overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
                        <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Play className="w-8 h-8 text-primary ml-1" />
                        </div>
                      </div>
                      <div className="absolute top-4 right-4 flex gap-2">
                        <Badge variant="secondary" className="bg-white/90 text-gray-800">
                          <Clock className="w-3 h-3 mr-1" />
                          {video.duration}
                        </Badge>
                      </div>
                      <div className="absolute top-4 left-4">
                        <Badge variant="outline" className="bg-white/90 border-primary/30 text-primary">
                          {video.category}
                        </Badge>
                      </div>
                      <div className="absolute bottom-4 left-4 flex gap-2">
                        <Badge variant={video.level === 'Beginner' || video.level === 'مبتدئ' ? 'default' : 
                                      video.level === 'Intermediate' || video.level === 'متوسط' ? 'secondary' : 'destructive'}>
                          {video.level}
                        </Badge>
                        <Badge variant="outline" className="bg-white/90">
                          <Eye className="w-3 h-3 mr-1" />
                          {video.views}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <CardTitle className="text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {video.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600 leading-relaxed line-clamp-3">
                      {video.description}
                    </CardDescription>
                  </CardContent>
                </Card>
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

            {/* Featured Articles */}
            <div className="mb-16">
              <h3 className="text-2xl font-semibold text-gray-900 mb-8 flex items-center">
                <Star className="w-6 h-6 mr-3 text-primary" />
                {language === 'ar' ? 'المقالات المميزة' : 'Featured Articles'}
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                {filteredBlogs.filter(blog => blog.featured).map((blog) => (
                  <Card key={blog.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                    <CardHeader className="p-6 pb-4">
                      <div className="flex items-center justify-between mb-3">
                        <Badge variant="outline" className="text-primary border-primary/30">
                          {blog.category}
                        </Badge>
                        <div className="flex items-center text-sm text-gray-500 gap-4">
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {blog.publishDate}
                          </div>
                          <div className="flex items-center">
                            <Eye className="w-4 h-4 mr-1" />
                            {blog.views}
                          </div>
                        </div>
                      </div>
                      <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {blog.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 pt-0">
                      <CardDescription className="text-gray-600 leading-relaxed mb-4 line-clamp-3">
                        {blog.excerpt}
                      </CardDescription>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-500">
                          <Clock className="w-4 h-4 mr-1" />
                          {blog.readTime}
                        </div>
                        <Link href={blog.link}>
                          <Button variant="ghost" size="sm" className="group-hover:text-primary">
                            {language === 'ar' ? 'اقرأ المزيد' : 'Read More'}
                            <ChevronRight className="w-4 h-4 ml-1" />
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Recent Articles */}
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-8 flex items-center">
                <TrendingUp className="w-6 h-6 mr-3 text-primary" />
                {language === 'ar' ? 'المقالات الحديثة' : 'Recent Articles'}
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredBlogs.filter(blog => !blog.featured).map((blog) => (
                  <Card key={blog.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                    <CardHeader className="p-6 pb-4">
                      <div className="flex items-center justify-between mb-3">
                        <Badge variant="outline" className="text-secondary border-secondary/30">
                          {blog.category}
                        </Badge>
                        <div className="flex items-center text-sm text-gray-500">
                          <Eye className="w-4 h-4 mr-1" />
                          {blog.views}
                        </div>
                      </div>
                      <CardTitle className="text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {blog.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 pt-0">
                      <CardDescription className="text-gray-600 leading-relaxed mb-4 line-clamp-3">
                        {blog.excerpt}
                      </CardDescription>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-500">
                          <Clock className="w-4 h-4 mr-1" />
                          {blog.readTime}
                        </div>
                        <Link href={blog.link}>
                          <Button variant="ghost" size="sm" className="group-hover:text-primary">
                            {language === 'ar' ? 'اقرأ المزيد' : 'Read More'}
                            <ChevronRight className="w-4 h-4 ml-1" />
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Samples & Demos Tab */}
          <TabsContent value="samples">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.samples.title}</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">{t.samples.description}</p>
            </div>

            {/* Screenshots Gallery */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sampleScreenshots.map((screenshot) => (
                <Card key={screenshot.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden">
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={screenshot.image} 
                      alt={screenshot.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-lg group-hover:text-primary transition-colors">
                        {screenshot.title}
                      </CardTitle>
                      <Badge variant="outline" className="text-primary border-primary/30">
                        {screenshot.module}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-600">
                      {screenshot.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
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
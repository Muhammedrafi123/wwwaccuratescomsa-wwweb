import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Play, BookOpen, FileText, Search, Calendar, Clock, Users, Award, ChevronRight, ExternalLink } from "lucide-react";
import { Link } from "wouter";

export default function Resources() {
  const { language } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");

  const content = {
    en: {
      title: "Resources",
      subtitle: "Comprehensive training materials, expert insights, and practical guides for Odoo ERP implementation",
      searchPlaceholder: "Search resources...",
      tabs: {
        videos: "Training Videos",
        blog: "Blog Articles",
        samples: "Samples & Demos"
      },
      videos: {
        title: "Odoo Training Video Library",
        description: "Professional video tutorials covering all aspects of Odoo ERP implementation and usage",
        categories: [
          {
            name: "Getting Started",
            videos: [
              {
                title: "Odoo Introduction & Overview",
                description: "Complete introduction to Odoo ERP system and its core modules",
                duration: "15 min",
                level: "Beginner",
                thumbnail: "/attached_assets/carousel_slide_1_odoo_intro.jpg"
              },
              {
                title: "User Interface Navigation",
                description: "Learn to navigate Odoo's user interface effectively",
                duration: "12 min",
                level: "Beginner"
              },
              {
                title: "Basic Configuration Setup",
                description: "Essential configuration steps for new Odoo installations",
                duration: "20 min",
                level: "Beginner"
              }
            ]
          },
          {
            name: "Sales & CRM",
            videos: [
              {
                title: "Sales Pipeline Management",
                description: "Master Odoo's sales pipeline and opportunity tracking",
                duration: "18 min",
                level: "Intermediate"
              },
              {
                title: "Customer Relationship Management",
                description: "Effective customer management strategies in Odoo CRM",
                duration: "22 min",
                level: "Intermediate"
              },
              {
                title: "Quotations & Sales Orders",
                description: "Create and manage quotations and sales orders efficiently",
                duration: "16 min",
                level: "Intermediate"
              }
            ]
          },
          {
            name: "Accounting & Finance",
            videos: [
              {
                title: "Chart of Accounts Setup",
                description: "Configure your chart of accounts for Saudi Arabian businesses",
                duration: "25 min",
                level: "Advanced"
              },
              {
                title: "Invoice Management",
                description: "Create, send, and manage invoices with ZATCA compliance",
                duration: "20 min",
                level: "Intermediate"
              },
              {
                title: "Financial Reporting",
                description: "Generate comprehensive financial reports and analysis",
                duration: "30 min",
                level: "Advanced"
              }
            ]
          },
          {
            name: "Inventory & Manufacturing",
            videos: [
              {
                title: "Inventory Management Basics",
                description: "Stock management, locations, and inventory operations",
                duration: "24 min",
                level: "Intermediate"
              },
              {
                title: "Manufacturing Operations",
                description: "Bill of materials, work orders, and manufacturing processes",
                duration: "35 min",
                level: "Advanced"
              },
              {
                title: "Warehouse Management",
                description: "Advanced warehouse operations and multi-location management",
                duration: "28 min",
                level: "Advanced"
              }
            ]
          }
        ]
      },
      blog: {
        title: "Expert Insights & Guides",
        description: "In-depth articles about Odoo implementation, best practices, and business optimization",
        featured: [
          {
            title: "Complete Guide to Odoo ERP Implementation in Saudi Arabia",
            excerpt: "Comprehensive guide covering all aspects of Odoo implementation specifically for Saudi Arabian businesses",
            readTime: "12 min read",
            date: "2024-12-15",
            category: "Implementation",
            link: "/blog/odoo-implementation-guide"
          },
          {
            title: "Choosing the Right Odoo Partner in Saudi Arabia",
            excerpt: "Essential criteria for selecting the perfect Odoo implementation partner for your business needs",
            readTime: "8 min read",
            date: "2024-12-10",
            category: "Partnership",
            link: "/blog/choosing-odoo-partner"
          },
          {
            title: "Odoo Implementation Approaches: Which One is Right for You?",
            excerpt: "Compare different implementation strategies and choose the best approach for your organization",
            readTime: "10 min read",
            date: "2024-12-05",
            category: "Strategy",
            link: "/blog/implementation-approaches"
          }
        ],
        recent: [
          {
            title: "Inventory Valuation Methods in Odoo",
            excerpt: "Understanding different inventory valuation approaches and their business impact",
            readTime: "6 min read",
            date: "2024-11-28",
            category: "Inventory",
            link: "/blog/inventory-valuation"
          },
          {
            title: "Odoo Project Implementation: Step-by-Step Guide",
            excerpt: "Detailed walkthrough of successful Odoo project implementation phases",
            readTime: "9 min read",
            date: "2024-11-20",
            category: "Implementation",
            link: "/blog/odoo-project-guide"
          },
          {
            title: "Understanding Odoo ERP Implementation Costs",
            excerpt: "Comprehensive breakdown of costs involved in Odoo ERP implementation",
            readTime: "7 min read",
            date: "2024-11-15",
            category: "Cost Analysis",
            link: "/blog/implementation-costs"
          }
        ]
      },
      samples: {
        title: "Live Demos & Sample Implementations",
        description: "Explore real-world examples and interactive demonstrations of Odoo capabilities",
        demos: [
          {
            title: "Retail Business Demo",
            description: "Complete retail management system with POS, inventory, and e-commerce integration",
            industry: "Retail",
            modules: ["Sales", "POS", "Inventory", "E-commerce", "Accounting"],
            features: ["Multi-location inventory", "Online store integration", "Customer loyalty programs"]
          },
          {
            title: "Manufacturing Company Demo",
            description: "End-to-end manufacturing operations including MRP, quality control, and maintenance",
            industry: "Manufacturing",
            modules: ["Manufacturing", "Inventory", "Quality", "Maintenance", "Accounting"],
            features: ["Bill of materials", "Work order management", "Quality checkpoints"]
          },
          {
            title: "Service Company Demo",
            description: "Professional services management with project tracking and time billing",
            industry: "Services",
            modules: ["Project", "Timesheet", "Sales", "Accounting", "HR"],
            features: ["Project management", "Time tracking", "Resource planning"]
          }
        ],
        screenshots: [
          {
            title: "Odoo Fleet Management Dashboard",
            description: "Comprehensive vehicle management and cost tracking",
            image: "/attached_assets/Odoo Fleet Management - Vehicles Overview.png"
          },
          {
            title: "Manufacturing Operations",
            description: "Production planning and work order management",
            image: "/attached_assets/Odoo Manufacturing - Manufacturing Orders Overview.png"
          },
          {
            title: "Attendance Management",
            description: "Employee attendance tracking and approval workflows",
            image: "/attached_assets/Odoo Attendances – Monthly Overview by Employee.png"
          }
        ]
      },
      cta: {
        title: "Ready to Get Started?",
        description: "Contact our Odoo experts for personalized training and implementation support",
        button: "Contact Us"
      }
    },
    ar: {
      title: "الموارد",
      subtitle: "مواد تدريبية شاملة، رؤى الخبراء، والأدلة العملية لتنفيذ نظام أودو",
      searchPlaceholder: "البحث في الموارد...",
      tabs: {
        videos: "فيديوهات التدريب",
        blog: "مقالات المدونة",
        samples: "عينات وعروض توضيحية"
      },
      videos: {
        title: "مكتبة فيديوهات تدريب أودو",
        description: "دروس فيديو احترافية تغطي جميع جوانب تنفيذ واستخدام نظام أودو",
        categories: [
          {
            name: "البداية",
            videos: [
              {
                title: "مقدمة ونظرة عامة على أودو",
                description: "مقدمة شاملة لنظام أودو ووحداته الأساسية",
                duration: "15 دقيقة",
                level: "مبتدئ",
                thumbnail: "/attached_assets/carousel_slide_1_odoo_intro.jpg"
              },
              {
                title: "التنقل في واجهة المستخدم",
                description: "تعلم كيفية التنقل في واجهة أودو بفعالية",
                duration: "12 دقيقة",
                level: "مبتدئ"
              },
              {
                title: "إعداد التكوين الأساسي",
                description: "خطوات التكوين الأساسية لتثبيت أودو الجديد",
                duration: "20 دقيقة",
                level: "مبتدئ"
              }
            ]
          },
          {
            name: "المبيعات وإدارة العملاء",
            videos: [
              {
                title: "إدارة مسار المبيعات",
                description: "إتقان مسار المبيعات وتتبع الفرص في أودو",
                duration: "18 دقيقة",
                level: "متوسط"
              },
              {
                title: "إدارة علاقات العملاء",
                description: "استراتيجيات إدارة العملاء الفعالة في أودو",
                duration: "22 دقيقة",
                level: "متوسط"
              },
              {
                title: "عروض الأسعار وأوامر البيع",
                description: "إنشاء وإدارة عروض الأسعار وأوامر البيع بكفاءة",
                duration: "16 دقيقة",
                level: "متوسط"
              }
            ]
          },
          {
            name: "المحاسبة والمالية",
            videos: [
              {
                title: "إعداد دليل الحسابات",
                description: "تكوين دليل الحسابات للشركات السعودية",
                duration: "25 دقيقة",
                level: "متقدم"
              },
              {
                title: "إدارة الفواتير",
                description: "إنشاء وإرسال وإدارة الفواتير مع امتثال زاتكا",
                duration: "20 دقيقة",
                level: "متوسط"
              },
              {
                title: "التقارير المالية",
                description: "إنشاء تقارير مالية شاملة وتحليلات",
                duration: "30 دقيقة",
                level: "متقدم"
              }
            ]
          },
          {
            name: "المخزون والتصنيع",
            videos: [
              {
                title: "أساسيات إدارة المخزون",
                description: "إدارة المخزون والمواقع وعمليات المخزون",
                duration: "24 دقيقة",
                level: "متوسط"
              },
              {
                title: "عمليات التصنيع",
                description: "قائمة المواد وأوامر العمل وعمليات التصنيع",
                duration: "35 دقيقة",
                level: "متقدم"
              },
              {
                title: "إدارة المستودعات",
                description: "عمليات المستودعات المتقدمة وإدارة المواقع المتعددة",
                duration: "28 دقيقة",
                level: "متقدم"
              }
            ]
          }
        ]
      },
      blog: {
        title: "رؤى الخبراء والأدلة",
        description: "مقالات متعمقة حول تنفيذ أودو وأفضل الممارسات وتحسين الأعمال",
        featured: [
          {
            title: "دليل شامل لتنفيذ نظام أودو في السعودية",
            excerpt: "دليل شامل يغطي جميع جوانب تنفيذ أودو خصيصاً للشركات السعودية",
            readTime: "12 دقيقة قراءة",
            date: "2024-12-15",
            category: "التنفيذ",
            link: "/ar/blog/odoo-implementation-guide"
          },
          {
            title: "اختيار شريك أودو المناسب في السعودية",
            excerpt: "معايير أساسية لاختيار شريك تنفيذ أودو المثالي لاحتياجات عملك",
            readTime: "8 دقائق قراءة",
            date: "2024-12-10",
            category: "الشراكة",
            link: "/ar/blog/choosing-odoo-partner"
          },
          {
            title: "أساليب تنفيذ أودو: أيها الأنسب لك؟",
            excerpt: "مقارنة استراتيجيات التنفيذ المختلفة واختيار أفضل نهج لمؤسستك",
            readTime: "10 دقائق قراءة",
            date: "2024-12-05",
            category: "الاستراتيجية",
            link: "/ar/blog/implementation-approaches"
          }
        ],
        recent: [
          {
            title: "طرق تقييم المخزون في أودو",
            excerpt: "فهم أساليب تقييم المخزون المختلفة وتأثيرها على الأعمال",
            readTime: "6 دقائق قراءة",
            date: "2024-11-28",
            category: "المخزون",
            link: "/ar/blog/inventory-valuation"
          },
          {
            title: "تنفيذ مشروع أودو: دليل خطوة بخطوة",
            excerpt: "شرح مفصل لمراحل تنفيذ مشروع أودو الناجح",
            readTime: "9 دقائق قراءة",
            date: "2024-11-20",
            category: "التنفيذ",
            link: "/ar/blog/odoo-project-guide"
          },
          {
            title: "فهم تكاليف تنفيذ نظام أودو",
            excerpt: "تفصيل شامل للتكاليف المتضمنة في تنفيذ نظام أودو",
            readTime: "7 دقائق قراءة",
            date: "2024-11-15",
            category: "تحليل التكلفة",
            link: "/ar/blog/implementation-costs"
          }
        ]
      },
      samples: {
        title: "عروض مباشرة وتطبيقات نموذجية",
        description: "استكشف أمثلة من الواقع وعروض تفاعلية لقدرات أودو",
        demos: [
          {
            title: "عرض توضيحي لأعمال التجزئة",
            description: "نظام إدارة تجزئة كامل مع نقاط البيع والمخزون والتكامل مع التجارة الإلكترونية",
            industry: "التجزئة",
            modules: ["المبيعات", "نقاط البيع", "المخزون", "التجارة الإلكترونية", "المحاسبة"],
            features: ["مخزون متعدد المواقع", "تكامل المتجر الإلكتروني", "برامج ولاء العملاء"]
          },
          {
            title: "عرض توضيحي لشركة التصنيع",
            description: "عمليات التصنيع الشاملة تشمل تخطيط الموارد ومراقبة الجودة والصيانة",
            industry: "التصنيع",
            modules: ["التصنيع", "المخزون", "الجودة", "الصيانة", "المحاسبة"],
            features: ["قائمة المواد", "إدارة أوامر العمل", "نقاط فحص الجودة"]
          },
          {
            title: "عرض توضيحي لشركة الخدمات",
            description: "إدارة الخدمات المهنية مع تتبع المشاريع وفوترة الوقت",
            industry: "الخدمات",
            modules: ["المشاريع", "جداول الأوقات", "المبيعات", "المحاسبة", "الموارد البشرية"],
            features: ["إدارة المشاريع", "تتبع الوقت", "تخطيط الموارد"]
          }
        ],
        screenshots: [
          {
            title: "لوحة تحكم إدارة الأسطول في أودو",
            description: "إدارة المركبات الشاملة وتتبع التكاليف",
            image: "/attached_assets/Odoo Fleet Management - Vehicles Overview.png"
          },
          {
            title: "عمليات التصنيع",
            description: "تخطيط الإنتاج وإدارة أوامر العمل",
            image: "/attached_assets/Odoo Manufacturing - Manufacturing Orders Overview.png"
          },
          {
            title: "إدارة الحضور",
            description: "تتبع حضور الموظفين وسير عمل الموافقات",
            image: "/attached_assets/Odoo Attendances – Monthly Overview by Employee.png"
          }
        ]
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

  const filteredVideos = t.videos.categories.map(category => ({
    ...category,
    videos: category.videos.filter(video => 
      video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      video.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.videos.length > 0);

  const filteredBlogPosts = [
    ...t.blog.featured,
    ...t.blog.recent
  ].filter(post => 
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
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
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">{t.videos.description}</p>
            </div>

            <div className="space-y-16">
              {filteredVideos.map((category, categoryIndex) => (
                <div key={categoryIndex}>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-8 flex items-center">
                    <div className="w-2 h-8 bg-primary rounded-full mr-4"></div>
                    {category.name}
                  </h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {category.videos.map((video, videoIndex) => (
                      <Card key={videoIndex} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                        <CardHeader className="p-0">
                          <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-t-lg overflow-hidden">
                            {video.thumbnail ? (
                              <img 
                                src={video.thumbnail} 
                                alt={video.title}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <Play className="w-16 h-16 text-primary/60" />
                              </div>
                            )}
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
                            <div className="absolute top-4 right-4">
                              <Badge variant="secondary" className="bg-white/90 text-gray-800">
                                <Clock className="w-3 h-3 mr-1" />
                                {video.duration}
                              </Badge>
                            </div>
                            <div className="absolute bottom-4 left-4">
                              <Badge variant={video.level === 'Beginner' || video.level === 'مبتدئ' ? 'default' : 
                                            video.level === 'Intermediate' || video.level === 'متوسط' ? 'secondary' : 'destructive'}>
                                {video.level}
                              </Badge>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="p-6">
                          <CardTitle className="text-lg mb-2 group-hover:text-primary transition-colors">
                            {video.title}
                          </CardTitle>
                          <CardDescription className="text-gray-600 leading-relaxed">
                            {video.description}
                          </CardDescription>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Blog Articles Tab */}
          <TabsContent value="blog">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.blog.title}</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">{t.blog.description}</p>
            </div>

            {/* Featured Articles */}
            <div className="mb-16">
              <h3 className="text-2xl font-semibold text-gray-900 mb-8 flex items-center">
                <Award className="w-6 h-6 mr-3 text-primary" />
                Featured Articles
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {t.blog.featured.filter(post => 
                  !searchTerm || 
                  post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
                ).map((post, index) => (
                  <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                    <CardHeader className="p-6 pb-4">
                      <div className="flex items-center justify-between mb-3">
                        <Badge variant="outline" className="text-primary border-primary/30">
                          {post.category}
                        </Badge>
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="w-4 h-4 mr-1" />
                          {post.date}
                        </div>
                      </div>
                      <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 pt-0">
                      <CardDescription className="text-gray-600 leading-relaxed mb-4 line-clamp-3">
                        {post.excerpt}
                      </CardDescription>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-500">
                          <Clock className="w-4 h-4 mr-1" />
                          {post.readTime}
                        </div>
                        <Link href={post.link}>
                          <Button variant="ghost" size="sm" className="group-hover:text-primary">
                            Read More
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
                <BookOpen className="w-6 h-6 mr-3 text-primary" />
                Recent Articles
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {t.blog.recent.filter(post => 
                  !searchTerm || 
                  post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
                ).map((post, index) => (
                  <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                    <CardHeader className="p-6 pb-4">
                      <div className="flex items-center justify-between mb-3">
                        <Badge variant="outline" className="text-secondary border-secondary/30">
                          {post.category}
                        </Badge>
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="w-4 h-4 mr-1" />
                          {post.date}
                        </div>
                      </div>
                      <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 pt-0">
                      <CardDescription className="text-gray-600 leading-relaxed mb-4 line-clamp-3">
                        {post.excerpt}
                      </CardDescription>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-500">
                          <Clock className="w-4 h-4 mr-1" />
                          {post.readTime}
                        </div>
                        <Link href={post.link}>
                          <Button variant="ghost" size="sm" className="group-hover:text-primary">
                            Read More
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

            {/* Demo Environments */}
            <div className="mb-16">
              <h3 className="text-2xl font-semibold text-gray-900 mb-8 flex items-center">
                <ExternalLink className="w-6 h-6 mr-3 text-primary" />
                Interactive Demo Environments
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {t.samples.demos.map((demo, index) => (
                  <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                    <CardHeader className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <Badge variant="outline" className="text-primary border-primary/30">
                          {demo.industry}
                        </Badge>
                        <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
                      </div>
                      <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors">
                        {demo.title}
                      </CardTitle>
                      <CardDescription className="text-gray-600 leading-relaxed mb-4">
                        {demo.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-6 pt-0">
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Modules:</h4>
                          <div className="flex flex-wrap gap-2">
                            {demo.modules.map((module, moduleIndex) => (
                              <Badge key={moduleIndex} variant="secondary" className="text-xs">
                                {module}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Key Features:</h4>
                          <ul className="space-y-1">
                            {demo.features.map((feature, featureIndex) => (
                              <li key={featureIndex} className="text-sm text-gray-600 flex items-center">
                                <ChevronRight className="w-3 h-3 mr-2 text-primary" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Screenshots Gallery */}
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-8 flex items-center">
                <FileText className="w-6 h-6 mr-3 text-primary" />
                Odoo Screenshots Gallery
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {t.samples.screenshots.map((screenshot, index) => (
                  <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden">
                    <div className="aspect-video overflow-hidden">
                      <img 
                        src={screenshot.image} 
                        alt={screenshot.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-6">
                      <CardTitle className="text-lg mb-2 group-hover:text-primary transition-colors">
                        {screenshot.title}
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        {screenshot.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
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
          <Link href="/contact">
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
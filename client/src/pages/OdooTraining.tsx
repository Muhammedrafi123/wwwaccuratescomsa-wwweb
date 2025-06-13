import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { Play, Clock, Users, Filter, BookOpen, Video, Award, CheckCircle, Search, GraduationCap } from "lucide-react";

export default function OdooTraining() {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: language === 'ar' ? 'جميع الفيديوهات' : 'All Videos' },
    { id: 'basics', name: language === 'ar' ? 'أساسيات أودو' : 'Odoo Basics' },
    { id: 'sales', name: language === 'ar' ? 'المبيعات' : 'Sales' },
    { id: 'accounting', name: language === 'ar' ? 'المحاسبة' : 'Accounting' },
    { id: 'inventory', name: language === 'ar' ? 'المخزون' : 'Inventory' },
    { id: 'hr', name: language === 'ar' ? 'الموارد البشرية' : 'Human Resources' },
    { id: 'manufacturing', name: language === 'ar' ? 'التصنيع' : 'Manufacturing' },
    { id: 'project', name: language === 'ar' ? 'إدارة المشاريع' : 'Project Management' }
  ];

  const trainingVideos = [
    {
      id: 1,
      title: language === 'ar' ? 'مقدمة في أودو - الأساسيات' : 'Introduction to Odoo - The Basics',
      description: language === 'ar' ? 'تعلم أساسيات استخدام نظام أودو وواجهته الرئيسية' : 'Learn the fundamentals of using Odoo and its main interface',
      duration: '15:30',
      category: 'basics',
      videoId: 'WI0EjLbR4bc',
      thumbnail: '/api/placeholder/400/225',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner',
      views: '2.5K'
    },
    {
      id: 2,
      title: language === 'ar' ? 'إعداد وحدة المبيعات في أودو' : 'Setting Up Odoo Sales Module',
      description: language === 'ar' ? 'دليل شامل لإعداد وتكوين وحدة المبيعات' : 'Complete guide to setting up and configuring the Sales module',
      duration: '22:45',
      category: 'sales',
      videoId: 'dQw4w9WgXcQ',
      thumbnail: '/api/placeholder/400/225',
      level: language === 'ar' ? 'متوسط' : 'Intermediate',
      views: '1.8K'
    },
    {
      id: 3,
      title: language === 'ar' ? 'إدارة المخزون والمستودعات' : 'Inventory and Warehouse Management',
      description: language === 'ar' ? 'تعلم كيفية إدارة المخزون بكفاءة باستخدام أودو' : 'Learn how to efficiently manage inventory using Odoo',
      duration: '28:15',
      category: 'inventory',
      videoId: 'dQw4w9WgXcQ',
      thumbnail: '/api/placeholder/400/225',
      level: language === 'ar' ? 'متقدم' : 'Advanced',
      views: '3.2K'
    },
    {
      id: 4,
      title: language === 'ar' ? 'المحاسبة والتقارير المالية' : 'Accounting and Financial Reporting',
      description: language === 'ar' ? 'فهم وحدة المحاسبة وإنشاء التقارير المالية' : 'Understanding the Accounting module and creating financial reports',
      duration: '35:20',
      category: 'accounting',
      videoId: 'dQw4w9WgXcQ',
      thumbnail: '/api/placeholder/400/225',
      level: language === 'ar' ? 'متوسط' : 'Intermediate',
      views: '2.1K'
    },
    {
      id: 5,
      title: language === 'ar' ? 'إدارة الموارد البشرية' : 'Human Resources Management',
      description: language === 'ar' ? 'إدارة الموظفين والحضور والإجازات' : 'Managing employees, attendance, and leave requests',
      duration: '19:40',
      category: 'hr',
      videoId: 'dQw4w9WgXcQ',
      thumbnail: '/api/placeholder/400/225',
      level: language === 'ar' ? 'مبتدئ' : 'Beginner',
      views: '1.5K'
    },
    {
      id: 6,
      title: language === 'ar' ? 'وحدة التصنيع والإنتاج' : 'Manufacturing and Production Module',
      description: language === 'ar' ? 'إدارة عمليات التصنيع وأوامر الإنتاج' : 'Managing manufacturing operations and production orders',
      duration: '42:10',
      category: 'manufacturing',
      videoId: 'dQw4w9WgXcQ',
      thumbnail: '/api/placeholder/400/225',
      level: language === 'ar' ? 'متقدم' : 'Advanced',
      views: '987'
    },
    {
      id: 7,
      title: language === 'ar' ? 'إدارة المشاريع والمهام' : 'Project and Task Management',
      description: language === 'ar' ? 'تنظيم المشاريع وتتبع المهام والوقت' : 'Organizing projects and tracking tasks and time',
      duration: '26:55',
      category: 'project',
      videoId: 'dQw4w9WgXcQ',
      thumbnail: '/api/placeholder/400/225',
      level: language === 'ar' ? 'متوسط' : 'Intermediate',
      views: '1.3K'
    },
    {
      id: 8,
      title: language === 'ar' ? 'تخصيص أودو للشركات السعودية' : 'Customizing Odoo for Saudi Businesses',
      description: language === 'ar' ? 'تكييف أودو مع متطلبات السوق السعودي' : 'Adapting Odoo to Saudi market requirements',
      duration: '33:25',
      category: 'basics',
      videoId: 'dQw4w9WgXcQ',
      thumbnail: '/api/placeholder/400/225',
      level: language === 'ar' ? 'متقدم' : 'Advanced',
      views: '2.8K'
    }
  ];

  const filteredVideos = trainingVideos.filter(video => {
    const matchesCategory = selectedCategory === 'all' || video.category === selectedCategory;
    const matchesSearch = video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         video.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const VideoCard = ({ video }: { video: any }) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <iframe
          className="w-full h-48"
          src={`https://www.youtube.com/embed/${video.videoId}`}
          title={video.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
          <Clock className="inline w-3 h-3 mr-1" />
          {video.duration}
        </div>
      </div>
      <div className={`p-4 ${language === 'ar' ? 'text-right' : ''}`}>
        <h3 className={`font-bold text-lg mb-2 line-clamp-2 ${language === 'ar' ? 'text-right' : ''}`}>
          {video.title}
        </h3>
        <p className={`text-gray-600 text-sm mb-3 line-clamp-2 ${language === 'ar' ? 'text-right' : ''}`}>
          {video.description}
        </p>
        <div className={`flex items-center justify-between text-xs text-gray-500 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
          <span className={`bg-blue-100 text-blue-800 px-2 py-1 rounded ${language === 'ar' ? 'text-right' : ''}`}>
            {video.level}
          </span>
          <span className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <Users className="w-3 h-3 mr-1" />
            {video.views} {language === 'ar' ? 'مشاهدة' : 'views'}
          </span>
        </div>
      </div>
    </div>
  );

  const trainingSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "name": "Odoo Training Videos",
    "description": "Comprehensive Odoo ERP training video library for businesses in Saudi Arabia",
    "provider": {
      "@type": "Organization",
      "name": "Accurate Management System",
      "url": "https://accurates.com.sa"
    },
    "inLanguage": ["ar", "en"],
    "educationalUse": "Training",
    "audience": {
      "@type": "Audience",
      "audienceType": "Business professionals and IT administrators"
    }
  };

  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "فيديوهات تدريب أودو - تعلم أودو باللغة العربية"
          : "Odoo Training Videos - Learn Odoo in Arabic and English"
        }
        description={language === 'ar'
          ? "مكتبة شاملة من فيديوهات التدريب على أودو باللغتين العربية والإنجليزية. تعلم جميع وحدات أودو مع خبرائنا المعتمدين."
          : "Comprehensive library of Odoo training videos in Arabic and English. Learn all Odoo modules with our certified experts."
        }
        keywords={[
          "Odoo training videos",
          "Odoo tutorial Arabic", 
          "فيديوهات تدريب أودو",
          "شرح أودو بالعربي",
          "Odoo modules training",
          "ERP training videos",
          "Odoo user guide videos"
        ]}
        structuredData={trainingSchema}
      />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-16 bg-gradient-to-r from-blue-50 to-indigo-100">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <Video className="w-16 h-16 text-primary" />
              </div>
              <h1 className={`text-4xl font-black text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? "مكتبة فيديوهات تدريب أودو الشاملة"
                  : "Comprehensive Odoo Training Video Library"
                }
              </h1>
              <p className={`text-lg mb-8 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "تعلم جميع وحدات أودو من خلال فيديوهات تدريبية شاملة باللغتين العربية والإنجليزية. من المبتدئين إلى المحترفين، نوفر محتوى تعليمي متدرج يناسب جميع المستويات."
                  : "Learn all Odoo modules through comprehensive training videos in Arabic and English. From beginners to professionals, we provide structured educational content suitable for all levels."
                }
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" className="rounded-full">
                  <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                    {language === 'ar' ? "طلب تدريب مخصص" : "Request Custom Training"}
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full">
                  <Link href={`${language === 'ar' ? '/ar' : ''}/services/odoo-support`}>
                    {language === 'ar' ? "دعم أودو" : "Odoo Support"}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Search and Filter Section */}
        <section className="py-8 bg-white border-b">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                {/* Search Input */}
                <div className="relative flex-1">
                  <Search className={`absolute top-3 w-5 h-5 text-gray-400 ${language === 'ar' ? 'right-3' : 'left-3'}`} />
                  <input
                    type="text"
                    placeholder={language === 'ar' ? 'ابحث في الفيديوهات...' : 'Search videos...'}
                    className={`w-full py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${language === 'ar' ? 'pr-10 text-right' : 'pl-10'}`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                
                {/* Category Filter */}
                <div className="flex items-center gap-2">
                  <Filter className="w-5 h-5 text-gray-500" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className={`py-3 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${language === 'ar' ? 'text-right' : ''}`}
                  >
                    {categories.map(category => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              {/* Results Count */}
              <p className={`text-gray-600 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? `عرض ${filteredVideos.length} فيديو${filteredVideos.length !== 1 ? 'هات' : ''}`
                  : `Showing ${filteredVideos.length} video${filteredVideos.length !== 1 ? 's' : ''}`
                }
              </p>
            </div>
          </div>
        </section>

        {/* Videos Grid Section */}
        <section className="py-16 bg-gray-50">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
            
            {filteredVideos.length === 0 && (
              <div className="text-center py-12">
                <Video className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-600 mb-2">
                  {language === 'ar' ? 'لا توجد فيديوهات' : 'No videos found'}
                </h3>
                <p className="text-gray-500">
                  {language === 'ar' 
                    ? 'جرب تغيير مرشحات البحث أو الفئة'
                    : 'Try changing your search filters or category'
                  }
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Training Benefits Section */}
        <section className="py-16 bg-white">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <h2 className={`text-3xl font-black text-[#000000] mb-12 text-center ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? "لماذا تختار فيديوهات التدريب لدينا؟" : "Why Choose Our Training Videos?"}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className={`text-center ${language === 'ar' ? 'text-right' : ''}`}>
                <div className="bg-primary/10 p-4 rounded-full w-fit mb-6 mx-auto">
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
                <h3 className={`text-xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "محتوى باللغة العربية" : "Arabic Content"}
                </h3>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "فيديوهات تدريبية شاملة باللغة العربية لفهم أفضل وأعمق"
                    : "Comprehensive training videos in Arabic for better understanding"
                  }
                </p>
              </div>
              
              <div className={`text-center ${language === 'ar' ? 'text-right' : ''}`}>
                <div className="bg-primary/10 p-4 rounded-full w-fit mb-6 mx-auto">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h3 className={`text-xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "خبراء معتمدون" : "Certified Experts"}
                </h3>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "تدريب من خبراء أودو معتمدين مع سنوات من الخبرة العملية"
                    : "Training from certified Odoo experts with years of practical experience"
                  }
                </p>
              </div>
              
              <div className={`text-center ${language === 'ar' ? 'text-right' : ''}`}>
                <div className="bg-primary/10 p-4 rounded-full w-fit mb-6 mx-auto">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <h3 className={`text-xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? "تعلم تفاعلي" : "Interactive Learning"}
                </h3>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "محتوى تفاعلي منظم حسب المستوى والوحدة لتجربة تعلم متكاملة"
                    : "Interactive content organized by level and module for comprehensive learning"
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary/10 to-purple-100">
          <div className={`container mx-auto px-4 ${language === 'ar' ? 'rtl' : ''}`}>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className={`text-3xl font-black text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? "تحتاج مساعدة إضافية؟"
                  : "Need Additional Help?"
                }
              </h2>
              <p className={`text-lg mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "إلى جانب فيديوهات التدريب، نقدم جلسات تدريبية مباشرة ودعم فني مخصص لضمان نجاح تطبيق أودو في شركتك"
                  : "In addition to training videos, we offer live training sessions and dedicated technical support to ensure successful Odoo implementation in your company"
                }
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" className="rounded-full">
                  <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                    {language === 'ar' ? "طلب تدريب مباشر" : "Request Live Training"}
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full">
                  <Link href={`${language === 'ar' ? '/ar' : ''}/services/odoo-support`}>
                    {language === 'ar' ? "دعم أودو" : "Odoo Support"}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
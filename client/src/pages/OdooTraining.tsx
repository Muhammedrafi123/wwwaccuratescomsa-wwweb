import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Clock, Users, Star, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { SEO } from "@/components/shared/SEO";

interface TrainingVideo {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  youtubeUrl: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  category: string;
  categoryAr: string;
}

export default function OdooTraining() {
  const { language } = useLanguage();

  // Placeholder structure - replace with your actual YouTube links
  const trainingVideos: TrainingVideo[] = [
    {
      id: "intro-odoo",
      title: "Introduction to Odoo ERP",
      titleAr: "مقدمة في نظام أودو ERP",
      description: "Learn the basics of Odoo ERP system and its core functionalities",
      descriptionAr: "تعلم أساسيات نظام أودو ERP ووظائفه الأساسية",
      youtubeUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID_1",
      duration: "15:30",
      level: "Beginner",
      category: "Getting Started",
      categoryAr: "البداية"
    },
    {
      id: "odoo-sales",
      title: "Odoo Sales Management",
      titleAr: "إدارة المبيعات في أودو",
      description: "Complete guide to managing sales processes in Odoo",
      descriptionAr: "دليل شامل لإدارة عمليات المبيعات في أودو",
      youtubeUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID_2",
      duration: "25:45",
      level: "Intermediate",
      category: "Sales",
      categoryAr: "المبيعات"
    },
    {
      id: "odoo-accounting",
      title: "Odoo Accounting & Finance",
      titleAr: "المحاسبة والمالية في أودو",
      description: "Master Odoo's accounting module with ZATCA compliance",
      descriptionAr: "أتقن وحدة المحاسبة في أودو مع التوافق مع هيئة الزكاة والضريبة",
      youtubeUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID_3",
      duration: "35:20",
      level: "Advanced",
      category: "Accounting",
      categoryAr: "المحاسبة"
    },
    {
      id: "odoo-inventory",
      title: "Inventory Management in Odoo",
      titleAr: "إدارة المخزون في أودو",
      description: "Learn warehouse and inventory management best practices",
      descriptionAr: "تعلم أفضل ممارسات إدارة المستودعات والمخزون",
      youtubeUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID_4",
      duration: "28:15",
      level: "Intermediate",
      category: "Inventory",
      categoryAr: "المخزون"
    },
    {
      id: "odoo-manufacturing",
      title: "Odoo Manufacturing Operations",
      titleAr: "عمليات التصنيع في أودو",
      description: "Complete manufacturing workflow and production planning",
      descriptionAr: "سير عمل التصنيع الكامل وتخطيط الإنتاج",
      youtubeUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID_5",
      duration: "42:30",
      level: "Advanced",
      category: "Manufacturing",
      categoryAr: "التصنيع"
    },
    {
      id: "odoo-hrms",
      title: "Human Resources Management",
      titleAr: "إدارة الموارد البشرية",
      description: "HR processes, payroll, and employee management in Odoo",
      descriptionAr: "عمليات الموارد البشرية والرواتب وإدارة الموظفين في أودو",
      youtubeUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID_6",
      duration: "30:45",
      level: "Intermediate",
      category: "Human Resources",
      categoryAr: "الموارد البشرية"
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner":
        return "bg-green-100 text-green-800";
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800";
      case "Advanced":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const uniqueCategories = new Set(trainingVideos.map(video => language === 'en' ? video.category : video.categoryAr));
  const categories: string[] = [];
  uniqueCategories.forEach(category => categories.push(category));

  return (
    <>
      <SEO 
        title={language === 'en' ? "Odoo Training Videos | Accurate Management System" : "فيديوهات تدريب أودو | نظام الإدارة الدقيقة"}
        description={language === 'en' 
          ? "Comprehensive Odoo training videos in Arabic and English. Learn ERP implementation, sales, accounting, inventory, and more with expert guidance."
          : "فيديوهات تدريب شاملة على أودو باللغتين العربية والإنجليزية. تعلم تنفيذ نظام ERP والمبيعات والمحاسبة والمخزون والمزيد مع إرشاد الخبراء."
        }
        keywords={language === 'en' 
          ? ["Odoo training", "ERP training videos", "Odoo tutorials", "Saudi Arabia", "Arabic Odoo training"]
          : ["تدريب أودو", "فيديوهات تدريب ERP", "دروس أودو", "المملكة العربية السعودية", "تدريب أودو باللغة العربية"]
        }
      />
      
      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-secondary text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {language === 'en' ? 'Odoo Training Videos' : 'فيديوهات تدريب أودو'}
              </h1>
              <p className="text-xl mb-8 opacity-90">
                {language === 'en' 
                  ? 'Master Odoo ERP with our comprehensive video training library. Learn at your own pace with expert guidance in Arabic and English.'
                  : 'أتقن نظام أودو ERP مع مكتبة التدريب المرئي الشاملة. تعلم بوتيرتك الخاصة مع إرشاد الخبراء باللغتين العربية والإنجليزية.'
                }
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  <Users className="w-4 h-4 mr-2" />
                  {language === 'en' ? '500+ Students' : '500+ طالب'}
                </Badge>
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  <Star className="w-4 h-4 mr-2" />
                  {language === 'en' ? '4.9/5 Rating' : 'تقييم 4.9/5'}
                </Badge>
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  <Clock className="w-4 h-4 mr-2" />
                  {language === 'en' ? '20+ Hours' : '20+ ساعة'}
                </Badge>
              </div>
            </div>
          </div>
        </section>

        {/* Training Categories */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-8">
              {language === 'en' ? 'Training Categories' : 'فئات التدريب'}
            </h2>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map((category, index) => (
                <Badge key={index} variant="outline" className="text-lg px-6 py-3 cursor-pointer hover:bg-primary/10">
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Video Library */}
        <section className="pb-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {trainingVideos.map((video) => (
                <Card key={video.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="relative">
                    {/* YouTube Thumbnail Placeholder */}
                    <div className="aspect-video bg-gradient-to-r from-gray-200 to-gray-300 flex items-center justify-center">
                      <Play className="w-12 h-12 text-gray-600" />
                    </div>
                    <div className="absolute top-4 left-4">
                      <Badge className={getLevelColor(video.level)}>
                        {language === 'en' ? video.level : 
                          video.level === 'Beginner' ? 'مبتدئ' :
                          video.level === 'Intermediate' ? 'متوسط' : 'متقدم'
                        }
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 right-4">
                      <Badge variant="secondary">
                        <Clock className="w-3 h-3 mr-1" />
                        {video.duration}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardHeader>
                    <CardTitle className="line-clamp-2">
                      {language === 'en' ? video.title : video.titleAr}
                    </CardTitle>
                    <CardDescription className="line-clamp-3">
                      {language === 'en' ? video.description : video.descriptionAr}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">
                        {language === 'en' ? video.category : video.categoryAr}
                      </Badge>
                      <Button asChild size="sm">
                        <a 
                          href={video.youtubeUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-2"
                        >
                          <Play className="w-4 h-4" />
                          {language === 'en' ? 'Watch' : 'مشاهدة'}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">
              {language === 'en' ? 'Need Personal Training?' : 'تحتاج تدريب شخصي؟'}
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              {language === 'en' 
                ? 'Get personalized Odoo training sessions with our certified experts. Tailored to your business needs and delivered in Arabic or English.'
                : 'احصل على جلسات تدريب أودو شخصية مع خبرائنا المعتمدين. مخصصة لاحتياجات عملك ومقدمة باللغة العربية أو الإنجليزية.'
              }
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/contact">
                  {language === 'en' ? 'Request Training' : 'طلب تدريب'}
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/services/odoo-training-support">
                  {language === 'en' ? 'Training Services' : 'خدمات التدريب'}
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
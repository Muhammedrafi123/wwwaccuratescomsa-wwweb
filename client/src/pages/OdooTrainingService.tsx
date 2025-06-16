import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  BookOpen,
  Users,
  Clock,
  Award,
  CheckCircle,
  GraduationCap,
  Monitor,
  FileText,
  Headphones,
  Calendar,
  Target,
  Lightbulb
} from "lucide-react";

export default function OdooTrainingService() {
  const { language } = useLanguage();

  const trainingPrograms = [
    {
      id: 1,
      title: language === 'ar' ? 'تدريب المستخدمين النهائيين' : 'End-User Training',
      description: language === 'ar' 
        ? 'تدريب شامل للموظفين على استخدام وحدات أودو المختلفة في العمليات اليومية' 
        : 'Comprehensive training for employees on using various Odoo modules in daily operations',
      duration: language === 'ar' ? '2-3 أيام' : '2-3 Days',
      level: language === 'ar' ? 'مبتدئ إلى متوسط' : 'Beginner to Intermediate',
      participants: language === 'ar' ? '10-15 مشارك' : '10-15 Participants',
      format: language === 'ar' ? 'حضوري أو عن بُعد' : 'In-Person or Remote',
      features: language === 'ar' ? [
        'التنقل في واجهة أودو',
        'إدخال البيانات وإدارتها',
        'إنشاء التقارير الأساسية',
        'استخدام التطبيقات الأساسية',
        'نصائح وحيل الإنتاجية'
      ] : [
        'Navigating Odoo interface',
        'Data entry and management',
        'Basic report generation',
        'Using core applications',
        'Productivity tips and tricks'
      ]
    },
    {
      id: 2,
      title: language === 'ar' ? 'تدريب مديري النظام' : 'System Administrator Training',
      description: language === 'ar' 
        ? 'تدريب متقدم لمديري النظام على إدارة وتكوين نظام أودو' 
        : 'Advanced training for system administrators on managing and configuring Odoo',
      duration: language === 'ar' ? '3-5 أيام' : '3-5 Days',
      level: language === 'ar' ? 'متقدم' : 'Advanced',
      participants: language === 'ar' ? '5-8 مشاركين' : '5-8 Participants',
      format: language === 'ar' ? 'حضوري مع تطبيق عملي' : 'In-Person with Hands-on Labs',
      features: language === 'ar' ? [
        'إدارة المستخدمين والصلاحيات',
        'تكوين الوحدات والتطبيقات',
        'إدارة قواعد البيانات',
        'النسخ الاحتياطي والاستعادة',
        'استكشاف الأخطاء وإصلاحها'
      ] : [
        'User and permission management',
        'Module and app configuration',
        'Database management',
        'Backup and restoration',
        'Troubleshooting and debugging'
      ]
    },
    {
      id: 3,
      title: language === 'ar' ? 'تدريب المطورين' : 'Developer Training',
      description: language === 'ar' 
        ? 'تدريب تقني شامل للمطورين على تطوير وتخصيص أودو' 
        : 'Comprehensive technical training for developers on Odoo development and customization',
      duration: language === 'ar' ? '5-7 أيام' : '5-7 Days',
      level: language === 'ar' ? 'خبير' : 'Expert',
      participants: language === 'ar' ? '3-6 مشاركين' : '3-6 Participants',
      format: language === 'ar' ? 'ورشة عمل تقنية' : 'Technical Workshop',
      features: language === 'ar' ? [
        'إطار عمل أودو OWL',
        'تطوير الوحدات المخصصة',
        'تخصيص التقارير والواجهات',
        'APIs وعمليات التكامل',
        'أفضل ممارسات البرمجة'
      ] : [
        'Odoo OWL Framework',
        'Custom module development',
        'Report and interface customization',
        'APIs and integrations',
        'Programming best practices'
      ]
    },
    {
      id: 4,
      title: language === 'ar' ? 'تدريب وحدات الأعمال' : 'Business Module Training',
      description: language === 'ar' 
        ? 'تدريب متخصص على وحدات أودو المختلفة حسب احتياجات العمل' 
        : 'Specialized training on specific Odoo modules based on business needs',
      duration: language === 'ar' ? '1-2 يوم لكل وحدة' : '1-2 Days per Module',
      level: language === 'ar' ? 'متوسط' : 'Intermediate',
      participants: language === 'ar' ? '8-12 مشارك' : '8-12 Participants',
      format: language === 'ar' ? 'تدريب تطبيقي' : 'Hands-on Training',
      features: language === 'ar' ? [
        'وحدة المحاسبة والمالية',
        'وحدة إدارة المبيعات',
        'وحدة إدارة المشتريات',
        'وحدة إدارة المخزون',
        'وحدة الموارد البشرية'
      ] : [
        'Accounting & Finance Module',
        'Sales Management Module',
        'Purchase Management Module',
        'Inventory Management Module',
        'Human Resources Module'
      ]
    }
  ];

  const trainingBenefits = [
    {
      icon: <Target className="h-6 w-6" />,
      title: language === 'ar' ? 'زيادة الإنتاجية' : 'Increased Productivity',
      description: language === 'ar' 
        ? 'تحسين كفاءة الموظفين وسرعة إنجاز المهام بنسبة تصل إلى 40%' 
        : 'Improve employee efficiency and task completion speed by up to 40%'
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: language === 'ar' ? 'تقليل الأخطاء' : 'Reduced Errors',
      description: language === 'ar' 
        ? 'تقليل الأخطاء البشرية وضمان دقة البيانات المدخلة' 
        : 'Minimize human errors and ensure data entry accuracy'
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      title: language === 'ar' ? 'الاستفادة الكاملة' : 'Maximum ROI',
      description: language === 'ar' 
        ? 'الاستفادة الكاملة من إمكانيات نظام أودو المتقدمة' 
        : 'Leverage full potential of advanced Odoo capabilities'
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: language === 'ar' ? 'التطبيق السريع' : 'Faster Implementation',
      description: language === 'ar' 
        ? 'تسريع عملية التطبيق وتقليل فترة التكيف مع النظام' 
        : 'Accelerate implementation and reduce system adaptation period'
    }
  ];

  const trainingMethods = [
    {
      icon: <Monitor className="h-6 w-6" />,
      title: language === 'ar' ? 'تدريب تفاعلي' : 'Interactive Training',
      description: language === 'ar' 
        ? 'جلسات تدريب تفاعلية مع أمثلة عملية من بيئة العمل الحقيقية' 
        : 'Interactive training sessions with real-world business examples'
    },
    {
      icon: <FileText className="h-6 w-6" />,
      title: language === 'ar' ? 'دليل المستخدم' : 'User Documentation',
      description: language === 'ar' 
        ? 'أدلة شاملة ومرجعية سريعة باللغتين العربية والإنجليزية' 
        : 'Comprehensive guides and quick reference materials in Arabic and English'
    },
    {
      icon: <Headphones className="h-6 w-6" />,
      title: language === 'ar' ? 'دعم مستمر' : 'Ongoing Support',
      description: language === 'ar' 
        ? 'دعم فني مستمر لمدة 3 أشهر بعد انتهاء التدريب' 
        : 'Continuous technical support for 3 months after training completion'
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: language === 'ar' ? 'شهادات معتمدة' : 'Certified Training',
      description: language === 'ar' 
        ? 'شهادات تدريب معتمدة من أودو لجميع المشاركين' 
        : 'Official Odoo training certificates for all participants'
    }
  ];

  const curriculumModules = [
    {
      module: language === 'ar' ? 'أساسيات أودو' : 'Odoo Fundamentals',
      topics: language === 'ar' ? [
        'مقدمة عن نظام أودو',
        'التنقل في الواجهة',
        'إعداد الملف الشخصي',
        'المفاهيم الأساسية'
      ] : [
        'Introduction to Odoo',
        'Interface navigation',
        'Profile setup',
        'Basic concepts'
      ]
    },
    {
      module: language === 'ar' ? 'إدارة البيانات' : 'Data Management',
      topics: language === 'ar' ? [
        'إنشاء وتعديل السجلات',
        'البحث والفلترة',
        'استيراد وتصدير البيانات',
        'إدارة المرفقات'
      ] : [
        'Creating and editing records',
        'Search and filtering',
        'Data import/export',
        'File attachments management'
      ]
    },
    {
      module: language === 'ar' ? 'التقارير والتحليلات' : 'Reports & Analytics',
      topics: language === 'ar' ? [
        'إنشاء التقارير الأساسية',
        'لوحات القيادة',
        'التحليلات المتقدمة',
        'تخصيص التقارير'
      ] : [
        'Basic report generation',
        'Dashboard creation',
        'Advanced analytics',
        'Report customization'
      ]
    },
    {
      module: language === 'ar' ? 'التكامل والأتمتة' : 'Integration & Automation',
      topics: language === 'ar' ? [
        'سير العمل الآلي',
        'التكامل مع التطبيقات الأخرى',
        'الإشعارات والتنبيهات',
        'قواعد الأعمال'
      ] : [
        'Automated workflows',
        'Third-party integrations',
        'Notifications and alerts',
        'Business rules'
      ]
    }
  ];

  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "خدمات تدريب أودو الشاملة في السعودية | أكيوريت" 
          : "Comprehensive Odoo Training Services in Saudi Arabia | Accurate"
        }
        description={language === 'ar'
          ? "خدمات تدريب أودو احترافية في السعودية. برامج تدريبية شاملة للمستخدمين ومديري النظام والمطورين مع شهادات معتمدة ودعم مستمر."
          : "Professional Odoo training services in Saudi Arabia. Comprehensive training programs for users, administrators, and developers with certified credentials and ongoing support."
        }
        keywords={language === 'ar'
          ? ["تدريب أودو السعودية", "تدريب ERP", "شهادات أودو", "تدريب نظم الإدارة", "دورات أودو"]
          : ["Odoo training Saudi Arabia", "ERP training", "Odoo certification", "management systems training", "Odoo courses"]
        }
      />

      <div className={`min-h-screen bg-white ${language === 'ar' ? 'rtl' : 'ltr'}`}>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <div className="bg-primary/10 p-4 rounded-full">
                  <GraduationCap className="h-12 w-12 text-primary" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                {language === 'ar' 
                  ? 'خدمات تدريب أودو الاحترافية' 
                  : 'Professional Odoo Training Services'
                }
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                {language === 'ar'
                  ? 'برامج تدريبية شاملة ومعتمدة لتمكين فريقك من الاستفادة الكاملة من إمكانيات نظام أودو. تدريب احترافي من خبراء معتمدين في المملكة العربية السعودية.'
                  : 'Comprehensive and certified training programs to empower your team to fully leverage Odoo capabilities. Professional training from certified experts in Saudi Arabia.'
                }
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="text-lg px-8 py-3">
                  <Calendar className="mr-2 h-5 w-5" />
                  {language === 'ar' ? 'احجز تدريبك الآن' : 'Book Your Training'}
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8 py-3" asChild>
                  <Link href={`${language === 'ar' ? '/ar' : ''}/resources/training-videos`}>
                    <BookOpen className="mr-2 h-5 w-5" />
                    {language === 'ar' ? 'فيديوهات التدريب' : 'Training Videos'}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Training Programs */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {language === 'ar' ? 'برامج التدريب المتاحة' : 'Available Training Programs'}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? 'نقدم مجموعة شاملة من برامج التدريب المصممة لتلبية احتياجات مختلف المستويات والأدوار في مؤسستك'
                  : 'We offer a comprehensive range of training programs designed to meet different levels and roles in your organization'
                }
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {trainingPrograms.map((program) => (
                <Card key={program.id} className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <CardTitle className="text-xl font-bold">{program.title}</CardTitle>
                      <Badge variant="secondary">{program.level}</Badge>
                    </div>
                    <CardDescription className="text-base">
                      {program.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-primary" />
                        <span className="text-sm text-gray-600">{program.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-primary" />
                        <span className="text-sm text-gray-600">{program.participants}</span>
                      </div>
                    </div>
                    <div className="mb-4">
                      <p className="text-sm font-medium text-gray-700 mb-2">
                        {language === 'ar' ? 'صيغة التدريب:' : 'Training Format:'}
                      </p>
                      <p className="text-sm text-gray-600">{program.format}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-3">
                        {language === 'ar' ? 'محتويات البرنامج:' : 'Program Content:'}
                      </p>
                      <ul className="space-y-2">
                        {program.features.map((feature, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-600">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Training Benefits */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {language === 'ar' ? 'فوائد التدريب' : 'Training Benefits'}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? 'استثمر في تدريب فريقك واحصل على عائد مضمون من خلال تحسين الأداء والإنتاجية'
                  : 'Invest in your team training and get guaranteed returns through improved performance and productivity'
                }
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {trainingBenefits.map((benefit, index) => (
                <div key={index} className="text-center">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="text-primary">{benefit.icon}</div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Training Methods */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {language === 'ar' ? 'منهجية التدريب' : 'Training Methodology'}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? 'نتبع أحدث المنهجيات التدريبية لضمان تجربة تعلم فعالة ومثمرة'
                  : 'We follow the latest training methodologies to ensure effective and productive learning experience'
                }
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {trainingMethods.map((method, index) => (
                <Card key={index} className="text-center h-full">
                  <CardContent className="pt-6">
                    <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <div className="text-secondary">{method.icon}</div>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {method.title}
                    </h3>
                    <p className="text-gray-600">
                      {method.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Curriculum Overview */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {language === 'ar' ? 'محتوى التدريب' : 'Training Curriculum'}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? 'منهج تدريبي شامل يغطي جميع جوانب نظام أودو من الأساسيات إلى المستويات المتقدمة'
                  : 'Comprehensive training curriculum covering all aspects of Odoo from basics to advanced levels'
                }
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {curriculumModules.map((module, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      {module.module}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {module.topics.map((topic, topicIndex) => (
                        <li key={topicIndex} className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {language === 'ar' 
                ? 'ابدأ رحلة التدريب الآن' 
                : 'Start Your Training Journey Today'
              }
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
              {language === 'ar'
                ? 'استثمر في مستقبل شركتك من خلال تدريب فريقك على أحدث تقنيات أودو. تواصل معنا اليوم للحصول على خطة تدريب مخصصة.'
                : 'Invest in your company\'s future by training your team on the latest Odoo technologies. Contact us today for a customized training plan.'
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                <Calendar className="mr-2 h-5 w-5" />
                {language === 'ar' ? 'احجز استشارة مجانية' : 'Book Free Consultation'}
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-primary" asChild>
                <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                  {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
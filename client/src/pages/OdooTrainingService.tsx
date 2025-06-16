import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import ServicePrograms from "@/components/services/ServicePrograms";
import ServiceBenefits from "@/components/services/ServiceBenefits";
import ServiceMethods from "@/components/services/ServiceMethods";
import ServiceCurriculum from "@/components/services/ServiceCurriculum";
import ServiceCTA from "@/components/services/ServiceCTA";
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
                <Button size="lg" className="text-lg px-8 py-3" asChild>
                  <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                    <Calendar className="mr-2 h-5 w-5" />
                    {language === 'ar' ? 'احجز تدريبك الآن' : 'Book Your Training'}
                  </Link>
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

        <ServicePrograms
          title={{
            en: 'Available Training Programs',
            ar: 'برامج التدريب المتاحة'
          }}
          subtitle={{
            en: 'We offer a comprehensive range of training programs designed to meet different levels and roles in your organization',
            ar: 'نقدم مجموعة شاملة من برامج التدريب المصممة لتلبية احتياجات مختلف المستويات والأدوار في مؤسستك'
          }}
          programs={trainingPrograms}
          backgroundColor="bg-gray-50"
        />

        <ServiceBenefits
          title={{
            en: 'Training Benefits',
            ar: 'فوائد التدريب'
          }}
          subtitle={{
            en: 'Invest in your team training and get guaranteed returns through improved performance and productivity',
            ar: 'استثمر في تدريب فريقك واحصل على عائد مضمون من خلال تحسين الأداء والإنتاجية'
          }}
          benefits={trainingBenefits}
          backgroundColor="bg-white"
        />

        <ServiceMethods
          title={{
            en: 'Training Methodology',
            ar: 'منهجية التدريب'
          }}
          subtitle={{
            en: 'We follow the latest training methodologies to ensure effective and productive learning experience',
            ar: 'نتبع أحدث المنهجيات التدريبية لضمان تجربة تعلم فعالة ومثمرة'
          }}
          methods={trainingMethods}
          backgroundColor="bg-gray-50"
        />

        <ServiceCurriculum
          title={{
            en: 'Training Curriculum',
            ar: 'محتوى التدريب'
          }}
          subtitle={{
            en: 'Comprehensive training curriculum covering all aspects of Odoo from basics to advanced levels',
            ar: 'منهج تدريبي شامل يغطي جميع جوانب نظام أودو من الأساسيات إلى المستويات المتقدمة'
          }}
          modules={curriculumModules}
          backgroundColor="bg-white"
        />

        <ServiceCTA
          title={{
            en: 'Start Your Training Journey Today',
            ar: 'ابدأ رحلة التدريب الآن'
          }}
          subtitle={{
            en: 'Invest in your company\'s future by training your team on the latest Odoo technologies. Contact us today for a customized training plan.',
            ar: 'استثمر في مستقبل شركتك من خلال تدريب فريقك على أحدث تقنيات أودو. تواصل معنا اليوم للحصول على خطة تدريب مخصصة.'
          }}
          buttons={[
            {
              text: {
                en: 'Book Free Consultation',
                ar: 'احجز استشارة مجانية'
              },
              icon: <Calendar className="h-5 w-5" />,
              variant: 'secondary'
            },
            {
              text: {
                en: 'Contact Us',
                ar: 'تواصل معنا'
              },
              variant: 'outline',
              href: `${language === 'ar' ? '/ar' : ''}/contact`
            }
          ]}
        />
      </div>
    </>
  );
}
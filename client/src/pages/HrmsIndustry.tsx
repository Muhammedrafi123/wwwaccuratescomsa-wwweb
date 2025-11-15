import { SEO } from "@/components/shared/SEO";
import { useHreflang } from "@/hooks/useHreflang";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useState } from "react";
import { ExternalLink, Users, Clock, BarChart3, UserCheck, CheckCircle2, Target, Briefcase, GraduationCap, Award, FileText, TrendingUp } from "lucide-react";
import { Link, useLocation } from "wouter";
import { clientsByCategory } from "@/data/clients";
import attendanceApprovalImg from "@assets/Odoo Attendances – Approval History View_1756668327192.png";
import kioskModeImg from "@assets/Odoo Attendances – Kiosk Mode Interface_1756668327192.png";
import monthlyOverviewImg from "@assets/Odoo Attendances – Monthly Overview by Employee_1756668327193.png";
import overtimeApprovalImg from "@assets/Odoo Attendances – Overtime Approval Management_1756668327193.png";
import applicantTrendImg from "@assets/Odoo Recruitment – Applicant Trend Line Chart_1756668327194.png";
import applicationsByStageImg from "@assets/Odoo Recruitment – Applications by Stage_1756668327194.png";
import employmentTypesImg from "@assets/Odoo Recruitment – Employment Types List View_1756668327195.png";

export default function HrmsIndustry() {
  const hreflangLinks = useHreflang();
  const [showLightbox, setShowLightbox] = useState(false);
  const [lightboxImage, setLightboxImage] = useState('');
  const [location] = useLocation();
  const language = location.startsWith('/ar') ? 'ar' : 'en';

  // Screenshot sections data with bilingual support
  const sections = [
    {
      id: 'attendance-approval',
      titleEn: 'Attendance Approval History',
      titleAr: 'سجل الموافقات على الحضور',
      image: attendanceApprovalImg,
      descriptionEn: 'Review and approve employee attendance records with detailed overtime tracking and approval history.',
      descriptionAr: 'مراجعة والموافقة على سجلات حضور الموظفين مع تتبع العمل الإضافي وسجل الموافقات التفصيلي.',
      altEn: 'Odoo HRMS attendance approval dashboard for Saudi companies',
      altAr: 'لوحة معلومات الموافقة على الحضور في Odoo HRMS للشركات السعودية'
    },
    {
      id: 'kiosk-mode',
      titleEn: 'Employee Kiosk Mode Interface',
      titleAr: 'واجهة وضع الكشك للموظفين',
      image: kioskModeImg,
      descriptionEn: 'Simple badge scanning interface for employees to clock in and out with biometric integration support.',
      descriptionAr: 'واجهة بسيطة لمسح البطاقات للموظفين لتسجيل الدخول والخروج مع دعم التكامل البيومتري.',
      altEn: 'Odoo HRMS kiosk mode for employee attendance in Saudi Arabia',
      altAr: 'وضع الكشك في Odoo HRMS لحضور الموظفين في السعودية'
    },
    {
      id: 'monthly-overview',
      titleEn: 'Monthly Attendance Overview',
      titleAr: 'نظرة عامة شهرية على الحضور',
      image: monthlyOverviewImg,
      descriptionEn: 'Calendar view of employee attendance patterns, working time analysis, and absence tracking.',
      descriptionAr: 'عرض تقويمي لأنماط حضور الموظفين وتحليل أوقات العمل وتتبع الغياب.',
      altEn: 'Odoo HRMS monthly attendance calendar for HR teams',
      altAr: 'التقويم الشهري للحضور في Odoo HRMS لفرق الموارد البشرية'
    },
    {
      id: 'overtime-approval',
      titleEn: 'Overtime Approval Management',
      titleAr: 'إدارة الموافقة على العمل الإضافي',
      image: overtimeApprovalImg,
      descriptionEn: 'Streamlined overtime approval process with automated calculations and compliance tracking.',
      descriptionAr: 'عملية موافقة مبسطة على العمل الإضافي مع حسابات تلقائية وتتبع الامتثال.',
      altEn: 'Odoo HRMS overtime management system for Saudi labor law compliance',
      altAr: 'نظام إدارة العمل الإضافي في Odoo HRMS للامتثال لقانون العمل السعودي'
    },
    {
      id: 'applicant-trends',
      titleEn: 'Recruitment Analytics & Trends',
      titleAr: 'تحليلات واتجاهات التوظيف',
      image: applicantTrendImg,
      descriptionEn: 'Track hiring trends, recruitment performance metrics, and applicant flow over time.',
      descriptionAr: 'تتبع اتجاهات التوظيف ومقاييس أداء التوظيف وتدفق المتقدمين بمرور الوقت.',
      altEn: 'Odoo HRMS recruitment analytics dashboard',
      altAr: 'لوحة تحليلات التوظيف في Odoo HRMS'
    },
    {
      id: 'applications-by-stage',
      titleEn: 'Recruitment Pipeline by Stage',
      titleAr: 'خط التوظيف حسب المرحلة',
      image: applicationsByStageImg,
      descriptionEn: 'Manage candidates through each stage of the recruitment process with visual pipeline tracking.',
      descriptionAr: 'إدارة المرشحين خلال كل مرحلة من عملية التوظيف مع تتبع مرئي للخط.',
      altEn: 'Odoo HRMS applicant tracking system for Saudi recruitment',
      altAr: 'نظام تتبع المتقدمين في Odoo HRMS للتوظيف السعودي'
    },
    {
      id: 'employment-types',
      titleEn: 'Employment Types Configuration',
      titleAr: 'إعداد أنواع التوظيف',
      image: employmentTypesImg,
      descriptionEn: 'Configure employment types, contract templates, and hiring categories for different positions.',
      descriptionAr: 'إعداد أنواع التوظيف وقوالب العقود وفئات التوظيف للوظائف المختلفة.',
      altEn: 'Odoo HRMS employment type configuration',
      altAr: 'إعداد نوع التوظيف في Odoo HRMS'
    }
  ];

  const openLightbox = (imageSrc: string) => {
    setLightboxImage(imageSrc);
    setShowLightbox(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setShowLightbox(false);
    setLightboxImage('');
    document.body.style.overflow = 'unset';
  };

  // Select 3-5 clients for HRMS success stories
  const hrmsClients = [
    ...clientsByCategory.construction.slice(0, 2),
    ...clientsByCategory.retail.slice(0, 2),
    clientsByCategory.manufacturing[0]
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "أودو إدارة الموارد البشرية للمملكة العربية السعودية | جولة لقطات الشاشة | أكيوريت لأنظمة الإدارة"
          : "Odoo HRMS for Saudi Arabia | Screenshot Tour | Accurate Management System"
        }
        description={language === 'ar'
          ? "تنفيذ كامل لأودو إدارة الموارد البشرية مع لقطات شاشة حقيقية: تتبع الحضور، خط توظيف، إدارة الموظفين، وتكامل كشوف المرتبات للشركات السعودية."
          : "Complete Odoo HRMS implementation with real screenshots: attendance tracking, recruitment pipeline, employee management, and payroll integration for Saudi companies."
        }
        keywords={language === 'ar'
          ? [
              "أودو إدارة الموارد البشرية",
              "الموارد البشرية السعودية",
              "تتبع الحضور",
              "برمجيات التوظيف",
              "إدارة الموظفين",
              "تكامل كشوف المرتبات",
              "Odoo HRMS السعودية",
              "نظام Odoo للموارد البشرية",
              "برنامج إدارة الموارد البشرية"
            ]
          : [
              "Odoo HRMS Saudi Arabia",
              "Odoo HRMS implementation",
              "HR management software Saudi Arabia",
              "Odoo HR modules",
              "attendance tracking Saudi Arabia",
              "recruitment software KSA",
              "employee management ERP",
              "payroll integration"
            ]
        }
        ogType="website"
        alternateLanguages={hreflangLinks.map(link => ({ hrefLang: link.lang, href: link.url }))}
      />

      <main className={`overflow-hidden ${language === 'ar' ? 'rtl' : ''}`}>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className={`max-w-5xl mx-auto ${language === 'ar' ? 'text-right' : 'text-center'}`}>
              <h1 className={`text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight ${language === 'ar' ? 'leading-relaxed' : ''}`}>
                {language === 'ar' 
                  ? 'حلول Odoo HRMS للفرق الإدارية الحديثة في المملكة العربية السعودية'
                  : 'Odoo HRMS Solutions for Modern HR Teams in Saudi Arabia'
                }
              </h1>
              
              <p className={`text-lg md:text-xl mb-8 font-medium text-teal-50 max-w-4xl mx-auto leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'يُعد Odoo HRMS نظامًا متكاملاً لإدارة الموارد البشرية يجمع بين التوظيف والحضور والرواتب وإدارة الإجازات وتقييم الأداء في منصة واحدة. نحن في Accurates نقوم بتنفيذ وتخصيص نظام Odoo HRMS للشركات السعودية مع مراعاة لوائح العمل المحلية وسياساتكم الداخلية. تساعد حلولنا فرق الموارد البشرية على تقليل العمل اليدوي وتبسيط العمليات والحصول على رؤية فورية لعمليات الموظفين.'
                  : 'Odoo HRMS is a complete human resource management system that centralizes recruitment, attendance, payroll, leave management, and performance tracking in one platform. At Accurates, we implement and customize Odoo HRMS for Saudi businesses, aligning HR workflows with local labor regulations and your internal policies. Our HRMS solutions help HR teams reduce manual work, streamline processes, and gain real-time visibility into employee operations.'
                }
              </p>
              
              <div className={`flex flex-wrap ${language === 'ar' ? 'justify-end' : 'justify-center'} gap-3 mb-8`}>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-4 py-1.5 text-base">
                  {language === 'ar' ? 'التوظيف' : 'Recruitment'}
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-4 py-1.5 text-base">
                  {language === 'ar' ? 'الحضور' : 'Attendance'}
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-4 py-1.5 text-base">
                  {language === 'ar' ? 'كشوف المرتبات' : 'Payroll'}
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-4 py-1.5 text-base">
                  {language === 'ar' ? 'تقييم الأداء' : 'Performance'}
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-4 py-1.5 text-base">
                  {language === 'ar' ? 'الخدمة الذاتية' : 'Self-Service'}
                </Badge>
              </div>
              
              <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                <Button 
                  size="lg" 
                  variant="secondary" 
                  className="rounded-full px-8 shadow-lg font-bold"
                >
                  <ExternalLink className={`h-5 w-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  {language === 'ar' ? 'احجز عرض توضيحي مجاني' : 'Request a Free Demo'}
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* What is Odoo HRMS Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl md:text-4xl font-black mb-6 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'ما هو Odoo HRMS؟' : 'What is Odoo HRMS?'}
              </h2>
              
              <div className={`text-lg text-gray-700 leading-relaxed space-y-4 ${language === 'ar' ? 'text-right' : ''}`}>
                <p>
                  {language === 'ar'
                    ? 'Odoo HRMS هو نظام متكامل لإدارة الموارد البشرية يوحد جميع عمليات الموارد البشرية في منصة واحدة سهلة الاستخدام. من التوظيف الأولي إلى تتبع الأداء والرواتب، يوفر Odoo HRMS للشركات السعودية الأدوات اللازمة لإدارة القوى العاملة بكفاءة. يتكامل النظام مع وحدات Odoo الأخرى مثل المحاسبة والمشاريع والمبيعات، مما يوفر رؤية شاملة للأعمال.'
                    : 'Odoo HRMS is an integrated human resource management system that unifies all HR processes in one easy-to-use platform. From initial recruitment to performance tracking and payroll, Odoo HRMS gives Saudi businesses the tools to manage their workforce efficiently. The system integrates with other Odoo modules like Accounting, Projects, and Sales, providing a comprehensive business view.'
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? 'تستخدم الشركات في جميع أنحاء المملكة العربية السعودية Odoo HRMS لأتمتة مهام الموارد البشرية المتكررة، وتحسين التواصل مع الموظفين، وضمان الامتثال للوائح العمل المحلية. سواء كنت تدير 10 موظفين أو 10,000 موظف، يتوسع Odoo HRMS مع احتياجات عملك مع الحفاظ على البساطة وسهولة الاستخدام.'
                    : 'Companies across Saudi Arabia use Odoo HRMS to automate repetitive HR tasks, improve employee communication, and ensure compliance with local labor regulations. Whether managing 10 employees or 10,000, Odoo HRMS scales with your business needs while maintaining simplicity and ease of use.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Odoo HRMS Modules We Implement */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className={`text-3xl md:text-4xl font-black text-center mb-12 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'وحدات Odoo HRMS الرئيسية التي ننفذها' : 'Key Odoo HRMS Modules We Implement'}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Module 1: Recruitment & Onboarding */}
                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <UserCheck className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className={`text-xl font-bold mb-3 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'التوظيف والانضمام' : 'Recruitment & Onboarding'}
                  </h3>
                  <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'أتمتة نشر الوظائف، وتتبع المتقدمين، وجدولة المقابلات، ومهام الانضمام باستخدام Odoo HRMS. تبسيط عملية التوظيف الكاملة من الإعلان إلى التعيين مع خطوط إدارة علاقات العملاء المرئية وأتمتة سير العمل.'
                      : 'Automate job postings, applicant tracking, interview pipeline, and onboarding tasks using Odoo HRMS. Streamline the complete recruitment process from advertisement to hire with visual CRM pipelines and workflow automation.'
                    }
                  </p>
                </Card>

                {/* Module 2: Employee Database & Self-Service */}
                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className={`text-xl font-bold mb-3 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'قاعدة بيانات الموظفين والخدمة الذاتية' : 'Employee Database & Self-Service'}
                  </h3>
                  <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'مركزية سجلات الموظفين مع إتاحة الوصول الذاتي للوثائق والطلبات وتحديثات الملف الشخصي. يمكن للموظفين إدارة معلوماتهم الشخصية وطلب الإجازات وتحميل المستندات دون تدخل قسم الموارد البشرية.'
                      : 'Centralize employee records with self-service access for documents, requests, and profile updates. Employees can manage their personal information, request time off, and upload documents without HR intervention.'
                    }
                  </p>
                </Card>

                {/* Module 3: Attendance, Time Off & Timesheets */}
                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className={`text-xl font-bold mb-3 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'الحضور والإجازات وجداول الساعات' : 'Attendance, Time Off & Timesheets'}
                  </h3>
                  <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'تتبع الحضور، ربط الأجهزة البيومترية، إدارة الإجازات، وتسهيل جداول الساعات. دعم أوضاع الكشك ومسح البطاقات وتطبيقات الهاتف المحمول لتسجيل الدخول والخروج المرن.'
                      : 'Track attendance, integrate biometric devices, manage leaves, and streamline timesheets. Support for kiosk modes, badge scanning, and mobile apps for flexible check-in and check-out.'
                    }
                  </p>
                </Card>

                {/* Module 4: Payroll & Compliance */}
                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className={`text-xl font-bold mb-3 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'كشوف المرتبات والامتثال' : 'Payroll & Compliance'}
                  </h3>
                  <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'أتمتة الرواتب والبدلات والخصومات مع الالتزام بلوائح العمل السعودية. حساب تلقائي للعمل الإضافي ونهاية الخدمة والمكافآت وفقًا للقوانين المحلية.'
                      : 'Automate payroll, allowances, deductions, and comply with Saudi labor regulations. Automatic calculation of overtime, end-of-service benefits, and bonuses according to local laws.'
                    }
                  </p>
                </Card>

                {/* Module 5: Performance & Appraisals */}
                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className={`text-xl font-bold mb-3 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'الأداء والتقييمات' : 'Performance & Appraisals'}
                  </h3>
                  <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'تحديد الأهداف ومؤشرات الأداء ودورات التقييم مع مراجعات منظمة وآليات للتغذية الراجعة. تتبع تقدم الموظفين وتنفيذ عمليات تقييم شاملة للأداء بسهولة.'
                      : 'Set goals, KPIs, and performance cycles with structured reviews and feedback. Track employee progress and implement comprehensive performance appraisal processes with ease.'
                    }
                  </p>
                </Card>

                {/* Module 6: Training, Learning & Skill Development */}
                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <GraduationCap className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className={`text-xl font-bold mb-3 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'التدريب والتعلم وتطوير المهارات' : 'Training, Learning & Skill Development'}
                  </h3>
                  <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'تتبع مهارات الموظفين وتنفيذ التدريب الداخلي ودعم التطوير المستمر. إدارة الشهادات والدورات التدريبية وخطط التطوير الوظيفي لفريقك.'
                      : 'Track employee skills, run internal training, and support continuous development. Manage certifications, training courses, and career development plans for your team.'
                    }
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Built for Saudi HR Teams */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl md:text-4xl font-black mb-6 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'مصمم لفرق الموارد البشرية السعودية' : 'Built for Saudi HR Teams'}
              </h2>
              
              <div className={`text-lg text-gray-700 leading-relaxed space-y-4 mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                <p>
                  {language === 'ar'
                    ? 'تم تخصيص Odoo HRMS لتلبية المتطلبات الفريدة للشركات السعودية. يتوافق النظام تمامًا مع قوانين العمل السعودية، بما في ذلك لوائح أوقات العمل والعمل الإضافي والإجازات ونهاية الخدمة. تدعم الواجهة اللغتين العربية والإنجليزية بشكل كامل، مما يتيح لفريقك العمل باللغة المفضلة لهم.'
                    : 'Odoo HRMS is customized to meet the unique requirements of Saudi businesses. The system fully complies with Saudi labor laws, including working hours, overtime, leave, and end-of-service regulations. The interface supports both Arabic and English completely, allowing your team to work in their preferred language.'
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? 'يتكامل النظام مع التقويم الهجري والميلادي، ويدعم أسبوع العمل السعودي (الأحد إلى الخميس)، ويوفر حسابات تلقائية للرواتب والبدلات المتوافقة مع اللوائح المحلية. في Accurates، نضمن أن تنفيذ Odoo HRMS الخاص بك يتوافق تمامًا مع متطلبات عملك وبيئة العمل السعودية.'
                    : 'The system integrates with both Hijri and Gregorian calendars, supports the Saudi work week (Sunday to Thursday), and provides automatic calculations for salaries and allowances compliant with local regulations. At Accurates, we ensure your Odoo HRMS implementation fully aligns with your business requirements and the Saudi work environment.'
                  }
                </p>
              </div>

              {/* Mini Use Cases */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'شركة تصنيع' : 'Manufacturing Company'}
                  </h4>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'قامت شركة تصنيع بأتمتة حضور المناوبات والرواتب باستخدام Odoo HRMS، مما قلل من الأخطاء اليدوية بنسبة 85% ووفر 20 ساعة أسبوعيًا من وقت قسم الموارد البشرية.'
                      : 'A manufacturing company automated shift attendance and payroll using Odoo HRMS, reducing manual errors by 85% and saving 20 hours weekly of HR time.'
                    }
                  </p>
                </Card>

                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'شركة مقاولات' : 'Contracting Company'}
                  </h4>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'نفذت شركة مقاولات Odoo HRMS لإدارة العمال عبر مواقع متعددة، مما مكنهم من تتبع الحضور في الوقت الفعلي وتحسين دقة كشوف المرتبات.'
                      : 'A contracting company implemented Odoo HRMS to manage workers across multiple sites, enabling real-time attendance tracking and improved payroll accuracy.'
                    }
                  </p>
                </Card>

                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'سلسلة بيع بالتجزئة' : 'Retail Chain'}
                  </h4>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'استخدمت سلسلة بيع بالتجزئة Odoo HRMS لتبسيط التوظيف في 12 موقعًا، مما قلل من وقت التوظيف من 4 أسابيع إلى 10 أيام مع تحسين جودة المرشحين.'
                      : 'A retail chain used Odoo HRMS to streamline recruitment across 12 locations, reducing hiring time from 4 weeks to 10 days while improving candidate quality.'
                    }
                  </p>
                </Card>

                <Card className="p-6 border-l-4 border-l-primary">
                  <h4 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'شركة خدمات' : 'Service Business'}
                  </h4>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'قامت شركة خدمات بدمج تقييمات الأداء وخطط التطوير الوظيفي في Odoo HRMS، مما أدى إلى زيادة رضا الموظفين بنسبة 40% وتقليل معدل الدوران.'
                      : 'A service business integrated performance appraisals and career development plans into Odoo HRMS, resulting in 40% increased employee satisfaction and reduced turnover.'
                    }
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Business Outcomes */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl md:text-4xl font-black text-center mb-12 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'نتائج الأعمال مع Odoo HRMS' : 'Business Outcomes with Odoo HRMS'}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                  <CheckCircle2 className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h4 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-center' : ''}`}>
                    {language === 'ar' ? 'تقليل العمل اليدوي في الموارد البشرية' : 'Reduced HR Manual Work'}
                  </h4>
                  <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-center' : ''}`}>
                    {language === 'ar' ? 'أتمتة المهام المتكررة وتقليل عبء العمل الإداري بنسبة تصل إلى 70%' : 'Automate repetitive tasks and reduce administrative workload by up to 70%'}
                  </p>
                </Card>

                <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                  <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h4 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-center' : ''}`}>
                    {language === 'ar' ? 'تسريع عمليات الرواتب' : 'Faster Payroll Cycles'}
                  </h4>
                  <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-center' : ''}`}>
                    {language === 'ar' ? 'معالجة كشوف المرتبات في ساعات بدلاً من أيام مع دقة 100%' : 'Process payroll in hours instead of days with 100% accuracy'}
                  </p>
                </Card>

                <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                  <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h4 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-center' : ''}`}>
                    {language === 'ar' ? 'تحسين تتبع الحضور' : 'Better Attendance Tracking'}
                  </h4>
                  <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-center' : ''}`}>
                    {language === 'ar' ? 'رؤية في الوقت الفعلي لحضور الموظفين مع التكامل البيومتري' : 'Real-time visibility into employee attendance with biometric integration'}
                  </p>
                </Card>

                <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                  <UserCheck className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h4 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-center' : ''}`}>
                    {language === 'ar' ? 'تسريع عملية التوظيف' : 'Faster Recruitment'}
                  </h4>
                  <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-center' : ''}`}>
                    {language === 'ar' ? 'تقليل وقت التوظيف بنسبة 50% من خلال خطوط مؤتمتة' : 'Reduce hiring time by 50% through automated pipelines'}
                  </p>
                </Card>

                <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                  <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h4 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-center' : ''}`}>
                    {language === 'ar' ? 'رفع تفاعل الموظفين' : 'Improved Employee Engagement'}
                  </h4>
                  <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-center' : ''}`}>
                    {language === 'ar' ? 'تمكين الموظفين من خلال بوابات الخدمة الذاتية والتواصل الشفاف' : 'Empower employees through self-service portals and transparent communication'}
                  </p>
                </Card>

                <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                  <BarChart3 className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h4 className={`font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-center' : ''}`}>
                    {language === 'ar' ? 'تقارير موارد بشرية مركزية' : 'Centralized HR Reporting'}
                  </h4>
                  <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-center' : ''}`}>
                    {language === 'ar' ? 'وصول فوري إلى رؤى الموارد البشرية ومقاييس الأداء' : 'Instant access to HR insights and performance metrics'}
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted Clients & Success Stories */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className={`text-3xl md:text-4xl font-black text-center mb-4 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'العملاء الموثوقون وقصص النجاح' : 'Trusted Clients & Success Stories'}
              </h2>
              <p className={`text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'انضم إلى الشركات السعودية الرائدة التي تثق في Accurate لتنفيذ Odoo HRMS'
                  : 'Join leading Saudi companies that trust Accurate for Odoo HRMS implementation'
                }
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
                {hrmsClients.map((client, index) => (
                  <div key={index} className="flex flex-col items-center justify-center p-4 bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
                    <img 
                      src={client.logo} 
                      alt={`${client.name} - Odoo HRMS Implementation`}
                      className="h-16 w-auto object-contain mb-3"
                      loading="lazy"
                    />
                    <p className="text-xs text-gray-600 text-center font-medium">{client.name}</p>
                    <p className="text-xs text-gray-500 text-center">{client.location}</p>
                  </div>
                ))}
              </div>

              <div className={`bg-teal-50 border-l-4 border-primary p-6 rounded-lg ${language === 'ar' ? 'text-right border-r-4 border-l-0' : ''}`}>
                <p className="text-lg text-gray-800 italic">
                  {language === 'ar'
                    ? '"قمنا بتنفيذ Odoo HRMS لتسهيل عمليات الانضمام والرواتب عبر مواقعنا المتعددة. النظام سهل الاستخدام ويتوافق تمامًا مع قوانين العمل السعودية. فريق Accurate قدم دعمًا استثنائيًا طوال الرحلة."'
                    : '"We implemented Odoo HRMS to streamline onboarding and payroll across our multiple locations. The system is user-friendly and fully compliant with Saudi labor laws. The Accurate team provided exceptional support throughout the journey."'
                  }
                </p>
                <p className={`text-sm text-gray-600 mt-3 font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? '— مدير الموارد البشرية، شركة رائدة في المملكة' : '— HR Manager, Leading Saudi Company'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Odoo HRMS Implementation Process */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-3xl md:text-4xl font-black text-center mb-12 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'عملية تنفيذ Odoo HRMS لدينا' : 'Our Odoo HRMS Implementation Process'}
              </h2>
              
              <div className="space-y-6">
                {[
                  {
                    stepEn: 'Step 1',
                    stepAr: 'الخطوة 1',
                    titleEn: 'HR Process Discovery',
                    titleAr: 'تحليل عمليات الموارد البشرية',
                    descEn: 'We analyze your current HR workflows, pain points, and requirements to design the optimal Odoo HRMS configuration.',
                    descAr: 'نقوم بتحليل سير عمل الموارد البشرية الحالي لديك ونقاط الضعف والمتطلبات لتصميم تكوين Odoo HRMS الأمثل.'
                  },
                  {
                    stepEn: 'Step 2',
                    stepAr: 'الخطوة 2',
                    titleEn: 'Odoo HRMS Configuration',
                    titleAr: 'إعداد نظام Odoo HRMS',
                    descEn: 'Our certified consultants configure modules, workflows, approvals, and integrations tailored to your business needs.',
                    descAr: 'يقوم مستشارونا المعتمدون بإعداد الوحدات وسير العمل والموافقات والتكاملات المصممة وفقًا لاحتياجات عملك.'
                  },
                  {
                    stepEn: 'Step 3',
                    stepAr: 'الخطوة 3',
                    titleEn: 'Data Migration',
                    titleAr: 'نقل البيانات',
                    descEn: 'Secure migration of employee data, attendance records, leave balances, and historical HR information to Odoo HRMS.',
                    descAr: 'نقل آمن لبيانات الموظفين وسجلات الحضور وأرصدة الإجازات ومعلومات الموارد البشرية التاريخية إلى Odoo HRMS.'
                  },
                  {
                    stepEn: 'Step 4',
                    stepAr: 'الخطوة 4',
                    titleEn: 'Training Sessions',
                    titleAr: 'جلسات تدريب',
                    descEn: 'Comprehensive training for HR teams and employees on using Odoo HRMS effectively, including self-service features.',
                    descAr: 'تدريب شامل لفرق الموارد البشرية والموظفين على استخدام Odoo HRMS بفعالية، بما في ذلك ميزات الخدمة الذاتية.'
                  },
                  {
                    stepEn: 'Step 5',
                    stepAr: 'الخطوة 5',
                    titleEn: 'Go-Live Support',
                    titleAr: 'دعم الإطلاق',
                    descEn: 'Hands-on support during launch to ensure smooth transition and address any immediate questions or issues.',
                    descAr: 'دعم عملي أثناء الإطلاق لضمان انتقال سلس ومعالجة أي أسئلة أو مشكلات فورية.'
                  },
                  {
                    stepEn: 'Step 6',
                    stepAr: 'الخطوة 6',
                    titleEn: 'Continuous Improvement',
                    titleAr: 'التحسين المستمر',
                    descEn: 'Ongoing optimization, updates, and support to help you get maximum value from your Odoo HRMS investment.',
                    descAr: 'تحسين مستمر وتحديثات ودعم لمساعدتك في الحصول على أقصى قيمة من استثمارك في Odoo HRMS.'
                  }
                ].map((step, index) => (
                  <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className={`text-sm text-primary font-semibold mb-1 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? step.stepAr : step.stepEn}
                        </div>
                        <h4 className={`text-xl font-bold text-gray-900 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? step.titleAr : step.titleEn}
                        </h4>
                        <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? step.descAr : step.descEn}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Screenshots Section */}
        <section id="screenshots" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
                <h2 className="text-3xl md:text-4xl font-black mb-4 text-gray-900">
                  {language === 'ar' ? 'شاهد Odoo HRMS في العمل' : 'See Odoo HRMS in Action'}
                </h2>
                <p className="text-lg text-gray-700">
                  {language === 'ar' 
                    ? 'انقر على أي شاشة لعرضها بالحجم الكامل واستكشاف الواجهة التي سيستخدمها فريق الموارد البشرية لديك.'
                    : 'Click any screen to view full size and explore the interface your HR team will use.'
                  }
                </p>
              </div>
            </div>
          </div>
          <div className="py-8">
            {sections.map((section, index) => (
              <section 
                key={section.id} 
                id={section.id} 
                className={`py-16 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
              >
                <div className="container mx-auto px-4">
                  <div className="max-w-6xl mx-auto">
                    {/* Screenshot First */}
                    <div className="mb-8">
                      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                        <div className="p-1 bg-gray-100">
                          <div className="flex space-x-1.5 p-2">
                            <div className="w-3 h-3 rounded-full bg-red-400"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                            <div className="w-3 h-3 rounded-full bg-green-400"></div>
                          </div>
                        </div>
                        <div className="p-4">
                          <img
                            src={section.image}
                            alt={language === 'ar' ? section.altAr : section.altEn}
                            className="w-full rounded-md cursor-pointer hover:opacity-95 transition-opacity"
                            loading="lazy"
                            onClick={() => openLightbox(section.image)}
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* Title and Description */}
                    <div className={`text-center ${language === 'ar' ? 'text-right' : ''}`}>
                      <h3 className="text-2xl md:text-3xl font-black mb-4 text-gray-900">
                        {language === 'ar' ? section.titleAr : section.titleEn}
                      </h3>
                      <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                        {language === 'ar' ? section.descriptionAr : section.descriptionEn}
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className={`text-3xl md:text-4xl font-black text-center mb-12 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'Odoo HRMS – الأسئلة الشائعة' : 'Odoo HRMS – Frequently Asked Questions'}
              </h2>
              
              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="item-1" className="bg-white px-6 rounded-lg border">
                  <AccordionTrigger className={`text-left hover:no-underline ${language === 'ar' ? 'text-right' : ''}`}>
                    <span className="font-bold text-gray-900">
                      {language === 'ar' ? 'ما هو Odoo HRMS؟' : 'What is Odoo HRMS?'}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'Odoo HRMS هو نظام متكامل لإدارة الموارد البشرية يوحد التوظيف والحضور وكشوف المرتبات وإدارة الإجازات وتقييم الأداء والتدريب في منصة واحدة. إنه جزء من مجموعة Odoo ERP ويتكامل بسلاسة مع وحدات الأعمال الأخرى.'
                      : 'Odoo HRMS is a complete human resource management system that unifies recruitment, attendance, payroll, leave management, performance appraisals, and training in one platform. It\'s part of the Odoo ERP suite and integrates seamlessly with other business modules.'
                    }
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2" className="bg-white px-6 rounded-lg border">
                  <AccordionTrigger className={`text-left hover:no-underline ${language === 'ar' ? 'text-right' : ''}`}>
                    <span className="font-bold text-gray-900">
                      {language === 'ar' ? 'هل يمكن لـ Odoo HRMS التعامل مع كشوف المرتبات والحضور؟' : 'Can Odoo HRMS handle payroll & attendance?'}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'نعم، يتضمن Odoo HRMS وحدات قوية لكشوف المرتبات والحضور. يمكنك أتمتة حسابات الرواتب والعمل الإضافي والبدلات والخصومات، بالإضافة إلى تتبع حضور الموظفين من خلال التكاملات البيومترية وأوضاع الكشك وتطبيقات الهاتف المحمول. جميع الحسابات تتوافق مع قوانين العمل السعودية.'
                      : 'Yes, Odoo HRMS includes robust payroll and attendance modules. You can automate salary calculations, overtime, allowances, and deductions, plus track employee attendance through biometric integrations, kiosk modes, and mobile apps. All calculations comply with Saudi labor laws.'
                    }
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-3" className="bg-white px-6 rounded-lg border">
                  <AccordionTrigger className={`text-left hover:no-underline ${language === 'ar' ? 'text-right' : ''}`}>
                    <span className="font-bold text-gray-900">
                      {language === 'ar' ? 'لماذا تختار Accurates لتنفيذ Odoo HRMS؟' : 'Why choose Accurates for Odoo HRMS implementation?'}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'لدى Accurates أكثر من 12 عامًا من الخبرة في تنفيذ Odoo للشركات السعودية. نحن شريك Odoo الرسمي الفضي مع فهم عميق لقوانين العمل السعودية ومتطلبات الامتثال. يضمن فريقنا من الاستشاريين المعتمدين عمليات تنفيذ سلسة مع التدريب والدعم المستمر.'
                      : 'Accurates has 12+ years of experience implementing Odoo for Saudi businesses. We\'re an Official Odoo Silver Partner with deep understanding of Saudi labor laws and compliance requirements. Our team of certified consultants ensures smooth implementations with ongoing training and support.'
                    }
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-4" className="bg-white px-6 rounded-lg border">
                  <AccordionTrigger className={`text-left hover:no-underline ${language === 'ar' ? 'text-right' : ''}`}>
                    <span className="font-bold text-gray-900">
                      {language === 'ar' ? 'هل يدعم Odoo HRMS قوانين العمل السعودية؟' : 'Does Odoo HRMS support Saudi labor laws?'}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'نعم، نقوم بتخصيص Odoo HRMS ليتوافق تمامًا مع لوائح العمل السعودية، بما في ذلك ساعات العمل والعمل الإضافي وحسابات نهاية الخدمة وسياسات الإجازات وأسبوع العمل السعودي (الأحد-الخميس). يدعم النظام كلاً من التقويم الهجري والميلادي.'
                      : 'Yes, we customize Odoo HRMS to fully comply with Saudi labor regulations, including working hours, overtime, end-of-service calculations, leave policies, and the Saudi work week (Sunday-Thursday). The system supports both Hijri and Gregorian calendars.'
                    }
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-5" className="bg-white px-6 rounded-lg border">
                  <AccordionTrigger className={`text-left hover:no-underline ${language === 'ar' ? 'text-right' : ''}`}>
                    <span className="font-bold text-gray-900">
                      {language === 'ar' ? 'كم من الوقت يستغرق تنفيذ Odoo HRMS؟' : 'How long does Odoo HRMS implementation take?'}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'تستغرق عمليات التنفيذ النموذجية من 4 إلى 8 أسابيع اعتمادًا على حجم شركتك والوحدات المطلوبة وتعقيد عمليات الموارد البشرية الخاصة بك. نتبع نهجًا منظمًا مع مراحل واضحة: الاكتشاف والإعداد وترحيل البيانات والتدريب والإطلاق.'
                      : 'Typical implementations take 4-8 weeks depending on your company size, required modules, and complexity of your HR processes. We follow a structured approach with clear phases: discovery, configuration, data migration, training, and go-live.'
                    }
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-6" className="bg-white px-6 rounded-lg border">
                  <AccordionTrigger className={`text-left hover:no-underline ${language === 'ar' ? 'text-right' : ''}`}>
                    <span className="font-bold text-gray-900">
                      {language === 'ar' ? 'هل يمكن للموظفين الوصول إلى Odoo HRMS من الأجهزة المحمولة؟' : 'Can employees access Odoo HRMS from mobile devices?'}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'نعم، Odoo HRMS متوافق تمامًا مع الأجهزة المحمولة ويتضمن تطبيقات iOS و Android مخصصة. يمكن للموظفين تسجيل الدخول/الخروج وطلب الإجازات وتحديث ملفاتهم الشخصية والوصول إلى المستندات وعرض قسائم الرواتب من هواتفهم الذكية أو الأجهزة اللوحية.'
                      : 'Yes, Odoo HRMS is fully mobile-responsive and includes dedicated iOS and Android apps. Employees can clock in/out, request time off, update their profiles, access documents, and view payslips from their smartphones or tablets.'
                    }
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA Section 1 (Mid-page) */}
        <section className="py-12 bg-gradient-to-br from-[#714B67] to-[#5a3a52] text-white">
          <div className="container mx-auto px-4">
            <div className={`max-w-4xl mx-auto text-center ${language === 'ar' ? 'text-right' : ''}`}>
              <h2 className="text-2xl md:text-3xl font-black mb-6">
                {language === 'ar' 
                  ? 'هل أنت مستعد لتطوير إدارة الموارد البشرية؟'
                  : 'Ready to modernize your HR operations?'
                }
              </h2>
              <p className="text-lg mb-8 text-white/90">
                {language === 'ar'
                  ? 'احجز استشارة مجانية لنظام Odoo HRMS واكتشف كيف يمكننا تحويل عمليات الموارد البشرية لديك.'
                  : 'Book a free Odoo HRMS consultation and discover how we can transform your HR processes.'
                }
              </p>
              
              <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                <Button size="lg" variant="secondary" className="rounded-full px-8 shadow-lg font-bold">
                  <ExternalLink className={`h-5 w-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  {language === 'ar' ? 'احجز استشارة مجانية' : 'Book Free Consultation'}
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Closing Paragraph */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className={`text-lg text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : 'text-center'}`}>
                <p className="mb-6">
                  {language === 'ar'
                    ? 'يساعد Odoo HRMS فرق الموارد البشرية على إدارة الموظفين والحضور والرواتب والأداء في نظام واحد متكامل. تقدم Accurates خبرة تزيد عن 12 عامًا في Odoo لتوفير حلول موارد بشرية محسّنة للشركات السعودية.'
                    : 'Odoo HRMS helps HR teams manage employees, attendance, payroll, and performance in one integrated system. Accurates brings 12+ years of Odoo expertise to deliver optimized HR solutions for Saudi businesses.'
                  }
                </p>
                <p className="font-semibold text-gray-900">
                  {language === 'ar'
                    ? 'اتصل بنا اليوم لمعرفة كيف يمكن لـ Odoo HRMS تبسيط عمليات الموارد البشرية الخاصة بك.'
                    : 'Contact us today to see how Odoo HRMS can streamline your HR operations.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section id="book-demo" className="py-16 bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4">
            <div className={`max-w-4xl mx-auto text-center ${language === 'ar' ? 'text-right' : ''}`}>
              <h2 className="text-3xl md:text-4xl font-black mb-8">
                {language === 'ar'
                  ? 'هل أنت مستعد لرؤية بيانات الموارد البشرية الخاصة بك على هذه الشاشات؟'
                  : 'Ready to see your HR data on these screens?'
                }
              </h2>
              
              <div className={`flex ${language === 'ar' ? 'justify-end' : 'justify-center'}`}>
                <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                  <Button size="lg" variant="secondary" className="rounded-full px-10 py-6 text-lg shadow-lg font-bold">
                    <ExternalLink className={`h-6 w-6 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                    {language === 'ar' ? 'احجز عرض توضيحي الآن' : 'Request a Demo Now'}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Lightbox */}
      {showLightbox && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-7xl max-h-full">
            <button
              onClick={closeLightbox}
              className="absolute -top-12 right-0 text-white text-xl hover:text-gray-300 z-10"
            >
              ✕ {language === 'ar' ? 'إغلاق' : 'Close'}
            </button>
            <img
              src={lightboxImage}
              alt="Screenshot"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}

      {/* Click outside to close lightbox */}
      {showLightbox && (
        <div
          className="fixed inset-0 z-40"
          onClick={closeLightbox}
        />
      )}
    </>
  );
}

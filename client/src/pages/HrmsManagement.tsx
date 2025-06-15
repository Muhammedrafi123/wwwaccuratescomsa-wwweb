import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  UserCheck, 
  Calendar,
  Clock,
  CreditCard,
  FileText,
  Briefcase,
  Award,
  Check,
  BarChart2,
  DollarSign
} from "lucide-react";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";

export default function HrmsManagement() {
  const { t, language } = useLanguage();
  // Define key features of Odoo HR Module
  const features = [
    {
      title: language === 'ar' ? "دليل الموظفين" : "Employee Directory",
      description: language === 'ar' 
        ? "قاعدة بيانات مركزية لجميع معلومات وملفات الموظفين" 
        : "Centralized database of all employee information and profiles",
      icon: <Users className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "التوظيف" : "Recruitment",
      description: language === 'ar' 
        ? "تبسيط عملية التوظيف بالكامل من نشر الوظائف إلى التعيين" 
        : "Streamline the entire hiring process from job posting to onboarding",
      icon: <UserCheck className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "تتبع الوقت" : "Time Tracking",
      description: language === 'ar' 
        ? "مراقبة الحضور والإجازات وساعات العمل مع تقارير متقدمة" 
        : "Monitor attendance, leaves, and work hours with advanced reporting",
      icon: <Clock className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "إدارة الإجازات" : "Leave Management",
      description: language === 'ar' 
        ? "إدارة طلبات إجازات الموظفين والموافقات والأرصدة بكفاءة" 
        : "Efficiently handle employee leave requests, approvals, and balances",
      icon: <Calendar className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "تكامل الرواتب" : "Payroll Integration",
      description: language === 'ar' 
        ? "اتصال سلس مع أنظمة الرواتب للحصول على تعويض دقيق" 
        : "Seamless connection with payroll systems for accurate compensation",
      icon: <CreditCard className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "إدارة النفقات" : "Expense Management",
      description: language === 'ar' 
        ? "تتبع واعتماد وإدارة نفقات الموظفين بسهولة" 
        : "Track, approve, and manage employee expenses with ease",
      icon: <DollarSign className="h-5 w-5" />
    }
  ];

  // Define HR processes
  const processes = [
    {
      title: language === 'ar' ? "التوظيف" : "Recruitment",
      description: language === 'ar'
        ? "نشر الوظائف الشاغرة، وفرز المتقدمين، وجدولة المقابلات، وتقديم العروض كلها في منصة واحدة"
        : "Post job openings, screen applicants, schedule interviews, and make offers all in one platform",
      steps: language === 'ar' 
        ? ["إنشاء إعلان وظيفي", "فرز المتقدمين", "عملية المقابلة", "إدارة العروض", "التعيين"] 
        : ["Create Job Posting", "Screen Applicants", "Interview Process", "Offer Management", "Onboarding"]
    },
    {
      title: language === 'ar' ? "إدارة الموظفين" : "Employee Management",
      description: language === 'ar'
        ? "الحفاظ على سجلات موظفين شاملة، وإدارة الأداء، وتتبع التطوير الوظيفي"
        : "Maintain comprehensive employee records, manage performance, and track career development",
      steps: language === 'ar'
        ? ["ملفات الموظفين", "مراجعات الأداء", "التطوير الوظيفي", "إدارة المهارات"]
        : ["Employee Profiles", "Performance Reviews", "Career Development", "Skills Management"]
    },
    {
      title: language === 'ar' ? "الوقت والحضور" : "Time & Attendance",
      description: language === 'ar'
        ? "تتبع ساعات العمل، ومراقبة الحضور، وإدارة طلبات الإجازة بكفاءة"
        : "Track working hours, monitor attendance, and manage leave requests efficiently",
      steps: language === 'ar'
        ? ["ساعة الدوام", "تقارير الحضور", "طلبات الإجازة", "الجدولة"]
        : ["Time Clock", "Attendance Reports", "Leave Requests", "Scheduling"]
    },
    {
      title: language === 'ar' ? "معالجة الرواتب" : "Payroll Processing",
      description: language === 'ar'
        ? "حساب الرواتب والضرائب والمزايا لإدارة رواتب دقيقة ومتوافقة"
        : "Calculate salaries, taxes, and benefits for accurate and compliant payroll management",
      steps: language === 'ar'
        ? ["حساب الراتب", "معالجة الضرائب", "إدارة المزايا", "معالجة الدفع"]
        : ["Salary Calculation", "Tax Processing", "Benefits Management", "Payment Processing"]
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "وحدة الموارد البشرية أودو | نظام إدارة الموارد البشرية | أكيوريت" 
          : "Odoo HR Module | Human Resource Management System | Accurate"
        }
        description={language === 'ar'
          ? "قم بتحسين القوى العاملة لديك مع وحدة الموارد البشرية الشاملة من أودو. إدارة الموظفين، التوظيف، تتبع الوقت، الرواتب، والمزيد للشركات في المملكة العربية السعودية."
          : "Optimize your workforce with our comprehensive Odoo HR Module. Employee management, recruitment, time tracking, payroll, and more for businesses in Saudi Arabia."
        }
        keywords={[
          "Odoo HR Module",
          "Human Resource Management System",
          "Odoo HRMS Saudi Arabia",
          "Employee management software",
          "Recruitment management system",
          "Time tracking solution",
          "Leave management system",
          "Payroll management software"
        ]}
        ogType="website"
      />
      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className={`flex flex-col md:flex-row md:items-center ${language === 'ar' ? 'rtl' : ''}`}>
              <div className={`md:w-1/2 mb-10 md:mb-0 ${language === 'ar' ? 'md:order-2' : ''}`}>
                <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                  {language === 'ar' ? "شريك أودو الفضي المعتمد" : "CERTIFIED ODOO SILVER PARTNER"}
                </span>
                <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                  {language === 'ar' ? "وحدة الموارد البشرية أودو" : "Odoo HR Module"}
                </h1>
                <p className={`text-lg mb-6 max-w-xl ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' 
                    ? "تحسين القوى العاملة لديك مع نظام إدارة الموارد البشرية الشامل المصمم للشركات في جميع أنحاء المملكة العربية السعودية."
                    : "Optimize your workforce with our comprehensive Human Resource Management System designed for businesses across Saudi Arabia."}
                </p>
              </div>
              <div className={`md:w-1/2 flex justify-center ${language === 'ar' ? 'md:order-1' : ''}`}>
                <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20 max-w-md">
                  <h3 className={`text-xl font-bold mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "تحويل عمليات الموارد البشرية الخاصة بك" : "Transform Your HR Operations"}
                  </h3>
                  <p className={`mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "توفر وحدة الموارد البشرية من أودو مجموعة كاملة من الأدوات لتبسيط إدارة الموارد البشرية. من التوظيف إلى الرواتب، وإدارة الإجازات إلى تطوير الموظفين، يساعدك حلنا في إدارة أثمن أصولك بفعالية - موظفيك."
                      : "Odoo HR Module offers a complete suite of tools to streamline your human resource management. From recruitment to payroll, leave management to employee development, our solution helps you effectively manage your most valuable asset - your people."}
                  </p>
                  <Button asChild size="lg" className="w-full rounded-full bg-white text-primary hover:bg-gray-100">
                    <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                      {language === 'ar' ? "طلب عرض توضيحي" : "Request Demo"}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Features Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-[#000000] mb-12">
              {language === 'ar' 
                ? "الميزات الرئيسية لوحدة الموارد البشرية أودو" 
                : "Main Features of the Odoo HR Module"}
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
              {features.map((feature, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-xl text-center hover:shadow-md transition duration-300">
                  <div className="w-14 h-14 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <div className="text-primary">
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="font-bold text-[#000000] mb-2">{feature.title}</h3>
                  <p className={`text-gray-600 text-sm ${language === 'ar' ? 'rtl' : ''}`}>{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Employee Management Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-1/2">
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="p-1 bg-primary/10">
                    <div className="flex space-x-1.5 p-2">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                  </div>
                  <div className="p-4">
                    <img
                      src="/attached_assets/Odoo Attendances – Approval History View.png"
                      alt="Comprehensive Employee Management Dashboard"
                      className="w-full rounded-md object-cover"
                    />
                  </div>
                </div>
              </div>
              
              <div className="md:w-1/2">
                <h2 className="text-3xl font-black text-[#000000] mb-6">
                  {language === 'ar' ? "إدارة شاملة للموظفين" : "Comprehensive Employee Management"}
                </h2>
                <p className={`text-lg text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "الحفاظ على قاعدة بيانات كاملة للموظفين مع ملفات تعريف مفصلة، والهياكل التنظيمية، وإدارة المستندات. تتبع أداء الموظفين، وإدارة التطوير الوظيفي، والتعامل مع التعويضات، كل ذلك في نظام مركزي واحد."
                    : "Maintain a complete employee database with detailed profiles, organizational charts, and document management. Track employee performance, manage career development, and handle compensation all in one centralized system."
                  }
                </p>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`${language === 'ar' ? 'ml-2 mr-0' : 'mr-2'} mt-1`}>
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? "قاعدة بيانات مركزية للموظفين مع وظائف بحث متقدمة"
                        : "Centralized employee database with advanced search functionality"
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`${language === 'ar' ? 'ml-2 mr-0' : 'mr-2'} mt-1`}>
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? "ملفات تعريف مفصلة للموظفين مع المهارات والشهادات وتاريخ التوظيف"
                        : "Detailed employee profiles with skills, certifications, and employment history"
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`${language === 'ar' ? 'ml-2 mr-0' : 'mr-2'} mt-1`}>
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? "إدارة المستندات الرقمية للعقود والشهادات والوثائق الرسمية"
                        : "Digital document management for contracts, certifications, and official documents"
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`${language === 'ar' ? 'ml-2 mr-0' : 'mr-2'} mt-1`}>
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? "الهياكل التنظيمية مع هياكل تقارير ديناميكية"
                        : "Organizational charts with dynamic reporting structures"
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`${language === 'ar' ? 'ml-2 mr-0' : 'mr-2'} mt-1`}>
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? "أدوات إدارة الأداء مع عمليات مراجعة قابلة للتخصيص"
                        : "Performance management tools with customizable review processes"
                      }
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Recruitment Process Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-[#000000] mb-12">
              {language === 'ar'
                ? "تبسيط عملية التوظيف الخاصة بك مع أودو"
                : "Streamline Your Hiring Process with Odoo"
              }
            </h2>
            
            <div className={`flex flex-col md:flex-row gap-12 items-center ${language === 'ar' ? 'rtl' : ''}`}>
              <div className={`md:w-1/2 ${language === 'ar' ? 'md:order-2' : ''}`}>
                <div className="bg-gray-50 p-8 rounded-xl">
                  <h3 className={`text-2xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "خط أنابيب توظيف فعال" : "Efficient Recruitment Pipeline"}
                  </h3>
                  <p className={`text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "توفر وحدة الموارد البشرية من أودو نظامًا كاملاً لتتبع المتقدمين يبسط عملية التوظيف بأكملها. من طلب الوظيفة إلى التعيين، إدارة كل خطوة بكفاءة مع سير العمل المؤتمتة وأدوات التعاون."
                      : "The Odoo HR Module provides a complete applicant tracking system that streamlines your entire recruitment process. From job requisition to onboarding, manage every step efficiently with automated workflows and collaborative tools."
                    }
                  </p>
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center ${language === 'ar' ? 'ml-3' : 'mr-3'}`}>
                          <span className="text-primary font-bold">1</span>
                        </div>
                        <h4 className="font-bold">
                          {language === 'ar' ? 'طلب الوظيفة' : 'Job Requisition'}
                        </h4>
                      </div>
                    </div>
                    <div className="flex justify-center">
                      <div className="h-6 w-px border-l-2 border-dashed border-primary"></div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center ${language === 'ar' ? 'ml-3' : 'mr-3'}`}>
                          <span className="text-primary font-bold">2</span>
                        </div>
                        <h4 className="font-bold">
                          {language === 'ar' ? 'مراجعة الطلبات' : 'Application Review'}
                        </h4>
                      </div>
                    </div>
                    <div className="flex justify-center">
                      <div className="h-6 w-px border-l-2 border-dashed border-primary"></div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center ${language === 'ar' ? 'ml-3' : 'mr-3'}`}>
                          <span className="text-primary font-bold">3</span>
                        </div>
                        <h4 className="font-bold">
                          {language === 'ar' ? 'جدولة المقابلات' : 'Interview Scheduling'}
                        </h4>
                      </div>
                    </div>
                    <div className="flex justify-center">
                      <div className="h-6 w-px border-l-2 border-dashed border-primary"></div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center ${language === 'ar' ? 'ml-3' : 'mr-3'}`}>
                          <span className="text-primary font-bold">4</span>
                        </div>
                        <h4 className="font-bold">
                          {language === 'ar' ? 'العرض والتأهيل' : 'Offer & Onboarding'}
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="md:w-1/2">
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="p-1 bg-primary/10">
                    <div className="flex space-x-1.5 p-2">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                  </div>
                  <div className="p-4">
                    <img
                      src="/attached_assets/Odoo Recruitment – Employment Types List View.png"
                      alt="Recruitment Pipeline Dashboard"
                      className="w-full rounded-md object-cover"
                    />
                  </div>
                </div>
                <div className="mt-6 bg-gray-50 p-6 rounded-xl">
                  <h4 className={`font-bold text-[#000000] mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'الفوائد الرئيسية:' : 'Key Benefits:'}
                  </h4>
                  <ul className="space-y-2">
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span>
                        {language === 'ar' 
                          ? 'تقليل وقت التوظيف بنسبة تصل إلى 40% مع العمليات المبسطة'
                          : 'Reduce time-to-hire by up to 40% with streamlined processes'
                        }
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span>
                        {language === 'ar'
                          ? 'تحسين تجربة المرشحين مع التواصل الآلي'
                          : 'Improve candidate experience with automated communications'
                        }
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span>
                        {language === 'ar'
                          ? 'تعزيز التعاون بين الموارد البشرية ومديري التوظيف'
                          : 'Enhance collaboration between HR and hiring managers'
                        }
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span>
                        {language === 'ar'
                          ? 'إنشاء تقارير وتحليلات توظيف ثاقبة'
                          : 'Generate insightful recruitment analytics and reports'
                        }
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Time Tracking Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-[#000000] mb-12">
              {language === 'ar'
                ? "حل تتبع الحضور والوقت بدون عناء"
                : "Effortless Attendance and Time Tracking Solution"
              }
            </h2>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <h3 className={`text-xl font-black text-[#000000] mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'تتبع الوقت المتقدم' : 'Advanced Time Tracking'}
                  </h3>
                  <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'تتبع حضور الموظفين وساعات العمل والاستراحات مع نظام إدارة الوقت الشامل. دعم طرق متعددة للدخول والخروج بما في ذلك التكامل البيومتري.'
                      : 'Track employee attendance, working hours, and breaks with our comprehensive time management system. Support for multiple check-in/check-out methods including biometric integration.'
                    }
                  </p>
                  <ul className="space-y-2">
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span>
                        {language === 'ar'
                          ? 'طرق متعددة لتسجيل الحضور (يدوي، كشك، بيومتري)'
                          : 'Multiple attendance recording methods (manual, kiosk, biometric)'
                        }
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span>
                        {language === 'ar'
                          ? 'حساب وإدارة الوقت الإضافي'
                          : 'Overtime calculation and management'
                        }
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span>
                        {language === 'ar'
                          ? 'لوحات معلومات الحضور في الوقت الفعلي'
                          : 'Real-time attendance dashboards'
                        }
                      </span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <h3 className={`text-xl font-black text-[#000000] mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'جداول العمل المخصصة' : 'Custom Work Schedules'}
                  </h3>
                  <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'إنشاء وإدارة جداول عمل مرنة بما في ذلك النوبات والتناوب وساعات العمل المخصصة. دعم الامتثال لقانون العمل السعودي مع حسابات وقت العمل التلقائية.'
                      : 'Create and manage flexible work schedules including shifts, rotations, and custom working hours. Support for Saudi labor law compliance with automatic worktime calculations.'
                    }
                  </p>
                  <ul className="space-y-2">
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span>
                        {language === 'ar'
                          ? 'تخطيط وإدارة النوبات'
                          : 'Shift planning and management'
                        }
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span>
                        {language === 'ar'
                          ? 'تخصيص الموارد والجدولة'
                          : 'Resource allocation and scheduling'
                        }
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span>
                        {language === 'ar'
                          ? 'الامتثال لأنظمة العمل السعودية'
                          : 'Compliance with Saudi labor regulations'
                        }
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <h3 className={`text-xl font-black text-[#000000] mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'التقارير الشاملة' : 'Comprehensive Reporting'}
                  </h3>
                  <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'إنشاء تقارير حضور مفصلة وتحليل الاتجاهات وتحديد الأنماط مع أدوات التقارير القوية. تصدير التقارير بتنسيقات متعددة للمشاركة والتحليل السهل.'
                      : 'Generate detailed attendance reports, analyze trends, and identify patterns with our powerful reporting tools. Export reports in multiple formats for easy sharing and analysis.'
                    }
                  </p>
                  <ul className="space-y-2">
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span>
                        {language === 'ar'
                          ? 'تقارير حضور قابلة للتخصيص'
                          : 'Customizable attendance reports'
                        }
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span>
                        {language === 'ar'
                          ? 'تحليل التأخير والغياب'
                          : 'Tardiness and absence analysis'
                        }
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span>
                        {language === 'ar'
                          ? 'تحليل ساعات العمل حسب القسم/الفريق'
                          : 'Working hours analysis by department/team'
                        }
                      </span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <h3 className={`text-xl font-black text-[#000000] mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'الوصول عبر الهاتف المحمول' : 'Mobile Access'}
                  </h3>
                  <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'تمكين الموظفين من إدارة حضورهم وتتبع الوقت من أي مكان مع تطبيق الهاتف المحمول. دعم للحدود الجغرافية وتسجيل الدخول القائم على الموقع.'
                      : 'Empower employees to manage their attendance and time tracking from anywhere with our mobile application. Support for geofencing and location-based check-ins.'
                    }
                  </p>
                  <ul className="space-y-2">
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span>
                        {language === 'ar'
                          ? 'إمكانية تسجيل الدخول/الخروج عبر الهاتف المحمول'
                          : 'Mobile check-in/check-out capability'
                        }
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span>
                        {language === 'ar'
                          ? 'الحدود الجغرافية للتحقق من الموقع'
                          : 'Geofencing for location verification'
                        }
                      </span>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span>
                        {language === 'ar'
                          ? 'إشعارات وتنبيهات في الوقت الفعلي'
                          : 'Real-time notifications and alerts'
                        }
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Leave Management Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-[#000000] mb-12">
              {language === 'ar'
                ? "تبسيط إدارة إجازات الموظفين"
                : "Simplify Employee Leave Management"
              }
            </h2>
            
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="md:w-1/2">
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="p-1 bg-primary/10">
                    <div className="flex space-x-1.5 p-2">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                  </div>
                  <div className="p-4">
                    <img
                      src="/attached_assets/Odoo Manufacturing - Overall Equipment Effectiveness (OEE) Analysis.png"
                      alt="Leave Management Dashboard"
                      className="w-full rounded-md object-cover"
                    />
                  </div>
                </div>
              </div>
              
              <div className="md:w-1/2">
                <div className="space-y-6">
                  <div>
                    <h3 className={`text-xl font-black text-[#000000] mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'نظام إجازات شامل' : 'Comprehensive Leave System'}
                    </h3>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'إدارة جميع أنواع إجازات الموظفين بما في ذلك السنوية والمرضية وإجازة الأمومة/الأبوة وغير مدفوعة الأجر وأنواع الإجازات المخصصة الخاصة بسياسات مؤسستك.'
                        : 'Manage all types of employee leaves including annual, sick, maternity/paternity, unpaid, and custom leave types specific to your organization\'s policies.'
                      }
                    </p>
                  </div>
                  
                  <div>
                    <h3 className={`text-xl font-black text-[#000000] mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'سير عمل الموافقة الآلي' : 'Automated Approval Workflows'}
                    </h3>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'تكوين سير عمل الموافقة متعدد المستويات بناءً على التسلسل الهرمي لمؤسستك. الإشعارات التلقائية تبقي كلاً من الموظفين والمديرين على علم بتغييرات حالة الإجازة.'
                        : 'Configure multi-level approval workflows based on your organization\'s hierarchy. Automatic notifications keep both employees and managers informed about leave status changes.'
                      }
                    </p>
                  </div>
                  
                  <div>
                    <h3 className={`text-xl font-black text-[#000000] mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'تتبع أرصدة الإجازات' : 'Leave Balance Tracking'}
                    </h3>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'حساب وتتبع أرصدة إجازات الموظفين تلقائياً. قواعد قابلة للتكوين لاستحقاق الإجازة والترحيل وانتهاء الصلاحية بناءً على سياسات شركتك.'
                        : 'Automatically calculate and track employee leave balances. Configurable rules for leave accrual, carry-over, and expiration based on your company policies.'
                      }
                    </p>
                  </div>
                  
                  <div>
                    <h3 className={`text-xl font-black text-[#000000] mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'تكامل التقويم' : 'Calendar Integration'}
                    </h3>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'مزامنة معلومات الإجازة مع تقويمات الفريق لتحسين تخطيط الموارد وجدولة المشاريع.'
                        : 'Synchronize leave information with team calendars to improve resource planning and project scheduling.'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Odoo HRMS Screenshots Showcase */}
        <section className="py-16 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-4">
                {language === 'ar' ? "نظام أودو للموارد البشرية في العمل" : "Odoo HRMS in Action"}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? "اكتشف كيف يبدو نظام أودو للموارد البشرية في الممارسة العملية مع لقطات شاشة حقيقية تعرض الوظائف الرئيسية"
                  : "Discover how Odoo HRMS looks in practice with real screenshots showcasing key functionalities"
                }
              </p>
            </div>

            {/* Attendance Management Row */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-center text-[#000000] mb-8">
                {language === 'ar' ? "إدارة الحضور والوقت" : "Attendance & Time Management"}
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo Attendances – Kiosk Mode Interface.png"
                      alt="Odoo Kiosk Mode Interface for Employee Check-in"
                      className="w-full h-auto rounded-md min-h-[300px] object-cover"
                    />
                    <h4 className="font-bold text-[#000000] mt-3 mb-2">
                      {language === 'ar' ? "واجهة نمط الكشك" : "Kiosk Mode Interface"}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {language === 'ar'
                        ? "واجهة سهلة الاستخدام لتسجيل دخول وخروج الموظفين مع دعم القراءة بالباركود"
                        : "User-friendly interface for employee check-in/out with barcode scanning support"
                      }
                    </p>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo Attendances – Monthly Overview by Employee.png"
                      alt="Monthly Attendance Overview Dashboard"
                      className="w-full h-auto rounded-md min-h-[300px] object-cover"
                    />
                    <h4 className="font-bold text-[#000000] mt-3 mb-2">
                      {language === 'ar' ? "نظرة عامة شهرية" : "Monthly Overview"}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {language === 'ar'
                        ? "عرض شامل للحضور الشهري لكل موظف مع تتبع أيام العمل والإجازات"
                        : "Comprehensive monthly attendance view for each employee with work days and leave tracking"
                      }
                    </p>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo Attendances – Overtime Approval Management.png"
                      alt="Overtime Approval Management System"
                      className="w-full h-auto rounded-md min-h-[300px] object-cover"
                    />
                    <h4 className="font-bold text-[#000000] mt-3 mb-2">
                      {language === 'ar' ? "إدارة الساعات الإضافية" : "Overtime Management"}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {language === 'ar'
                        ? "نظام موافقة الساعات الإضافية مع حساب تلقائي وسير عمل الموافقة"
                        : "Overtime approval system with automatic calculation and approval workflow"
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recruitment Management Row */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-center text-[#000000] mb-8">
                {language === 'ar' ? "إدارة التوظيف والتعيين" : "Recruitment & Hiring Management"}
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo Recruitment – Job Positions Overview.png"
                      alt="Job Positions Overview Dashboard"
                      className="w-full h-auto rounded-md min-h-[300px] object-cover"
                    />
                    <h4 className="font-bold text-[#000000] mt-3 mb-2">
                      {language === 'ar' ? "نظرة عامة على الوظائف" : "Job Positions Overview"}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {language === 'ar'
                        ? "إدارة المناصب الشاغرة مع تتبع المتقدمين والمراحل"
                        : "Manage open positions with applicant tracking and stage management"
                      }
                    </p>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo Recruitment – Applications by Stage.png"
                      alt="Applications by Stage Management"
                      className="w-full h-auto rounded-md min-h-[300px] object-cover"
                    />
                    <h4 className="font-bold text-[#000000] mt-3 mb-2">
                      {language === 'ar' ? "إدارة مراحل التطبيق" : "Application Stage Management"}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {language === 'ar'
                        ? "تتبع تقدم المتقدمين عبر مراحل التوظيف المختلفة"
                        : "Track applicant progress through different recruitment stages"
                      }
                    </p>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo Recruitment – Configuration Dropdown Menu.png"
                      alt="Recruitment Configuration Settings"
                      className="w-full h-auto rounded-md min-h-[300px] object-cover"
                    />
                    <h4 className="font-bold text-[#000000] mt-3 mb-2">
                      {language === 'ar' ? "إعدادات التوظيف" : "Recruitment Configuration"}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {language === 'ar'
                        ? "إعدادات شاملة لتخصيص عملية التوظيف حسب احتياجات الشركة"
                        : "Comprehensive settings to customize recruitment process according to company needs"
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Analytics and Reporting Row */}
            <div>
              <h3 className="text-2xl font-bold text-center text-[#000000] mb-8">
                {language === 'ar' ? "التحليلات والتقارير المتقدمة" : "Advanced Analytics & Reporting"}
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo Recruitment – Applicant Trend Line Chart.png"
                      alt="Applicant Trend Analysis Chart"
                      className="w-full h-auto rounded-md min-h-[350px] object-cover"
                    />
                    <h4 className="font-bold text-[#000000] mt-3 mb-2">
                      {language === 'ar' ? "تحليل اتجاهات المتقدمين" : "Applicant Trend Analysis"}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {language === 'ar'
                        ? "مخططات بيانية متقدمة لتحليل اتجاهات التوظيف والأداء"
                        : "Advanced charts for analyzing recruitment trends and performance"
                      }
                    </p>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <img
                      src="/attached_assets/Odoo Recruitment – Source Analysis Bar Chart.png"
                      alt="Recruitment Source Analysis Chart"
                      className="w-full h-auto rounded-md min-h-[350px] object-cover"
                    />
                    <h4 className="font-bold text-[#000000] mt-3 mb-2">
                      {language === 'ar' ? "تحليل مصادر التوظيف" : "Recruitment Source Analysis"}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {language === 'ar'
                        ? "تحليل فعالية قنوات التوظيف المختلفة لتحسين استراتيجية التوظيف"
                        : "Analyze effectiveness of different recruitment channels to optimize hiring strategy"
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Payroll Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-[#000000] mb-12">
              {language === 'ar' ? "إدارة الرواتب" : "Payroll Management"}
            </h2>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className={`text-2xl font-black text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'حل الرواتب الشامل' : 'Comprehensive Payroll Solution'}
                </h3>
                <p className={`text-lg text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تبسيط عمليات الرواتب الخاصة بك مع نظام إدارة الرواتب المتكامل من أودو. حساب الرواتب وإدارة الخصومات وإنشاء قسائم الراتب ومعالجة المدفوعات جميعها من منصة واحدة.'
                    : 'Streamline your payroll processes with Odoo\'s integrated payroll management system. Calculate salaries, manage deductions, generate payslips, and process payments all from a single platform.'
                  }
                </p>
                <ul className="space-y-4">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <div className={`bg-primary/10 p-2 rounded-lg ${language === 'ar' ? 'ml-4' : 'mr-4'}`}>
                      <BarChart2 className="h-5 w-5 text-primary" />
                    </div>
                    <div className={language === 'ar' ? 'text-right' : ''}>
                      <h4 className="font-bold text-[#000000]">
                        {language === 'ar' ? 'حساب الراتب الآلي' : 'Automated Salary Calculation'}
                      </h4>
                      <p className="text-gray-700">
                        {language === 'ar'
                          ? 'حساب الرواتب تلقائياً بناءً على الحضور والوقت الإضافي والمكافآت والخصومات'
                          : 'Automatically calculate salaries based on attendance, overtime, bonuses, and deductions'
                        }
                      </p>
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <div className={`bg-primary/10 p-2 rounded-lg ${language === 'ar' ? 'ml-4' : 'mr-4'}`}>
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div className={language === 'ar' ? 'text-right' : ''}>
                      <h4 className="font-bold text-[#000000]">
                        {language === 'ar' ? 'قسائم الراتب الإلكترونية' : 'Electronic Payslips'}
                      </h4>
                      <p className="text-gray-700">
                        {language === 'ar'
                          ? 'إنشاء وتوزيع قسائم الراتب الإلكترونية مع تفصيل مفصل للأرباح والخصومات'
                          : 'Generate and distribute electronic payslips with detailed breakdown of earnings and deductions'
                        }
                      </p>
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <div className={`bg-primary/10 p-2 rounded-lg ${language === 'ar' ? 'ml-4' : 'mr-4'}`}>
                      <DollarSign className="h-5 w-5 text-primary" />
                    </div>
                    <div className={language === 'ar' ? 'text-right' : ''}>
                      <h4 className="font-bold text-[#000000]">
                        {language === 'ar' ? 'الامتثال الضريبي' : 'Tax Compliance'}
                      </h4>
                      <p className="text-gray-700">
                        {language === 'ar'
                          ? 'حساب الضرائب والتقارير المدمجة بما يتوافق مع أنظمة الضرائب في المملكة العربية السعودية'
                          : 'Built-in tax calculation and reporting in compliance with Saudi Arabia\'s tax regulations'
                        }
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white p-8 rounded-xl shadow-md">
                <h3 className={`text-xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'الميزات الرئيسية' : 'Key Features'}
                </h3>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'التكامل مع إدارة الحضور والإجازات'
                        : 'Integration with attendance and leave management'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'دعم العملات المتعددة للشركات الدولية'
                        : 'Multi-currency support for international businesses'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'دعم طرق دفع متنوعة بما في ذلك التحويلات البنكية'
                        : 'Support for various payment methods including bank transfers'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'هياكل رواتب وقواعد مخصصة بناءً على المناصب الوظيفية'
                        : 'Custom salary structures and rules based on job positions'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'تقارير وتحليلات مفصلة لتكاليف الرواتب'
                        : 'Detailed reporting and analysis of payroll costs'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'إدارة القروض والسلف للموظفين'
                        : 'Employee loan and advance management'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'حساب مكافآت نهاية الخدمة'
                        : 'End of service benefits calculation'
                      }
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`mt-1 ${language === 'ar' ? 'ml-2' : 'mr-2'}`}>
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span>
                      {language === 'ar'
                        ? 'التكامل مع المحاسبة للقيود اليومية التلقائية'
                        : 'Integration with accounting for automatic journal entries'
                      }
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Expense Management Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-center text-[#000000] mb-12">
              {language === 'ar'
                ? "تحسين الشؤون المالية للأعمال مع إدارة النفقات"
                : "Optimize Business Finances with Expense Management"
              }
            </h2>
            
            <div className="flex flex-col md:flex-row gap-12">
              <div className="md:w-1/2">
                <div className="bg-gray-50 p-8 rounded-xl">
                  <h3 className={`text-xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'معالجة النفقات المبسطة' : 'Streamlined Expense Processing'}
                  </h3>
                  <p className={`text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'تبسيط تقارير النفقات والاسترداد مع حل إدارة النفقات الشامل. يمكن للموظفين تقديم النفقات بسهولة، ويمكن للمديرين مراجعتها والموافقة عليها، ويمكن لفرق التمويل معالجة المبالغ المستردة بكفاءة.'
                      : 'Simplify expense reporting and reimbursement with our comprehensive expense management solution. Employees can easily submit expenses, managers can review and approve them, and finance teams can process reimbursements efficiently.'
                    }
                  </p>
                  
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <div className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <div className={`mt-1 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}>
                          <Check className="h-5 w-5 text-primary" />
                        </div>
                        <div className={language === 'ar' ? 'text-right' : ''}>
                          <h4 className="font-bold text-[#000000]">
                            {language === 'ar' ? 'تقديم النفقات عبر الهاتف المحمول' : 'Mobile Expense Submission'}
                          </h4>
                          <p className="text-gray-600 text-sm">
                            {language === 'ar'
                              ? 'تقديم النفقات أثناء التنقل مع التقاط صور الإيصالات'
                              : 'Submit expenses on-the-go with receipt photo capture'
                            }
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <div className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <div className={`mt-1 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}>
                          <Check className="h-5 w-5 text-primary" />
                        </div>
                        <div className={language === 'ar' ? 'text-right' : ''}>
                          <h4 className="font-bold text-[#000000]">
                            {language === 'ar' ? 'سير عمل الموافقة متعدد المستويات' : 'Multi-level Approval Workflows'}
                          </h4>
                          <p className="text-gray-600 text-sm">
                            {language === 'ar'
                              ? 'مسارات موافقة قابلة للتكوين بناءً على المبلغ أو الفئة أو القسم'
                              : 'Configurable approval paths based on amount, category, or department'
                            }
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <div className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <div className={`mt-1 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}>
                          <Check className="h-5 w-5 text-primary" />
                        </div>
                        <div className={language === 'ar' ? 'text-right' : ''}>
                          <h4 className="font-bold text-[#000000]">
                            {language === 'ar' ? 'تطبيق سياسة النفقات' : 'Expense Policy Enforcement'}
                          </h4>
                          <p className="text-gray-600 text-sm">
                            {language === 'ar'
                              ? 'التحقق التلقائي من سياسات نفقات الشركة'
                              : 'Automated validation against company expense policies'
                            }
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <div className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <div className={`mt-1 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}>
                          <Check className="h-5 w-5 text-primary" />
                        </div>
                        <div className={language === 'ar' ? 'text-right' : ''}>
                          <h4 className="font-bold text-[#000000]">
                            {language === 'ar' ? 'تحليلات النفقات' : 'Expense Analytics'}
                          </h4>
                          <p className="text-gray-600 text-sm">
                            {language === 'ar'
                              ? 'تقارير شاملة لتتبع الميزانية وتحليل التكاليف'
                              : 'Comprehensive reporting for budget tracking and cost analysis'
                            }
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="md:w-1/2">
                <div className="bg-white p-8 rounded-xl shadow-md h-full">
                  <h3 className={`text-xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'فوائد إدارة النفقات المتكاملة' : 'Benefits of Integrated Expense Management'}
                  </h3>
                  <ul className="space-y-4">
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <div className={`bg-primary/10 p-2 rounded-lg ${language === 'ar' ? 'ml-4' : 'mr-4'}`}>
                        <Clock className="h-5 w-5 text-primary" />
                      </div>
                      <div className={language === 'ar' ? 'text-right' : ''}>
                        <h4 className="font-bold text-[#000000]">
                          {language === 'ar' ? 'توفير الوقت' : 'Time Savings'}
                        </h4>
                        <p className="text-gray-700">
                          {language === 'ar'
                            ? 'تقليل وقت المعالجة بنسبة تصل إلى 75% مع سير عمل النفقات التلقائي'
                            : 'Reduce processing time by up to 75% with automated expense workflows'
                          }
                        </p>
                      </div>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <div className={`bg-primary/10 p-2 rounded-lg ${language === 'ar' ? 'ml-4' : 'mr-4'}`}>
                        <DollarSign className="h-5 w-5 text-primary" />
                      </div>
                      <div className={language === 'ar' ? 'text-right' : ''}>
                        <h4 className="font-bold text-[#000000]">
                          {language === 'ar' ? 'التحكم في التكاليف' : 'Cost Control'}
                        </h4>
                        <p className="text-gray-700">
                          {language === 'ar'
                            ? 'رؤية أفضل لأنماط الإنفاق تساعد في تحديد فرص توفير التكاليف'
                            : 'Better visibility into spending patterns helps identify cost-saving opportunities'
                          }
                        </p>
                      </div>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <div className={`bg-primary/10 p-2 rounded-lg ${language === 'ar' ? 'ml-4' : 'mr-4'}`}>
                        <FileText className="h-5 w-5 text-primary" />
                      </div>
                      <div className={language === 'ar' ? 'text-right' : ''}>
                        <h4 className="font-bold text-[#000000]">
                          {language === 'ar' ? 'الامتثال' : 'Compliance'}
                        </h4>
                        <p className="text-gray-700">
                          {language === 'ar'
                            ? 'ضمان الالتزام بسياسات الشركة والأنظمة الضريبية'
                            : 'Ensure adherence to company policies and tax regulations'
                          }
                        </p>
                      </div>
                    </li>
                    <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <div className={`bg-primary/10 p-2 rounded-lg ${language === 'ar' ? 'ml-4' : 'mr-4'}`}>
                        <Users className="h-5 w-5 text-primary" />
                      </div>
                      <div className={language === 'ar' ? 'text-right' : ''}>
                        <h4 className="font-bold text-[#000000]">
                          {language === 'ar' ? 'رضا الموظفين' : 'Employee Satisfaction'}
                        </h4>
                        <p className="text-gray-700">
                          {language === 'ar'
                            ? 'المبالغ المستردة الأسرع والعملية الشفافة تحسن تجربة الموظفين'
                            : 'Faster reimbursements and transparent process improve employee experience'
                          }
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className={`text-3xl font-black mb-6 ${language === 'ar' ? 'rtl' : ''}`}>
              {language === 'ar' 
                ? "قم بتحويل إدارة الموارد البشرية الخاصة بك اليوم"
                : "Transform Your HR Management Today"
              }
            </h2>
            <p className={`text-lg max-w-2xl mx-auto mb-8 ${language === 'ar' ? 'rtl' : ''}`}>
              {language === 'ar'
                ? "اكتشف كيف يمكن لوحدة الموارد البشرية من أودو تبسيط عمليات الموارد البشرية الخاصة بك، وتحسين تجربة الموظفين، وتحسين إدارة القوى العاملة لديك."
                : "Discover how Odoo HR Module can streamline your human resource processes, improve employee experience, and optimize your workforce management."
              }
            </p>
            <Button asChild size="lg" variant="secondary" className="rounded-full px-8 shadow-lg">
              <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                {language === 'ar' ? "طلب استشارة مجانية" : "Request a Free Consultation"}
              </Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
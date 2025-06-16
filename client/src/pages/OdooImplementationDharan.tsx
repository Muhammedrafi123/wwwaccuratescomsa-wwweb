import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  Beaker,
  Microscope,
  ShieldCheck,
  GraduationCap,
  Users,
  Calendar,
  Blocks,
  ChevronDown,
  BookOpen,
  Lightbulb,
  Briefcase,
  LucideIcon,
  HeartPulse
} from "lucide-react";
import { TranslatedText } from "@/components/shared/TranslationComponents";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { useLanguage } from "@/contexts/LanguageContext";

export default function OdooImplementationDharan() {
  const { language } = useLanguage();
  const implementationPhases = [
    {
      title: language === 'ar' ? "اكتشاف قائم على المعرفة" : "Knowledge-Based Discovery",
      description: language === 'ar'
        ? "يعمل متخصصونا بشكل وثيق مع مؤسستك لفهم الجوانب الفريدة لاقتصاد المعرفة في الظهران."
        : "Our specialists work closely with your organization to understand the unique aspects of Dharan's knowledge economy.",
      steps: language === 'ar' ? [
        "تحليل عمليات المؤسسات التعليمية",
        "رسم خرائط سير العمل للمنظمات البحثية",
        "تقييم إدارة المعرفة للرعاية الصحية والشركات"
      ] : [
        "Educational institution process analysis",
        "Research organization workflow mapping",
        "Healthcare and corporate knowledge management assessment"
      ]
    },
    {
      title: language === 'ar' ? "هندسة أنظمة المعرفة" : "Knowledge System Architecture",
      description: language === 'ar'
        ? "نصمم حل أودو محسن للمؤسسات التعليمية والبحثية والقائمة على المعرفة في الظهران."
        : "We design an Odoo solution optimized for Dharan's educational, research, and knowledge-based organizations.",
      steps: language === 'ar' ? [
        "تكامل إطار إدارة المعرفة",
        "تصميم دعم العمليات البحثية والأكاديمية",
        "تخطيط التكامل مع الأنظمة التعليمية والبحثية المتخصصة"
      ] : [
        "Knowledge management framework integration",
        "Research and academic process support design",
        "Integration planning with specialized educational and research systems"
      ]
    },
    {
      title: language === 'ar' ? "تطبيق محوره المعرفة" : "Knowledge-Centric Implementation",
      description: language === 'ar'
        ? "ينشر فريقنا أودو مع التركيز الخاص على عمليات اكتساب المعرفة وإدارتها ونشرها."
        : "Our team deploys Odoo with special focus on knowledge acquisition, management, and dissemination processes.",
      steps: language === 'ar' ? [
        "تكوين مستودع المعرفة ونظام التصنيف",
        "تطبيق إدارة المشاريع البحثية",
        "إعداد العمليات التعليمية وإدارة الطلاب"
      ] : [
        "Knowledge repository and classification system configuration",
        "Research project management implementation",
        "Educational process and student management setup"
      ]
    },
    {
      title: language === 'ar' ? "تمكين المستخدمين الخبراء" : "Expert User Enablement",
      description: language === 'ar'
        ? "نقدم تدريباً متخصصاً لعمال المعرفة والمعلمين والباحثين في مؤسستك."
        : "We provide specialized training for knowledge workers, educators, and researchers in your organization.",
      steps: language === 'ar' ? [
        "تدريب خاص بالأدوار للموظفين الأكاديميين والبحثيين",
        "تعليمات سير عمل إدارة المعرفة",
        "إدارة الأنظمة المتقدمة للخبراء الداخليين"
      ] : [
        "Role-specific training for academic and research personnel",
        "Knowledge management workflow instruction",
        "Advanced system administration for internal experts"
      ]
    }
  ];

  const benefitsData = [
    {
      title: language === 'ar' ? "دعم التميز الأكاديمي" : "Academic Excellence Support",
      description: language === 'ar'
        ? "تكوينات متخصصة للمؤسسات التعليمية والأقسام الأكاديمية في الظهران."
        : "Specialized configurations for educational institutions and academic departments in Dharan.",
      icon: GraduationCap
    },
    {
      title: language === 'ar' ? "تحسين العمليات البحثية" : "Research Process Optimization",
      description: language === 'ar'
        ? "تطبيقات مخصصة للمنظمات البحثية وأقسام البحث والتطوير العاملة في الظهران."
        : "Custom implementations for research organizations and R&D departments operating in Dharan.",
      icon: Microscope
    },
    {
      title: language === 'ar' ? "إدارة الرعاية الصحية" : "Healthcare Management",
      description: language === 'ar'
        ? "حلول مخصصة لمؤسسات الرعاية الصحية ومرافق البحث الطبي في الظهران."
        : "Tailored solutions for Dharan's healthcare institutions and medical research facilities.",
      icon: HeartPulse
    },
    {
      title: language === 'ar' ? "أنظمة المعرفة المؤسسية" : "Corporate Knowledge Systems",
      description: language === 'ar'
        ? "حلول إدارة المعرفة لمنظمات الخدمات المؤسسية والمهنية في الظهران."
        : "Knowledge management solutions for Dharan's corporate and professional service organizations.",
      icon: Briefcase
    }
  ];

  const implementationProcessSteps = [
    {
      number: "01",
      title: language === 'ar' ? "تقييم احتياجات المعرفة" : "Knowledge Needs Assessment",
      description: language === 'ar'
        ? "نحلل سير عمل المعرفة ومتطلبات مؤسستك والاعتبارات الخاصة في الظهران."
        : "We analyze your organization's knowledge workflows, requirements, and special considerations in Dharan."
    },
    {
      number: "02",
      title: language === 'ar' ? "تصنيف المعرفة" : "Knowledge Classification",
      description: language === 'ar'
        ? "يقوم فريقنا برسم خريطة أصول ومعالجات المعرفة لديك لإنشاء هيكل تنظيمي فعال."
        : "Our team maps your knowledge assets and processes to create an effective organizational structure."
    },
    {
      number: "03",
      title: language === 'ar' ? "تصميم نظام المعرفة" : "Knowledge System Design",
      description: language === 'ar'
        ? "نصمم حل أودو محسن لأنشطتك القائمة على المعرفة في الظهران."
        : "We architect an Odoo solution optimized for your knowledge-based activities in Dharan."
    },
    {
      number: "04",
      title: language === 'ar' ? "تكوين العمليات التعليمية" : "Educational Process Configuration",
      description: language === 'ar'
        ? "يقوم متخصصونا بتكوين أودو لدعم العمليات الأكاديمية أو البحثية أو المعرفية المهنية."
        : "Our specialists configure Odoo to support academic, research, or professional knowledge processes."
    },
    {
      number: "05",
      title: language === 'ar' ? "إعداد مستودع المعرفة" : "Knowledge Repository Setup",
      description: language === 'ar'
        ? "ننفذ أنظمة لتخزين واسترداد وإدارة معرفة مؤسستك بفعالية."
        : "We implement systems for effectively storing, retrieving, and managing your organization's knowledge."
    },
    {
      number: "06",
      title: language === 'ar' ? "تدريب عمال المعرفة" : "Knowledge Worker Training",
      description: language === 'ar'
        ? "يتلقى فريقك تدريباً متخصصاً يركز على إدارة المعرفة والعمليات الأكاديمية."
        : "Your team receives specialized training focused on knowledge management and academic processes."
    },
    {
      number: "07",
      title: language === 'ar' ? "انتقال المعرفة الموجه" : "Guided Knowledge Transition",
      description: language === 'ar'
        ? "نقدم دعماً دقيقاً أثناء نقل أصول المعرفة لديك إلى النظام الجديد."
        : "We provide careful support during the migration of your knowledge assets to the new system."
    },
    {
      number: "08",
      title: language === 'ar' ? "تعزيز المعرفة المستمر" : "Continuous Knowledge Enhancement",
      description: language === 'ar'
        ? "يدعم فريقنا التحسين المستمر لقدرات إدارة المعرفة لديك."
        : "Our team supports ongoing refinement of your knowledge management capabilities."
    }
  ];

  const caseStudies = [
    {
      company: language === 'ar' ? "معهد الظهران الأكاديمي" : "Dharan Academic Institute",
      industry: language === 'ar' ? "التعليم العالي" : "Higher Education",
      challenge: language === 'ar'
        ? "إدارة البرامج الأكاديمية المعقدة مع تتبع المشاريع البحثية ومراقبة تقدم الطلاب"
        : "Complex academic program management with research project tracking and student progress monitoring",
      solution: language === 'ar'
        ? "تم تطبيق أودو مع إدارة تعليمية مخصصة وتتبع المشاريع البحثية وإدارة دورة حياة الطلاب"
        : "Implemented Odoo with customized education management, research project tracking, and student lifecycle management",
      results: language === 'ar'
        ? "تقليل عبء العمل الإداري بنسبة 42%، تحسين رؤية المشاريع البحثية، تبسيط خدمات الطلاب"
        : "Reduced administrative workload by 42%, improved research project visibility, streamlined student services"
    },
    {
      company: language === 'ar' ? "مركز الظهران للبحوث الطبية" : "Dharan Medical Research Center",
      industry: language === 'ar' ? "البحوث الصحية" : "Healthcare Research",
      challenge: language === 'ar'
        ? "إدارة بروتوكولات البحث وتتبع المنح وتوثيق الامتثال للدراسات الطبية"
        : "Research protocol management, grant tracking, and compliance documentation for medical studies",
      solution: language === 'ar'
        ? "تم نشر أودو مع إدارة بحثية متخصصة وتتبع الامتثال وإدارة المنشورات العلمية"
        : "Deployed Odoo with specialized research management, compliance tracking, and scientific publication management",
      results: language === 'ar'
        ? "تسريع الموافقة على بروتوكول البحث بنسبة 35%، تحسين تتبع استخدام المنح، تعزيز توثيق الامتثال"
        : "Accelerated research protocol approval by 35%, improved grant utilization tracking, enhanced compliance documentation"
    }
  ];

  const faqs = [
    {
      question: "How does your Odoo implementation approach address the needs of educational institutions in Dharan?",
      answer: "Our approach for educational institutions in Dharan begins with a comprehensive assessment of your specific academic processes, from admissions through graduation and alumni engagement. We've developed specialized Odoo configurations for academic program management, student lifecycle tracking, faculty workload management, and course scheduling optimized for higher education in Dharan. For research-focused institutions, we implement research project management, grant tracking, and publication management features that support the strong research culture in Dharan's academic community. Our implementations include specialized integrations with common education technology platforms like learning management systems, library information systems, and student assessment tools. Throughout implementation, we work closely with both academic leadership and administrative departments to ensure the system supports both educational excellence and operational efficiency, with appropriate data governance for the sensitive information managed by educational institutions."
    },
    {
      question: "Can your Odoo implementation support the complex needs of research organizations in Dharan?",
      answer: "Yes, we've developed highly specialized Odoo implementations for research organizations in Dharan, addressing their unique operational requirements. Our configurations include comprehensive research project management with milestone tracking, team collaboration tools, and resource allocation. For research funding, we implement grant management features including proposal development, budget tracking, and funder reporting requirements. Our system supports the full research lifecycle from initial concept through publication and impact tracking. For laboratory-based research organizations, we configure inventory management for specialized research materials and equipment utilization tracking. We implement quality management systems for research protocols and data collection, supporting reproducibility and compliance with research standards. Our approach recognizes the collaborative nature of research in Dharan, with robust tools for managing partnerships with other institutions locally and internationally, supporting Dharan's position as a center of research excellence in the region."
    },
    {
      question: "How do you handle data security for implementations in healthcare and research organizations in Dharan?",
      answer: "For healthcare and research organizations in Dharan, we implement multi-layered security protocols that address the especially sensitive nature of medical and research data. Our approach begins with comprehensive data classification to identify sensitive information requiring special protection. We implement advanced access control with role-based permissions that restrict access to sensitive data based on legitimate need, with particular attention to patient information and proprietary research data. All data transmissions are secured with enterprise-grade encryption, with special handling for protected health information. Our implementations include robust audit logging of all system activities involving sensitive data, supporting both security monitoring and regulatory compliance. We work closely with your IT security and compliance teams to ensure the implementation meets applicable regulations for healthcare data protection and research ethics. Throughout the implementation process, we conduct specialized security assessments focused on the unique risks faced by healthcare and research organizations in Dharan."
    },
    {
      question: "Can you integrate Odoo with specialized research and academic systems common in Dharan institutions?",
      answer: "Absolutely. We have extensive experience integrating Odoo with the specialized systems commonly used in Dharan's academic and research institutions. This includes integrations with library information systems, institutional repositories, learning management systems, laboratory information management systems (LIMS), and specialized research equipment. For academic institutions, we implement integrations with student information systems, admissions platforms, and alumni management systems. Our integration approach emphasizes secure data exchange, appropriate synchronization frequency, and thoughtful workflow design that respects the primary purpose of each system. We've developed expertise with the particular systems popular in Dharan's academic and research community, allowing for efficient integration development. Throughout the integration process, we work closely with both your IT team and the specialized departments using these systems to ensure the integrations enhance rather than disrupt established workflows, supporting Dharan's commitment to academic and research excellence."
    },
    {
      question: "How do you approach change management for knowledge workers and academics during implementation?",
      answer: "Our change management approach for knowledge workers and academics in Dharan is specifically designed to respect their expertise while facilitating technology adoption. We begin with early engagement of academic and research leadership, building understanding of how the system will support rather than constrain their professional activities. Our implementation teams include members with academic and research backgrounds who can communicate effectively with faculty and researchers using appropriate terminology and concepts. We develop specialized adoption strategies for different stakeholder groups, recognizing the different concerns of administrators, faculty, researchers, and students. Our training is contextualized to show how the system supports academic and research processes, using real-world scenarios relevant to different disciplines. We identify and support internal champions who can advocate for the system from within the knowledge community. Throughout implementation, we maintain transparent communication about progress and actively incorporate feedback from knowledge workers, demonstrating respect for their expertise and building trust in the new system."
    }
  ];

  const locations = [
    { name: "Nairyah", href: "/odoo-implementation-in-nairyah" },
    { name: "Al Ahsa", href: "/odoo-implementation-in-al-ahsa" },
    { name: "Jubail", href: "/odoo-implementation-in-jubail" },
    { name: "Dammam", href: "/odoo-implementation-in-dammam" }
  ];

  const Benefit = ({ title, description, icon: Icon }: { title: string; description: string; icon: LucideIcon }) => (
    <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
      <div className="w-14 h-14 mb-4 bg-primary/10 rounded-full flex items-center justify-center">
        <Icon className="h-7 w-7 text-primary" />
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "تطبيق أودو في الظهران | حلول اقتصاد المعرفة | أكيوريت"
          : "Odoo Implementation in Dharan | Knowledge Economy Solutions | Accurate"
        }
        description={language === 'ar'
          ? "خدمات تطبيق تخطيط موارد المؤسسات أودو المتخصصة للمؤسسات القائمة على المعرفة في الظهران. حلولنا مصممة خصيصًا للمؤسسات التعليمية ومنظمات البحث والمرافق الصحية ومراكز المعرفة المؤسسية."
          : "Specialized Odoo ERP implementation services for Dharan's knowledge-based organizations. Our solutions are tailored for educational institutions, research organizations, healthcare facilities, and corporate knowledge centers."
        }
        keywords={language === 'ar'
          ? [
              "تطبيق أودو الظهران",
              "أنظمة تخطيط موارد المؤسسات الأكاديمية",
              "برمجيات إدارة الأبحاث",
              "تخطيط موارد المؤسسات التعليمية",
              "أنظمة إدارة الرعاية الصحية",
              "حلول إدارة المعرفة",
              "أتمتة سير العمل الأكاديمي",
              "برمجيات تعليمية في المنطقة الشرقية"
            ]
          : [
              "Odoo implementation Dharan",
              "Academic ERP systems",
              "Research management software",
              "Educational institution ERP",
              "Healthcare management systems",
              "Knowledge management solutions",
              "Academic workflow automation",
              "Eastern Province educational software"
            ]
        }
        ogType="website"
      />

      <main className="overflow-hidden">
        {/* Breadcrumb Navigation */}
        <div className="bg-gray-50 py-4">
          <div className="container mx-auto">
            <Breadcrumbs 
              items={[
                { 
                  name: <TranslatedText en="Solutions" ar="الحلول" />, 
                  href: "/solutions" 
                },
                { 
                  name: <TranslatedText en="Odoo Implementation" ar="تطبيق أودو" />, 
                  href: "/implementations" 
                },
                { 
                  name: <TranslatedText en="Dharan" ar="الظهران" />, 
                  href: "/odoo-implementation-in-dharan" 
                }
              ]} 
            />
          </div>
        </div>
        
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className="absolute top-0 right-0 -z-10 opacity-20">
            <BlobShape className="w-96 h-96 text-primary" />
          </div>
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-black text-[#000000] mb-6">
                {language === 'ar' 
                  ? "تطبيق أودو في الظهران"
                  : "Odoo Implementation in Dharan"
                }
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                {language === 'ar'
                  ? "خدمات تطبيق تخطيط موارد المؤسسات أودو المتخصصة والمصممة لاقتصاد المعرفة في الظهران. تعمل حلولنا على تحسين العمليات للمؤسسات التعليمية ومنظمات البحث والمرافق الصحية ومراكز المعرفة المؤسسية."
                  : "Specialized Odoo ERP implementation services tailored for Dharan's knowledge economy. Our solutions optimize operations for educational institutions, research organizations, healthcare facilities, and corporate knowledge centers."
                }
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild className="rounded-full" size="lg">
                  <Link href={language === 'ar' ? "/ar/contact" : "/contact"}>
                    {language === 'ar' ? "جدولة استشارة" : "Schedule a Consultation"}
                  </Link>
                </Button>
                <Button variant="outline" asChild className="rounded-full" size="lg">
                  <Link href={language === 'ar' ? "/ar/implementations" : "/implementations"}>
                    {language === 'ar' ? "استكشاف تطبيقاتنا" : "Explore Our Implementations"}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Benefits of Our Dharan Implementation Services</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Our implementations are specifically tailored to address the unique needs of knowledge-based organizations in Dharan.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefitsData.map((benefit, index) => (
                <Benefit
                  key={index}
                  title={benefit.title}
                  description={benefit.description}
                  icon={benefit.icon}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Implementation Process Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Our Knowledge-Centric Implementation Process</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                A systematic approach to implementing Odoo ERP for knowledge-based organizations in Dharan, designed to enhance knowledge management and academic processes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {implementationProcessSteps.slice(0, 4).map((step) => (
                <div key={step.number} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
                  <div className="text-3xl font-black text-primary mb-4">{step.number}</div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
              {implementationProcessSteps.slice(4).map((step) => (
                <div key={step.number} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
                  <div className="text-3xl font-black text-primary mb-4">{step.number}</div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Implementation Phases Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Implementation Phases</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Our structured implementation methodology ensures a successful Odoo deployment for your knowledge-based organization in Dharan.
              </p>
            </div>

            <div className="space-y-10">
              {implementationPhases.map((phase, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-8 relative border border-gray-100">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="bg-primary text-white w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-lg">
                      {index + 1}
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-2xl font-bold mb-4">{phase.title}</h3>
                      <p className="text-gray-700 mb-6">{phase.description}</p>
                      <ul className="space-y-3">
                        {phase.steps.map((step, stepIndex) => (
                          <li key={stepIndex} className="flex items-start">
                            <CheckCircle2 className="h-6 w-6 text-primary mr-2 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Success Stories in Dharan</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Real results from our Odoo implementations for knowledge-based organizations in Dharan.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {caseStudies.map((study, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-8 border border-gray-100">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-primary/10 rounded-full p-2">
                      <Building2 className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-bold text-xl">{study.company}</h3>
                  </div>
                  <div className="mb-4">
                    <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded">
                      {study.industry}
                    </span>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-md font-semibold mb-2">Challenge:</h4>
                      <p className="text-gray-600">{study.challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold mb-2">Solution:</h4>
                      <p className="text-gray-600">{study.solution}</p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold mb-2">Results:</h4>
                      <p className="text-gray-600">{study.results}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Why Choose Us for Your Dharan Implementation</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                We bring specialized knowledge and experience to every implementation project in Dharan.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">15+</div>
                <p className="text-gray-700">Academic Implementations</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">10+</div>
                <p className="text-gray-700">Research Organizations</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">8+</div>
                <p className="text-gray-700">Healthcare Institutions</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="text-4xl font-bold text-primary mb-2">12+</div>
                <p className="text-gray-700">Years of Knowledge Expertise</p>
              </div>
            </div>
          </div>
        </section>

        {/* Other Implementations Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Our Implementation Services Throughout Saudi Arabia</h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Beyond Dharan, we provide expert Odoo implementation services across the Kingdom
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {locations.map((location, index) => (
                <Button key={index} variant="outline" asChild className="border-primary/20 hover:bg-primary/5">
                  <Link href={location.href}>
                    Odoo Implementation in {location.name}
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-black text-[#000000] mb-4">Frequently Asked Questions</h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                Common questions about our knowledge-centric Odoo implementation services in Dharan
              </p>
            </div>
            
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                  <details className="group">
                    <summary className="flex items-center justify-between gap-4 p-6 bg-gray-50 cursor-pointer">
                      <h3 className="font-semibold text-xl">{faq.question}</h3>
                      <span className="transition-transform duration-300 group-open:rotate-180">
                        <ChevronDown className="h-6 w-6 text-primary" />
                      </span>
                    </summary>
                    <div className="p-6 bg-white">
                      <p className="text-gray-600">{faq.answer}</p>
                    </div>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-black mb-4">Ready to Transform Your Dharan Knowledge Organization with Odoo?</h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              Contact our knowledge-centric implementation specialists today to discuss how we can optimize your educational, research, or knowledge management operations with a tailored Odoo ERP solution.
            </p>
            <Button asChild variant="secondary" className="rounded-full" size="lg">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
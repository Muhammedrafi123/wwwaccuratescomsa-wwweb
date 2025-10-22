import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import {
  MessageSquare,
  Bell,
  BarChart3,
  Users,
  Settings,
  Clock,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  Mail,
  Phone,
  MapPin,
  Smartphone,
  Zap,
  Shield,
  Target,
  Database,
  Wrench,
  Building2,
  FileText
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { apiRequest } from "@/lib/queryClient";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";

import dashboard1 from "@assets/Dashboard - 1_1761071702576.jpg";
import dashboard2 from "@assets/Dashboard - 2_1761071702577.jpg";
import alertsTickets from "@assets/Alerts and Tickets_1761071702576.jpg";
import analytics from "@assets/Analytics and Insights_1761071702576.jpg";
import slaCompliance from "@assets/SLA Compliance Centre_1761071702580.jpg";
import teamPerformance from "@assets/Teams and Performance_1761071702580.jpg";
import departments from "@assets/Department Configuration_1761071702577.jpg";
import employees from "@assets/Employee Management_1761071702578.jpg";
import integrations from "@assets/Integrations Hub_1761071702578.jpg";
import machines from "@assets/Machines and Equipments_1761071702579.jpg";
import plantAreas from "@assets/Plant Areas_1761071702579.jpg";

const getContactFormSchema = (language: string) => z.object({
  name: z.string().min(2, { 
    message: language === 'ar' ? "الاسم يجب أن يكون على الأقل حرفين." : "Name must be at least 2 characters." 
  }),
  email: z.string().email({ 
    message: language === 'ar' ? "يرجى إدخال عنوان بريد إلكتروني صحيح." : "Please enter a valid email address." 
  }),
  phone: z.string().min(7, { 
    message: language === 'ar' ? "يرجى إدخال رقم هاتف صحيح." : "Please enter a valid phone number." 
  }),
  company: z.string().optional(),
  message: z.string().min(10, { 
    message: language === 'ar' ? "الرسالة يجب أن تكون على الأقل 10 أحرف." : "Message must be at least 10 characters." 
  }),
});

type ContactFormValues = z.infer<ReturnType<typeof getContactFormSchema>>;

export default function WhatsAppTicketSystem() {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactFormSchema = getContactFormSchema(language);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
    },
  });

  async function onSubmit(data: ContactFormValues) {
    setIsSubmitting(true);
    try {
      await apiRequest("POST", "/api/contact", data);
      toast({
        title: language === 'ar' ? "تم إرسال الرسالة بنجاح!" : "Message sent successfully!",
        description: language === 'ar' ? "سنتواصل معك في أقرب وقت ممكن." : "We'll get back to you as soon as possible.",
        variant: "default",
      });
      form.reset();
    } catch (error) {
      toast({
        title: language === 'ar' ? "خطأ في إرسال الرسالة" : "Error sending message",
        description: language === 'ar' ? "يرجى المحاولة مرة أخرى لاحقاً أو التواصل معنا مباشرة." : "Please try again later or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const keyFeatures = [
    {
      title: language === 'ar' ? "تكامل واتساب" : "WhatsApp Integration",
      description: language === 'ar' 
        ? "الإبلاغ عن المشكلات مباشرة من واتساب - لا حاجة لتدريب"
        : "Report issues directly from WhatsApp - no training needed",
      icon: MessageSquare,
    },
    {
      title: language === 'ar' ? "تصعيد تلقائي" : "Auto Escalation",
      description: language === 'ar'
        ? "نظام تصعيد متعدد المستويات بناءً على SLA (15 دقيقة → 30 دقيقة → 1 ساعة → 2 ساعة)"
        : "Multi-level SLA-based escalation (15min → 30min → 1hr → 2hrs)",
      icon: Bell,
    },
    {
      title: language === 'ar' ? "تحليلات في الوقت الفعلي" : "Real-Time Analytics",
      description: language === 'ar'
        ? "لوحات معلومات شاملة مع مقاييس الأداء والاتجاهات"
        : "Comprehensive dashboards with performance metrics and trends",
      icon: BarChart3,
    },
    {
      title: language === 'ar' ? "تتبع أداء الفريق" : "Team Performance",
      description: language === 'ar'
        ? "لوحة صدارة ومقاييس لتعزيز المساءلة والإنتاجية"
        : "Leaderboards and metrics to drive accountability and productivity",
      icon: Users,
    },
    {
      title: language === 'ar' ? "إدارة قابلة للتكوين" : "Configurable Management",
      description: language === 'ar'
        ? "إعداد الأقسام والمستخدمين والمعدات وقواعد التصعيد"
        : "Setup departments, users, equipment, and escalation rules",
      icon: Settings,
    },
    {
      title: language === 'ar' ? "تتبع امتثال SLA" : "SLA Compliance",
      description: language === 'ar'
        ? "مراقبة تلقائية لامتثال اتفاقية مستوى الخدمة والتذاكر المعرضة للخطر"
        : "Automatic SLA compliance monitoring and at-risk ticket alerts",
      icon: Clock,
    },
  ];

  const benefits = [
    {
      title: language === 'ar' ? "تطبيق الأجهزة المحمولة أولاً" : "Mobile-First Approach",
      description: language === 'ar'
        ? "يستخدم العمال واتساب المألوف - لا حاجة لتطبيقات إضافية"
        : "Workers use familiar WhatsApp - no additional apps needed",
      icon: Smartphone,
    },
    {
      title: language === 'ar' ? "استجابة فورية" : "Instant Response",
      description: language === 'ar'
        ? "إخطارات فورية وتحديثات في الوقت الفعلي للمشكلات الحرجة"
        : "Immediate notifications and real-time updates for critical issues",
      icon: Zap,
    },
    {
      title: language === 'ar' ? "تحسين الكفاءة" : "Improved Efficiency",
      description: language === 'ar'
        ? "تقليل وقت الاستجابة وزيادة إنتاجية الفريق"
        : "Reduced response times and increased team productivity",
      icon: TrendingUp,
    },
    {
      title: language === 'ar' ? "المساءلة الكاملة" : "Complete Accountability",
      description: language === 'ar'
        ? "تتبع كل تذكرة من الإنشاء إلى الإغلاق مع السجلات الكاملة"
        : "Track every ticket from creation to closure with complete audit trails",
      icon: Shield,
    },
    {
      title: language === 'ar' ? "قرارات مستندة إلى البيانات" : "Data-Driven Decisions",
      description: language === 'ar'
        ? "رؤى وتقارير شاملة لتحسين مستمر"
        : "Comprehensive insights and reports for continuous improvement",
      icon: Target,
    },
    {
      title: language === 'ar' ? "مخصص للصناعة" : "Industry-Specific",
      description: language === 'ar'
        ? "مصمم لعمليات التصنيع بمناطق المصنع والمعدات"
        : "Built for manufacturing operations with plant areas and equipment",
      icon: Building2,
    },
  ];

  const useCases = [
    {
      title: language === 'ar' ? "عمليات التصنيع" : "Manufacturing Operations",
      description: language === 'ar'
        ? "إدارة حوادث السلامة والأعطال ومشاكل الجودة"
        : "Manage safety incidents, breakdowns, and quality issues",
      icon: Wrench,
    },
    {
      title: language === 'ar' ? "طوابق الإنتاج" : "Production Floors",
      description: language === 'ar'
        ? "الإبلاغ السريع عن أعطال المعدات وطلبات الصيانة"
        : "Quick reporting of equipment failures and maintenance requests",
      icon: Building2,
    },
    {
      title: language === 'ar' ? "مراقبة الجودة" : "Quality Control",
      description: language === 'ar'
        ? "تتبع مشاكل الجودة من الاكتشاف إلى الحل"
        : "Track quality issues from detection to resolution",
      icon: CheckCircle2,
    },
    {
      title: language === 'ar' ? "إدارة السلامة" : "Safety Management",
      description: language === 'ar'
        ? "تسجيل وتصعيد حوادث السلامة فوراً"
        : "Log and escalate safety incidents immediately",
      icon: Shield,
    },
  ];

  const faqs = [
    {
      question: language === 'ar' 
        ? "كيف يعمل تكامل واتساب؟"
        : "How does the WhatsApp integration work?",
      answer: language === 'ar'
        ? "يتصل النظام بواتساب Business API، مما يسمح للعمال بإرسال رسائل إلى رقم مخصص للإبلاغ عن المشكلات. يقوم النظام تلقائياً بإنشاء التذاكر وتوجيهها إلى الأقسام الصحيحة وإرسال التحديثات مرة أخرى عبر واتساب. يمكن للعمال قبول التذاكر وإغلاقها مباشرة من واتساب باستخدام أوامر بسيطة."
        : "The system connects to WhatsApp Business API, allowing workers to send messages to a designated number for issue reporting. The system automatically creates tickets, routes them to the right departments, and sends updates back via WhatsApp. Workers can accept and close tickets directly from WhatsApp using simple commands.",
    },
    {
      question: language === 'ar'
        ? "ما هو نظام التصعيد SLA؟"
        : "What is the SLA escalation system?",
      answer: language === 'ar'
        ? "يراقب النظام تلقائياً كل تذكرة ويصعدها بناءً على أوقات استجابة محددة مسبقاً: المستوى 1 (15 دقيقة)، المستوى 2 (30 دقيقة)، المستوى 3 (1 ساعة)، المستوى 4 (2 ساعة). يتم إخطار المشرفين والمديرين تلقائياً عند التصعيد، مما يضمن معالجة المشكلات الحرجة على الفور."
        : "The system automatically monitors every ticket and escalates based on predefined response times: Level 1 (15 min), Level 2 (30 min), Level 3 (1 hr), Level 4 (2 hrs). Supervisors and managers are automatically notified at each escalation, ensuring critical issues get immediate attention.",
    },
    {
      question: language === 'ar'
        ? "هل يمكنني تخصيص الأقسام والمستخدمين؟"
        : "Can I customize departments and users?",
      answer: language === 'ar'
        ? "نعم، النظام قابل للتكوين بالكامل. يمكنك إعداد أقسام متعددة (الصيانة والإنتاج ومراقبة الجودة والسلامة وما إلى ذلك)، وإضافة مستخدمين مع أدوار ومسؤوليات محددة، وتكوين مناطق المصنع والمعدات الخاصة بعمليات التصنيع الخاصة بك."
        : "Yes, the system is fully configurable. You can set up multiple departments (Maintenance, Production, Quality Control, Safety, etc.), add users with specific roles and responsibilities, and configure plant areas and equipment specific to your manufacturing operations.",
    },
    {
      question: language === 'ar'
        ? "ما أنواع التقارير المتاحة؟"
        : "What types of reports are available?",
      answer: language === 'ar'
        ? "يوفر النظام تقارير شاملة بما في ذلك: تحليلات الأداء، واتجاهات SLA، وإحصائيات أداء الفريق، وتوزيع الأقسام، وتفاصيل أنواع المشاكل، وتحليل أوقات الحل، ومقاييس الامتثال. يمكن جدولة جميع التقارير للإنشاء التلقائي وتصديرها بتنسيقات مختلفة."
        : "The system offers comprehensive reports including: performance analytics, SLA trends, team performance statistics, department distribution, issue type breakdowns, resolution time analysis, and compliance metrics. All reports can be scheduled for automatic generation and exported in various formats.",
    },
    {
      question: language === 'ar'
        ? "هل يعمل النظام على الأجهزة المحمولة؟"
        : "Does the system work on mobile devices?",
      answer: language === 'ar'
        ? "نعم، بينما يستخدم العمال في الميدان واتساب على هواتفهم، يمكن للمديرين والمشرفين الوصول إلى لوحة معلومات الويب من أي جهاز - سطح المكتب أو الجهاز اللوحي أو الهاتف المحمول. الواجهة متجاوبة تماماً وتوفر وظائف كاملة على جميع الأجهزة."
        : "Yes, while field workers use WhatsApp on their phones, managers and supervisors can access the web dashboard from any device - desktop, tablet, or mobile. The interface is fully responsive and provides full functionality across all devices.",
    },
    {
      question: language === 'ar'
        ? "كم من الوقت يستغرق التطبيق؟"
        : "How long does implementation take?",
      answer: language === 'ar'
        ? "يختلف التطبيق حسب حجم المنظمة وتعقيدها. عادةً ما يستغرق من 2-4 أسابيع، بما في ذلك إعداد واتساب Business API، وتكوين النظام، واستيراد البيانات، وتدريب المستخدمين، والاختبار. نحن نوفر الدعم الكامل طوال العملية."
        : "Implementation varies based on organization size and complexity. Typically, it takes 2-4 weeks including WhatsApp Business API setup, system configuration, data import, user training, and testing. We provide full support throughout the process.",
    },
  ];

  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "نظام إدارة التذاكر عبر واتساب | أكيوريت"
          : "WhatsApp Ticket Management System | Accurates"}
        description={language === 'ar'
          ? "نظام شامل لإدارة التذاكر عبر واتساب لعمليات التصنيع في السعودية. تصعيد تلقائي، وتحليلات في الوقت الفعلي، وتكامل سهل مع واتساب."
          : "Comprehensive WhatsApp-based ticket management system for manufacturing operations in Saudi Arabia. Auto escalation, real-time analytics, and seamless WhatsApp integration."}
        keywords={["WhatsApp Ticket System", "Manufacturing Management", "SLA Compliance", "Saudi Arabia", "Ticket Management", "Auto Escalation", "Real-time Analytics", "Mobile-First", "Battery Manufacturing", "Production Management"]}
        canonicalUrl={`https://accurates.com.sa${language === 'ar' ? '/ar' : ''}/custom-web-apps/whatsapp-ticket-system`}
        enableAutoHreflang={true}
      />

      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6">
                <MessageSquare className="h-5 w-5" />
                <span className="text-sm font-bold">
                  {language === 'ar' ? 'مدعوم بواتساب' : 'WhatsApp-Powered'}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
                {language === 'ar' 
                  ? 'إدارة عمليات التصنيع عبر واتساب'
                  : 'Manage Manufacturing Operations Through WhatsApp'}
              </h1>
              <p className="text-lg md:text-xl mb-8 mx-auto max-w-2xl">
                {language === 'ar' 
                  ? 'نظام شامل لإدارة التذاكر يجمع بين تفاعلات واتساب سهلة الاستخدام مع مراقبة وتحليلات قوية على الويب'
                  : 'Comprehensive ticket management system combining mobile-first WhatsApp interactions with powerful web-based monitoring and analytics'}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="rounded-full bg-white text-primary hover:bg-gray-100" data-testid="button-hero-request-demo">
                  <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                    {language === 'ar' ? 'طلب عرض توضيحي' : 'Request Demo'}
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full bg-transparent border-2 border-white text-white hover:bg-white/10" data-testid="button-hero-learn-more">
                  <a href="#features">
                    {language === 'ar' ? 'معرفة المزيد' : 'Learn More'}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Dashboard Overview Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'لوحة معلومات الإدارة المركزية' : 'Centralized Management Dashboard'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'مراقبة جميع التذاكر وتتبع الأداء التشغيلي في الوقت الفعلي'
                    : 'Monitor all tickets and track operational performance in real-time'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={dashboard1} 
                        alt="WhatsApp ticket management dashboard showing open tickets 0, accepted 42, escalated 49, closed today 0, with critical alerts level 3+ and urgent attention level 2 sections displaying real-time ticket status and escalation levels" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={dashboard1} 
                        alt="WhatsApp ticket management dashboard showing open tickets 0, accepted 42, escalated 49, closed today 0, with critical alerts level 3+ and urgent attention level 2 sections displaying real-time ticket status and escalation levels" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'نظرة عامة في الوقت الفعلي' : 'Real-Time Overview'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'بطاقات مقاييس متحركة تعرض التذاكر المفتوحة والمقبولة والمتصاعدة والمغلقة'
                        : 'Animated metrics cards showing open, accepted, escalated, and closed tickets'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={dashboard2} 
                        alt="Ticket distribution dashboard with bar charts showing tickets by department across cell production and electrolyte preparation, pie chart showing status distribution with accepted 42%, escalated 49%, closed 8%, and recent ticket cards with quality, maintenance, and breakdown issues" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={dashboard2} 
                        alt="Ticket distribution dashboard with bar charts showing tickets by department across cell production and electrolyte preparation, pie chart showing status distribution with accepted 42%, escalated 49%, closed 8%, and recent ticket cards with quality, maintenance, and breakdown issues" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'تحليل التوزيع' : 'Distribution Analysis'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'رسوم بيانية توضح توزيع التذاكر حسب الأقسام وتفاصيل الحالة'
                        : 'Charts showing ticket distribution by departments and status breakdown'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Alerts & Tickets Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'مراقبة التنبيهات والتذاكر في الوقت الفعلي' : 'Real-Time Alerts & Ticket Monitoring'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تتبع جميع التذاكر بمرشحات قوية وتحديثات الحالة الفورية'
                    : 'Track all tickets with powerful filters and instant status updates'}
                </p>
              </div>

              <div className="bg-white rounded-lg overflow-hidden shadow-md">
                <Dialog>
                  <DialogTrigger asChild>
                    <img 
                      src={alertsTickets} 
                      alt="Alerts and tickets monitoring interface showing open tickets 0, in progress 42, escalated 49, closed today 8, with searchable ticket table displaying BMS programming station issues, dehumidification unit problems, cell stacking machine malfunctions, and battery testing chamber alerts with priority levels, statuses, departments, and escalation indicators" 
                      className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                    />
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl">
                    <img 
                      src={alertsTickets} 
                      alt="Alerts and tickets monitoring interface showing open tickets 0, in progress 42, escalated 49, closed today 8, with searchable ticket table displaying BMS programming station issues, dehumidification unit problems, cell stacking machine malfunctions, and battery testing chamber alerts with priority levels, statuses, departments, and escalation indicators" 
                      className="w-full h-auto"
                    />
                  </DialogContent>
                </Dialog>
                <div className="p-6">
                  <h3 className={`font-black text-xl mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'إدارة التذاكر الشاملة' : 'Comprehensive Ticket Management'}
                  </h3>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'قائمة تذاكر قابلة للتصفية مع البحث والحالة والأولوية ومؤشرات التصعيد'
                      : 'Filterable ticket list with search, status, priority, and escalation indicators'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Analytics & Insights Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'التحليلات والرؤى المتقدمة' : 'Advanced Analytics & Insights'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'مقاييس الأداء وتحليل الاتجاهات لاتخاذ قرارات مستندة إلى البيانات'
                    : 'Performance metrics and trend analysis for data-driven decision making'}
                </p>
              </div>

              <div className="bg-white rounded-lg overflow-hidden shadow-md">
                <Dialog>
                  <DialogTrigger asChild>
                    <img 
                      src={analytics} 
                      alt="Analytics dashboard showing total tickets 99, average resolution time 0h, closure rate 8%, escalated 49, with issue type breakdown bar chart displaying quality 25, maintenance 16, breakdown 41, safety incident 8, safety concern 9, and status distribution showing open 0, closed 8, escalated 49 tickets" 
                      className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                    />
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl">
                    <img 
                      src={analytics} 
                      alt="Analytics dashboard showing total tickets 99, average resolution time 0h, closure rate 8%, escalated 49, with issue type breakdown bar chart displaying quality 25, maintenance 16, breakdown 41, safety incident 8, safety concern 9, and status distribution showing open 0, closed 8, escalated 49 tickets" 
                      className="w-full h-auto"
                    />
                  </DialogContent>
                </Dialog>
                <div className="p-6">
                  <h3 className={`font-black text-xl mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'لوحة تحليلات شاملة' : 'Comprehensive Analytics Dashboard'}
                  </h3>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'مقاييس وأنماط شاملة لاتجاهات 7 أيام و30 يوماً مع تفاصيل أنواع المشاكل'
                      : 'Comprehensive metrics and charts showing 7-day and 30-day trends with issue type breakdowns'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SLA Compliance & Team Performance Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'الامتثال والأداء' : 'Compliance & Performance'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تتبع امتثال SLA وأداء الفريق لضمان المساءلة'
                    : 'Track SLA compliance and team performance to ensure accountability'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={slaCompliance} 
                        alt="SLA compliance dashboard showing 0% compliance rate, 14m average response time, 0 SLA breached, 49 escalated tickets, with department SLA compliance showing maintenance, production, quality control, safety all at 0% compliance, and issue type SLA performance breakdown" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={slaCompliance} 
                        alt="SLA compliance dashboard showing 0% compliance rate, 14m average response time, 0 SLA breached, 49 escalated tickets, with department SLA compliance showing maintenance, production, quality control, safety all at 0% compliance, and issue type SLA performance breakdown" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'مركز امتثال SLA' : 'SLA Compliance Center'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'مراقبة معدلات الامتثال وأوقات الاستجابة والتذاكر المعرضة للخطر'
                        : 'Monitor compliance rates, response times, and at-risk tickets'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={teamPerformance} 
                        alt="Team performance dashboard showing top performer Ahmad Khan with 0 tickets closed, 0h average resolution, 0% acceptance rate, performance leaderboard ranking technicians Ahmad Khan, Accurates Saudi, John Doe, Demo User, and department performance showing maintenance, production, quality control, safety, cell production all at 0% closure rates" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={teamPerformance} 
                        alt="Team performance dashboard showing top performer Ahmad Khan with 0 tickets closed, 0h average resolution, 0% acceptance rate, performance leaderboard ranking technicians Ahmad Khan, Accurates Saudi, John Doe, Demo User, and department performance showing maintenance, production, quality control, safety, cell production all at 0% closure rates" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'أداء الفريق' : 'Team Performance'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'لوحة صدارة الفنيين ومقاييس الأداء وإحصائيات الأقسام'
                        : 'Technician leaderboards, performance metrics, and department statistics'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Configuration Management Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'إدارة التكوين المرنة' : 'Flexible Configuration Management'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'قم بتكوين الأقسام والمستخدمين والمعدات ومناطق المصنع بسهولة'
                    : 'Easily configure departments, users, equipment, and plant areas'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={departments} 
                        alt="Department configuration interface showing maintenance, production, quality control, safety, cell production, battery pack assembly departments with descriptions and active status" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={departments} 
                        alt="Department configuration interface showing maintenance, production, quality control, safety, cell production, battery pack assembly departments with descriptions and active status" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-sm mb-1 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'الأقسام' : 'Departments'}
                    </h3>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={employees} 
                        alt="Employee management showing total 5 employees, 5 active, 52 departments, 22 job positions with technician and admin roles" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={employees} 
                        alt="Employee management showing total 5 employees, 5 active, 52 departments, 22 job positions with technician and admin roles" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-sm mb-1 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'الموظفون' : 'Employees'}
                    </h3>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={machines} 
                        alt="Machines and equipment management showing fume hood system, dehumidification unit, battery testing chamber, BMS programming station, laser welding machine, battery pack assembly line, formation and aging system, electrolyte filling system with plant areas, types, manufacturers, models, and active status" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={machines} 
                        alt="Machines and equipment management showing fume hood system, dehumidification unit, battery testing chamber, BMS programming station, laser welding machine, battery pack assembly line, formation and aging system, electrolyte filling system with plant areas, types, manufacturers, models, and active status" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-sm mb-1 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'الآلات' : 'Machines'}
                    </h3>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={plantAreas} 
                        alt="Plant areas configuration showing electrode coating area, cell assembly, electrolyte filling, formation and aging, pack assembly, quality testing lab with descriptions and machine counts" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={plantAreas} 
                        alt="Plant areas configuration showing electrode coating area, cell assembly, electrolyte filling, formation and aging, pack assembly, quality testing lab with descriptions and machine counts" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-sm mb-1 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'مناطق المصنع' : 'Plant Areas'}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem/Solution Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12">
                <div className={language === 'ar' ? 'text-right' : ''}>
                  <h2 className="text-2xl font-black text-red-600 mb-4">
                    {language === 'ar' ? 'التحديات' : 'The Challenge'}
                  </h2>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar' 
                          ? 'تأخير في الإبلاغ عن المشكلات من أرض المصنع'
                          : 'Delayed issue reporting from factory floor'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'عدم وجود مساءلة لفريق الصيانة'
                          : 'Lack of accountability for maintenance teams'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'صعوبة في تتبع حالة التذكرة وأوقات الحل'
                          : 'Difficulty tracking ticket status and resolution times'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'عدم كفاية البيانات لتحسين العمليات'
                          : 'Insufficient data for process improvement'}
                      </span>
                    </li>
                  </ul>
                </div>
                <div className={language === 'ar' ? 'text-right' : ''}>
                  <h2 className="text-2xl font-black text-primary mb-4">
                    {language === 'ar' ? 'الحل' : 'The Solution'}
                  </h2>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'إبلاغ فوري عبر واتساب من أرض الإنتاج'
                          : 'Instant WhatsApp reporting from production floor'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'نظام تصعيد تلقائي بناءً على SLA'
                          : 'Automatic SLA-based escalation system'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'مراقبة في الوقت الفعلي مع تحديثات الحالة'
                          : 'Real-time monitoring with status updates'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'تحليلات شاملة ورؤى قابلة للتنفيذ'
                          : 'Comprehensive analytics and actionable insights'}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features Section */}
        <section id="features" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className={`max-w-4xl mx-auto text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'ميزات رئيسية قوية' : 'Powerful Key Features'}
              </h2>
              <p className={`text-lg text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'كل ما تحتاجه لإدارة التذاكر والصيانة بكفاءة'
                  : 'Everything you need for efficient ticket and maintenance management'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {keyFeatures.map((feature, index) => (
                <div key={index} className={`flex gap-4 items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-3 rounded-full flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="font-black text-lg mb-2 text-[#000000]">{feature.title}</h3>
                    <p className="text-gray-700 text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Integrations Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'التكاملات والاتصالات' : 'Integrations & Connections'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تكامل سلس مع واتساب وقاعدة البيانات والخدمات الخارجية'
                    : 'Seamless integration with WhatsApp, database, and external services'}
                </p>
              </div>

              <div className="bg-white rounded-lg overflow-hidden shadow-md">
                <Dialog>
                  <DialogTrigger asChild>
                    <img 
                      src={integrations} 
                      alt="Integration hub showing WhatsApp Business API with 1,247 API calls, 99.8% uptime, PostgreSQL database with 99.9% uptime, analytics engine 100% uptime, escalation service 99.7% uptime, all with last sync times and test, refresh, configure options" 
                      className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                    />
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl">
                    <img 
                      src={integrations} 
                      alt="Integration hub showing WhatsApp Business API with 1,247 API calls, 99.8% uptime, PostgreSQL database with 99.9% uptime, analytics engine 100% uptime, escalation service 99.7% uptime, all with last sync times and test, refresh, configure options" 
                      className="w-full h-auto"
                    />
                  </DialogContent>
                </Dialog>
                <div className="p-6">
                  <h3 className={`font-black text-xl mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'مركز التكامل' : 'Integration Hub'}
                  </h3>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'إدارة الخدمات المتصلة وتكامل API مع واتساب وقاعدة البيانات والمحركات التحليلية'
                      : 'Manage connected services and API integrations with WhatsApp, database, and analytics engines'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className={`max-w-4xl mx-auto text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'حالات الاستخدام المثالية' : 'Ideal Use Cases'}
              </h2>
              <p className={`text-lg text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'مثالي لمختلف العمليات الصناعية'
                  : 'Perfect for various industrial operations'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {useCases.map((useCase, index) => (
                <div key={index} className="bg-white rounded-lg p-6 text-center">
                  <div className="bg-primary/10 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                    <useCase.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-black text-lg mb-2 text-[#000000]">{useCase.title}</h3>
                  <p className="text-gray-700 text-sm">{useCase.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className={`max-w-4xl mx-auto text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'الفوائد الرئيسية' : 'Key Benefits'}
              </h2>
              <p className={`text-lg text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'تحويل عمليات الصيانة والإبلاغ الخاصة بك'
                  : 'Transform your maintenance and reporting operations'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className={`flex gap-4 items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-3 rounded-full flex-shrink-0">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="font-black text-lg mb-2 text-[#000000]">{benefit.title}</h3>
                    <p className="text-gray-700 text-sm">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-gray-50 rounded-lg p-8 shadow-md max-w-3xl mx-auto">
              <h3 className={`text-2xl font-black text-[#000000] mb-6 text-center ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'النتائج النموذجية' : 'Typical Results'}
              </h3>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-4xl font-black text-primary mb-2">60%</div>
                  <p className="text-gray-700 text-sm">
                    {language === 'ar' ? 'تقليل وقت الاستجابة' : 'Faster response time'}
                  </p>
                </div>
                <div>
                  <div className="text-4xl font-black text-primary mb-2">85%</div>
                  <p className="text-gray-700 text-sm">
                    {language === 'ar' ? 'معدل قبول التذاكر' : 'Ticket acceptance rate'}
                  </p>
                </div>
                <div>
                  <div className="text-4xl font-black text-primary mb-2">95%</div>
                  <p className="text-gray-700 text-sm">
                    {language === 'ar' ? 'رضا المستخدمين' : 'User satisfaction'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className={`max-w-3xl mx-auto ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] text-center mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
              </h2>
              <p className={`text-lg text-gray-700 mb-12 text-center ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'احصل على إجابات للأسئلة الشائعة حول نظامنا'
                  : 'Get answers to common questions about our system'}
              </p>

              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className={`text-left font-bold ${language === 'ar' ? 'text-right' : ''}`} data-testid={`faq-question-${index}`}>
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`} data-testid={`faq-answer-${index}`}>
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-white">
          <div className={`container mx-auto px-4 text-center ${language === 'ar' ? 'rtl' : ''}`}>
            <h2 className={`text-3xl font-black mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? 'هل أنت مستعد لتحويل عمليات الصيانة الخاصة بك؟' : 'Ready to Transform Your Maintenance Operations?'}
            </h2>
            <p className={`text-lg mb-8 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? 'احصل على عرض توضيحي شخصي واكتشف كيف يمكن لنظامنا تحسين كفاءة عملياتك' : 'Get a personalized demo and discover how our system can improve your operational efficiency'}
            </p>
            <Button asChild variant="secondary" className="rounded-full" size="lg" data-testid="button-cta-request-demo">
              <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                {language === 'ar' ? 'طلب عرض توضيحي' : 'Request a Demo'}
              </Link>
            </Button>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className={`max-w-4xl mx-auto text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'تواصل معنا' : 'Get In Touch'}
              </h2>
              <p className={`text-lg text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'تواصل مع خبرائنا لمعرفة المزيد عن نظامنا'
                  : 'Connect with our experts to learn more about our system'}
              </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-12">
              {/* Contact Information */}
              <div className="lg:w-1/2">
                <h3 className={`text-2xl font-black text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'معلومات الاتصال' : 'Contact Information'}
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mr-4 flex-shrink-0">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-lg">
                        {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                      </h4>
                      <a href="mailto:info@accurates.com.sa" className="text-neutral-700 hover:text-primary transition-colors">
                        info@accurates.com.sa
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mr-4 flex-shrink-0">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-lg">
                        {language === 'ar' ? 'الهاتف' : 'Phone'}
                      </h4>
                      <a href="tel:+966536326303" className="text-neutral-700 hover:text-primary transition-colors" dir="ltr">
                        +966 53 632 6303
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mr-4 flex-shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-lg">
                        {language === 'ar' ? 'العنوان' : 'Address'}
                      </h4>
                      <div className="text-neutral-700">
                        <p>{language === 'ar' ? 'الطابق الثالث، مبنى رقم 2869' : '3rd Floor, Bldg No 2869'}</p>
                        <p>{language === 'ar' ? 'شارع الملك فيصل، الطبيشي' : 'King Faisal St, At Tubayshi'}</p>
                        <p>{language === 'ar' ? 'الدمام، المملكة العربية السعودية' : 'Ad Dammam, Saudi Arabia'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:w-1/2">
                <div className="bg-gray-50 rounded-xl p-8">
                  <h3 className={`text-2xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'أرسل لنا رسالة' : 'Send us a Message'}
                  </h3>
                  
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{language === 'ar' ? 'الاسم' : 'Your Name'}</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder={language === 'ar' ? 'اسمك' : 'Your name'} 
                                {...field} 
                                data-testid="input-name" 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="company"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{language === 'ar' ? 'الشركة' : 'Company'}</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder={language === 'ar' ? 'شركتك' : 'Your company'} 
                                {...field} 
                                data-testid="input-company" 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{language === 'ar' ? 'البريد الإلكتروني' : 'Email'}</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder={language === 'ar' ? 'بريدك.الإلكتروني@مثال.com' : 'your.email@example.com'} 
                                {...field} 
                                data-testid="input-email" 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{language === 'ar' ? 'الهاتف' : 'Phone'}</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder={language === 'ar' ? 'رقم هاتفك' : 'Your phone number'} 
                                {...field} 
                                data-testid="input-phone" 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              {language === 'ar' 
                                ? 'رسالتك' 
                                : 'Your Message'}
                            </FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder={language === 'ar' 
                                  ? 'أخبرنا عن احتياجات الصيانة والتذاكر الخاصة بك...' 
                                  : 'Tell us about your maintenance and ticketing needs...'} 
                                className="min-h-[120px]"
                                {...field} 
                                data-testid="textarea-message"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button 
                        type="submit" 
                        className="w-full rounded-full" 
                        disabled={isSubmitting}
                        data-testid="button-send-message"
                      >
                        {isSubmitting 
                          ? (language === 'ar' ? 'جارٍ الإرسال...' : 'Sending...') 
                          : (language === 'ar' ? 'إرسال الرسالة' : 'Send Message')}
                      </Button>
                    </form>
                  </Form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

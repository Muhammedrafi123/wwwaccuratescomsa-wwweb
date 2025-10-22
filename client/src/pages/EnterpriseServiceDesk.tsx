import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import {
  Ticket,
  BarChart3,
  BookOpen,
  Zap,
  Mail,
  Users,
  Plug,
  Shield,
  Code,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  Phone,
  MapPin,
  Clock,
  Target,
  Bell,
  MessageSquare,
  Settings,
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

import dashboard from "@assets/Dashboard_1761072170870.jpg";
import tickets from "@assets/Tickets_1761072170872.jpg";
import ticketDetail from "@assets/Ticket detailed_1761072170872.jpg";
import teamInbox from "@assets/Team Inbox_1761072170871.jpg";
import knowledgeBase from "@assets/Knowledge Base_1761072170871.jpg";
import automations from "@assets/Automations_1761072170870.jpg";
import workflows from "@assets/Workflows_1761072170872.jpg";
import customers from "@assets/Customers_1761072170870.jpg";
import reports from "@assets/Reports and Analytics_1761072170871.jpg";
import integrations from "@assets/Integrations_1761072170871.jpg";
import apiWebhooks from "@assets/API Keys and Webhooks_1761072170869.jpg";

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

export default function EnterpriseServiceDesk() {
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
      title: language === 'ar' ? "إدارة التذاكر" : "Ticket Management",
      description: language === 'ar' 
        ? "إنشاء وتتبع وتعيين وحل تذاكر الدعم مع الأولويات والحالات وتتبع SLA"
        : "Create, track, assign, and resolve support tickets with priorities, statuses, and SLA tracking",
      icon: Ticket,
    },
    {
      title: language === 'ar' ? "لوحة التحليلات" : "Analytics Dashboard",
      description: language === 'ar'
        ? "مؤشرات الأداء في الوقت الفعلي تعرض حجم التذاكر وأوقات الحل وامتثال SLA"
        : "Real-time KPIs showing ticket volumes, resolution times, and SLA compliance",
      icon: BarChart3,
    },
    {
      title: language === 'ar' ? "قاعدة المعرفة" : "Knowledge Base",
      description: language === 'ar'
        ? "مقالات مساعدة ووثائق منظمة للخدمة الذاتية"
        : "Organized help articles and documentation for self-service support",
      icon: BookOpen,
    },
    {
      title: language === 'ar' ? "أتمتة سير العمل" : "Workflow Automation",
      description: language === 'ar'
        ? "قواعد تلقائية لتعيين التذاكر وتنبيهات SLA والمتابعة"
        : "Automated rules for ticket assignment, SLA alerts, and follow-ups",
      icon: Zap,
    },
    {
      title: language === 'ar' ? "صندوق الوارد الجماعي" : "Team Inbox",
      description: language === 'ar'
        ? "محادثات بريد إلكتروني مشتركة لدعم العملاء التعاوني"
        : "Shared email conversations for collaborative customer support",
      icon: Mail,
    },
    {
      title: language === 'ar' ? "إدارة العملاء" : "Customer Management",
      description: language === 'ar'
        ? "ملفات تعريف العملاء مع مستويات الطبقة وتتبع القيمة الدائمة"
        : "Customer profiles with tier levels and lifetime value tracking",
      icon: Users,
    },
    {
      title: language === 'ar' ? "مركز التكاملات" : "Integrations Hub",
      description: language === 'ar'
        ? "الاتصال بـ Slack وSalesforce وJira وGitHub والمزيد"
        : "Connect with Slack, Salesforce, Jira, GitHub, and more",
      icon: Plug,
    },
    {
      title: language === 'ar' ? "الأمان والامتثال" : "Security & Compliance",
      description: language === 'ar'
        ? "مصادقة ثنائية، سجلات التدقيق، إدارة الجلسات، قائمة IP البيضاء"
        : "Two-factor authentication, audit logs, session management, IP whitelisting",
      icon: Shield,
    },
    {
      title: language === 'ar' ? "إدارة API" : "API Management",
      description: language === 'ar'
        ? "Webhooks ومفاتيح API ووثائق للمطورين للتكاملات المخصصة"
        : "Webhooks, API keys, and developer documentation for custom integrations",
      icon: Code,
    },
  ];

  const benefits = [
    {
      title: language === 'ar' ? "زيادة رضا العملاء" : "Increased Customer Satisfaction",
      description: language === 'ar'
        ? "أوقات استجابة أسرع وحلول أكثر كفاءة"
        : "Faster response times and more efficient resolutions",
      icon: TrendingUp,
    },
    {
      title: language === 'ar' ? "تحسين إنتاجية الفريق" : "Improved Team Productivity",
      description: language === 'ar'
        ? "الأتمتة والتعاون يقللان من العمل اليدوي"
        : "Automation and collaboration reduce manual work",
      icon: Target,
    },
    {
      title: language === 'ar' ? "رؤى مستندة إلى البيانات" : "Data-Driven Insights",
      description: language === 'ar'
        ? "تحليلات شاملة للتحسين المستمر"
        : "Comprehensive analytics for continuous improvement",
      icon: BarChart3,
    },
    {
      title: language === 'ar' ? "قابلية التوسع" : "Scalability",
      description: language === 'ar'
        ? "ينمو مع احتياجات عملك من الفريق الصغير إلى المؤسسة"
        : "Grows with your business from small team to enterprise",
      icon: TrendingUp,
    },
    {
      title: language === 'ar' ? "تقليل التكاليف" : "Reduced Costs",
      description: language === 'ar'
        ? "الخدمة الذاتية والأتمتة تقلل من تكاليف الدعم"
        : "Self-service and automation reduce support costs",
      icon: CheckCircle2,
    },
    {
      title: language === 'ar' ? "امتثال أفضل لـ SLA" : "Better SLA Compliance",
      description: language === 'ar'
        ? "التنبيهات التلقائية والتصعيد يضمنان الوفاء بالالتزامات"
        : "Automated alerts and escalation ensure commitments are met",
      icon: Clock,
    },
  ];

  const useCases = [
    {
      title: language === 'ar' ? "دعم تكنولوجيا المعلومات" : "IT Support",
      description: language === 'ar'
        ? "إدارة طلبات مكتب المساعدة وحوادث تكنولوجيا المعلومات"
        : "Manage helpdesk requests and IT incidents",
      icon: Settings,
    },
    {
      title: language === 'ar' ? "دعم العملاء" : "Customer Support",
      description: language === 'ar'
        ? "التعامل مع استفسارات العملاء والشكاوى والطلبات"
        : "Handle customer inquiries, complaints, and requests",
      icon: MessageSquare,
    },
    {
      title: language === 'ar' ? "دعم المنتج" : "Product Support",
      description: language === 'ar'
        ? "تتبع الأخطاء وطلبات الميزات والمشاكل الفنية"
        : "Track bugs, feature requests, and technical issues",
      icon: Code,
    },
    {
      title: language === 'ar' ? "دعم المبيعات" : "Sales Support",
      description: language === 'ar'
        ? "إدارة استفسارات المبيعات وطلبات العروض التوضيحية"
        : "Manage sales inquiries and demo requests",
      icon: Target,
    },
  ];

  const faqs = [
    {
      question: language === 'ar' 
        ? "ما الفرق بين هذا النظام وأنظمة التذاكر الأخرى؟"
        : "What makes this system different from other ticketing systems?",
      answer: language === 'ar'
        ? "نظامنا مصمم خصيصاً للمؤسسات السعودية ودول مجلس التعاون الخليجي، مع دعم كامل للغة العربية، والامتثال المحلي، وميزات مصممة لبيئة الأعمال في المنطقة. يشمل ذلك أتمتة سير العمل المتقدمة، وقدرات CRM مدمجة، وتكاملات مع الأدوات الشائعة في المنطقة."
        : "Our system is specifically designed for Saudi Arabian and GCC enterprises, with full Arabic language support, local compliance, and features tailored to the region's business environment. This includes advanced workflow automation, built-in CRM capabilities, and integrations with tools popular in the region.",
    },
    {
      question: language === 'ar'
        ? "هل يمكن تخصيص النظام لاحتياجاتنا؟"
        : "Can the system be customized for our needs?",
      answer: language === 'ar'
        ? "نعم، النظام قابل للتخصيص بالكامل. يمكنك تكوين حقول التذاكر المخصصة، وإنشاء قواعد الأتمتة، وإعداد أنواع التذاكر المخصصة، وتخصيص سير العمل ليناسب عملياتك. نحن نقدم أيضاً واجهة برمجة التطبيقات الكاملة للتكاملات المخصصة وإمكانيات التطوير."
        : "Yes, the system is fully customizable. You can configure custom ticket fields, create automation rules, set up custom ticket types, and tailor workflows to match your operations. We also provide a full API for custom integrations and development capabilities.",
    },
    {
      question: language === 'ar'
        ? "كيف يعمل نظام SLA؟"
        : "How does the SLA system work?",
      answer: language === 'ar'
        ? "يمكنك تحديد اتفاقيات مستوى الخدمة بناءً على أنواع التذاكر والأولويات وطبقات العملاء. يتتبع النظام تلقائياً أوقات الاستجابة والحل، ويرسل التنبيهات قبل انتهاكات SLA، ويصعد التذاكر المعرضة للخطر إلى المديرين. يمكنك إعداد مستويات تصعيد متعددة ومعايير استجابة مختلفة لسيناريوهات مختلفة."
        : "You can define SLAs based on ticket types, priorities, and customer tiers. The system automatically tracks response and resolution times, sends alerts before SLA breaches, and escalates at-risk tickets to managers. You can set up multiple escalation levels and different response criteria for different scenarios.",
    },
    {
      question: language === 'ar'
        ? "ما هي التكاملات المتاحة؟"
        : "What integrations are available?",
      answer: language === 'ar'
        ? "نتكامل مع الأدوات الشائعة بما في ذلك Slack وMicrosoft Teams وSalesforce وJira وGitHub وZendesk وTrello وIntercom والمزيد. يمكنك أيضاً إنشاء تكاملات مخصصة باستخدام واجهة برمجة التطبيقات وWebhooks لدينا. نحن نضيف تكاملات جديدة بناءً على طلبات العملاء."
        : "We integrate with popular tools including Slack, Microsoft Teams, Salesforce, Jira, GitHub, Zendesk, Trello, Intercom, and more. You can also create custom integrations using our API and webhooks. We continuously add new integrations based on customer requests.",
    },
    {
      question: language === 'ar'
        ? "هل البيانات آمنة؟"
        : "Is the data secure?",
      answer: language === 'ar'
        ? "نعم، الأمان هو أولويتنا القصوى. نحن نقدم مصادقة ثنائية العوامل، وتشفير البيانات في حالة السكون والحركة، وسجلات التدقيق الشاملة، وإدارة الجلسات، وقائمة IP البيضاء، والامتثال للوائح حماية البيانات. يتم استضافة جميع البيانات في مراكز بيانات آمنة مع نسخ احتياطية منتظمة والتعافي من الكوارث."
        : "Yes, security is our top priority. We provide two-factor authentication, data encryption at rest and in transit, comprehensive audit logs, session management, IP whitelisting, and compliance with data protection regulations. All data is hosted in secure data centers with regular backups and disaster recovery.",
    },
    {
      question: language === 'ar'
        ? "كم من الوقت يستغرق التطبيق؟"
        : "How long does implementation take?",
      answer: language === 'ar'
        ? "يختلف التطبيق حسب حجم المنظمة وتعقيدها. عادةً ما يستغرق من 2-6 أسابيع، بما في ذلك تكوين النظام، واستيراد البيانات، والتكاملات، وتدريب المستخدمين، والاختبار. نحن نوفر فريق تطبيق مخصص ودعماً كاملاً طوال العملية."
        : "Implementation varies based on organization size and complexity. Typically, it takes 2-6 weeks including system configuration, data import, integrations, user training, and testing. We provide a dedicated implementation team and full support throughout the process.",
    },
  ];

  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "منصة خدمة العملاء للمؤسسات | أكيوريت"
          : "Enterprise Service Desk Platform | Accurates"}
        description={language === 'ar'
          ? "نظام شامل لإدارة التذاكر وخدمة العملاء للمؤسسات السعودية. إدارة التذاكر، الأتمتة، التحليلات، قاعدة المعرفة، والتكاملات."
          : "Comprehensive ticketing and customer service management system for Saudi Arabian enterprises. Ticket management, automation, analytics, knowledge base, and integrations."}
        keywords={["Enterprise Service Desk", "Ticketing System", "Customer Support", "Saudi Arabia", "Help Desk", "IT Support", "SLA Management", "Workflow Automation", "Knowledge Base", "CRM"]}
        canonicalUrl={`https://accurates.com.sa${language === 'ar' ? '/ar' : ''}/custom-web-apps/enterprise-service-desk`}
        enableAutoHreflang={true}
      />

      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6">
                <Ticket className="h-5 w-5" />
                <span className="text-sm font-bold">
                  {language === 'ar' ? 'منصة مؤسسية' : 'Enterprise Platform'}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
                {language === 'ar' 
                  ? 'إدارة دعم العملاء بثقة'
                  : 'Manage Customer Support with Confidence'}
              </h1>
              <p className="text-lg md:text-xl mb-8 mx-auto max-w-2xl">
                {language === 'ar' 
                  ? 'نظام شامل لإدارة التذاكر والخدمة للمؤسسات السعودية مع أتمتة متقدمة وتحليلات ودعم كامل للغة العربية'
                  : 'Comprehensive ticketing and service management system for Saudi Arabian enterprises with advanced automation, analytics, and full Arabic support'}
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
                          ? 'التذاكر المبعثرة عبر قنوات متعددة'
                          : 'Tickets scattered across multiple channels'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'بطء أوقات الاستجابة وانتهاكات SLA'
                          : 'Slow response times and SLA breaches'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'عدم وجود رؤية في أداء الفريق'
                          : 'Lack of visibility into team performance'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'صعوبة في تتبع رضا العملاء'
                          : 'Difficulty tracking customer satisfaction'}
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
                          ? 'منصة موحدة لجميع قنوات الدعم'
                          : 'Unified platform for all support channels'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'تتبع SLA تلقائي وتنبيهات التصعيد'
                          : 'Automated SLA tracking and escalation alerts'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'تحليلات شاملة ولوحات معلومات الأداء'
                          : 'Comprehensive analytics and performance dashboards'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'استطلاعات CSAT ومقاييس رضا العملاء'
                          : 'CSAT surveys and customer satisfaction metrics'}
                      </span>
                    </li>
                  </ul>
                </div>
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
                  {language === 'ar' ? 'لوحة معلومات الأداء في الوقت الفعلي' : 'Real-Time Performance Dashboard'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'راقب مؤشرات الأداء الرئيسية وتتبع أداء الفريق ونشاط التذاكر في لمحة'
                    : 'Monitor key performance indicators, track team performance, and ticket activity at a glance'}
                </p>
              </div>

              <div className="bg-white rounded-lg overflow-hidden shadow-md">
                <Dialog>
                  <DialogTrigger asChild>
                    <img 
                      src={dashboard} 
                      alt="Enterprise service desk dashboard showing 32 open tickets, 10 pending, 2 SLA breaches, 1h 23m average response time, 4.7/5 CSAT score, 58 resolved today, with SLA breach alert for 2 tickets, ticket volume and resolution 7-day trend chart, and status distribution pie chart showing open 28%, pending 9%, resolved 52%, closed 11%" 
                      className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                    />
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl">
                    <img 
                      src={dashboard} 
                      alt="Enterprise service desk dashboard showing 32 open tickets, 10 pending, 2 SLA breaches, 1h 23m average response time, 4.7/5 CSAT score, 58 resolved today, with SLA breach alert for 2 tickets, ticket volume and resolution 7-day trend chart, and status distribution pie chart showing open 28%, pending 9%, resolved 52%, closed 11%" 
                      className="w-full h-auto"
                    />
                  </DialogContent>
                </Dialog>
                <div className="p-6">
                  <h3 className={`font-black text-xl mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'نظرة عامة شاملة' : 'Comprehensive Overview'}
                  </h3>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'بطاقات مؤشرات الأداء الرئيسية، واتجاهات حجم التذاكر، وتوزيع الحالة، وتنبيهات انتهاك SLA'
                      : 'KPI cards, ticket volume trends, status distribution, and SLA breach alerts'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features Section */}
        <section id="features" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className={`max-w-4xl mx-auto text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'ميزات قوية على مستوى المؤسسة' : 'Powerful Enterprise Features'}
              </h2>
              <p className={`text-lg text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'كل ما تحتاجه لإدارة دعم العملاء على مستوى المؤسسة'
                  : 'Everything you need for enterprise-level customer support management'}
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

        {/* Ticket Management Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'إدارة التذاكر المتقدمة' : 'Advanced Ticket Management'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تتبع وإدارة جميع تذاكر الدعم بمرشحات قوية وعروض متعددة'
                    : 'Track and manage all support tickets with powerful filters and multiple views'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={tickets} 
                        alt="Ticket management interface showing 8 total tickets with advanced filters, search functionality, multiple views (All Tickets, My Tickets, Unassigned, Urgent), ticket list displaying payment gateway errors, document upload issues, feature requests with requesters Khalid Al-Otaibi, Maha Al-Qahtani, Omar Al-Mutairi, assignees Fatima Al-Rashid, Abdullah Al-Harbi, statuses, priorities, tags, and last updated times" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={tickets} 
                        alt="Ticket management interface showing 8 total tickets with advanced filters, search functionality, multiple views (All Tickets, My Tickets, Unassigned, Urgent), ticket list displaying payment gateway errors, document upload issues, feature requests with requesters Khalid Al-Otaibi, Maha Al-Qahtani, Omar Al-Mutairi, assignees Fatima Al-Rashid, Abdullah Al-Harbi, statuses, priorities, tags, and last updated times" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'قائمة التذاكر وإدارتها' : 'Ticket List & Management'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'عروض متعددة، ومرشحات متقدمة، وبحث، وإجراءات جماعية'
                        : 'Multiple views, advanced filters, search, and bulk actions'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={ticketDetail} 
                        alt="Ticket detail view showing payment gateway error conversation between customer Khalid Al-Otaibi and support agent Fatima Al-Rashid, with ticket properties showing status Open, priority Urgent, assignee Sarah Williams, SLA timer 2h 45m until breach, customer insights with positive sentiment, reply editor with macros, attach, mention, and action options, and send reply button" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={ticketDetail} 
                        alt="Ticket detail view showing payment gateway error conversation between customer Khalid Al-Otaibi and support agent Fatima Al-Rashid, with ticket properties showing status Open, priority Urgent, assignee Sarah Williams, SLA timer 2h 45m until breach, customer insights with positive sentiment, reply editor with macros, attach, mention, and action options, and send reply button" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'محادثة التذكرة وتفاصيلها' : 'Ticket Conversation & Details'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'خيط المحادثة، وخصائص التذكرة، ومؤقت SLA، ورؤى العملاء'
                        : 'Conversation thread, ticket properties, SLA timer, and customer insights'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Inbox & Knowledge Base Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'التعاون والخدمة الذاتية' : 'Collaboration & Self-Service'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تمكين الفرق من التعاون والعملاء من مساعدة أنفسهم'
                    : 'Empower teams to collaborate and customers to help themselves'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={teamInbox} 
                        alt="Team inbox showing shared conversations and emails with tabs for All (4 items), Starred (2 items), Assigned to me (2 items), urgent payment issue from Khalid Al-Otaibi 10 min ago, high priority API rate limits question from Maha Al-Qahtani 1 hour ago, low priority bulk export feature request from Omar Al-Mutairi 3 hours ago, medium priority SABIC systems integration from Sara Al-Fahad 5 hours ago with starred indicators" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={teamInbox} 
                        alt="Team inbox showing shared conversations and emails with tabs for All (4 items), Starred (2 items), Assigned to me (2 items), urgent payment issue from Khalid Al-Otaibi 10 min ago, high priority API rate limits question from Maha Al-Qahtani 1 hour ago, low priority bulk export feature request from Omar Al-Mutairi 3 hours ago, medium priority SABIC systems integration from Sara Al-Fahad 5 hours ago with starred indicators" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'صندوق الوارد الجماعي' : 'Team Inbox'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'محادثات بريد إلكتروني مشتركة مع علامات الأولوية والتعيين'
                        : 'Shared email conversations with priority flags and assignments'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={knowledgeBase} 
                        alt="Knowledge base interface with search functionality, categories including Getting Started (12 articles), Billing & Plans (8 articles), Technical Support (24 articles), API Documentation (15 articles), popular articles section showing How to create your first ticket (1245 views), Setting up SLA rules (892 views), Automation workflows guide (756 views)" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={knowledgeBase} 
                        alt="Knowledge base interface with search functionality, categories including Getting Started (12 articles), Billing & Plans (8 articles), Technical Support (24 articles), API Documentation (15 articles), popular articles section showing How to create your first ticket (1245 views), Setting up SLA rules (892 views), Automation workflows guide (756 views)" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'قاعدة المعرفة' : 'Knowledge Base'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'مقالات منظمة ووثائق للخدمة الذاتية'
                        : 'Organized articles and documentation for self-service'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Automation & Workflows Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'الأتمتة وسير العمل الذكي' : 'Intelligent Automation & Workflows'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'أتمت المهام المتكررة وقم بإنشاء سير عمل مخصص لكفاءة أفضل'
                    : 'Automate repetitive tasks and create custom workflows for better efficiency'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={automations} 
                        alt="Workflow automation rules showing Auto-assign VIP tickets (automatically assign high-priority tickets from VIP customers to senior agents, trigger: New ticket created, actions: 3, active toggle), SLA breach notifications (send notifications when tickets are at risk of breaching SLA, trigger: SLA threshold reached, actions: 2, active toggle), Follow-up reminders (remind agents to follow up on pending tickets after 24 hours, trigger: Ticket pending for 24h, actions: 1, inactive toggle)" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={automations} 
                        alt="Workflow automation rules showing Auto-assign VIP tickets (automatically assign high-priority tickets from VIP customers to senior agents, trigger: New ticket created, actions: 3, active toggle), SLA breach notifications (send notifications when tickets are at risk of breaching SLA, trigger: SLA threshold reached, actions: 2, active toggle), Follow-up reminders (remind agents to follow up on pending tickets after 24 hours, trigger: Ticket pending for 24h, actions: 1, inactive toggle)" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'قواعد الأتمتة' : 'Automation Rules'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'تعيين تلقائي لتذاكر VIP، وإخطارات انتهاك SLA، وتذكيرات المتابعة'
                        : 'Auto-assign VIP tickets, SLA breach notifications, and follow-up reminders'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={workflows} 
                        alt="Advanced workflow automation with conditional logic showing 3 active workflows, 936 total executions last 30 days, 95% success rate with high reliability, VIP Customer Fast Track workflow active (automatically prioritize and assign VIP customer tickets to senior agents, trigger: Ticket Created with conditions Customer tier is VIP and Priority is High or Urgent, actions 3: Assign to Senior Agent Team, Add VIP tag, Send Slack notification, executions 245, success rate 98%)" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={workflows} 
                        alt="Advanced workflow automation with conditional logic showing 3 active workflows, 936 total executions last 30 days, 95% success rate with high reliability, VIP Customer Fast Track workflow active (automatically prioritize and assign VIP customer tickets to senior agents, trigger: Ticket Created with conditions Customer tier is VIP and Priority is High or Urgent, actions 3: Assign to Senior Agent Team, Add VIP tag, Send Slack notification, executions 245, success rate 98%)" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'سير العمل المتقدم' : 'Advanced Workflows'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'منطق شرطي وتشغيلات متعددة وتتبع معدل النجاح'
                        : 'Conditional logic, multiple executions, and success rate tracking'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Customer Management & Reports Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'إدارة العلاقات والتحليلات' : 'Relationship Management & Analytics'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'إدارة علاقات العملاء والحصول على رؤى من التحليلات الشاملة'
                    : 'Manage customer relationships and gain insights from comprehensive analytics'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={customers} 
                        alt="Customer relationship management interface showing 1,248 total customers (+12% from last month), 156 VIP customers (Premium tier), $8,450 average lifetime value (+8% growth), 87% health score (Good overall health), customer list with Khalid Al-Otaibi from Al-Rajhi Holdings (Premium tier, 12 tickets, $12,450 lifetime value, 85% health score), Maha Al-Qahtani from STC Solutions (Standard tier), Omar Al-Mutairi from SABIC Industries (Enterprise tier), Noura Al-Salem from Aramco Digital (Standard tier)" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={customers} 
                        alt="Customer relationship management interface showing 1,248 total customers (+12% from last month), 156 VIP customers (Premium tier), $8,450 average lifetime value (+8% growth), 87% health score (Good overall health), customer list with Khalid Al-Otaibi from Al-Rajhi Holdings (Premium tier, 12 tickets, $12,450 lifetime value, 85% health score), Maha Al-Qahtani from STC Solutions (Standard tier), Omar Al-Mutairi from SABIC Industries (Enterprise tier), Noura Al-Salem from Aramco Digital (Standard tier)" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'إدارة علاقات العملاء' : 'Customer Relationship Management'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'طبقات العملاء، والقيمة الدائمة، ودرجات الصحة، وتاريخ التذاكر'
                        : 'Customer tiers, lifetime value, health scores, and ticket history'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={reports} 
                        alt="Reports and analytics dashboard showing 200 total tickets (+15% vs last week), 4h 32m average resolution time (+8% vs last week), 92% SLA compliance (+3% vs last week), 4.7/5 CSAT score, tabs for Ticket Volume, Status Distribution, By Category, SLA Performance, ticket volume trend chart showing created and resolved tickets from Oct 1 to Oct 7 with trends peaking around Oct 4" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={reports} 
                        alt="Reports and analytics dashboard showing 200 total tickets (+15% vs last week), 4h 32m average resolution time (+8% vs last week), 92% SLA compliance (+3% vs last week), 4.7/5 CSAT score, tabs for Ticket Volume, Status Distribution, By Category, SLA Performance, ticket volume trend chart showing created and resolved tickets from Oct 1 to Oct 7 with trends peaking around Oct 4" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'التقارير والتحليلات' : 'Reports & Analytics'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'اتجاهات حجم التذاكر، وأوقات الحل، وامتثال SLA، ودرجات CSAT'
                        : 'Ticket volume trends, resolution times, SLA compliance, and CSAT scores'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Integrations & API Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'التكاملات وإمكانيات API' : 'Integrations & API Capabilities'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'اتصل بأدواتك المفضلة وقم ببناء تكاملات مخصصة'
                    : 'Connect with your favorite tools and build custom integrations'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={integrations} 
                        alt="Integrations marketplace showing categories All, Communication, CRM, Project Management, Development, Migration, with integrations including Slack (Communication, configured, send ticket notifications to Slack channels), Microsoft Teams (Communication, install available, collaborate on tickets in Microsoft Teams), Salesforce (CRM, configured, sync customer data and tickets with Salesforce CRM), Jira (Project Management, install available, create and sync Jira issues from support tickets), GitHub (Development, configured, link tickets to GitHub issues and pull requests), Zendesk (Migration, install available, import tickets and data from Zendesk), Trello (Project Management, install available, create Trello cards from support tickets), Intercom (Communication, install available, sync conversations from Intercom messenger)" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={integrations} 
                        alt="Integrations marketplace showing categories All, Communication, CRM, Project Management, Development, Migration, with integrations including Slack (Communication, configured, send ticket notifications to Slack channels), Microsoft Teams (Communication, install available, collaborate on tickets in Microsoft Teams), Salesforce (CRM, configured, sync customer data and tickets with Salesforce CRM), Jira (Project Management, install available, create and sync Jira issues from support tickets), GitHub (Development, configured, link tickets to GitHub issues and pull requests), Zendesk (Migration, install available, import tickets and data from Zendesk), Trello (Project Management, install available, create Trello cards from support tickets), Intercom (Communication, install available, sync conversations from Intercom messenger)" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'سوق التكاملات' : 'Integrations Marketplace'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'اتصل بـ Slack وTeams وSalesforce وJira وGitHub والمزيد'
                        : 'Connect with Slack, Teams, Salesforce, Jira, GitHub, and more'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={apiWebhooks} 
                        alt="API and webhooks developer tools showing 178K API requests last 30 days, 99.2% success rate with high reliability, 45ms average response time (Global average), tabs for API Keys, Webhooks, Endpoints, Usage & Limits, API keys management with Production API Key (sk_live_..., created Oct 1, 2024, last used 2 minutes ago, 125K requests), Development API Key (sk_test_..., created Sep 15, 2024, last used 5 hours ago, 8.2K requests), Mobile App Key (sk_live_..., created Aug 20, 2024, last used 10 minutes ago, 45K requests)" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={apiWebhooks} 
                        alt="API and webhooks developer tools showing 178K API requests last 30 days, 99.2% success rate with high reliability, 45ms average response time (Global average), tabs for API Keys, Webhooks, Endpoints, Usage & Limits, API keys management with Production API Key (sk_live_..., created Oct 1, 2024, last used 2 minutes ago, 125K requests), Development API Key (sk_test_..., created Sep 15, 2024, last used 5 hours ago, 8.2K requests), Mobile App Key (sk_live_..., created Aug 20, 2024, last used 10 minutes ago, 45K requests)" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'أدوات المطورين وAPI' : 'Developer Tools & API'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'مفاتيح API وWebhooks ونقاط النهاية للتكاملات المخصصة'
                        : 'API keys, webhooks, and endpoints for custom integrations'}
                    </p>
                  </div>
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
                  ? 'مثالي لمختلف فرق ومجالات الدعم'
                  : 'Perfect for various support teams and domains'}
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
                  ? 'تحويل عمليات دعم العملاء الخاصة بك'
                  : 'Transform your customer support operations'}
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
                  <div className="text-4xl font-black text-primary mb-2">40%</div>
                  <p className="text-gray-700 text-sm">
                    {language === 'ar' ? 'تقليل في وقت الحل' : 'Reduction in resolution time'}
                  </p>
                </div>
                <div>
                  <div className="text-4xl font-black text-primary mb-2">92%</div>
                  <p className="text-gray-700 text-sm">
                    {language === 'ar' ? 'امتثال SLA' : 'SLA compliance'}
                  </p>
                </div>
                <div>
                  <div className="text-4xl font-black text-primary mb-2">4.7/5</div>
                  <p className="text-gray-700 text-sm">
                    {language === 'ar' ? 'متوسط درجة CSAT' : 'Average CSAT score'}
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
              {language === 'ar' ? 'هل أنت مستعد لتحويل دعم عملائك؟' : 'Ready to Transform Your Customer Support?'}
            </h2>
            <p className={`text-lg mb-8 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? 'احصل على عرض توضيحي شخصي واكتشف كيف يمكن لمنصتنا تحسين رضا العملاء' : 'Get a personalized demo and discover how our platform can improve customer satisfaction'}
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
                  ? 'تواصل مع خبرائنا لمعرفة المزيد عن منصتنا'
                  : 'Connect with our experts to learn more about our platform'}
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
                                  ? 'أخبرنا عن احتياجات دعم العملاء الخاصة بك...' 
                                  : 'Tell us about your customer support needs...'} 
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

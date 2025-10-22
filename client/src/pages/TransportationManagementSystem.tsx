import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import {
  Truck,
  Users,
  MapPin,
  DollarSign,
  BarChart3,
  Wrench,
  Package,
  Zap,
  Shield,
  Clock,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  Mail,
  Phone,
  Settings,
  Navigation,
  Gauge,
  FileText,
  Calendar,
  Target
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

import dashboard1 from "@assets/Dashboard - 1_1761070730806.jpg";
import aiTripPlanner from "@assets/AI Trip Planner_1761070730805.jpg";
import driverPerformance from "@assets/Driver Performance Report_1761070730807.jpg";
import driversManagement from "@assets/Drivers Management_1761070730807.jpg";
import financeOverview from "@assets/Finance Overview_1761070730808.jpg";
import inventoryManagement from "@assets/Inventory Management_1761070730809.jpg";
import liveFleetTracking from "@assets/Live Fleet Tracking_1761070730809.jpg";
import revenueAnalysis from "@assets/Revenue Analysis Report_1761070730810.jpg";
import revenueVsCost from "@assets/Revenue vs Cost Dashboard_1761070730811.jpg";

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

export default function TransportationManagementSystem() {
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
      title: language === 'ar' ? "إدارة الأسطول" : "Fleet Management",
      description: language === 'ar' 
        ? "تتبع GPS في الوقت الفعلي، وجدولة الصيانة، وتحليلات الوقود، وإدارة الإطارات"
        : "Real-time GPS tracking, maintenance scheduling, fuel analytics, and tire management",
      icon: Truck,
    },
    {
      title: language === 'ar' ? "إدارة السائقين" : "Driver Management",
      description: language === 'ar'
        ? "تتبع مؤشرات الأداء والجدولة وسجلات السلامة وتحليلات الأداء"
        : "KPI tracking, scheduling, safety records, and performance analytics",
      icon: Users,
    },
    {
      title: language === 'ar' ? "التخطيط الذكي للرحلات" : "AI Trip Planning",
      description: language === 'ar'
        ? "تخطيط الرحلات المدعوم بالذكاء الاصطناعي وتحسين المسار وإدارة الإرسال"
        : "AI-powered trip planning, route optimization, and dispatch management",
      icon: Zap,
    },
    {
      title: language === 'ar' ? "الإدارة المالية" : "Financial Management",
      description: language === 'ar'
        ? "تتبع فواتير الشراء وإدارة النفقات وفوترة العملاء وإشراف الحسابات"
        : "Purchase bill tracking, expense management, customer billing, and AR/AP oversight",
      icon: DollarSign,
    },
    {
      title: language === 'ar' ? "الورشة والصيانة" : "Workshop & Maintenance",
      description: language === 'ar'
        ? "جدولة أعمال الصيانة والإبلاغ عن الحوادث وتتبع الإصلاحات"
        : "Maintenance job scheduling, accident reporting, and repair tracking",
      icon: Wrench,
    },
    {
      title: language === 'ar' ? "إدارة المخزون" : "Inventory Management",
      description: language === 'ar'
        ? "تتبع قطع الغيار وسجلات الوقود وتنبيهات إعادة الطلب التلقائية"
        : "Spare parts tracking, fuel logs, and automated reorder alerts",
      icon: Package,
    },
  ];

  const benefits = [
    {
      title: language === 'ar' ? "تتبع في الوقت الفعلي" : "Real-Time Tracking",
      description: language === 'ar'
        ? "تتبع GPS مباشر لجميع المركبات مع تحديثات الموقع"
        : "Live GPS tracking of all vehicles with location updates",
      icon: MapPin,
    },
    {
      title: language === 'ar' ? "تحسين التكلفة" : "Cost Optimization",
      description: language === 'ar'
        ? "تقليل تكاليف الوقود والصيانة من خلال التحليلات الذكية"
        : "Reduce fuel and maintenance costs through smart analytics",
      icon: TrendingUp,
    },
    {
      title: language === 'ar' ? "رؤى مدعومة بالذكاء الاصطناعي" : "AI-Powered Insights",
      description: language === 'ar'
        ? "تخطيط ذكي للرحلات وتوصيات لتعيين السائقين"
        : "Smart trip planning and driver assignment recommendations",
      icon: Target,
    },
    {
      title: language === 'ar' ? "الامتثال والسلامة" : "Compliance & Safety",
      description: language === 'ar'
        ? "تتبع ترخيص السائقين وتسجيل المركبات وسجلات الفحص"
        : "Track driver licenses, vehicle registration, and inspection records",
      icon: Shield,
    },
    {
      title: language === 'ar' ? "التكامل مع SAP" : "SAP Integration",
      description: language === 'ar'
        ? "تكامل سلس مع أنظمة SAP الحالية لديك"
        : "Seamless integration with your existing SAP systems",
      icon: Settings,
    },
    {
      title: language === 'ar' ? "تقارير شاملة" : "Comprehensive Reports",
      description: language === 'ar'
        ? "لوحات معلومات تحليلية مع مؤشرات الأداء في الوقت الفعلي"
        : "Analytics dashboards with real-time KPIs",
      icon: BarChart3,
    },
  ];

  const useCases = [
    {
      title: language === 'ar' ? "شركات المقاولات" : "Contracting Companies",
      description: language === 'ar'
        ? "إدارة أساطيل كبيرة من معدات البناء والمواد التسليم"
        : "Manage large fleets of construction equipment and material delivery",
      icon: Truck,
    },
    {
      title: language === 'ar' ? "شركات اللوجستيات" : "Logistics Companies",
      description: language === 'ar'
        ? "تحسين المسارات وجدولة التسليم لعمليات فعالة"
        : "Optimize routes and delivery scheduling for efficient operations",
      icon: Navigation,
    },
    {
      title: language === 'ar' ? "شركات النقل" : "Transportation Companies",
      description: language === 'ar'
        ? "إدارة أساطيل الركاب والشحن مع تحليلات الربحية"
        : "Manage passenger and freight fleets with profitability analytics",
      icon: Gauge,
    },
    {
      title: language === 'ar' ? "شركات الخدمات الميدانية" : "Field Service Companies",
      description: language === 'ar'
        ? "تنسيق فرق الخدمة مع التتبع وإدارة المواعيد"
        : "Coordinate service teams with tracking and appointment management",
      icon: Calendar,
    },
  ];

  const faqs = [
    {
      question: language === 'ar' 
        ? "كيف يعمل نظام التخطيط المدعوم بالذكاء الاصطناعي؟"
        : "How does the AI-powered trip planning work?",
      answer: language === 'ar'
        ? "يقوم نظامنا بتحليل معايير متعددة بما في ذلك حالة المركبة، والتوفر، والكفاءة، وخبرة السائق، ونوع الحمولة للتوصية بالتخطيط الأمثل للرحلة. يتعلم من الأنماط التاريخية ليقترح مهام أكثر كفاءة وأكثر ربحية."
        : "Our system analyzes multiple parameters including vehicle condition, availability, efficiency, driver experience, and cargo type to recommend optimal trip planning. It learns from historical patterns to suggest the most efficient and profitable assignments.",
    },
    {
      question: language === 'ar'
        ? "هل يمكنني تتبع المركبات في الوقت الفعلي؟"
        : "Can I track vehicles in real-time?",
      answer: language === 'ar'
        ? "نعم، يوفر النظام تتبع GPS مباشر لجميع المركبات. يمكنك رؤية المواقع الحالية، وحالة الرحلة، وتقدم التسليم، ومقاييس الأداء في الوقت الفعلي على الخريطة التفاعلية."
        : "Yes, the system provides live GPS tracking for all vehicles. You can see current locations, trip status, delivery progress, and real-time performance metrics on an interactive map.",
    },
    {
      question: language === 'ar'
        ? "ما أنواع التقارير المتاحة؟"
        : "What types of reports are available?",
      answer: language === 'ar'
        ? "نقدم تقارير شاملة بما في ذلك: تحليل الإيرادات، وتقارير أداء السائقين، واستخدام الأسطول، وتفاصيل التكلفة، وتحليل الربحية، وتقارير الصيانة، واستهلاك الوقود، ومقاييس رضا العملاء. يمكن جدولة جميع التقارير للإنشاء والتوزيع التلقائي."
        : "We offer comprehensive reports including: revenue analysis, driver performance reports, fleet utilization, cost breakdowns, profitability analysis, maintenance reports, fuel consumption, and customer satisfaction metrics. All reports can be scheduled for automatic generation and distribution.",
    },
    {
      question: language === 'ar'
        ? "هل النظام متكامل مع SAP؟"
        : "Does the system integrate with SAP?",
      answer: language === 'ar'
        ? "نعم، تم تصميم النظام للتكامل السلس مع SAP. تتم مزامنة جميع المحاسبة حتى مرحلة الربح الإجمالي (GP) في نظامنا، بينما تذهب النفقات العامة والنفقات غير المباشرة إلى SAP. يضمن هذا دقة البيانات وسير عمل مالي فعال."
        : "Yes, the system is designed for seamless SAP integration. All accounting up to Gross Profit (GP) stage is synced in our system, while overheads and indirect expenses go to SAP. This ensures data accuracy and efficient financial workflows.",
    },
    {
      question: language === 'ar'
        ? "كم من الوقت يستغرق تطبيق النظام؟"
        : "How long does it take to implement the system?",
      answer: language === 'ar'
        ? "يختلف التطبيق حسب حجم الأسطول وتعقيد المتطلبات. عادةً ما يستغرق من 4-8 أسابيع، بما في ذلك تكوين النظام، وتدريب الموظفين، وترحيل البيانات، وتكامل GPS/SAP. نحن نوفر الدعم الكامل طوال العملية."
        : "Implementation varies based on fleet size and complexity. Typically, it takes 4-8 weeks including system configuration, staff training, data migration, and GPS/SAP integration. We provide full support throughout the process.",
    },
    {
      question: language === 'ar'
        ? "هل النظام يدعم اللغة العربية بالكامل؟"
        : "Is the system fully Arabic-supported?",
      answer: language === 'ar'
        ? "نعم، النظام يدعم اللغتين العربية والإنجليزية بالكامل مع تخطيط RTL المناسب للعربية. يمكن للمستخدمين التبديل بين اللغات بسهولة، وجميع التقارير والفواتير متاحة بكلتا اللغتين."
        : "Yes, the system is fully bilingual with complete Arabic and English support and proper RTL layout for Arabic. Users can easily switch between languages, and all reports and invoices are available in both languages.",
    },
  ];

  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "نظام إدارة النقل المتقدم | أكيوريت"
          : "Advanced Transportation Management System | Accurates"}
        description={language === 'ar'
          ? "نظام شامل لإدارة الأسطول والنقل للمقاولين وشركات اللوجستيات في السعودية. تتبع في الوقت الفعلي، وتخطيط مدعوم بالذكاء الاصطناعي، وتكامل SAP."
          : "Comprehensive fleet and transportation management system for contractors and logistics companies in Saudi Arabia. Real-time tracking, AI-powered planning, and SAP integration."}
        keywords={["Transportation Management System", "Fleet Management", "GPS Tracking", "Saudi Arabia", "AI Trip Planning", "Driver Management", "SAP Integration", "Logistics", "Route Optimization", "TMS"]}
        canonicalUrl={`https://accurates.com.sa${language === 'ar' ? '/ar' : ''}/custom-web-apps/transportation-management`}
        enableAutoHreflang={true}
      />

      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6">
                <Zap className="h-5 w-5" />
                <span className="text-sm font-bold">
                  {language === 'ar' ? 'مدعوم بالذكاء الاصطناعي' : 'AI-Powered'}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
                {language === 'ar' 
                  ? 'نظام إدارة النقل المتقدم'
                  : 'Advanced Transportation Management System'}
              </h1>
              <p className="text-lg md:text-xl mb-8 mx-auto max-w-2xl">
                {language === 'ar' 
                  ? 'إدارة شاملة للأسطول للمقاولين وشركات اللوجستيات في السعودية مع تتبع في الوقت الفعلي وتحسين مدعوم بالذكاء الاصطناعي'
                  : 'Comprehensive fleet management for contractors and logistics companies in Saudi Arabia with real-time tracking and AI-powered optimization'}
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
                  {language === 'ar' ? 'لوحة المعلومات الرئيسية' : 'Command Center Dashboard'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'مؤشرات الأداء الرئيسية في الوقت الفعلي ورؤى شاملة لعمليات أسطولك'
                    : 'Real-time KPIs and comprehensive insights into your fleet operations'}
                </p>
              </div>

              <div className="bg-white rounded-lg overflow-hidden shadow-md mb-8">
                <Dialog>
                  <DialogTrigger asChild>
                    <img 
                      src={dashboard1} 
                      alt="Transportation management dashboard showing active vehicles 87, on-time delivery rate 96.5%, monthly revenue SAR 590K, profit margin 33.9%, total fleet 245 vehicles, and driver availability metrics" 
                      className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                    />
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl">
                    <img 
                      src={dashboard1} 
                      alt="Transportation management dashboard showing active vehicles 87, on-time delivery rate 96.5%, monthly revenue SAR 590K, profit margin 33.9%, total fleet 245 vehicles, and driver availability metrics" 
                      className="w-full h-auto"
                    />
                  </DialogContent>
                </Dialog>
                <div className="p-6">
                  <h3 className={`font-black text-xl mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'نظرة عامة على الأداء' : 'Performance Overview'}
                  </h3>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'مراقبة المركبات النشطة ومعدلات التسليم في الوقت المحدد والإيرادات الشهرية وهوامش الربح في الوقت الفعلي'
                      : 'Monitor active vehicles, on-time delivery rates, monthly revenue, and profit margins in real-time'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AI Trip Planner Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'مخطط الرحلات الذكي' : 'AI-Powered Trip Planner'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'جدولة ذكية للكفاءة التشغيلية المثلى مع توصيات مدعومة بالذكاء الاصطناعي'
                    : 'Intelligent scheduling for optimal operational efficiency with AI-powered recommendations'}
                </p>
              </div>

              <div className="bg-white rounded-lg overflow-hidden shadow-md">
                <Dialog>
                  <DialogTrigger asChild>
                    <img 
                      src={aiTripPlanner} 
                      alt="AI trip planner interface with planning parameters including trailer type, destination, cargo type, vehicle status, driver availability, and AI-powered recommendation engine for optimal trip planning" 
                      className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                    />
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl">
                    <img 
                      src={aiTripPlanner} 
                      alt="AI trip planner interface with planning parameters including trailer type, destination, cargo type, vehicle status, driver availability, and AI-powered recommendation engine for optimal trip planning" 
                      className="w-full h-auto"
                    />
                  </DialogContent>
                </Dialog>
                <div className="p-6">
                  <h3 className={`font-black text-xl mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'التخطيط الذكي للرحلات' : 'Smart Trip Planning'}
                  </h3>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'يقوم النظام بتحليل حالة المركبة والتوفر والكفاءة وخبرة السائق ونوع الحمولة للتوصية بخطة الرحلة المثلى'
                      : 'System analyzes vehicle condition, availability, efficiency, driver experience, and cargo type to recommend optimal trip plans'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Live Fleet Tracking Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'تتبع الأسطول المباشر' : 'Live Fleet Tracking'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تتبع GPS في الوقت الفعلي مع عرض خريطة تفاعلية وتفاصيل الرحلة'
                    : 'Real-time GPS tracking with interactive map view and trip details'}
                </p>
              </div>

              <div className="bg-white rounded-lg overflow-hidden shadow-md">
                <Dialog>
                  <DialogTrigger asChild>
                    <img 
                      src={liveFleetTracking} 
                      alt="Live GPS tracking map showing real-time vehicle locations, routes from Riyadh to Jeddah, trip progress 65%, driver information, cargo details, capacity 82%, fuel level 78%, and speed monitoring" 
                      className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                    />
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl">
                    <img 
                      src={liveFleetTracking} 
                      alt="Live GPS tracking map showing real-time vehicle locations, routes from Riyadh to Jeddah, trip progress 65%, driver information, cargo details, capacity 82%, fuel level 78%, and speed monitoring" 
                      className="w-full h-auto"
                    />
                  </DialogContent>
                </Dialog>
                <div className="p-6">
                  <h3 className={`font-black text-xl mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'الخريطة التفاعلية المباشرة' : 'Live Interactive Map'}
                  </h3>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'تتبع جميع المركبات في الوقت الفعلي مع تفاصيل الرحلة ومعلومات السائق ومستويات الوقود والسرعة والتقدم'
                      : 'Track all vehicles in real-time with trip details, driver information, fuel levels, speed, and progress'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Driver Management & Performance Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'إدارة السائقين والأداء' : 'Driver Management & Performance'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'إدارة القوى العاملة من السائقين مع مؤشرات الأداء وتحليلات السلامة'
                    : 'Manage driver workforce with KPIs and safety analytics'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={driversManagement} 
                        alt="Driver management dashboard showing total drivers 6, available 3, on trip 2, off duty 1, with driver cards displaying names, IDs, phone numbers, ratings, trip counts, and real-time status" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={driversManagement} 
                        alt="Driver management dashboard showing total drivers 6, available 3, on trip 2, off duty 1, with driver cards displaying names, IDs, phone numbers, ratings, trip counts, and real-time status" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'إدارة السائقين' : 'Driver Management'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'تتبع حالة السائق والتوفر والتقييمات ومعلومات الاتصال والرحلات المكتملة'
                        : 'Track driver status, availability, ratings, contact information, and completed trips'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={driverPerformance} 
                        alt="Driver performance report showing comprehensive metrics with average on-time rate 93.3%, average rating 4.63, safety score 89.5%, fleet performance radar chart, monthly trip volume trends, and individual driver performance table with trips, on-time percentage, safety scores, ratings, revenue, and efficiency grades" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={driverPerformance} 
                        alt="Driver performance report showing comprehensive metrics with average on-time rate 93.3%, average rating 4.63, safety score 89.5%, fleet performance radar chart, monthly trip volume trends, and individual driver performance table with trips, on-time percentage, safety scores, ratings, revenue, and efficiency grades" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'تقرير الأداء' : 'Performance Report'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'مقاييس شاملة بما في ذلك معدلات التسليم في الوقت المحدد ودرجات السلامة والتقييمات وحجم الرحلات'
                        : 'Comprehensive metrics including on-time rates, safety scores, ratings, and trip volumes'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Financial Management Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'الإدارة المالية الشاملة' : 'Comprehensive Financial Management'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تتبع الإيرادات والتكاليف والربحية مع تكامل SAP'
                    : 'Track revenue, costs, and profitability with SAP integration'}
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md md:col-span-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={financeOverview} 
                        alt="Finance overview showing accounts receivable, accounts payable, gross profit summary, total revenue SAR 0, total costs SAR 45,000, profit margin 0%, aging analysis, SAP sync status, and pending bills tracking" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={financeOverview} 
                        alt="Finance overview showing accounts receivable, accounts payable, gross profit summary, total revenue SAR 0, total costs SAR 45,000, profit margin 0%, aging analysis, SAP sync status, and pending bills tracking" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'نظرة عامة على المالية' : 'Finance Overview'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'الحسابات المستحقة والمدفوعة وملخص الربح الإجمالي مع تكامل SAP'
                        : 'Accounts receivable, payable, and gross profit summary with SAP integration'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={revenueAnalysis} 
                        alt="Revenue analysis report displaying total revenue SAR 1,985,000, total trips 1140, average per trip SAR 1741, active customers 5, monthly revenue trend chart, revenue by customer pie chart showing customer distribution, and revenue by region breakdown" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={revenueAnalysis} 
                        alt="Revenue analysis report displaying total revenue SAR 1,985,000, total trips 1140, average per trip SAR 1741, active customers 5, monthly revenue trend chart, revenue by customer pie chart showing customer distribution, and revenue by region breakdown" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'تحليل الإيرادات' : 'Revenue Analysis'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'توزيع الإيرادات حسب العملاء والمناطق والاتجاهات'
                        : 'Revenue distribution by customers, regions, and trends'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg overflow-hidden shadow-md">
                <Dialog>
                  <DialogTrigger asChild>
                    <img 
                      src={revenueVsCost} 
                      alt="Revenue vs cost dashboard showing revenue SAR 368K, total cost SAR 248K, net profit SAR 120K, profit margin 32.6%, revenue vs cost trend lines, monthly profit trend bar chart, cost breakdown pie chart with fuel 45%, and detailed cost categories breakdown" 
                      className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                    />
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl">
                    <img 
                      src={revenueVsCost} 
                      alt="Revenue vs cost dashboard showing revenue SAR 368K, total cost SAR 248K, net profit SAR 120K, profit margin 32.6%, revenue vs cost trend lines, monthly profit trend bar chart, cost breakdown pie chart with fuel 45%, and detailed cost categories breakdown" 
                      className="w-full h-auto"
                    />
                  </DialogContent>
                </Dialog>
                <div className="p-6">
                  <h3 className={`font-black text-xl mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'لوحة معلومات الإيرادات مقابل التكلفة' : 'Revenue vs Cost Dashboard'}
                  </h3>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'تحليل شامل للربحية مع اتجاهات الإيرادات والتكاليف وتفاصيل فئات التكلفة'
                      : 'Comprehensive profitability analysis with revenue and cost trends and cost category breakdowns'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Inventory Management Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'إدارة المخزون وقطع الغيار' : 'Inventory & Spare Parts Management'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تتبع مخزون قطع الغيار مع تنبيهات المخزون المنخفض والحرج'
                    : 'Track spare parts inventory with low and critical stock alerts'}
                </p>
              </div>

              <div className="bg-white rounded-lg overflow-hidden shadow-md">
                <Dialog>
                  <DialogTrigger asChild>
                    <img 
                      src={inventoryManagement} 
                      alt="Spare parts inventory management showing total parts 8, total stock value SAR 60.7K, low stock items 4, critical stock 2, with detailed parts list including engine oil filters, brake pads, air filters, transmission fluid, tires, and batteries with stock levels, minimum stock, prices, and status indicators" 
                      className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                    />
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl">
                    <img 
                      src={inventoryManagement} 
                      alt="Spare parts inventory management showing total parts 8, total stock value SAR 60.7K, low stock items 4, critical stock 2, with detailed parts list including engine oil filters, brake pads, air filters, transmission fluid, tires, and batteries with stock levels, minimum stock, prices, and status indicators" 
                      className="w-full h-auto"
                    />
                  </DialogContent>
                </Dialog>
                <div className="p-6">
                  <h3 className={`font-black text-xl mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'مخزون قطع الغيار' : 'Spare Parts Stock'}
                  </h3>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'إدارة مخزون قطع الغيار مع تنبيهات تلقائية للمخزون المنخفض والحرج وتتبع قيمة المخزون'
                      : 'Manage spare parts inventory with automatic low and critical stock alerts and inventory value tracking'}
                  </p>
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
                          ? 'عدم وجود رؤية في الوقت الفعلي لعمليات الأسطول'
                          : 'Lack of real-time visibility into fleet operations'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'تخطيط يدوي للمسارات يؤدي إلى عدم الكفاءة'
                          : 'Manual route planning leads to inefficiencies'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'تكاليف وقود وصيانة مرتفعة'
                          : 'High fuel and maintenance costs'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'صعوبة في تتبع أداء السائقين والامتثال'
                          : 'Difficulty tracking driver performance and compliance'}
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
                          ? 'تتبع GPS مباشر مع تحديثات الموقع في الوقت الفعلي'
                          : 'Live GPS tracking with real-time location updates'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'تخطيط رحلات ذكي وتحسين المسارات'
                          : 'AI-powered trip planning and route optimization'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'تحليلات الوقود والصيانة التنبؤية'
                          : 'Fuel analytics and predictive maintenance'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'لوحة معلومات شاملة لمؤشرات الأداء مع تتبع الامتثال'
                          : 'Comprehensive driver KPI dashboard with compliance tracking'}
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
                {language === 'ar' ? 'ميزات رئيسية شاملة' : 'Comprehensive Key Features'}
              </h2>
              <p className={`text-lg text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'كل ما تحتاجه لإدارة عمليات النقل والأسطول في منصة واحدة متكاملة'
                  : 'Everything you need to manage transportation and fleet operations in one integrated platform'}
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

        {/* Use Cases Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className={`max-w-4xl mx-auto text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'حالات الاستخدام' : 'Use Cases'}
              </h2>
              <p className={`text-lg text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'مثالي لمختلف الصناعات والعمليات'
                  : 'Perfect for various industries and operations'}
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
                {language === 'ar' ? 'الفوائد والعائد على الاستثمار' : 'Benefits & ROI'}
              </h2>
              <p className={`text-lg text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'استمتع بمزايا متعددة من نظام إدارة النقل المتقدم'
                  : 'Experience multiple benefits from advanced transportation management'}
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
                {language === 'ar' ? 'العائد على الاستثمار النموذجي' : 'Typical ROI'}
              </h3>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-4xl font-black text-primary mb-2">25%</div>
                  <p className="text-gray-700 text-sm">
                    {language === 'ar' ? 'تقليل تكاليف الوقود' : 'Fuel cost reduction'}
                  </p>
                </div>
                <div>
                  <div className="text-4xl font-black text-primary mb-2">96.5%</div>
                  <p className="text-gray-700 text-sm">
                    {language === 'ar' ? 'التسليم في الوقت المحدد' : 'On-time delivery rate'}
                  </p>
                </div>
                <div>
                  <div className="text-4xl font-black text-primary mb-2">33%</div>
                  <p className="text-gray-700 text-sm">
                    {language === 'ar' ? 'هامش ربح محسّن' : 'Improved profit margin'}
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
                  ? 'احصل على إجابات للأسئلة الشائعة حول نظام إدارة النقل لدينا'
                  : 'Get answers to common questions about our transportation management system'}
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
              {language === 'ar' ? 'هل أنت مستعد لتحويل عمليات النقل الخاصة بك؟' : 'Ready to Transform Your Transportation Operations?'}
            </h2>
            <p className={`text-lg mb-8 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? 'احصل على عرض توضيحي شخصي واكتشف كيف يمكن لنظامنا تحسين كفاءة أسطولك' : 'Get a personalized demo and discover how our system can improve your fleet efficiency'}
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
                  ? 'تواصل مع خبرائنا لمعرفة المزيد عن نظام إدارة النقل لدينا'
                  : 'Connect with our experts to learn more about our transportation management system'}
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
                                  ? 'أخبرنا عن احتياجات النقل والأسطول الخاصة بك...' 
                                  : 'Tell us about your transportation and fleet needs...'} 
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

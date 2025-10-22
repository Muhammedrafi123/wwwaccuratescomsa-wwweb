import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import {
  Activity,
  Map,
  BarChart3,
  DollarSign,
  Package,
  FileText,
  Users,
  Bell,
  Shield,
  Zap,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  Mail,
  Phone,
  MapPin,
  Database,
  Gauge,
  Droplet,
  ThermometerSun,
  Clock,
  Target,
  MessageSquare,
  Settings,
  Globe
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

import dashboard from "@assets/Dashboard_1761073216604.jpg";
import dashboard2 from "@assets/Dashboard - 2_1761073216603.jpg";
import liveMap from "@assets/Live Operations Map_1761073216605.jpg";
import multiRig from "@assets/Multi Rig View_1761073216606.jpg";
import rigDetail from "@assets/Rig Detail Page_1761073216606.jpg";
import analytics from "@assets/Analytics_1761073216603.jpg";
import costAnalysis from "@assets/Cost Analysis_1761073216603.jpg";
import inventory from "@assets/Inventory Mangement_1761073216605.jpg";
import dataEntry from "@assets/Data Entry_1761073216604.jpg";
import fileManager from "@assets/File Manager_1761073216605.jpg";
import userManagement from "@assets/User Management_1761073216606.jpg";

const getDemoRequestSchema = (language: string) => z.object({
  name: z.string().min(2, { 
    message: language === 'ar' ? "الاسم يجب أن يكون على الأقل حرفين." : "Name must be at least 2 characters." 
  }),
  email: z.string().email({ 
    message: language === 'ar' ? "يرجى إدخال عنوان بريد إلكتروني صحيح." : "Please enter a valid email address." 
  }),
  phone: z.string().min(7, { 
    message: language === 'ar' ? "يرجى إدخال رقم هاتف صحيح." : "Please enter a valid phone number." 
  }),
});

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

type DemoRequestValues = z.infer<ReturnType<typeof getDemoRequestSchema>>;
type ContactFormValues = z.infer<ReturnType<typeof getContactFormSchema>>;

export default function RigManagementSystem() {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDemoDialogOpen, setIsDemoDialogOpen] = useState(false);

  const demoRequestSchema = getDemoRequestSchema(language);
  const contactFormSchema = getContactFormSchema(language);

  const demoForm = useForm<DemoRequestValues>({
    resolver: zodResolver(demoRequestSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    },
  });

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

  async function onDemoSubmit(data: DemoRequestValues) {
    setIsSubmitting(true);
    try {
      await apiRequest("POST", "/api/contact", {
        ...data,
        message: language === 'ar' 
          ? 'طلب عرض توضيحي لنظام إدارة منصات الحفر'
          : 'Request demo for Rig Management System'
      });
      toast({
        title: language === 'ar' ? "تم إرسال الطلب بنجاح!" : "Request sent successfully!",
        description: language === 'ar' ? "سنتواصل معك قريباً لجدولة العرض التوضيحي." : "We'll contact you soon to schedule your demo.",
        variant: "default",
      });
      demoForm.reset();
      setIsDemoDialogOpen(false);
    } catch (error) {
      toast({
        title: language === 'ar' ? "خطأ في إرسال الطلب" : "Error sending request",
        description: language === 'ar' ? "يرجى المحاولة مرة أخرى لاحقاً." : "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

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
      title: language === 'ar' ? "مراقبة العمليات في الوقت الفعلي" : "Real-Time Operations Monitoring",
      description: language === 'ar' 
        ? "تتبع مباشر لـ 12 منصة حفر عبر حقول النفط السعودية الكبرى"
        : "Live tracking of 12 drilling rigs across major Saudi oil fields",
      icon: Activity,
    },
    {
      title: language === 'ar' ? "خريطة تفاعلية" : "Interactive Map View",
      description: language === 'ar'
        ? "تصور جغرافي لجميع المنصات مع مؤشرات الحالة الحية"
        : "Geographical visualization of all rigs with live status indicators",
      icon: Map,
    },
    {
      title: language === 'ar' ? "مراقبة خصائص الطين" : "Mud Properties Monitoring",
      description: language === 'ar'
        ? "تتبع الكثافة واللزوجة ودرجة الحموضة وقوة الجل في الوقت الفعلي"
        : "Real-time tracking of density, viscosity, pH, and gel strength",
      icon: Droplet,
    },
    {
      title: language === 'ar' ? "إدارة المخزون" : "Inventory Management",
      description: language === 'ar'
        ? "تتبع 15 نوعاً من مواد الحفر مع تنبيهات المخزون المنخفض"
        : "Track 15 types of drilling materials with low stock alerts",
      icon: Package,
    },
    {
      title: language === 'ar' ? "تحليل التكاليف" : "Cost Analysis",
      description: language === 'ar'
        ? "تتبع الميزانية وتحسين التكاليف بالريال السعودي"
        : "Budget tracking and cost optimization in Saudi Riyals",
      icon: DollarSign,
    },
    {
      title: language === 'ar' ? "التحليلات المتقدمة" : "Advanced Analytics",
      description: language === 'ar'
        ? "أكثر من 30 نوعاً من التقارير مع رؤى تنبؤية واتجاهات"
        : "30+ report types with predictive insights and trends",
      icon: BarChart3,
    },
    {
      title: language === 'ar' ? "إدخال البيانات المنظم" : "Structured Data Entry",
      description: language === 'ar'
        ? "نماذج تقارير الحفر اليومية (DDR) بمعيار IADC"
        : "IADC standard Daily Drilling Report (DDR) forms",
      icon: FileText,
    },
    {
      title: language === 'ar' ? "إدارة المستخدمين" : "User Management",
      description: language === 'ar'
        ? "التحكم في الوصول بناءً على الأدوار مع سجلات التدقيق"
        : "Role-based access control with audit logs",
      icon: Users,
    },
    {
      title: language === 'ar' ? "التنبيهات والإخطارات" : "Alerts & Notifications",
      description: language === 'ar'
        ? "تنبيهات فورية للمعايير الحرجة والشذوذ"
        : "Instant alerts for critical parameters and anomalies",
      icon: Bell,
    },
    {
      title: language === 'ar' ? "إدارة الملفات" : "File Management",
      description: language === 'ar'
        ? "تحميل وتنظيم ومشاركة مستندات الحفر"
        : "Upload, organize, and share drilling documents",
      icon: Database,
    },
    {
      title: language === 'ar' ? "التعاون الجماعي" : "Team Collaboration",
      description: language === 'ar'
        ? "محادثة جماعية مع مكالمات صوتية/فيديو ومشاركة الشاشة"
        : "Team chat with voice/video calls and screen sharing",
      icon: MessageSquare,
    },
    {
      title: language === 'ar' ? "الأمان والامتثال" : "Security & Compliance",
      description: language === 'ar'
        ? "متوافق مع اللوائح السعودية مع سجلات التدقيق"
        : "Saudi regulation compliant with audit trails",
      icon: Shield,
    },
  ];

  const benefits = [
    {
      title: language === 'ar' ? "رؤية في الوقت الفعلي" : "Real-Time Visibility",
      description: language === 'ar'
        ? "مراقبة جميع المنصات من لوحة معلومات مركزية"
        : "Monitor all rigs from a centralized dashboard",
      icon: Activity,
    },
    {
      title: language === 'ar' ? "كفاءة محسنة" : "Improved Efficiency",
      description: language === 'ar'
        ? "الأتمتة تقلل من العمل اليدوي والأخطاء"
        : "Automation reduces manual work and errors",
      icon: Zap,
    },
    {
      title: language === 'ar' ? "قرارات مستندة إلى البيانات" : "Data-Driven Decisions",
      description: language === 'ar'
        ? "التحليلات والتنبؤات توجه العمليات"
        : "Analytics and predictions guide operations",
      icon: BarChart3,
    },
    {
      title: language === 'ar' ? "تحكم أفضل في التكاليف" : "Better Cost Control",
      description: language === 'ar'
        ? "تتبع الإنفاق وتحسين الميزانيات"
        : "Track spending and optimize budgets",
      icon: Target,
    },
    {
      title: language === 'ar' ? "سلامة محسنة" : "Enhanced Safety",
      description: language === 'ar'
        ? "التنبيهات الفورية تمنع الحوادث"
        : "Instant alerts prevent incidents",
      icon: Shield,
    },
    {
      title: language === 'ar' ? "التعاون السلس" : "Seamless Collaboration",
      description: language === 'ar'
        ? "الفرق تبقى متزامنة عبر المواقع"
        : "Teams stay synchronized across locations",
      icon: Users,
    },
  ];

  const useCases = [
    {
      title: language === 'ar' ? "شركات النفط الوطنية" : "National Oil Companies",
      description: language === 'ar'
        ? "إدارة عمليات الحفر على مستوى المؤسسة"
        : "Manage enterprise-level drilling operations",
      icon: Globe,
    },
    {
      title: language === 'ar' ? "مقاولو الحفر" : "Drilling Contractors",
      description: language === 'ar'
        ? "تحسين أداء المنصات المتعددة"
        : "Optimize multi-rig performance",
      icon: Settings,
    },
    {
      title: language === 'ar' ? "شركات خدمات الحفر" : "Drilling Service Companies",
      description: language === 'ar'
        ? "تتبع المواد والأداء"
        : "Track materials and performance",
      icon: Package,
    },
    {
      title: language === 'ar' ? "مهندسو الطين" : "Mud Engineers",
      description: language === 'ar'
        ? "مراقبة خصائص الطين وإعداد التقارير"
        : "Monitor mud properties and reporting",
      icon: Gauge,
    },
  ];

  const faqs = [
    {
      question: language === 'ar' 
        ? "كيف يختلف هذا النظام عن برامج الحفر التقليدية؟"
        : "How is this different from traditional drilling software?",
      answer: language === 'ar'
        ? "نظامنا هو بديل حديث لبرامج الإرث مثل MudPro، مصمم خصيصاً للسوق السعودي. يتميز بواجهة مستخدم حديثة، ومراقبة في الوقت الفعلي لمنصات متعددة، وتحليلات متقدمة، ودعم كامل للغة العربية مع RTL. على عكس البرامج القديمة، فهو قائم على السحابة، ومتاح من الأجهزة المحمولة، ويوفر تعاوناً في الوقت الفعلي عبر الفرق."
        : "Our system is a modern replacement for legacy software like MudPro, specifically designed for the Saudi market. It features a modern UI, real-time multi-rig monitoring, advanced analytics, and full Arabic language support with RTL. Unlike older software, it's cloud-based, mobile-accessible, and provides real-time collaboration across teams.",
    },
    {
      question: language === 'ar'
        ? "كم عدد المنصات التي يمكن للنظام التعامل معها؟"
        : "How many rigs can the system handle?",
      answer: language === 'ar'
        ? "النظام مصمم للتوسع ويمكنه التعامل مع عدد غير محدود من المنصات. يدير التطبيق الحالي 12 منصة في وقت واحد عبر حقول نفطية متعددة، ولكن يمكن توسيعه بسهولة مع نمو عملياتك. كل منصة تحصل على لوحة معلومات خاصة بها مع المراقبة في الوقت الفعلي."
        : "The system is designed to scale and can handle unlimited rigs. The current deployment manages 12 rigs simultaneously across multiple oil fields, but can easily expand as your operations grow. Each rig gets its own dedicated dashboard with real-time monitoring.",
    },
    {
      question: language === 'ar'
        ? "ما هي خصائص الطين التي يتتبعها النظام؟"
        : "What mud properties does the system track?",
      answer: language === 'ar'
        ? "يتتبع النظام جميع خصائص الطين الحرجة بما في ذلك: الكثافة (ppg)، واللزوجة (sec/qt)، ومستوى pH، وقوة الجل (lbf/100ft²)، ودرجة الحرارة (°F)، وضغط القاع المكافئ (ECD). كل خاصية لها نطاقات مستهدفة مع مؤشرات ملونة (OK/Warning/Critical) وتنبيهات تلقائية عند تجاوز العتبات."
        : "The system tracks all critical mud properties including: Density (ppg), Viscosity (sec/qt), pH Level, Gel Strength (lbf/100ft²), Temperature (°F), and Equivalent Circulating Density (ECD). Each property has target ranges with color-coded indicators (OK/Warning/Critical) and automatic alerts when thresholds are exceeded.",
    },
    {
      question: language === 'ar'
        ? "هل يمكن الوصول إلى النظام من الميدان؟"
        : "Can the system be accessed from the field?",
      answer: language === 'ar'
        ? "نعم، النظام قائم على السحابة ويمكن الوصول إليه من أي جهاز متصل بالإنترنت - سطح المكتب والكمبيوتر اللوحي والهاتف المحمول. واجهة المستخدم سريعة الاستجابة ومحسنة للأجهزة اللمسية، مما يجعلها مثالية للاستخدام الميداني. يعمل موظفو الميدان على إدخال تقارير الحفر اليومية (DDR) مباشرة من المنصة، ويمكن للمديرين مراقبة جميع العمليات عن بُعد."
        : "Yes, the system is cloud-based and accessible from any internet-connected device - desktop, tablet, or mobile. The UI is responsive and optimized for touch devices, making it perfect for field use. Field personnel can enter Daily Drilling Reports (DDR) directly from the rig, and managers can monitor all operations remotely.",
    },
    {
      question: language === 'ar'
        ? "ما أنواع التقارير التي يمكن إنشاؤها؟"
        : "What types of reports can be generated?",
      answer: language === 'ar'
        ? "يدعم النظام أكثر من 30 نوعاً من التقارير عبر فئات متعددة: التقارير التشغيلية (تقارير الحفر اليومية، وسجلات الطين، وتقارير الأداء)، والتقارير المالية (تحليل التكاليف، وتتبع الميزانية، وتحليل التباين)، وتقارير السلامة (الحوادث، والتفتيش، والامتثال)، والتقارير الفنية (تحليل اتجاهات خصائص الطين، والاستهلاك، والمخزون). جميع التقارير يمكن تصديرها بصيغة PDF أو Excel."
        : "The system supports 30+ report types across multiple categories: Operational reports (Daily Drilling Reports, Mud Logs, Performance Reports), Financial reports (Cost Analysis, Budget Tracking, Variance Analysis), Safety reports (Incidents, Inspections, Compliance), and Technical reports (Mud Properties Trends, Consumption Analysis, Inventory). All reports can be exported to PDF or Excel.",
    },
    {
      question: language === 'ar'
        ? "كيف يعمل نظام التنبيهات؟"
        : "How does the alert system work?",
      answer: language === 'ar'
        ? "النظام لديه محرك تنبيهات ذكي يراقب جميع المعايير الحرجة في الوقت الفعلي. عندما تتجاوز القيمة نطاقها المستهدف، يتم إنشاء تنبيه تلقائياً وإخطار أعضاء الفريق ذوي الصلة عبر لوحة المعلومات والبريد الإلكتروني والرسائل القصيرة. يمكن تكوين التنبيهات لمنصات أو معايير أو مستخدمين محددين. يتم عرض التنبيهات الحرجة بشكل بارز على الخريطة الحية وفي نظرة عامة متعددة المنصات."
        : "The system has an intelligent alert engine that monitors all critical parameters in real-time. When a value exceeds its target range, an alert is automatically generated and relevant team members are notified via dashboard, email, and SMS. Alerts can be configured for specific rigs, parameters, or users. Critical alerts are prominently displayed on the live map and in the multi-rig overview.",
    },
  ];

  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "نظام إدارة منصات الحفر | أكيوريت"
          : "Rig Management System | Accurates"}
        description={language === 'ar'
          ? "نظام شامل لإدارة طين الحفر للمنصات المتعددة في المملكة العربية السعودية. مراقبة في الوقت الفعلي، تحليلات، إدارة المخزون، ودعم كامل للغة العربية."
          : "Comprehensive drilling mud management system for multi-rig operations in Saudi Arabia. Real-time monitoring, analytics, inventory management, and full Arabic support."}
        keywords={["Drilling Mud Management", "Rig Management", "Oil Field Operations", "Saudi Arabia", "MudPro Alternative", "Real-time Monitoring", "Multi-Rig Operations", "IADC Reports", "Drilling Analytics"]}
        canonicalUrl={`https://accurates.com.sa${language === 'ar' ? '/ar' : ''}/custom-web-apps/rig-management-system`}
        enableAutoHreflang={true}
      />

      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6">
                <Activity className="h-5 w-5" />
                <span className="text-sm font-bold">
                  {language === 'ar' ? 'إدارة منصات من الجيل التالي' : 'Next-Generation Rig Management'}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
                {language === 'ar' 
                  ? 'إدارة عمليات الحفر بثقة'
                  : 'Manage Drilling Operations with Confidence'}
              </h1>
              <p className="text-lg md:text-xl mb-8 mx-auto max-w-2xl">
                {language === 'ar' 
                  ? 'نظام شامل لإدارة طين الحفر لعمليات المنصات المتعددة في السعودية مع مراقبة في الوقت الفعلي وتحليلات متقدمة ودعم كامل للغة العربية'
                  : 'Comprehensive drilling mud management system for multi-rig operations in Saudi Arabia with real-time monitoring, advanced analytics, and full Arabic support'}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Dialog open={isDemoDialogOpen} onOpenChange={setIsDemoDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="lg" className="rounded-full bg-white text-primary hover:bg-gray-100" data-testid="button-hero-request-demo">
                      {language === 'ar' ? 'طلب عرض توضيحي' : 'Request Demo'}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <div className="p-4">
                      <h3 className={`text-2xl font-black text-[#000000] mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'طلب عرض توضيحي' : 'Request a Demo'}
                      </h3>
                      <p className={`text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' 
                          ? 'املأ النموذج أدناه وسنتواصل معك قريباً'
                          : 'Fill out the form below and we\'ll contact you soon'}
                      </p>
                      <Form {...demoForm}>
                        <form onSubmit={demoForm.handleSubmit(onDemoSubmit)} className="space-y-4">
                          <FormField
                            control={demoForm.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>{language === 'ar' ? 'الاسم' : 'Name'}</FormLabel>
                                <FormControl>
                                  <Input 
                                    placeholder={language === 'ar' ? 'اسمك الكامل' : 'Your full name'} 
                                    {...field} 
                                    data-testid="input-demo-name" 
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={demoForm.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>{language === 'ar' ? 'البريد الإلكتروني' : 'Email'}</FormLabel>
                                <FormControl>
                                  <Input 
                                    placeholder={language === 'ar' ? 'بريدك.الإلكتروني@مثال.com' : 'your.email@example.com'} 
                                    {...field} 
                                    data-testid="input-demo-email" 
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={demoForm.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>{language === 'ar' ? 'رقم الجوال' : 'Mobile Number'}</FormLabel>
                                <FormControl>
                                  <Input 
                                    placeholder={language === 'ar' ? 'رقم جوالك' : 'Your mobile number'} 
                                    {...field} 
                                    data-testid="input-demo-phone" 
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
                            data-testid="button-submit-demo"
                          >
                            {isSubmitting 
                              ? (language === 'ar' ? 'جارٍ الإرسال...' : 'Submitting...') 
                              : (language === 'ar' ? 'إرسال الطلب' : 'Submit Request')}
                          </Button>
                        </form>
                      </Form>
                    </div>
                  </DialogContent>
                </Dialog>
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
                  {language === 'ar' ? 'لوحة معلومات شاملة في الوقت الفعلي' : 'Comprehensive Real-Time Dashboard'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'راقب جميع عمليات الحفر من لوحة معلومات واحدة قوية'
                    : 'Monitor all drilling operations from a single powerful dashboard'}
                </p>
              </div>

              <div className="bg-white rounded-lg overflow-hidden shadow-md mb-8">
                <Dialog>
                  <DialogTrigger asChild>
                    <img 
                      src={dashboard} 
                      alt="Live drilling operations dashboard showing Welcome back Ahmed, real-time monitoring with Active Rigs 24/24 (up 12.5%), Efficiency 96.8%, Uptime 99.2%, Total Mud Volume 18,450 bbl (up 8.2%), Daily Cost 127,850 SAR (down 3.4%), Anomalies 3 (down 25%), Mud Density Trend chart with 2 anomalies and 7-day forecast showing data from Oct 8 to Oct 28, Weekly Cost Trend showing 8 weeks history and 7 weeks forecast with costs ranging from 0K to 150K SAR" 
                      className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                    />
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl">
                    <img 
                      src={dashboard} 
                      alt="Live drilling operations dashboard showing Welcome back Ahmed, real-time monitoring with Active Rigs 24/24 (up 12.5%), Efficiency 96.8%, Uptime 99.2%, Total Mud Volume 18,450 bbl (up 8.2%), Daily Cost 127,850 SAR (down 3.4%), Anomalies 3 (down 25%), Mud Density Trend chart with 2 anomalies and 7-day forecast showing data from Oct 8 to Oct 28, Weekly Cost Trend showing 8 weeks history and 7 weeks forecast with costs ranging from 0K to 150K SAR" 
                      className="w-full h-auto"
                    />
                  </DialogContent>
                </Dialog>
                <div className="p-6">
                  <h3 className={`font-black text-xl mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'مؤشرات الأداء الرئيسية الحية' : 'Live Performance Indicators'}
                  </h3>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'المنصات النشطة، والكفاءة، ووقت التشغيل، واتجاهات كثافة الطين، والتنبؤات'
                      : 'Active rigs, efficiency, uptime, mud density trends, and forecasts'}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg overflow-hidden shadow-md">
                <Dialog>
                  <DialogTrigger asChild>
                    <img 
                      src={dashboard2} 
                      alt="Multi-rig density comparison chart showing cross-well performance analysis with Rig A (9.9, up 7.76%), Rig B (10.1, down 2.83%), Rig C (10, down 2.15%) performance from Jan 1 to Jan 7, Recent Reports showing latest drilling mud reports with Date, Rig, Type, Status, Actions columns displaying Rig A Daily Completed 2025-01-07, Rig B Daily Completed 2025-01-07, Recent Alerts showing Rig D Critical mud density exceeds maximum limit (11.2 ppg) 1 min ago, Rig B Warning viscosity out of optimal range 32 sec/qt 5 mins ago" 
                      className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                    />
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl">
                    <img 
                      src={dashboard2} 
                      alt="Multi-rig density comparison chart showing cross-well performance analysis with Rig A (9.9, up 7.76%), Rig B (10.1, down 2.83%), Rig C (10, down 2.15%) performance from Jan 1 to Jan 7, Recent Reports showing latest drilling mud reports with Date, Rig, Type, Status, Actions columns displaying Rig A Daily Completed 2025-01-07, Rig B Daily Completed 2025-01-07, Recent Alerts showing Rig D Critical mud density exceeds maximum limit (11.2 ppg) 1 min ago, Rig B Warning viscosity out of optimal range 32 sec/qt 5 mins ago" 
                      className="w-full h-auto"
                    />
                  </DialogContent>
                </Dialog>
                <div className="p-6">
                  <h3 className={`font-black text-xl mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'المقارنة والتنبيهات' : 'Comparison & Alerts'}
                  </h3>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'مقارنة أداء المنصات المتعددة والتقارير الأخيرة والتنبيهات الحرجة'
                      : 'Multi-rig performance comparison, recent reports, and critical alerts'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Live Operations Map Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'خريطة العمليات الحية' : 'Live Operations Map'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تصور جغرافي لعمليات الحفر في الوقت الفعلي عبر المملكة العربية السعودية'
                    : 'Geographical visualization of real-time drilling operations across Saudi Arabia'}
                </p>
              </div>

              <div className="bg-white rounded-lg overflow-hidden shadow-md">
                <Dialog>
                  <DialogTrigger asChild>
                    <img 
                      src={liveMap} 
                      alt="Live Operations Map showing real-time drilling operations across Saudi Arabia with Total Rigs 12, Operational 8 (green markers), Warning 2 (yellow markers), Critical 2 (red markers), interactive Saudi Arabia map with rig location markers labeled A through L distributed across major oil fields, status legend showing Operational (green), Warning (yellow), Critical (red), All Locations section showing Rig A (Ghawar Field - OK), Rig B (Safaniya Field - OK), Rig C (Shaybah Field - Critical), Live Updates toggle, Rig Details panel with Click on a rig marker to view details message" 
                      className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                    />
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl">
                    <img 
                      src={liveMap} 
                      alt="Live Operations Map showing real-time drilling operations across Saudi Arabia with Total Rigs 12, Operational 8 (green markers), Warning 2 (yellow markers), Critical 2 (red markers), interactive Saudi Arabia map with rig location markers labeled A through L distributed across major oil fields, status legend showing Operational (green), Warning (yellow), Critical (red), All Locations section showing Rig A (Ghawar Field - OK), Rig B (Safaniya Field - OK), Rig C (Shaybah Field - Critical), Live Updates toggle, Rig Details panel with Click on a rig marker to view details message" 
                      className="w-full h-auto"
                    />
                  </DialogContent>
                </Dialog>
                <div className="p-6">
                  <h3 className={`font-black text-xl mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'مراقبة جغرافية' : 'Geographical Monitoring'}
                  </h3>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'عرض جميع 12 منصة على خريطة تفاعلية مع مؤشرات الحالة الحية (تشغيلية، تحذير، حرجة)'
                      : 'View all 12 rigs on an interactive map with live status indicators (Operational, Warning, Critical)'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Multi-Rig & Detail View Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'نظرة عامة ومراقبة مفصلة' : 'Overview & Detailed Monitoring'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'مراقبة جميع المنصات من نظرة عامة أو التعمق في منصة فردية للحصول على تفاصيل دقيقة'
                    : 'Monitor all rigs from overview or drill down to individual rig for granular details'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={multiRig} 
                        alt="Multi-Rig Overview dashboard showing monitor all rigs from centralized dashboard with search by name or location, filters for All Statuses, All Locations, All Depths, Compare Rigs button, Add New Rig button, grid view of 12 rigs: Rig A (2 mins ago, Mud Density 9.5 ppg, OK status), Rig B (5 mins ago, 10.1 ppg, Warning), Rig C (8 mins ago, 8.9 ppg, OK), Rig D (1 min ago, 11.2 ppg, Critical), Rig E (4 mins ago, 9.3 ppg, OK), Rig F (6 mins ago, 9.8 ppg, OK), Rig G (3 mins ago, 9.2 ppg, OK), Rig H (10 mins ago, 10.5 ppg, Warning), Rig I (8 mins ago, 9.7 ppg, OK), Rig J (partial view), Rig K (partial view), Rig L (partial view), each with favorite star icon" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={multiRig} 
                        alt="Multi-Rig Overview dashboard showing monitor all rigs from centralized dashboard with search by name or location, filters for All Statuses, All Locations, All Depths, Compare Rigs button, Add New Rig button, grid view of 12 rigs: Rig A (2 mins ago, Mud Density 9.5 ppg, OK status), Rig B (5 mins ago, 10.1 ppg, Warning), Rig C (8 mins ago, 8.9 ppg, OK), Rig D (1 min ago, 11.2 ppg, Critical), Rig E (4 mins ago, 9.3 ppg, OK), Rig F (6 mins ago, 9.8 ppg, OK), Rig G (3 mins ago, 9.2 ppg, OK), Rig H (10 mins ago, 10.5 ppg, Warning), Rig I (8 mins ago, 9.7 ppg, OK), Rig J (partial view), Rig K (partial view), Rig L (partial view), each with favorite star icon" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'نظرة عامة على جميع المنصات' : 'All Rigs Overview'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'عرض شبكي لجميع المنصات مع البحث والتصفية ومقارنة الأداء'
                        : 'Grid view of all rigs with search, filtering, and performance comparison'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={rigDetail} 
                        alt="Rig A detail page showing real-time monitoring and control with Status Operational (green), Depth 8,450 ft, Wells 2 Active, Last Update 2 minutes ago Live, Mud Properties, Inventory, Trends, Hydraulics tabs, detailed mud properties including Density (Target 9.2-10.0, 9.5 ppg, OK status with progress bar), Viscosity (Target 32-50, 45 sec/qt, OK), pH Level (Target 9.0-10.0, 9.8, Warning), Gel Strength (10s) (Target 8-12, 8 lbf/100ft², OK), Gel Strength (10m) (Target 15-18, 15 lbf/100ft², OK), Temperature (Target 120-150, 140°F, OK), Update Properties button, Export Report button" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={rigDetail} 
                        alt="Rig A detail page showing real-time monitoring and control with Status Operational (green), Depth 8,450 ft, Wells 2 Active, Last Update 2 minutes ago Live, Mud Properties, Inventory, Trends, Hydraulics tabs, detailed mud properties including Density (Target 9.2-10.0, 9.5 ppg, OK status with progress bar), Viscosity (Target 32-50, 45 sec/qt, OK), pH Level (Target 9.0-10.0, 9.8, Warning), Gel Strength (10s) (Target 8-12, 8 lbf/100ft², OK), Gel Strength (10m) (Target 15-18, 15 lbf/100ft², OK), Temperature (Target 120-150, 140°F, OK), Update Properties button, Export Report button" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'مراقبة مفصلة للمنصة' : 'Detailed Rig Monitoring'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'خصائص الطين في الوقت الفعلي مع نطاقات مستهدفة ومؤشرات ملونة'
                        : 'Real-time mud properties with target ranges and color-coded indicators'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Analytics & Cost Analysis Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'التحليلات والرؤى المالية' : 'Analytics & Financial Insights'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'رؤى متقدمة مع التنبؤات وتحليل التكاليف الشامل'
                    : 'Advanced insights with forecasting and comprehensive cost analysis'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={analytics} 
                        alt="Analytics dashboard showing advanced insights and data visualization with Avg Efficiency 87.3% (overall operational efficiency), Total Operations 1,245 (completed this month), Volume Processed 234K bbl (total mud volume), Trends, Performance, Materials tabs, Mud Density Trend chart showing 14 days history plus 7 days forecast with 2 anomalies and 7-Day Forecast badge, data points from Oct 8 to Oct 28 ranging from 8 to 12 ppg with anomaly spike around Oct 16, Weekly Cost Trend showing 8 weeks history plus 7 weeks forecast with 7-Week Forecast badge, costs from Aug 31 to Dec 7 ranging from 0K to 150K SAR" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={analytics} 
                        alt="Analytics dashboard showing advanced insights and data visualization with Avg Efficiency 87.3% (overall operational efficiency), Total Operations 1,245 (completed this month), Volume Processed 234K bbl (total mud volume), Trends, Performance, Materials tabs, Mud Density Trend chart showing 14 days history plus 7 days forecast with 2 anomalies and 7-Day Forecast badge, data points from Oct 8 to Oct 28 ranging from 8 to 12 ppg with anomaly spike around Oct 16, Weekly Cost Trend showing 8 weeks history plus 7 weeks forecast with 7-Week Forecast badge, costs from Aug 31 to Dec 7 ranging from 0K to 150K SAR" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'رؤى متقدمة' : 'Advanced Analytics'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'اتجاهات كثافة الطين واتجاهات التكلفة الأسبوعية مع التنبؤات والكشف عن الشذوذ'
                        : 'Mud density trends and weekly cost trends with forecasting and anomaly detection'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={costAnalysis} 
                        alt="Cost Analysis page showing track and analyze operational costs with Total Monthly Cost 12M SAR (down 8.3% vs last period), Cost per Foot 478 SAR (up 2.1%), Budget Remaining 6.8M SAR, Overview, Materials, Completion tabs, Material Usage donut chart showing distribution by type with Barite (purple), Bentonite (blue), Polymers (green), Caustic Soda (orange), Salt (NaCl) (pink), Others (dark purple), Weekly Cost Trend from Aug 31 to Dec 7 with 7-Week Forecast showing costs 0K-150K SAR, Cost Breakdown showing Materials 4588K SAR (37.5%), Labor 3675K SAR (30.1%), Equipment 2438K SAR (20.3%), Logistics 1388K SAR (11.4%)" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={costAnalysis} 
                        alt="Cost Analysis page showing track and analyze operational costs with Total Monthly Cost 12M SAR (down 8.3% vs last period), Cost per Foot 478 SAR (up 2.1%), Budget Remaining 6.8M SAR, Overview, Materials, Completion tabs, Material Usage donut chart showing distribution by type with Barite (purple), Bentonite (blue), Polymers (green), Caustic Soda (orange), Salt (NaCl) (pink), Others (dark purple), Weekly Cost Trend from Aug 31 to Dec 7 with 7-Week Forecast showing costs 0K-150K SAR, Cost Breakdown showing Materials 4588K SAR (37.5%), Labor 3675K SAR (30.1%), Equipment 2438K SAR (20.3%), Logistics 1388K SAR (11.4%)" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'تحليل التكاليف' : 'Cost Analysis'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'التكلفة الشهرية الإجمالية، واستخدام المواد، وتفصيل التكاليف بالريال السعودي'
                        : 'Total monthly cost, material usage, and cost breakdown in Saudi Riyals'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Inventory & Data Entry Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'إدارة المخزون وإدخال البيانات' : 'Inventory Management & Data Entry'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تتبع المواد وإدخال بيانات منظم مع التحقق من الصحة'
                    : 'Material tracking and structured data entry with validation'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={inventory} 
                        alt="Inventory Management showing track and manage drilling mud materials with Cost Analysis & Consumption section displaying Total Inventory Value 586,905 SAR (current stock value), Monthly Consumption 245,800 SAR (down 12.25% vs last month), Daily Average Cost 8,195 SAR (per rig average), Reorder Alerts 5 items need attention, Top 3 Cost Drivers: 1 Diesel Oil 175,750 SAR, 2 Glycol 76,425 SAR, 3 Xanthan Gum 59,280 SAR, material cards showing Total Items 15, Low Stock 2 (red alert), Warnings 3 (yellow alert), Healthy 10 (green check), search materials by name or category, All Categories dropdown, Name sort, grid view of materials: Barite (Weighting, 450 in stock, stock level bar near minimum 200, Unit Price $125, Total Value $56,250), Bentonite (Viscosifier, 180 in stock, Warning badge, minimum 150, $85, $15,300), Calcium Carbonate (Weighting, 380 in stock, OK badge, minimum 200, $95, $36,100), Caustic Soda (Warning), Diesel Oil (OK), Emulsifier (OK)" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={inventory} 
                        alt="Inventory Management showing track and manage drilling mud materials with Cost Analysis & Consumption section displaying Total Inventory Value 586,905 SAR (current stock value), Monthly Consumption 245,800 SAR (down 12.25% vs last month), Daily Average Cost 8,195 SAR (per rig average), Reorder Alerts 5 items need attention, Top 3 Cost Drivers: 1 Diesel Oil 175,750 SAR, 2 Glycol 76,425 SAR, 3 Xanthan Gum 59,280 SAR, material cards showing Total Items 15, Low Stock 2 (red alert), Warnings 3 (yellow alert), Healthy 10 (green check), search materials by name or category, All Categories dropdown, Name sort, grid view of materials: Barite (Weighting, 450 in stock, stock level bar near minimum 200, Unit Price $125, Total Value $56,250), Bentonite (Viscosifier, 180 in stock, Warning badge, minimum 150, $85, $15,300), Calcium Carbonate (Weighting, 380 in stock, OK badge, minimum 200, $95, $36,100), Caustic Soda (Warning), Diesel Oil (OK), Emulsifier (OK)" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'إدارة المخزون' : 'Inventory Management'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? '15 نوعاً من المواد مع مؤشرات المخزون، وتنبيهات إعادة الطلب، وتحليل التكاليف'
                        : '15 material types with stock indicators, reorder alerts, and cost analysis'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={dataEntry} 
                        alt="Daily Drilling Report (DDR) form showing IADC Standard Format with Step 1 of 5 progress bar, wizard steps showing Well Information (selected, purple), Mud Properties, Operations & Depths, Volumes & Materials, Comments & Review, Well & Rig Information section with fields for Rig Number (Select rig dropdown), Well Name (e.g., Well-A-045), Field (e.g., Ghawar Field), Operator (Saudi Aramco), Report Date (21-10-2025 calendar picker), Report Time 24hr (06:00 time picker), Mud Engineer (Full name), Tour/Shift (Select shift dropdown), information notice stating All fields marked with asterisk are required, ensure accurate information as this report will be used for regulatory compliance and operational decisions, Previous button, Save Draft button, Next Step button with purple background" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={dataEntry} 
                        alt="Daily Drilling Report (DDR) form showing IADC Standard Format with Step 1 of 5 progress bar, wizard steps showing Well Information (selected, purple), Mud Properties, Operations & Depths, Volumes & Materials, Comments & Review, Well & Rig Information section with fields for Rig Number (Select rig dropdown), Well Name (e.g., Well-A-045), Field (e.g., Ghawar Field), Operator (Saudi Aramco), Report Date (21-10-2025 calendar picker), Report Time 24hr (06:00 time picker), Mud Engineer (Full name), Tour/Shift (Select shift dropdown), information notice stating All fields marked with asterisk are required, ensure accurate information as this report will be used for regulatory compliance and operational decisions, Previous button, Save Draft button, Next Step button with purple background" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'إدخال البيانات المنظم' : 'Structured Data Entry'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'نماذج تقارير الحفر اليومية (DDR) من 5 خطوات بمعيار IADC مع التحقق من الصحة'
                        : '5-step IADC standard Daily Drilling Report (DDR) forms with validation'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* File Manager & User Management Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'إدارة الملفات والمستخدمين' : 'File & User Management'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تنظيم المستندات والتحكم في الوصول بناءً على الأدوار'
                    : 'Organize documents and control role-based access'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={fileManager} 
                        alt="File Manager showing upload, organize, and share drilling documents with Total Files 8, Storage Used 42.8 MB, Shared Files 12, This Month +24 new files, Upload Files button (purple), search files textbox, All Files dropdown, file list showing: Daily Mud Report - Rig A.pdf (PDF badge, 2.4 MB, Rig A, uploaded by Ahmed Al-Mansour, 2024-10-03), Safety Inspection Photos.zip (ARCHIVE badge, 15.8 MB, Rig B, Mohammed Al-Rashid, 2024-10-03), Mud Analysis Results.xlsx (EXCEL badge, 1.2 MB, Rig A, Khalid Al-Otaibi, 2024-10-02), Equipment Diagram.png (IMAGE badge, 3.5 MB, Rig C, Fahad Al-Harbi, 2024-10-02), Procedure Manual.docx (WORD badge, 5.7 MB, All Rigs, Sultan Al-Dosari, 2024-10-01), Density Readings.pdf (PDF badge, 850 KB, Rig D, Ahmed Al-Mansour, 2024-10-01), Rig Site Photo.jpg (IMAGE badge, 4.2 MB, Rig A, Mohammed Al-Rashid, 2024-09-30), Monthly Report Sept.pdf (PDF badge, 8.1 MB, All Rigs, Khalid Al-Otaibi, 2024-09-30), each with actions menu" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={fileManager} 
                        alt="File Manager showing upload, organize, and share drilling documents with Total Files 8, Storage Used 42.8 MB, Shared Files 12, This Month +24 new files, Upload Files button (purple), search files textbox, All Files dropdown, file list showing: Daily Mud Report - Rig A.pdf (PDF badge, 2.4 MB, Rig A, uploaded by Ahmed Al-Mansour, 2024-10-03), Safety Inspection Photos.zip (ARCHIVE badge, 15.8 MB, Rig B, Mohammed Al-Rashid, 2024-10-03), Mud Analysis Results.xlsx (EXCEL badge, 1.2 MB, Rig A, Khalid Al-Otaibi, 2024-10-02), Equipment Diagram.png (IMAGE badge, 3.5 MB, Rig C, Fahad Al-Harbi, 2024-10-02), Procedure Manual.docx (WORD badge, 5.7 MB, All Rigs, Sultan Al-Dosari, 2024-10-01), Density Readings.pdf (PDF badge, 850 KB, Rig D, Ahmed Al-Mansour, 2024-10-01), Rig Site Photo.jpg (IMAGE badge, 4.2 MB, Rig A, Mohammed Al-Rashid, 2024-09-30), Monthly Report Sept.pdf (PDF badge, 8.1 MB, All Rigs, Khalid Al-Otaibi, 2024-09-30), each with actions menu" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'مدير الملفات' : 'File Manager'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'تحميل وتنظيم ومشاركة مستندات الحفر مع تتبع الإصدارات'
                        : 'Upload, organize, and share drilling documents with version tracking'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={userManagement} 
                        alt="User Management showing manage users, roles, and access permissions with Total Users 8, Active Users 6 (green check), Inactive 1 (clock icon), Locked 1 (lock icon), Comments button, Add User button (purple), Users, Roles & Permissions, Activity Log tabs, search users textbox, All Roles dropdown, All Status dropdown, Saved Filters icon, Columns (6) toggle, user table with columns: User, Role, Rig Access, Last Login, Status, Actions, showing 8 users: Ahmed Al-Mansour (a.mansour@mudpro.sa, Admin role purple badge, All rigs access, 2025-10-05 14:30, Active green badge, edit/lock/delete actions), Mohammed Al-Rashid (m.rashid@mudpro.sa, Supervisor role orange badge, Rig A, Rig B, +1, 2025-10-05 13:15, Active), Khalid Al-Otaibi (k.otaibi@mudpro.sa, Engineer role purple badge, Rig D, Rig E, 2025-10-05 12:00, Active), Fahad Al-Harbi (f.harbi@mudpro.sa, Manager role blue badge, All, 2025-10-05 11:45, Active), Sultan Al-Dosari (s.dosari@mudpro.sa, Engineer role purple badge, Rig F, 2025-10-02 09:30, Inactive white badge), Saeed Al-Shehri (s.shehri@mudpro.sa, Supervisor role orange badge, Rig G, Rig H, 2025-10-05 14:00, Active), Bander Al-Mutairi (b.mutairi@mudpro.sa, Engineer role purple badge, Rig I, 2025-10-01 16:20, Active), Faisal Al-Subai (f.subai@mudpro.sa, Supervisor role orange badge, Rig J, Rig K, +1, 2025-10-05 13:50, Locked red badge)" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={userManagement} 
                        alt="User Management showing manage users, roles, and access permissions with Total Users 8, Active Users 6 (green check), Inactive 1 (clock icon), Locked 1 (lock icon), Comments button, Add User button (purple), Users, Roles & Permissions, Activity Log tabs, search users textbox, All Roles dropdown, All Status dropdown, Saved Filters icon, Columns (6) toggle, user table with columns: User, Role, Rig Access, Last Login, Status, Actions, showing 8 users: Ahmed Al-Mansour (a.mansour@mudpro.sa, Admin role purple badge, All rigs access, 2025-10-05 14:30, Active green badge, edit/lock/delete actions), Mohammed Al-Rashid (m.rashid@mudpro.sa, Supervisor role orange badge, Rig A, Rig B, +1, 2025-10-05 13:15, Active), Khalid Al-Otaibi (k.otaibi@mudpro.sa, Engineer role purple badge, Rig D, Rig E, 2025-10-05 12:00, Active), Fahad Al-Harbi (f.harbi@mudpro.sa, Manager role blue badge, All, 2025-10-05 11:45, Active), Sultan Al-Dosari (s.dosari@mudpro.sa, Engineer role purple badge, Rig F, 2025-10-02 09:30, Inactive white badge), Saeed Al-Shehri (s.shehri@mudpro.sa, Supervisor role orange badge, Rig G, Rig H, 2025-10-05 14:00, Active), Bander Al-Mutairi (b.mutairi@mudpro.sa, Engineer role purple badge, Rig I, 2025-10-01 16:20, Active), Faisal Al-Subai (f.subai@mudpro.sa, Supervisor role orange badge, Rig J, Rig K, +1, 2025-10-05 13:50, Locked red badge)" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'إدارة المستخدمين' : 'User Management'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'التحكم في الوصول بناءً على الأدوار مع الأدوار والأذونات وسجلات النشاط'
                        : 'Role-based access control with roles, permissions, and activity logs'}
                    </p>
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
                          ? 'برامج قديمة بواجهات مستخدم قديمة'
                          : 'Legacy software with outdated interfaces'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'صعوبة في مراقبة منصات متعددة'
                          : 'Difficulty monitoring multiple rigs'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'إدخال البيانات يدوياً يستغرق وقتاً طويلاً'
                          : 'Manual data entry is time-consuming'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'عدم وجود تحليلات في الوقت الفعلي'
                          : 'Lack of real-time analytics'}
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
                          ? 'واجهة مستخدم حديثة بلوحة معلومات بديهية'
                          : 'Modern UI with intuitive dashboard'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'مراقبة منصات متعددة من لوحة معلومات واحدة'
                          : 'Monitor all rigs from a single dashboard'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'إدخال بيانات منظم مع التحقق من الصحة'
                          : 'Structured data entry with validation'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'تحليلات قوية ورؤى تنبؤية'
                          : 'Powerful analytics and predictive insights'}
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
                {language === 'ar' ? 'ميزات قوية على مستوى المؤسسة' : 'Powerful Enterprise Features'}
              </h2>
              <p className={`text-lg text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'كل ما تحتاجه لإدارة عمليات الحفر المتعددة المنصات'
                  : 'Everything you need for multi-rig drilling operations management'}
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
                {language === 'ar' ? 'حالات الاستخدام المثالية' : 'Ideal Use Cases'}
              </h2>
              <p className={`text-lg text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'مثالي لمختلف منظمات النفط والغاز'
                  : 'Perfect for various oil & gas organizations'}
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
                  ? 'تحويل عمليات إدارة الحفر الخاصة بك'
                  : 'Transform your drilling management operations'}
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
                  <div className="text-4xl font-black text-primary mb-2">50%</div>
                  <p className="text-gray-700 text-sm">
                    {language === 'ar' ? 'تقليل في وقت إعداد التقارير' : 'Reduction in reporting time'}
                  </p>
                </div>
                <div>
                  <div className="text-4xl font-black text-primary mb-2">96.8%</div>
                  <p className="text-gray-700 text-sm">
                    {language === 'ar' ? 'كفاءة العمليات' : 'Operations efficiency'}
                  </p>
                </div>
                <div>
                  <div className="text-4xl font-black text-primary mb-2">99.2%</div>
                  <p className="text-gray-700 text-sm">
                    {language === 'ar' ? 'وقت التشغيل' : 'System uptime'}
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
              {language === 'ar' ? 'هل أنت مستعد لتحويل عمليات الحفر الخاصة بك؟' : 'Ready to Transform Your Drilling Operations?'}
            </h2>
            <p className={`text-lg mb-8 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? 'احصل على عرض توضيحي شخصي واكتشف كيف يمكن لنظامنا تحسين كفاءة الحفر' : 'Get a personalized demo and discover how our system can improve drilling efficiency'}
            </p>
            <Dialog open={isDemoDialogOpen} onOpenChange={setIsDemoDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="secondary" className="rounded-full" size="lg" data-testid="button-cta-request-demo">
                  {language === 'ar' ? 'طلب عرض توضيحي' : 'Request a Demo'}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <div className="p-4">
                  <h3 className={`text-2xl font-black text-[#000000] mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'طلب عرض توضيحي' : 'Request a Demo'}
                  </h3>
                  <p className={`text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' 
                      ? 'املأ النموذج أدناه وسنتواصل معك قريباً'
                      : 'Fill out the form below and we\'ll contact you soon'}
                  </p>
                  <Form {...demoForm}>
                    <form onSubmit={demoForm.handleSubmit(onDemoSubmit)} className="space-y-4">
                      <FormField
                        control={demoForm.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{language === 'ar' ? 'الاسم' : 'Name'}</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder={language === 'ar' ? 'اسمك الكامل' : 'Your full name'} 
                                {...field} 
                                data-testid="input-demo-name" 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={demoForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{language === 'ar' ? 'البريد الإلكتروني' : 'Email'}</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder={language === 'ar' ? 'بريدك.الإلكتروني@مثال.com' : 'your.email@example.com'} 
                                {...field} 
                                data-testid="input-demo-email" 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={demoForm.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{language === 'ar' ? 'رقم الجوال' : 'Mobile Number'}</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder={language === 'ar' ? 'رقم جوالك' : 'Your mobile number'} 
                                {...field} 
                                data-testid="input-demo-phone" 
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
                        data-testid="button-submit-demo"
                      >
                        {isSubmitting 
                          ? (language === 'ar' ? 'جارٍ الإرسال...' : 'Submitting...') 
                          : (language === 'ar' ? 'إرسال الطلب' : 'Submit Request')}
                      </Button>
                    </form>
                  </Form>
                </div>
              </DialogContent>
            </Dialog>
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
                                  ? 'أخبرنا عن احتياجات إدارة الحفر الخاصة بك...' 
                                  : 'Tell us about your drilling management needs...'} 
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

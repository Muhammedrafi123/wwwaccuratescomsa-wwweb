import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import {
  Shield,
  Camera,
  AlertTriangle,
  CheckCircle2,
  FileCheck,
  Users,
  TrendingUp,
  Clock,
  BarChart3,
  FileText,
  Mail,
  Phone,
  MapPin,
  Zap,
  Lock,
  Bell,
  Award,
  Eye,
  Calendar,
  Settings,
  Download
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

import dashboardOverview1 from "@assets/Dashboard Overview - 1_1761069876963.jpg";
import dashboardOverview2 from "@assets/Dashboard Overview - 2_1761069876964.jpg";
import equipmentInspection from "@assets/Equipment Inspection_1761069876965.jpg";
import liveViolationDetection from "@assets/Live Violation Detection_1761069876965.jpg";
import permitToWork from "@assets/Permit-to-Work System_1761069876965.jpg";
import safetyReports from "@assets/Safety Reports_1761069876966.jpg";
import scheduledReports from "@assets/Scheduled Reports_1761069876966.jpg";
import trainingManagement from "@assets/Training Management_1761069876966.jpg";
import violationManagement from "@assets/Violation Management_1761069876967.jpg";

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

export default function SafetyComplianceSystem() {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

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
      title: language === 'ar' ? "مراقبة مدعومة بالذكاء الاصطناعي" : "AI-Powered Monitoring",
      description: language === 'ar' 
        ? "كشف انتهاكات السلامة على مدار الساعة طوال أيام الأسبوع بثقة عالية في الوقت الفعلي"
        : "24/7 real-time safety violation detection with high confidence scoring",
      icon: Camera,
    },
    {
      title: language === 'ar' ? "نظام إدارة التصاريح" : "Permit Management",
      description: language === 'ar'
        ? "سير عمل موافقة رقمية للأنشطة الخطرة مع توثيق كامل"
        : "Digital approval workflow for hazardous activities with complete documentation",
      icon: FileCheck,
    },
    {
      title: language === 'ar' ? "تتبع التدريب والشهادات" : "Training & Certifications",
      description: language === 'ar'
        ? "إدارة شهادات الموظفين مع تنبيهات انتهاء الصلاحية التلقائية"
        : "Manage employee certifications with automatic expiry alerts",
      icon: Award,
    },
    {
      title: language === 'ar' ? "فحص المعدات" : "Equipment Inspection",
      description: language === 'ar'
        ? "جدولة وتتبع فحوصات المعدات للحفاظ على سلامة مكان العمل"
        : "Schedule and track equipment inspections to maintain workplace safety",
      icon: Settings,
    },
    {
      title: language === 'ar' ? "التحليلات والتقارير" : "Analytics & Reporting",
      description: language === 'ar'
        ? "لوحات معلومات شاملة مع اتجاهات وتقارير امتثال قابلة للتنفيذ"
        : "Comprehensive dashboards with actionable trends and compliance reports",
      icon: BarChart3,
    },
    {
      title: language === 'ar' ? "إدارة سير العمل" : "Workflow Automation",
      description: language === 'ar'
        ? "عمليات آلية من الكشف إلى الحل مع تتبع المساءلة"
        : "Automated processes from detection to resolution with accountability tracking",
      icon: Zap,
    },
  ];

  const benefits = [
    {
      title: language === 'ar' ? "تقليل الحوادث في مكان العمل" : "Reduce Workplace Incidents",
      description: language === 'ar'
        ? "الكشف الاستباقي يمنع وقوع الحوادث قبل حدوثها"
        : "Proactive detection prevents incidents before they occur",
      icon: Shield,
    },
    {
      title: language === 'ar' ? "ضمان الامتثال" : "Ensure Compliance",
      description: language === 'ar'
        ? "الوفاء بمتطلبات السلامة والأمن المهني في السعودية تلقائياً"
        : "Automatically meet GOSI and KSA safety requirements",
      icon: CheckCircle2,
    },
    {
      title: language === 'ar' ? "توفير الوقت والتكلفة" : "Save Time & Cost",
      description: language === 'ar'
        ? "تقليل الوقت الإداري وتكاليف الحوادث بشكل كبير"
        : "Significantly reduce administrative time and incident costs",
      icon: TrendingUp,
    },
    {
      title: language === 'ar' ? "استجابة فورية" : "Instant Response",
      description: language === 'ar'
        ? "تنبيهات في الوقت الفعلي تمكن من اتخاذ إجراءات فورية"
        : "Real-time alerts enable immediate corrective action",
      icon: Bell,
    },
    {
      title: language === 'ar' ? "المساءلة الكاملة" : "Complete Accountability",
      description: language === 'ar'
        ? "تتبع كل إجراء مع أدلة فوتوغرافية وسجلات تدقيق"
        : "Track every action with photographic evidence and audit trails",
      icon: Eye,
    },
    {
      title: language === 'ar' ? "رؤى مبنية على البيانات" : "Data-Driven Insights",
      description: language === 'ar'
        ? "تحديد الأنماط وتحسين برامج السلامة باستمرار"
        : "Identify patterns and continuously improve safety programs",
      icon: BarChart3,
    },
  ];

  const useCases = [
    {
      title: language === 'ar' ? "ورش عمل التصنيع CNC" : "CNC Manufacturing Workshops",
      description: language === 'ar'
        ? "مراقبة امتثال معدات الحماية الشخصية في المناطق الخطرة وتتبع تشغيل المعدات"
        : "Monitor PPE compliance in hazardous zones and track equipment operation",
      icon: Settings,
    },
    {
      title: language === 'ar' ? "مناطق اللحام والتصنيع" : "Welding & Fabrication Areas",
      description: language === 'ar'
        ? "كشف القفازات والأقنعة والملابس الواقية المفقودة"
        : "Detect missing gloves, masks, and protective clothing",
      icon: AlertTriangle,
    },
    {
      title: language === 'ar' ? "مناطق التحكم بالضغط" : "Pressure Control Zones",
      description: language === 'ar'
        ? "إدارة تصاريح العمل والتحقق من فحوصات المعدات"
        : "Manage work permits and verify equipment inspections",
      icon: FileCheck,
    },
    {
      title: language === 'ar' ? "إدارة المقاولين" : "Contractor Management",
      description: language === 'ar'
        ? "تتبع التدريب والشهادات للعمال الخارجيين"
        : "Track training and certifications for external workers",
      icon: Users,
    },
  ];

  const faqs = [
    {
      question: language === 'ar' 
        ? "كيف يعمل نظام الكشف المدعوم بالذكاء الاصطناعي؟"
        : "How does the AI-powered detection system work?",
      answer: language === 'ar'
        ? "يستخدم نظامنا كاميرات ذكية ورؤية حاسوبية متقدمة لمراقبة مكان عملك على مدار الساعة. يحدد تلقائياً انتهاكات السلامة مثل معدات الحماية الشخصية المفقودة، أو الوصول غير المصرح به للمناطق الخطرة، أو استخدام المعدات غير السليم. كل كشف يأتي مع درجة ثقة ودليل فوتوغرافي."
        : "Our system uses intelligent cameras and advanced computer vision to monitor your workplace 24/7. It automatically identifies safety violations like missing PPE, unauthorized zone access, or improper equipment usage. Each detection comes with a confidence score and photographic evidence.",
    },
    {
      question: language === 'ar'
        ? "هل النظام متوافق مع لوائح الأمن المهني (GOSI) السعودية؟"
        : "Is the system compliant with Saudi GOSI regulations?",
      answer: language === 'ar'
        ? "نعم، تم تصميم نظامنا لتلبية متطلبات الأمن المهني السعودية. يتضمن الإبلاغ عن الحوادث، وتتبع التدريب، وتوثيق الامتثال، وإدارة التصاريح - كلها مطلوبة من قبل GOSI."
        : "Yes, our system is designed to meet Saudi GOSI safety requirements. It includes incident reporting, training tracking, compliance documentation, and permit management - all required by GOSI.",
    },
    {
      question: language === 'ar'
        ? "ما أنواع انتهاكات السلامة التي يمكن اكتشافها؟"
        : "What types of safety violations can be detected?",
      answer: language === 'ar'
        ? "يمكننا اكتشاف انتهاكات متعددة: عدم وجود الخوذات، عدم وجود معدات السلامة (القفازات، والأقنعة، والأحذية)، التدخين في المناطق المحظورة، الوصول غير المصرح به للمناطق الخطرة، وغيرها. يمكن تخصيص النظام لاحتياجات سلامة منشأتك المحددة."
        : "We can detect multiple violations: no helmets, missing safety gear (gloves, masks, shoes), smoking in restricted areas, unauthorized access to hazardous zones, and more. The system can be customized to your facility's specific safety needs.",
    },
    {
      question: language === 'ar'
        ? "كم من الوقت يستغرق تطبيق النظام؟"
        : "How long does it take to implement the system?",
      answer: language === 'ar'
        ? "التطبيق عادة ما يستغرق 2-4 أسابيع حسب حجم منشأتك. يتضمن ذلك تركيب الكاميرا، وتدريب النظام على بيئتك المحددة، وتدريب الموظفين، والتكامل مع العمليات الحالية."
        : "Implementation typically takes 2-4 weeks depending on your facility size. This includes camera installation, training the system on your specific environment, staff training, and integration with existing processes.",
    },
    {
      question: language === 'ar'
        ? "هل يمكنني الوصول إلى البيانات والتقارير عن بُعد؟"
        : "Can I access data and reports remotely?",
      answer: language === 'ar'
        ? "نعم، النظام قائم على السحابة مع منصة ويب آمنة ومتاحة من أي جهاز. يمكنك عرض الانتهاكات المباشرة، وإنشاء التقارير، ومراقبة الامتثال من المكتب أو عن بُعد. وتتوفر أيضاً تطبيقات الموبايل للتنبيهات أثناء التنقل."
        : "Yes, the system is cloud-based with a secure web platform accessible from any device. You can view live violations, generate reports, and monitor compliance from the office or remotely. Mobile apps are also available for on-the-go alerts.",
    },
    {
      question: language === 'ar'
        ? "ما مدى أمان البيانات؟"
        : "How secure is the data?",
      answer: language === 'ar'
        ? "نستخدم أمان على مستوى المؤسسة مع التشفير، والتحكم في الوصول على أساس الأدوار، وسجلات التدقيق الكاملة. تُخزن جميع البيانات بشكل آمن وتتوافق مع معايير حماية البيانات. يمكنك التحكم من يمكنه الوصول إلى أي معلومات."
        : "We use enterprise-grade security with encryption, role-based access control, and complete audit trails. All data is stored securely and compliant with data protection standards. You control who can access what information.",
    },
  ];

  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "نظام مراقبة السلامة المدعوم بالذكاء الاصطناعي | أكيوريت"
          : "AI-Powered Safety Monitoring System | Accurates"}
        description={language === 'ar'
          ? "نظام شامل لمراقبة السلامة في مكان العمل لمرافق النفط والغاز والتصنيع في السعودية. كشف في الوقت الفعلي، وإدارة الامتثال، ومتوافق مع GOSI."
          : "Comprehensive workplace safety monitoring system for oil & gas and manufacturing facilities in Saudi Arabia. Real-time detection, compliance management, and GOSI compliant."}
        keywords={["AI safety monitoring", "workplace safety", "GOSI compliance", "Saudi Arabia", "oil and gas safety", "manufacturing safety", "PPE detection", "permit management", "safety analytics"]}
      />

      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6">
                <Shield className="h-5 w-5" />
                <span className="text-sm font-bold">
                  {language === 'ar' ? 'مدعوم بالذكاء الاصطناعي' : 'AI-Powered'}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
                {language === 'ar' 
                  ? 'نظام السلامة الذكي لمكان العمل'
                  : 'Intelligent Workplace Safety System'}
              </h1>
              <p className="text-lg md:text-xl mb-8 mx-auto max-w-2xl">
                {language === 'ar' 
                  ? 'مراقبة السلامة المدعومة بالذكاء الاصطناعي على مدار الساعة لمرافق النفط والغاز والتصنيع في السعودية'
                  : '24/7 AI-powered safety monitoring for oil & gas and manufacturing facilities in Saudi Arabia'}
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

        {/* AI-Powered Real-Time Monitoring Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'مراقبة مدعومة بالذكاء الاصطناعي في الوقت الفعلي' : 'AI-Powered Real-Time Monitoring'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'كشف انتهاكات السلامة تلقائياً على مدار الساعة مع تنبيهات فورية ودليل فوتوغرافي'
                    : 'Automatically detect safety violations 24/7 with instant alerts and photographic evidence'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={dashboardOverview1} 
                        alt="Safety compliance dashboard showing total violations, pending reviews, confirmed incidents, and compliance rate with trend charts for violation tracking and types" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={dashboardOverview1} 
                        alt="Safety compliance dashboard showing total violations, pending reviews, confirmed incidents, and compliance rate with trend charts for violation tracking and types" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'لوحة معلومات التحليلات' : 'Analytics Dashboard'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'عرض شامل لمقاييس السلامة والاتجاهات ومعدلات الامتثال'
                        : 'Comprehensive view of safety metrics, trends, and compliance rates'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={violationManagement} 
                        alt="Grid view of all detected safety violations showing worker without helmet, missing safety gloves, and no safety shoes with camera locations and timestamps" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={violationManagement} 
                        alt="Grid view of all detected safety violations showing worker without helmet, missing safety gloves, and no safety shoes with camera locations and timestamps" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'إدارة الانتهاكات' : 'Violation Management'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'عرض شبكي لجميع انتهاكات السلامة مع الصور والحالة ومستوى الخطورة'
                        : 'Grid view of all safety violations with images, status, and severity level'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg overflow-hidden shadow-md">
                <Dialog>
                  <DialogTrigger asChild>
                    <img 
                      src={liveViolationDetection} 
                      alt="Live violation detection modal showing worker in CNC workshop without helmet, with 86% confidence score, camera ID, location, and timestamp for immediate action" 
                      className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                    />
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl">
                    <img 
                      src={liveViolationDetection} 
                      alt="Live violation detection modal showing worker in CNC workshop without helmet, with 86% confidence score, camera ID, location, and timestamp for immediate action" 
                      className="w-full h-auto"
                    />
                  </DialogContent>
                </Dialog>
                <div className="p-6">
                  <h3 className={`font-black text-xl mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'كشف مباشر للانتهاكات' : 'Live Violation Detection'}
                  </h3>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'تفاصيل فورية مع درجة الثقة، والموقع، والتوقيت، والقدرة على تعيينها للمتابعة'
                      : 'Instant details with confidence score, location, timestamp, and ability to assign for follow-up'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Complete Compliance Management Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'إدارة شاملة للامتثال' : 'Complete Compliance Management'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'التصاريح والتدريب وفحوصات المعدات - كلها في منصة واحدة'
                    : 'Permits, training, and equipment inspections - all in one platform'}
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={permitToWork} 
                        alt="Digital permit-to-work system showing hot work permits, confined space permits, and height work permits with approval/reject workflow and location details" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={permitToWork} 
                        alt="Digital permit-to-work system showing hot work permits, confined space permits, and height work permits with approval/reject workflow and location details" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'نظام تصاريح العمل' : 'Permit-to-Work System'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'سير عمل موافقة رقمية للأعمال الخطرة مع التوثيق الكامل'
                        : 'Digital approval workflow for hazardous work with full documentation'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={trainingManagement} 
                        alt="Employee training and certifications tracking showing H2S safety, forklift operation, API equipment certification, and confined space entry with issue and expiry dates" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={trainingManagement} 
                        alt="Employee training and certifications tracking showing H2S safety, forklift operation, API equipment certification, and confined space entry with issue and expiry dates" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'التدريب والشهادات' : 'Training & Certifications'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'تتبع شهادات الموظفين مع تنبيهات تلقائية للانتهاء'
                        : 'Track employee certifications with automatic expiry alerts'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={equipmentInspection} 
                        alt="Equipment inspection schedule showing forklift, overhead crane, welding system, and gas detector with serial numbers, locations, and next inspection dates" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={equipmentInspection} 
                        alt="Equipment inspection schedule showing forklift, overhead crane, welding system, and gas detector with serial numbers, locations, and next inspection dates" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'فحص المعدات' : 'Equipment Inspection'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'جدولة وتتبع الفحوصات للحفاظ على سلامة المعدات'
                        : 'Schedule and track inspections to maintain equipment safety'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Comprehensive Reporting & Analytics Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'تقارير وتحليلات شاملة' : 'Comprehensive Reporting & Analytics'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'إنشاء تقارير امتثال مفصلة وجدولة التوزيع التلقائي'
                    : 'Generate detailed compliance reports and schedule automatic distribution'}
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={dashboardOverview2} 
                        alt="Top cameras and locations analysis showing CNC machining workshop, welding areas, and pressure control zones with violation counts and response time metrics" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={dashboardOverview2} 
                        alt="Top cameras and locations analysis showing CNC machining workshop, welding areas, and pressure control zones with violation counts and response time metrics" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'تحليل المواقع والكاميرات' : 'Location & Camera Analysis'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'تحديد المواقع والكاميرات التي بها أكثر الانتهاكات'
                        : 'Identify locations and cameras with the most violations'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={safetyReports} 
                        alt="Safety reports dashboard showing monthly, quarterly, and custom safety compliance reports with violation counts and download options" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={safetyReports} 
                        alt="Safety reports dashboard showing monthly, quarterly, and custom safety compliance reports with violation counts and download options" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'تقارير السلامة' : 'Safety Reports'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'إنشاء وتنزيل تقارير امتثال شهرية وربع سنوية وخاصة'
                        : 'Generate and download monthly, quarterly, and custom compliance reports'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={scheduledReports} 
                        alt="Automated scheduled reports showing daily safety summaries, weekly violation reports, and monthly compliance reports with email distribution settings" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={scheduledReports} 
                        alt="Automated scheduled reports showing daily safety summaries, weekly violation reports, and monthly compliance reports with email distribution settings" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'التقارير المجدولة' : 'Scheduled Reports'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'أتمتة إنشاء التقارير وتوزيعها على أصحاب المصلحة'
                        : 'Automate report generation and distribution to stakeholders'}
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
                          ? 'مراقبة السلامة يدوياً تفوت العديد من الانتهاكات'
                          : 'Manual safety monitoring misses many violations'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'عمليات التصريح الورقية بطيئة وعرضة للأخطاء'
                          : 'Paper-based permit processes are slow and error-prone'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'شهادات منتهية الصلاحية غير ملحوظة'
                          : 'Expired certifications go unnoticed'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'استهلاك وقت كبير في إعداد تقارير الامتثال'
                          : 'Time-consuming compliance reporting'}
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
                          ? 'كشف الانتهاكات في الوقت الفعلي بدقة عالية'
                          : 'Real-time violation detection with high accuracy'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'سير عمل رقمي للتصاريح مع موافقات فورية'
                          : 'Digital permit workflow with instant approvals'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'تنبيهات تلقائية لانتهاء صلاحية الشهادات'
                          : 'Automatic alerts for certification expiry'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'إنشاء تقارير امتثال بنقرة واحدة'
                          : 'One-click compliance report generation'}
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
                  ? 'كل ما تحتاجه لإدارة السلامة في مكان العمل في نظام واحد متكامل'
                  : 'Everything you need to manage workplace safety in one integrated system'}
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
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className={`max-w-4xl mx-auto text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'حالات الاستخدام' : 'Use Cases'}
              </h2>
              <p className={`text-lg text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'مثالي للصناعات والبيئات المختلفة'
                  : 'Perfect for various industries and environments'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {useCases.map((useCase, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6 text-center">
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
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className={`max-w-4xl mx-auto text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'الفوائد والعائد على الاستثمار' : 'Benefits & ROI'}
              </h2>
              <p className={`text-lg text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'استمتع بمزايا متعددة من نظام السلامة الذكي'
                  : 'Experience multiple benefits from intelligent safety system'}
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

            <div className="mt-12 bg-white rounded-lg p-8 shadow-md max-w-3xl mx-auto">
              <h3 className={`text-2xl font-black text-[#000000] mb-6 text-center ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'العائد على الاستثمار النموذجي' : 'Typical ROI'}
              </h3>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-4xl font-black text-primary mb-2">75%</div>
                  <p className="text-gray-700 text-sm">
                    {language === 'ar' ? 'تقليل الحوادث' : 'Reduction in incidents'}
                  </p>
                </div>
                <div>
                  <div className="text-4xl font-black text-primary mb-2">60%</div>
                  <p className="text-gray-700 text-sm">
                    {language === 'ar' ? 'توفير الوقت الإداري' : 'Admin time saved'}
                  </p>
                </div>
                <div>
                  <div className="text-4xl font-black text-primary mb-2">90%</div>
                  <p className="text-gray-700 text-sm">
                    {language === 'ar' ? 'معدل امتثال GOSI' : 'GOSI compliance rate'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Signals Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-black text-[#000000] text-center mb-12">
                {language === 'ar' ? 'الأمان والامتثال على مستوى المؤسسات' : 'Enterprise-Grade Security & Compliance'}
              </h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className={`flex gap-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Shield className="h-12 w-12 text-primary flex-shrink-0" />
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="font-black text-xl mb-2">
                      {language === 'ar' ? 'متوافق مع GOSI' : 'GOSI Compliant'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar'
                        ? 'يلبي جميع متطلبات الأمن المهني السعودية للإبلاغ عن الحوادث والسلامة'
                        : 'Meets all Saudi GOSI requirements for incident reporting and safety'}
                    </p>
                  </div>
                </div>

                <div className={`flex gap-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Lock className="h-12 w-12 text-primary flex-shrink-0" />
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="font-black text-xl mb-2">
                      {language === 'ar' ? 'بيانات آمنة' : 'Secure Data'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar'
                        ? 'تشفير على مستوى المؤسسة وتحكم في الوصول القائم على الأدوار'
                        : 'Enterprise-grade encryption and role-based access control'}
                    </p>
                  </div>
                </div>

                <div className={`flex gap-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Eye className="h-12 w-12 text-primary flex-shrink-0" />
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="font-black text-xl mb-2">
                      {language === 'ar' ? 'سجلات تدقيق كاملة' : 'Complete Audit Trails'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar'
                        ? 'تتبع كل إجراء وتغيير في النظام للمساءلة الكاملة'
                        : 'Track every action and change in the system for complete accountability'}
                    </p>
                  </div>
                </div>

                <div className={`flex gap-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Users className="h-12 w-12 text-primary flex-shrink-0" />
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="font-black text-xl mb-2">
                      {language === 'ar' ? 'الوصول على أساس الأدوار' : 'Role-Based Access'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'ar'
                        ? 'التحكم في من يمكنه الوصول إلى أي معلومات ووظائف'
                        : 'Control who can access what information and functionality'}
                    </p>
                  </div>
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
                  ? 'احصل على إجابات للأسئلة الشائعة حول نظام مراقبة السلامة لدينا'
                  : 'Get answers to common questions about our safety monitoring system'}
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
              {language === 'ar' ? 'هل أنت مستعد لتحويل السلامة في مكان عملك؟' : 'Ready to Transform Your Workplace Safety?'}
            </h2>
            <p className={`text-lg mb-8 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? 'احصل على عرض توضيحي شخصي واكتشف كيف يمكن لنظامنا تحسين برنامج السلامة الخاص بك' : 'Get a personalized demo and discover how our system can improve your safety program'}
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
                  ? 'تواصل مع خبرائنا لمعرفة المزيد عن نظام مراقبة السلامة لدينا'
                  : 'Connect with our experts to learn more about our safety monitoring system'}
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
                                  ? 'أخبرنا عن احتياجات السلامة الخاصة بك...' 
                                  : 'Tell us about your safety needs...'} 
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

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import {
  FileCheck,
  ClipboardCheck,
  Award,
  Users,
  Settings,
  BarChart3,
  QrCode,
  Download,
  Search,
  Shield,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  Mail,
  Phone,
  MapPin,
  Clock,
  Database,
  Wrench,
  Building2,
  FileText,
  Zap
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

import certificates from "@assets/Certificates_1761072617255.jpg";
import certificateCards from "@assets/Certificates 2_1761072617254.jpg";
import certificateCreation from "@assets/Certificate Creation_1761072617253.jpg";
import certificateInfo from "@assets/Certificate Information_1761072617254.jpg";
import certificatePreview from "@assets/Certificate Preview_1761072617254.jpg";
import customers from "@assets/Cusomer Mangement_1761072617255.jpg";
import machineries from "@assets/Machineries Management_1761072617256.jpg";
import dashboard from "@assets/Dashboard_1761072617255.jpg";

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

export default function CalibrationCertificateSystem() {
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

  const certificateTypes = [
    {
      title: language === 'ar' ? "شهادات الاختبار" : "Test Certificates",
      description: language === 'ar' 
        ? "التحقق من صحة المعدات والاختبار الشامل"
        : "Equipment validation and comprehensive testing",
      icon: FileCheck,
    },
    {
      title: language === 'ar' ? "شهادات التفتيش" : "Inspection Certificates",
      description: language === 'ar'
        ? "تقييمات الامتثال والسلامة"
        : "Compliance and safety assessments",
      icon: ClipboardCheck,
    },
    {
      title: language === 'ar' ? "شهادات المعايرة" : "Calibration Certificates",
      description: language === 'ar'
        ? "معايرة معدات القياس الدقيقة"
        : "Precision measurement equipment calibration",
      icon: Award,
    },
  ];

  const keyFeatures = [
    {
      title: language === 'ar' ? "ثلاثة أنواع شهادات" : "Three Certificate Types",
      description: language === 'ar' 
        ? "إنشاء شهادات الاختبار والتفتيش والمعايرة من نظام واحد"
        : "Create test, inspection, and calibration certificates from one system",
      icon: FileCheck,
    },
    {
      title: language === 'ar' ? "إدارة العملاء والمعدات" : "Customer & Equipment Management",
      description: language === 'ar'
        ? "تتبع العملاء والآلات والجداول الزمنية للمعايرة"
        : "Track customers, machinery, and calibration schedules",
      icon: Users,
    },
    {
      title: language === 'ar' ? "نظام قائم على القوالب" : "Template-Based System",
      description: language === 'ar'
        ? "شهادات متسقة واحترافية باستخدام قوالب محددة مسبقاً"
        : "Consistent, professional certificates using pre-defined templates",
      icon: FileText,
    },
    {
      title: language === 'ar' ? "تصدير PDF والطباعة" : "PDF Export & Printing",
      description: language === 'ar'
        ? "تنزيل الشهادات بصيغة PDF أو الطباعة مباشرة"
        : "Download certificates as PDFs or print directly",
      icon: Download,
    },
    {
      title: language === 'ar' ? "تكامل رمز QR" : "QR Code Integration",
      description: language === 'ar'
        ? "كل شهادة تحصل على رمز QR للتحقق العام"
        : "Each certificate gets a QR code for public verification",
      icon: QrCode,
    },
    {
      title: language === 'ar' ? "إدارة المستخدمين والأذونات" : "User & Permission Management",
      description: language === 'ar'
        ? "التحكم في الوصول بناءً على الأدوار (مسؤول، موظفين، عملاء)"
        : "Role-based access control (Admin, Staff, Client users)",
      icon: Shield,
    },
    {
      title: language === 'ar' ? "لوحة معلومات متقدمة" : "Advanced Dashboard",
      description: language === 'ar'
        ? "التحليلات والاتجاهات وتتبع النشاط"
        : "Analytics, trends, and activity tracking",
      icon: BarChart3,
    },
    {
      title: language === 'ar' ? "إدارة البيانات الرئيسية" : "Master Data Management",
      description: language === 'ar'
        ? "إدارة الآلات والمصنعين والبيانات المرجعية الأخرى"
        : "Manage machines, manufacturers, and other reference data",
      icon: Database,
    },
    {
      title: language === 'ar' ? "أرشيف قابل للبحث" : "Searchable Archive",
      description: language === 'ar'
        ? "البحث والتصفية والتصدير لجميع السجلات"
        : "Search, filter, and export all records",
      icon: Search,
    },
  ];

  const benefits = [
    {
      title: language === 'ar' ? "احترافية محسنة" : "Enhanced Professionalism",
      description: language === 'ar'
        ? "شهادات متسقة ذات مظهر احترافي"
        : "Consistent, professional-looking certificates",
      icon: Award,
    },
    {
      title: language === 'ar' ? "توفير الوقت" : "Time Savings",
      description: language === 'ar'
        ? "الملء التلقائي والقوالب تقلل من وقت الإنشاء"
        : "Auto-fill and templates reduce creation time",
      icon: Zap,
    },
    {
      title: language === 'ar' ? "انخفاض الأخطاء" : "Reduced Errors",
      description: language === 'ar'
        ? "التحقق من الصحة والقوالب تمنع الأخطاء"
        : "Validation and templates prevent mistakes",
      icon: CheckCircle2,
    },
    {
      title: language === 'ar' ? "امتثال أفضل" : "Better Compliance",
      description: language === 'ar'
        ? "ضمان استيفاء جميع الشهادات للمعايير"
        : "Ensure all certificates meet standards",
      icon: Shield,
    },
    {
      title: language === 'ar' ? "تتبع سهل" : "Easy Tracking",
      description: language === 'ar'
        ? "لا تفقد أبداً شهادة أو تفوت جدولة معايرة"
        : "Never lose a certificate or miss a calibration schedule",
      icon: Clock,
    },
    {
      title: language === 'ar' ? "رضا العملاء" : "Client Satisfaction",
      description: language === 'ar'
        ? "التسليم السريع وسهولة التحقق تزيد من الثقة"
        : "Fast delivery and easy verification increase trust",
      icon: TrendingUp,
    },
  ];

  const useCases = [
    {
      title: language === 'ar' ? "مختبرات المعايرة" : "Calibration Laboratories",
      description: language === 'ar'
        ? "إدارة معايرة معدات القياس الدقيقة"
        : "Manage precision measurement equipment calibration",
      icon: Wrench,
    },
    {
      title: language === 'ar' ? "مختبرات الاختبار" : "Testing Laboratories",
      description: language === 'ar'
        ? "إنشاء شهادات اختبار للتحقق من المعدات"
        : "Generate test certificates for equipment validation",
      icon: FileCheck,
    },
    {
      title: language === 'ar' ? "خدمات التفتيش" : "Inspection Services",
      description: language === 'ar'
        ? "إصدار شهادات تفتيش الامتثال"
        : "Issue compliance inspection certificates",
      icon: ClipboardCheck,
    },
    {
      title: language === 'ar' ? "الشركات المصنعة" : "Manufacturers",
      description: language === 'ar'
        ? "تتبع معايرة المعدات الداخلية"
        : "Track internal equipment calibration",
      icon: Building2,
    },
  ];

  const faqs = [
    {
      question: language === 'ar' 
        ? "ما أنواع الشهادات التي يمكنني إنشاؤها؟"
        : "What types of certificates can I create?",
      answer: language === 'ar'
        ? "يدعم النظام ثلاثة أنواع من الشهادات: 1) شهادات الاختبار للتحقق من صحة المعدات والاختبار الشامل، 2) شهادات التفتيش لتقييمات الامتثال والسلامة، و 3) شهادات المعايرة لمعدات القياس الدقيقة. يمكن تخصيص كل نوع بقوالب محددة تتطابق مع معايير صناعتك."
        : "The system supports three types of certificates: 1) Test Certificates for equipment validation and comprehensive testing, 2) Inspection Certificates for compliance and safety assessments, and 3) Calibration Certificates for precision measurement equipment. Each type can be customized with specific templates that match your industry standards.",
    },
    {
      question: language === 'ar'
        ? "كيف يعمل نظام القوالب؟"
        : "How does the template system work?",
      answer: language === 'ar'
        ? "يستخدم النظام قوالب محددة مسبقاً تضمن الاتساق والامتثال. عند اختيار عميل وآلة، يتم اختيار القالب المناسب تلقائياً بناءً على تكوين الآلة. إذا لم يكن هناك قالب محدد مرتبط بالآلة، يتم استخدام قالب الشهادة الافتراضي. يمكنك إنشاء قوالب مخصصة تطابق علامتك التجارية ومتطلباتك."
        : "The system uses pre-defined templates that ensure consistency and compliance. When you select a customer and machine, the appropriate template is automatically selected based on the machine's configuration. If no specific template is linked to the machine, the default certificate template is used. You can create custom templates that match your branding and requirements.",
    },
    {
      question: language === 'ar'
        ? "هل يمكنني تتبع جداول المعايرة؟"
        : "Can I track calibration schedules?",
      answer: language === 'ar'
        ? "نعم، يتتبع النظام تلقائياً تواريخ المعايرة التالية لكل قطعة من المعدات. يمكنك عرض جميع المعايرات القادمة، والحصول على تنبيهات للمعايرات المستحقة، وإنشاء شهادات جديدة عندما يحين وقت إعادة المعايرة. هذا يضمن أنك لا تفوت أبداً معايرة مجدولة وأن جميع المعدات تظل متوافقة."
        : "Yes, the system automatically tracks next calibration dates for each piece of equipment. You can view all upcoming calibrations, get alerts for due calibrations, and generate new certificates when it's time for recalibration. This ensures you never miss a scheduled calibration and all equipment remains compliant.",
    },
    {
      question: language === 'ar'
        ? "كيف يعمل التحقق من رمز QR؟"
        : "How does QR code verification work?",
      answer: language === 'ar'
        ? "تحصل كل شهادة تم إنشاؤها على رمز QR فريد مطبوع عليها. عندما يقوم شخص ما بمسح رمز QR بهاتفه الذكي، يتم نقله إلى صفحة تحقق عامة تعرض تفاصيل الشهادة، مما يؤكد صحتها. هذا يسمح للعملاء والجهات التنظيمية والأطراف الأخرى بالتحقق بسهولة من أن الشهادة أصلية دون الحاجة للاتصال بك."
        : "Each generated certificate gets a unique QR code printed on it. When someone scans the QR code with their smartphone, they're taken to a public verification page that displays the certificate details, confirming its authenticity. This allows customers, regulators, and other parties to easily verify that the certificate is genuine without needing to contact you.",
    },
    {
      question: language === 'ar'
        ? "هل يمكن للعملاء الوصول إلى شهاداتهم؟"
        : "Can clients access their certificates?",
      answer: language === 'ar'
        ? "نعم، يدعم النظام حسابات مستخدمي العملاء. يمكنك إنشاء بيانات اعتماد تسجيل دخول للعملاء، مما يسمح لهم بعرض وتنزيل شهاداتهم الخاصة، وتتبع تواريخ المعايرة القادمة، وطلب خدمات جديدة. هذا يقلل من طلبات الدعم ويحسن خدمة العملاء."
        : "Yes, the system supports client user accounts. You can create login credentials for clients, allowing them to view and download their own certificates, track upcoming calibration dates, and request new services. This reduces support requests and improves customer service.",
    },
    {
      question: language === 'ar'
        ? "هل يتكامل مع أنظمة أخرى؟"
        : "Does it integrate with other systems?",
      answer: language === 'ar'
        ? "يمكن تكامل النظام مع أنظمة أخرى، وخاصة أنظمة Odoo ERP. باعتبارنا شريك Odoo الرسمي، يمكننا دمج إدارة شهادات المعايرة مع وحدات Odoo الأخرى مثل المبيعات والمخزون وإدارة المشاريع. نحن نقدم أيضاً إمكانات API للتكاملات المخصصة مع الأنظمة الأخرى."
        : "The system can be integrated with other systems, especially Odoo ERP systems. As an official Odoo Partner, we can integrate calibration certificate management with other Odoo modules like Sales, Inventory, and Project Management. We also provide API capabilities for custom integrations with other systems.",
    },
  ];

  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "نظام إدارة شهادات المعايرة | أكيوريت"
          : "Calibration Certificate Management System | Accurates"}
        description={language === 'ar'
          ? "نظام شامل لإنشاء وإدارة وإصدار شهادات المعايرة الاحترافية. شهادات الاختبار والتفتيش والمعايرة مع رموز QR والتحقق."
          : "Comprehensive system for creating, managing, and issuing professional calibration certificates. Test, inspection, and calibration certificates with QR codes and verification."}
        keywords={["Calibration Certificates", "Certificate Management", "Testing Laboratory", "Inspection Services", "Saudi Arabia", "Quality Assurance", "QR Code Verification", "Equipment Calibration", "Compliance Management"]}
        canonicalUrl={`https://accurates.com.sa${language === 'ar' ? '/ar' : ''}/custom-web-apps/calibration-certificate-system`}
        enableAutoHreflang={true}
      />

      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6">
                <Award className="h-5 w-5" />
                <span className="text-sm font-bold">
                  {language === 'ar' ? 'إدارة الشهادات الاحترافية' : 'Professional Certificate Management'}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
                {language === 'ar' 
                  ? 'تبسيط إدارة شهادات المعايرة'
                  : 'Streamline Your Calibration Certificate Management'}
              </h1>
              <p className="text-lg md:text-xl mb-8 mx-auto max-w-2xl">
                {language === 'ar' 
                  ? 'نظام شامل لإنشاء وإدارة وإصدار شهادات المعايرة والاختبار والتفتيش الاحترافية مع التحقق من رمز QR'
                  : 'Comprehensive system for creating, managing, and issuing professional calibration, test, and inspection certificates with QR code verification'}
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

        {/* Certificate Types Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'ثلاثة أنواع من الشهادات في نظام واحد' : 'Three Certificate Types in One System'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'إنشاء جميع أنواع شهادات المعايرة من منصة واحدة'
                    : 'Create all types of calibration certificates from a single platform'}
                </p>
              </div>

              <div className="bg-white rounded-lg overflow-hidden shadow-md mb-12">
                <Dialog>
                  <DialogTrigger asChild>
                    <img 
                      src={certificates} 
                      alt="Certificate management dashboard showing three certificate type options: Test Certificate for calibration test certificates with detailed specifications and comprehensive testing results, Inspection Certificate for equipment inspection certificates with detailed technical specifications, Calibration Certificate for calibration certificates for equipment and instruments, each with create buttons, and search functionality to search by customer, certificate number, template, or machine" 
                      className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                    />
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl">
                    <img 
                      src={certificates} 
                      alt="Certificate management dashboard showing three certificate type options: Test Certificate for calibration test certificates with detailed specifications and comprehensive testing results, Inspection Certificate for equipment inspection certificates with detailed technical specifications, Calibration Certificate for calibration certificates for equipment and instruments, each with create buttons, and search functionality to search by customer, certificate number, template, or machine" 
                      className="w-full h-auto"
                    />
                  </DialogContent>
                </Dialog>
                <div className="p-6">
                  <h3 className={`font-black text-xl mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'لوحة إدارة الشهادات' : 'Certificate Management Dashboard'}
                  </h3>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'اختر نوع الشهادة وأنشئ شهادات جديدة بنقرة واحدة'
                      : 'Select certificate type and create new certificates with one click'}
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {certificateTypes.map((type, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-6 text-center">
                    <div className="bg-primary/10 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                      <type.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-black text-lg mb-2 text-[#000000]">{type.title}</h3>
                    <p className="text-gray-700 text-sm">{type.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Certificate Creation Process Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'عملية إنشاء سلسة' : 'Seamless Creation Process'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'من الاختيار إلى التوليد - بسيط وسريع'
                    : 'From selection to generation - simple and fast'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={certificateCreation} 
                        alt="Test Certificate creation form showing Select Customer and Machine section with Customer Name dropdown to select a customer and Machine Name dropdown to select a customer first, with Next button, and note that template will be automatically selected based on machine configuration, or default test certificate template will be used if no specific template is linked" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={certificateCreation} 
                        alt="Test Certificate creation form showing Select Customer and Machine section with Customer Name dropdown to select a customer and Machine Name dropdown to select a customer first, with Next button, and note that template will be automatically selected based on machine configuration, or default test certificate template will be used if no specific template is linked" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'الخطوة 1: اختيار العميل والآلة' : 'Step 1: Select Customer & Machine'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'يتم اختيار القالب المناسب تلقائياً بناءً على تكوين الآلة'
                        : 'Appropriate template is automatically selected based on machine configuration'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={certificateInfo} 
                        alt="Certificate information form with Draft status showing Certificate Number (auto-generated), Job Number, Item Number fields, Customer Information section with Arabian Drilling Company customer, address Adama, Dammam, Eastern Province, SA, 32220, Test Information with description adsfsdfs, specimen description Lux Meters, live certificate preview showing TEST CERTIFICATE header, certificate information with customer details, job number, item number, details of instrument and results including description of test, specimen Lux Meters, manufacturer Bindger, model MN1234, serial 123456, date tested 04 OCT 2025, due date 06 OCT 2025, test result section" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={certificateInfo} 
                        alt="Certificate information form with Draft status showing Certificate Number (auto-generated), Job Number, Item Number fields, Customer Information section with Arabian Drilling Company customer, address Adama, Dammam, Eastern Province, SA, 32220, Test Information with description adsfsdfs, specimen description Lux Meters, live certificate preview showing TEST CERTIFICATE header, certificate information with customer details, job number, item number, details of instrument and results including description of test, specimen Lux Meters, manufacturer Bindger, model MN1234, serial 123456, date tested 04 OCT 2025, due date 06 OCT 2025, test result section" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'الخطوة 2: ملء التفاصيل' : 'Step 2: Fill In Details'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'معاينة مباشرة للشهادة أثناء إدخال البيانات'
                        : 'Live preview of certificate while entering data'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Certificate Preview & Archive Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'المعاينة والأرشفة' : 'Preview & Archive'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'معاينة الشهادات قبل الإصدار وأرشيف جميع السجلات'
                    : 'Preview certificates before issuing and archive all records'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={certificatePreview} 
                        alt="Certificate preview showing Test Result PASS status, created on 10/5/2025, Details and Preview tabs, Customer Information with Arabian Drilling Company name, address Adema, Dammam, Eastern Province, SA, 32230, phone 0594735585, Test Information with Template Name Test Certificate, Test Description adsfsdfs, Date Tested 10/4/2025, Due Date 10/5/2025, Certificate Details showing Draft status with Certificate No, Job No, Item No, Equipment Information showing Machine Name Lux Meters, Manufacturer Bindger, Model No MN1234, Serial No 123456, with Edit button" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={certificatePreview} 
                        alt="Certificate preview showing Test Result PASS status, created on 10/5/2025, Details and Preview tabs, Customer Information with Arabian Drilling Company name, address Adema, Dammam, Eastern Province, SA, 32230, phone 0594735585, Test Information with Template Name Test Certificate, Test Description adsfsdfs, Date Tested 10/4/2025, Due Date 10/5/2025, Certificate Details showing Draft status with Certificate No, Job No, Item No, Equipment Information showing Machine Name Lux Meters, Manufacturer Bindger, Model No MN1234, Serial No 123456, with Edit button" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'معاينة الشهادة' : 'Certificate Preview'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'مراجعة جميع التفاصيل قبل الإصدار النهائي'
                        : 'Review all details before final issuance'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={certificateCards} 
                        alt="Certificate archive showing certificate cards with Arabian Drilling Company, Draft and PASS status badges, Template adsfsdfs for Bindger equipment dated 10/4/2025 with Next Calibration 10/5/2025, Template Certificate of Inspection for Memmert equipment dated 9/25/2025 with Next Calibration 9/25/2026, with View, Edit, Delete action buttons for each certificate" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={certificateCards} 
                        alt="Certificate archive showing certificate cards with Arabian Drilling Company, Draft and PASS status badges, Template adsfsdfs for Bindger equipment dated 10/4/2025 with Next Calibration 10/5/2025, Template Certificate of Inspection for Memmert equipment dated 9/25/2025 with Next Calibration 9/25/2026, with View, Edit, Delete action buttons for each certificate" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'أرشيف الشهادات' : 'Certificate Archive'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'تنظيم وإدارة جميع الشهادات الصادرة'
                        : 'Organize and manage all issued certificates'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Customer & Machinery Management Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'إدارة شاملة للعملاء والمعدات' : 'Comprehensive Customer & Equipment Management'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تتبع العملاء والآلات وجداول المعايرة في مكان واحد'
                    : 'Track customers, machinery, and calibration schedules in one place'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={customers} 
                        alt="Customer management interface showing total customers 4, search by name, email, or location, Sort by Name, grid/list view toggle, Export button, customer cards displaying Accurates (Mohammed Roshan, info@accurates.com.sa, +966 53 632 6303, Dammam, Khobar, KSA, 9/16/2025), Arabian Drilling Company (Abdullah, mohsn90@gmail.com, 0594735585, Dammam, Eastern Province, SA, 8/23/2025), Yhh (Y6y6, y6y@ss.com, 8y8, 10/11/2025), Zamil (Mourad, w@a.com, 826282288, Nim, Nn, Mienim, 9/16/2025) with View and Edit buttons" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={customers} 
                        alt="Customer management interface showing total customers 4, search by name, email, or location, Sort by Name, grid/list view toggle, Export button, customer cards displaying Accurates (Mohammed Roshan, info@accurates.com.sa, +966 53 632 6303, Dammam, Khobar, KSA, 9/16/2025), Arabian Drilling Company (Abdullah, mohsn90@gmail.com, 0594735585, Dammam, Eastern Province, SA, 8/23/2025), Yhh (Y6y6, y6y@ss.com, 8y8, 10/11/2025), Zamil (Mourad, w@a.com, 826282288, Nim, Nn, Mienim, 9/16/2025) with View and Edit buttons" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'قاعدة بيانات العملاء' : 'Customer Database'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'إدارة معلومات العملاء وتفاصيل الاتصال والموقع'
                        : 'Manage customer information, contact details, and location'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={machineries} 
                        alt="Machineries management showing search and filter with Status (All Statuses), Customer (All Customers), Sort By (Machine Name A-Z), grid/list view, showing Machinery Records (2) with 1-2 of 2 results, Lux Meters Active badge for Arabian Drilling Company (Model MN1234, Serial 123456, Next Cal 10/5/2025) with View, Edit, Delete buttons, Vibration Meters Active badge for Arabian Drilling Company (Model MA2344, Serial SL993994, Next Cal 7/31/2026) with View, Edit, Delete buttons" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={machineries} 
                        alt="Machineries management showing search and filter with Status (All Statuses), Customer (All Customers), Sort By (Machine Name A-Z), grid/list view, showing Machinery Records (2) with 1-2 of 2 results, Lux Meters Active badge for Arabian Drilling Company (Model MN1234, Serial 123456, Next Cal 10/5/2025) with View, Edit, Delete buttons, Vibration Meters Active badge for Arabian Drilling Company (Model MA2344, Serial SL993994, Next Cal 7/31/2026) with View, Edit, Delete buttons" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'إدارة الآلات' : 'Machinery Management'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'تتبع المعدات والجداول الزمنية للمعايرة والحالة'
                        : 'Track equipment, calibration schedules, and status'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dashboard & Analytics Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'لوحة معلومات وإدارة المستخدمين' : 'Dashboard & User Management'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تحكم في الوصول وإدارة المستخدمين بأذونات قائمة على الأدوار'
                    : 'Control access and manage users with role-based permissions'}
                </p>
              </div>

              <div className="bg-white rounded-lg overflow-hidden shadow-md">
                <Dialog>
                  <DialogTrigger asChild>
                    <img 
                      src={dashboard} 
                      alt="CalibrateX dashboard showing User Management section to manage client users and change your password, with user management card displaying Create, edit, and manage client users description and Go to User Management button, navigation menu showing Dashboard, Certificates, Client Machinery, Master dropdown, Configuration dropdown, English language selector, notification bell with 2 notifications, admin user dropdown" 
                      className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                    />
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl">
                    <img 
                      src={dashboard} 
                      alt="CalibrateX dashboard showing User Management section to manage client users and change your password, with user management card displaying Create, edit, and manage client users description and Go to User Management button, navigation menu showing Dashboard, Certificates, Client Machinery, Master dropdown, Configuration dropdown, English language selector, notification bell with 2 notifications, admin user dropdown" 
                      className="w-full h-auto"
                    />
                  </DialogContent>
                </Dialog>
                <div className="p-6">
                  <h3 className={`font-black text-xl mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'إدارة المستخدمين' : 'User Management'}
                  </h3>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'إنشاء وتعديل وإدارة مستخدمي العملاء مع التحكم في الوصول بناءً على الأدوار'
                      : 'Create, edit, and manage client users with role-based access control'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem/Solution Section */}
        <section className="py-16 bg-white">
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
                          ? 'إنشاء الشهادات يدوياً يستغرق وقتاً طويلاً'
                          : 'Manual certificate creation is time-consuming'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'صعوبة في تتبع جداول المعايرة'
                          : 'Difficulty tracking calibration schedules'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'تنسيق الشهادات غير متسق'
                          : 'Inconsistent certificate formatting'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'صعوبة في التحقق من صحة الشهادات'
                          : 'Difficult to verify certificate authenticity'}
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
                          ? 'إنشاء شهادات آلي بقوالب محددة مسبقاً'
                          : 'Automated certificate generation with pre-defined templates'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'تتبع تلقائي لجداول المعايرة والتنبيهات'
                          : 'Automatic calibration schedule tracking and alerts'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'شهادات احترافية متسقة في كل مرة'
                          : 'Consistent, professional certificates every time'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-gray-700">
                        {language === 'ar'
                          ? 'التحقق الفوري من رمز QR لجميع الشهادات'
                          : 'Instant QR code verification for all certificates'}
                      </span>
                    </li>
                  </ul>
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
                {language === 'ar' ? 'ميزات قوية للكفاءة' : 'Powerful Features for Efficiency'}
              </h2>
              <p className={`text-lg text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'كل ما تحتاجه لإدارة شهادات المعايرة بشكل احترافي'
                  : 'Everything you need for professional calibration certificate management'}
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
                {language === 'ar' ? 'حالات الاستخدام المثالية' : 'Ideal Use Cases'}
              </h2>
              <p className={`text-lg text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'مثالي لمختلف الصناعات والخدمات'
                  : 'Perfect for various industries and services'}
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
                {language === 'ar' ? 'الفوائد الرئيسية' : 'Key Benefits'}
              </h2>
              <p className={`text-lg text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'تحويل عمليات إدارة الشهادات الخاصة بك'
                  : 'Transform your certificate management operations'}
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
                {language === 'ar' ? 'النتائج النموذجية' : 'Typical Results'}
              </h3>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-4xl font-black text-primary mb-2">75%</div>
                  <p className="text-gray-700 text-sm">
                    {language === 'ar' ? 'تقليل في وقت الإنشاء' : 'Reduction in creation time'}
                  </p>
                </div>
                <div>
                  <div className="text-4xl font-black text-primary mb-2">100%</div>
                  <p className="text-gray-700 text-sm">
                    {language === 'ar' ? 'اتساق الشهادات' : 'Certificate consistency'}
                  </p>
                </div>
                <div>
                  <div className="text-4xl font-black text-primary mb-2">0</div>
                  <p className="text-gray-700 text-sm">
                    {language === 'ar' ? 'شهادات مفقودة' : 'Lost certificates'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-white">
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
              {language === 'ar' ? 'هل أنت مستعد لتبسيط إدارة شهاداتك؟' : 'Ready to Streamline Your Certificate Management?'}
            </h2>
            <p className={`text-lg mb-8 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? 'احصل على عرض توضيحي شخصي واكتشف كيف يمكن لنظامنا تحسين عمليات الشهادات الخاصة بك' : 'Get a personalized demo and discover how our system can improve your certification operations'}
            </p>
            <Button asChild variant="secondary" className="rounded-full" size="lg" data-testid="button-cta-request-demo">
              <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                {language === 'ar' ? 'طلب عرض توضيحي' : 'Request a Demo'}
              </Link>
            </Button>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 bg-gray-50">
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
                <div className="bg-white rounded-xl p-8 shadow-md">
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
                                  ? 'أخبرنا عن احتياجات إدارة الشهادات الخاصة بك...' 
                                  : 'Tell us about your certificate management needs...'} 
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

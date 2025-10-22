import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import {
  Ship,
  Package,
  FileText,
  Users,
  DollarSign,
  ShieldCheck,
  BarChart3,
  Lock,
  Globe,
  Truck,
  Plane,
  Train,
  Container,
  MapPin,
  Calendar,
  Bell,
  CheckCircle2,
  TrendingUp,
  Clock,
  Zap,
  Award,
  Eye,
  Settings,
  Download,
  Mail,
  Phone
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

import agentsCarriersImg from "@assets/Agents and Carriers_1761129207875.jpg";
import billOfLadingImg from "@assets/Bill of Lading_1761129207875.jpg";
import createShipmentImg from "@assets/Ceeate New Shipment_1761129207876.jpg";
import compliancesImg from "@assets/Compliances_1761129207876.jpg";
import containersImg from "@assets/Containers_1761129207876.jpg";
import customersImg from "@assets/Customers_1761129207877.jpg";
import dashboard2Img from "@assets/Dashboard 2_1761129207877.jpg";
import dashboardImg from "@assets/Dashboard_1761129207878.jpg";
import documentsImg from "@assets/Documents_1761129207878.jpg";
import integrationsImg from "@assets/Integrations_1761129207878.jpg";
import invoiceBillingImg from "@assets/Invoice and Billing_1761129207879.jpg";
import pickupRequestsImg from "@assets/Pickup Requests_1761129207879.jpg";
import seaFreightImg from "@assets/Sea Fright_1761129207880.jpg";
import shipmentsImg from "@assets/Shipments_1761129207880.jpg";
import vendorDirectoryImg from "@assets/Vendor Directory_1761129207880.jpg";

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

export default function FreightForwardingSystem() {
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
      title: language === 'ar' ? "إدارة الشحنات الذكية" : "Smart Shipment Management",
      description: language === 'ar' 
        ? "تتبع الشحنات من الحجز إلى التسليم عبر جميع وسائل النقل (البحري، الجوي، البري، السككي)"
        : "Track shipments from booking to delivery across all transport modes (sea, air, road, rail)",
      icon: Ship,
    },
    {
      title: language === 'ar' ? "تتبع الحاويات والبضائع" : "Container & Cargo Tracking",
      description: language === 'ar'
        ? "مراقبة موقع الحاويات في الوقت الفعلي مع دعم الحاويات القياسية والمبردة ومراقبة درجة الحرارة"
        : "Real-time container location monitoring with support for standard and refrigerated containers plus temperature tracking",
      icon: Container,
    },
    {
      title: language === 'ar' ? "إدارة المستندات الرقمية" : "Digital Document Management",
      description: language === 'ar'
        ? "توليد وإدارة بوليصة الشحن والفواتير التجارية وقوائم التعبئة والإقرارات الجمركية"
        : "Generate and manage Bills of Lading, commercial invoices, packing lists, and customs declarations",
      icon: FileText,
    },
    {
      title: language === 'ar' ? "شبكة الموردين والناقلين" : "Vendor & Carrier Network",
      description: language === 'ar'
        ? "دليل شامل للوكلاء والناقلين مع تقييمات الأداء وإدارة العقود"
        : "Comprehensive agent and carrier directory with performance ratings and contract management",
      icon: Users,
    },
    {
      title: language === 'ar' ? "الإدارة المالية" : "Financial Management",
      description: language === 'ar'
        ? "فواتير تلقائية متوافقة مع الزاتكا، تتبع الدفعات، إدارة المصروفات، ودعم العملات المتعددة"
        : "Automated ZATCA-compliant invoicing, payment tracking, expense management, and multi-currency support",
      icon: DollarSign,
    },
    {
      title: language === 'ar' ? "الامتثال التنظيمي" : "Compliance & Regulatory",
      description: language === 'ar'
        ? "الامتثال للفوترة الإلكترونية الزاتكا، إدارة شهادات سابر، وأتمتة الوثائق الجمركية"
        : "ZATCA e-invoicing compliance, SABER certificate management, and customs documentation automation",
      icon: ShieldCheck,
    },
    {
      title: language === 'ar' ? "إدارة علاقات العملاء" : "CRM & Customer Portal",
      description: language === 'ar'
        ? "إدارة العملاء المحتملين، توليد عروض الأسعار، بوابة الخدمة الذاتية، والتذكيرات التلقائية"
        : "Lead management, quote generation, customer self-service portal, and automated follow-up reminders",
      icon: Users,
    },
    {
      title: language === 'ar' ? "التحليلات والتقارير" : "Analytics & Reporting",
      description: language === 'ar'
        ? "لوحات معلومات KPI في الوقت الفعلي ومقاييس الأداء التشغيلي والتقارير المالية"
        : "Real-time KPI dashboards, operational performance metrics, and financial reporting",
      icon: BarChart3,
    },
    {
      title: language === 'ar' ? "التحكم في الوصول متعدد الأدوار" : "Multi-Role Access Control",
      description: language === 'ar'
        ? "أذونات قائمة على الأدوار مع المصادقة الآمنة وسجلات التدقيق الكاملة"
        : "Role-based permissions with secure authentication and complete activity logging",
      icon: Lock,
    },
  ];

  const benefits = [
    {
      title: language === 'ar' ? "كفاءة محسّنة" : "Enhanced Efficiency",
      description: language === 'ar'
        ? "تبسيط العمليات من الحجز إلى التسليم مع الأتمتة الكاملة"
        : "Streamline operations from booking to delivery with complete automation",
      icon: TrendingUp,
    },
    {
      title: language === 'ar' ? "رؤية في الوقت الفعلي" : "Real-Time Visibility",
      description: language === 'ar'
        ? "تتبع جميع الشحنات والحاويات والمستندات في الوقت الفعلي"
        : "Track all shipments, containers, and documents in real-time",
      icon: Eye,
    },
    {
      title: language === 'ar' ? "الامتثال التلقائي" : "Automated Compliance",
      description: language === 'ar'
        ? "تلبية متطلبات الزاتكا وسابر والجمارك تلقائياً"
        : "Automatically meet ZATCA, SABER, and customs requirements",
      icon: CheckCircle2,
    },
    {
      title: language === 'ar' ? "توفير التكاليف" : "Cost Savings",
      description: language === 'ar'
        ? "تقليل الوقت الإداري وتحسين إدارة الموارد"
        : "Reduce administrative time and optimize resource management",
      icon: DollarSign,
    },
    {
      title: language === 'ar' ? "رضا العملاء المحسّن" : "Improved Customer Satisfaction",
      description: language === 'ar'
        ? "بوابة الخدمة الذاتية والتحديثات الفورية تحسّن تجربة العميل"
        : "Self-service portal and instant updates improve customer experience",
      icon: Award,
    },
    {
      title: language === 'ar' ? "قرارات مبنية على البيانات" : "Data-Driven Decisions",
      description: language === 'ar'
        ? "التحليلات والتقارير الشاملة تدعم القرارات الاستراتيجية"
        : "Comprehensive analytics and reports support strategic decision-making",
      icon: BarChart3,
    },
  ];

  const useCases = [
    {
      title: language === 'ar' ? "الشحن البحري الدولي" : "International Sea Freight",
      description: language === 'ar'
        ? "إدارة شحنات الحاويات من الموانئ الصينية إلى جدة والدمام مع التتبع الكامل"
        : "Manage container shipments from Chinese ports to Jeddah and Dammam with full tracking",
      icon: Ship,
    },
    {
      title: language === 'ar' ? "النقل الجوي السريع" : "Express Air Freight",
      description: language === 'ar'
        ? "شحنات جوية سريعة مع المعالجة الجمركية والتسليم في نفس اليوم"
        : "Expedited air shipments with customs clearance and same-day delivery",
      icon: Plane,
    },
    {
      title: language === 'ar' ? "النقل البري المحلي" : "Local Road Transport",
      description: language === 'ar'
        ? "نقل المسافات القصيرة والطويلة عبر المملكة مع تحسين المسار"
        : "Short and long-haul transportation across KSA with route optimization",
      icon: Truck,
    },
    {
      title: language === 'ar' ? "اللوجستيات متعددة الوسائط" : "Multimodal Logistics",
      description: language === 'ar'
        ? "التنسيق السلس بين وسائل النقل المتعددة (البحر، الجو، البر، السكك الحديدية)"
        : "Seamless coordination across multiple transport modes (sea, air, road, rail)",
      icon: Globe,
    },
  ];

  const faqs = [
    {
      question: language === 'ar' 
        ? "ما وسائل النقل المدعومة في النظام؟"
        : "What transport modes are supported in the system?",
      answer: language === 'ar'
        ? "يدعم النظام جميع وسائل النقل الرئيسية: الشحن البحري (حاويات FCL/LCL)، والشحن الجوي، والنقل البري، والسكك الحديدية. يمكنك إدارة الشحنات متعددة الوسائط التي تجمع بين وسائل نقل مختلفة في رحلة واحدة."
        : "The system supports all major transport modes: sea freight (FCL/LCL containers), air freight, road transport, and rail. You can manage multimodal shipments that combine different transport methods in a single journey.",
    },
    {
      question: language === 'ar'
        ? "كيف يتعامل النظام مع الامتثال للزاتكا؟"
        : "How does the system handle ZATCA compliance?",
      answer: language === 'ar'
        ? "النظام يولد تلقائياً فواتير إلكترونية متوافقة مع الزاتكا مع جميع الحقول المطلوبة، أكواد QR، والتوقيعات الرقمية. يتتبع حالة التقديم ويوفر تقارير امتثال كاملة. يتم التكامل المباشر مع منصة الزاتكا للتقديم في الوقت الفعلي."
        : "The system automatically generates ZATCA-compliant e-invoices with all required fields, QR codes, and digital signatures. It tracks submission status and provides complete compliance reporting. Direct integration with ZATCA platform for real-time submission.",
    },
    {
      question: language === 'ar'
        ? "هل يمكنني تتبع درجة حرارة الحاويات المبردة؟"
        : "Can I track temperature for refrigerated containers?",
      answer: language === 'ar'
        ? "نعم، النظام يدعم مراقبة درجة الحرارة في الوقت الفعلي للحاويات المبردة (Reefer). يمكنك ضبط نطاقات درجة الحرارة وتلقي تنبيهات فورية إذا تجاوزت درجة الحرارة الحدود المحددة، مما يضمن سلامة البضائع الحساسة للحرارة."
        : "Yes, the system supports real-time temperature monitoring for refrigerated (Reefer) containers. You can set temperature ranges and receive instant alerts if temperatures exceed defined limits, ensuring the safety of temperature-sensitive cargo.",
    },
    {
      question: language === 'ar'
        ? "ما أنواع المستندات التي يمكن إدارتها؟"
        : "What types of documents can be managed?",
      answer: language === 'ar'
        ? "يمكن إدارة جميع مستندات الشحن: بوالص الشحن (Master/House B/L)، الفواتير التجارية، قوائم التعبئة، الإقرارات الجمركية، شهادات المنشأ، شهادات سابر، وثائق التأمين، والعقود. النظام يدعم الرفع والتحقق والتخزين الآمن مع التوقيعات الإلكترونية."
        : "All shipping documents can be managed: Bills of Lading (Master/House B/L), commercial invoices, packing lists, customs declarations, certificates of origin, SABER certificates, insurance documents, and contracts. The system supports upload, verification, and secure storage with electronic signatures.",
    },
    {
      question: language === 'ar'
        ? "هل يوفر النظام بوابة للعملاء؟"
        : "Does the system provide a customer portal?",
      answer: language === 'ar'
        ? "نعم، بوابة العملاء المتكاملة تسمح للعملاء بتتبع شحناتهم، عرض المستندات، طلب عروض الأسعار، جدولة عمليات الاستلام، وعرض الفواتير والدفعات. البوابة متاحة على الويب والموبايل مع تحديثات فورية ودعم ثنائي اللغة (إنجليزي/عربي)."
        : "Yes, the integrated customer portal allows clients to track their shipments, view documents, request quotes, schedule pickups, and view invoices and payments. The portal is available on web and mobile with real-time updates and bilingual support (English/Arabic).",
    },
    {
      question: language === 'ar'
        ? "كيف يتكامل النظام مع الأنظمة الأخرى؟"
        : "How does the system integrate with other systems?",
      answer: language === 'ar'
        ? "يوفر النظام واجهات برمجة التطبيقات (APIs) الشاملة وقدرات الـ webhook للتكامل مع خطوط الشحن، منصات الجمارك (مثل FASAH)، بوابات الدفع، وأنظمة تخطيط موارد المؤسسات. تشمل التكاملات المدمجة Maersk API وFASAH Customs وبوابات الدفع الرئيسية."
        : "The system provides comprehensive APIs and webhook capabilities for integration with shipping lines, customs platforms (like FASAH), payment gateways, and ERP systems. Built-in integrations include Maersk API, FASAH Customs, and major payment gateways.",
    },
  ];

  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "نظام إدارة الشحن والخدمات اللوجستية | أكيوريت"
          : "Freight Forwarding & Logistics Management System | Accurates"}
        description={language === 'ar'
          ? "نظام شامل لإدارة الشحن والخدمات اللوجستية للشركات السعودية. تتبع في الوقت الفعلي، امتثال للزاتكا، إدارة متعددة الوسائط."
          : "Comprehensive freight forwarding and logistics management system for Saudi businesses. Real-time tracking, ZATCA compliance, multimodal management."}
        keywords={["freight forwarding", "logistics management", "Saudi Arabia", "ZATCA compliance", "container tracking", "shipping management", "customs clearance", "multimodal transport", "bill of lading"]}
        canonicalUrl={`https://accurates.com.sa${language === 'ar' ? '/ar' : ''}/custom-web-apps/freight-forwarding`}
        enableAutoHreflang={true}
      />

      <main className="overflow-hidden">
        {/* Hero Section with Custom SVG Banner */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 py-16 md:py-24">
            {/* Custom SVG Banner */}
            <div className="max-w-5xl mx-auto mb-8">
              <svg viewBox="0 0 800 200" className="w-full h-auto">
                {/* Shipping containers */}
                <rect x="50" y="80" width="80" height="60" fill="#2563eb" opacity="0.8" rx="4"/>
                <rect x="140" y="80" width="80" height="60" fill="#0891b2" opacity="0.8" rx="4"/>
                <rect x="230" y="80" width="80" height="60" fill="#2563eb" opacity="0.8" rx="4"/>
                
                {/* Ship */}
                <path d="M 400 100 L 500 100 L 520 140 L 380 140 Z" fill="#1e40af" opacity="0.9"/>
                <rect x="420" y="70" width="60" height="30" fill="#3b82f6" opacity="0.8"/>
                
                {/* Plane */}
                <path d="M 600 80 L 650 90 L 670 85 L 680 90 L 670 95 L 650 110 L 600 100 Z" fill="#0891b2" opacity="0.9"/>
                <circle cx="620" cy="95" r="8" fill="#06b6d4" opacity="0.8"/>
                
                {/* Truck */}
                <rect x="50" y="160" width="100" height="30" fill="#0d9488" opacity="0.8" rx="4"/>
                <circle cx="70" cy="195" r="8" fill="#1e293b"/>
                <circle cx="130" cy="195" r="8" fill="#1e293b"/>
                
                {/* Globe/Network */}
                <circle cx="720" cy="100" r="50" fill="none" stroke="#06b6d4" strokeWidth="3" opacity="0.6"/>
                <circle cx="720" cy="100" r="35" fill="none" stroke="#0891b2" strokeWidth="2" opacity="0.6"/>
                <line x1="670" y1="100" x2="770" y2="100" stroke="#06b6d4" strokeWidth="2" opacity="0.6"/>
                <line x1="720" y1="50" x2="720" y2="150" stroke="#06b6d4" strokeWidth="2" opacity="0.6"/>
              </svg>
            </div>

            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6">
                <Ship className="h-5 w-5" />
                <span className="text-sm font-bold">
                  {language === 'ar' ? 'حلول متعددة الوسائط' : 'Multimodal Solutions'}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
                {language === 'ar' 
                  ? 'نظام إدارة الشحن والخدمات اللوجستية'
                  : 'Freight Forwarding & Logistics Management System'}
              </h1>
              <p className="text-lg md:text-xl mb-8 mx-auto max-w-2xl">
                {language === 'ar' 
                  ? 'منصة شاملة لإدارة الشحنات عبر جميع وسائل النقل (البحري، الجوي، البري، السككي) مع الامتثال الكامل للزاتكا وسابر'
                  : 'Comprehensive platform for managing shipments across all transport modes (sea, air, road, rail) with full ZATCA and SABER compliance'}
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
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'لوحة معلومات شاملة' : 'Comprehensive Dashboard Overview'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'مراقبة جميع الشحنات والحاويات والمستندات من لوحة معلومات واحدة'
                    : 'Monitor all shipments, containers, and documents from a single dashboard'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={dashboardImg} 
                        alt="Freight forwarding dashboard showing total shipments, in transit, pending pickup, and delivered metrics with analytics charts and active alerts" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={dashboardImg} 
                        alt="Freight forwarding dashboard showing total shipments, in transit, pending pickup, and delivered metrics with analytics charts and active alerts" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'لوحة المعلومات الرئيسية' : 'Main Dashboard'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'مقاييس الأداء الرئيسية والتحليلات والتنبيهات الفعالة في الوقت الفعلي'
                        : 'Real-time KPIs, analytics charts, and active alerts for operations'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={dashboard2Img} 
                        alt="Container overview showing breakdown by type (20ft, 40ft, reefer) with recent activity tracking and shipment status distribution" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={dashboard2Img} 
                        alt="Container overview showing breakdown by type (20ft, 40ft, reefer) with recent activity tracking and shipment status distribution" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'نظرة عامة على الحاويات' : 'Container Overview'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'تصنيف الحاويات حسب النوع والنشاط الحديث وتوزيع الحالة'
                        : 'Container breakdown by type, recent activity, and status distribution'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Shipment Management Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'إدارة الشحنات الذكية' : 'Smart Shipment Management'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'إنشاء وتتبع وإدارة الشحنات عبر جميع وسائل النقل'
                    : 'Create, track, and manage shipments across all transport modes'}
                </p>
              </div>

              <div className="space-y-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={shipmentsImg} 
                        alt="Shipments table showing all shipments with mode (sea, air, road), origin, destination, carrier, BL number, date, and status" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={shipmentsImg} 
                        alt="Shipments table showing all shipments with mode (sea, air, road), origin, destination, carrier, BL number, date, and status" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-6">
                    <h3 className={`font-black text-xl mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'جدول الشحنات' : 'Shipments Table'}
                    </h3>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'عرض شامل لجميع الشحنات مع الفلاتر حسب الحالة والوسيلة والناقل'
                        : 'Comprehensive view of all shipments with filters by status, mode, and carrier'}
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-white rounded-lg overflow-hidden shadow-md">
                    <Dialog>
                      <DialogTrigger asChild>
                        <img 
                          src={createShipmentImg} 
                          alt="Create new shipment wizard showing step-by-step process for freight mode, packages, cargo description, and routing" 
                          className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                        />
                      </DialogTrigger>
                      <DialogContent className="max-w-5xl">
                        <img 
                          src={createShipmentImg} 
                          alt="Create new shipment wizard showing step-by-step process for freight mode, packages, cargo description, and routing" 
                          className="w-full h-auto"
                        />
                      </DialogContent>
                    </Dialog>
                    <div className="p-4">
                      <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'إنشاء شحنة جديدة' : 'Create New Shipment'}
                      </h3>
                      <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar'
                          ? 'معالج خطوة بخطوة لإنشاء شحنات جديدة مع جميع التفاصيل'
                          : 'Step-by-step wizard for creating new shipments with all details'}
                      </p>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg overflow-hidden shadow-md">
                    <Dialog>
                      <DialogTrigger asChild>
                        <img 
                          src={seaFreightImg} 
                          alt="Sea freight shipments view showing active ocean shipments with containers, routes, ETD, ETA, and tracking status" 
                          className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                        />
                      </DialogTrigger>
                      <DialogContent className="max-w-5xl">
                        <img 
                          src={seaFreightImg} 
                          alt="Sea freight shipments view showing active ocean shipments with containers, routes, ETD, ETA, and tracking status" 
                          className="w-full h-auto"
                        />
                      </DialogContent>
                    </Dialog>
                    <div className="p-4">
                      <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'الشحن البحري' : 'Sea Freight'}
                      </h3>
                      <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar'
                          ? 'تتبع الشحنات البحرية مع تفاصيل الحاويات والمسارات'
                          : 'Track ocean shipments with container details and route information'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Container & Cargo Tracking Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'تتبع الحاويات والبضائع' : 'Container & Cargo Tracking'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'مراقبة في الوقت الفعلي لموقع الحاويات ودرجة الحرارة والحالة'
                    : 'Real-time monitoring of container location, temperature, and status'}
                </p>
              </div>

              <div className="bg-white rounded-lg overflow-hidden shadow-md">
                <Dialog>
                  <DialogTrigger asChild>
                    <img 
                      src={containersImg} 
                      alt="Containers inventory showing total containers, in transit, refrigerated, and empty/available with detailed tracking table" 
                      className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                    />
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl">
                    <img 
                      src={containersImg} 
                      alt="Containers inventory showing total containers, in transit, refrigerated, and empty/available with detailed tracking table" 
                      className="w-full h-auto"
                    />
                  </DialogContent>
                </Dialog>
                <div className="p-6">
                  <h3 className={`font-black text-xl mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'مخزون الحاويات' : 'Container Inventory'}
                  </h3>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'تتبع جميع الحاويات حسب النوع والحالة مع الموقع الحالي والوزن والمسار'
                      : 'Track all containers by type and status with current location, weight, and route'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Document Management Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'إدارة المستندات الرقمية' : 'Digital Document Management'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'توليد وإدارة جميع مستندات الشحن إلكترونياً'
                    : 'Generate and manage all shipping documents electronically'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={billOfLadingImg} 
                        alt="Bills of Lading management showing master and house B/L documents with shipment details and upload status" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={billOfLadingImg} 
                        alt="Bills of Lading management showing master and house B/L documents with shipment details and upload status" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'بوليصة الشحن' : 'Bills of Lading'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'إدارة بوليصات الشحن الرئيسية والفرعية مع حالة الرفع'
                        : 'Manage Master and House B/L documents with upload status'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={documentsImg} 
                        alt="Document repository showing centralized storage for all shipping and compliance documents with categorization and verification status" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={documentsImg} 
                        alt="Document repository showing centralized storage for all shipping and compliance documents with categorization and verification status" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'مستودع المستندات' : 'Document Repository'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'تخزين مركزي لجميع مستندات الشحن والامتثال مع التصنيف'
                        : 'Centralized storage for all shipping and compliance documents with categorization'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vendor & Partner Management Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'شبكة الشركاء والموردين' : 'Partner & Vendor Network'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'إدارة شبكة الوكلاء والناقلين والموردين'
                    : 'Manage your network of agents, carriers, and vendors'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={agentsCarriersImg} 
                        alt="Agents and carriers directory showing partner profiles with transport modes, contact information, and locations" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={agentsCarriersImg} 
                        alt="Agents and carriers directory showing partner profiles with transport modes, contact information, and locations" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'الوكلاء والناقلون' : 'Agents & Carriers'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'دليل شامل للوكلاء والناقلين مع معلومات الاتصال والأداء'
                        : 'Comprehensive directory of agents and carriers with contact and performance info'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={vendorDirectoryImg} 
                        alt="Vendor directory showing service providers, trucking companies, and suppliers with contracts and ratings" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={vendorDirectoryImg} 
                        alt="Vendor directory showing service providers, trucking companies, and suppliers with contracts and ratings" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'دليل الموردين' : 'Vendor Directory'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'إدارة مقدمي الخدمات وشركات النقل والموردين مع العقود والتقييمات'
                        : 'Manage service providers, trucking companies, and suppliers with contracts and ratings'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Financial Management & Compliance Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'الإدارة المالية والامتثال' : 'Financial Management & Compliance'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'فواتير تلقائية مع الامتثال الكامل للزاتكا وسابر'
                    : 'Automated invoicing with full ZATCA and SABER compliance'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={invoiceBillingImg} 
                        alt="Invoices and billing management showing total invoiced, outstanding, overdue amounts with payment tracking" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={invoiceBillingImg} 
                        alt="Invoices and billing management showing total invoiced, outstanding, overdue amounts with payment tracking" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'الفواتير والفوترة' : 'Invoices & Billing'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'إدارة الفواتير مع تتبع الدفعات والتنبيهات بالمتأخرات'
                        : 'Invoice management with payment tracking and overdue alerts'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={compliancesImg} 
                        alt="ZATCA e-invoicing compliance dashboard showing submitted invoices, pending submissions, and compliance rate" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={compliancesImg} 
                        alt="ZATCA e-invoicing compliance dashboard showing submitted invoices, pending submissions, and compliance rate" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'الامتثال للزاتكا' : 'ZATCA Compliance'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'فواتير إلكترونية متوافقة مع الزاتكا مع معدل امتثال 99.8%'
                        : 'ZATCA-compliant e-invoicing with 99.8% compliance rate'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CRM & Operations Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'إدارة العملاء والعمليات' : 'Customer & Operations Management'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'إدارة العملاء وطلبات الاستلام والعمليات اليومية'
                    : 'Manage customers, pickup requests, and daily operations'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={customersImg} 
                        alt="Customer directory showing total customers, active accounts, total shipments, and outstanding accounts receivable" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={customersImg} 
                        alt="Customer directory showing total customers, active accounts, total shipments, and outstanding accounts receivable" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'دليل العملاء' : 'Customer Directory'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'إدارة حسابات العملاء مع معلومات الاتصال والشحنات'
                        : 'Manage customer accounts with contact information and shipments'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg overflow-hidden shadow-md">
                  <Dialog>
                    <DialogTrigger asChild>
                      <img 
                        src={pickupRequestsImg} 
                        alt="Pickup requests management showing pending, scheduled, and completed pickups with driver assignments" 
                        className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <img 
                        src={pickupRequestsImg} 
                        alt="Pickup requests management showing pending, scheduled, and completed pickups with driver assignments" 
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-4">
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'طلبات الاستلام' : 'Pickup Requests'}
                    </h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? 'جدولة وإدارة طلبات استلام البضائع مع تعيين السائقين'
                        : 'Schedule and manage cargo pickup requests with driver assignments'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Integrations Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'التكاملات وواجهات برمجة التطبيقات' : 'Integrations & API Connectivity'}
                </h2>
                <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'التكامل مع خطوط الشحن وأنظمة الجمارك والأنظمة الخارجية'
                    : 'Integrate with shipping lines, customs systems, and external platforms'}
                </p>
              </div>

              <div className="bg-white rounded-lg overflow-hidden shadow-md">
                <Dialog>
                  <DialogTrigger asChild>
                    <img 
                      src={integrationsImg} 
                      alt="API integrations dashboard showing active integrations with shipping lines, customs platforms, and ERP systems" 
                      className="w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                    />
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl">
                    <img 
                      src={integrationsImg} 
                      alt="API integrations dashboard showing active integrations with shipping lines, customs platforms, and ERP systems" 
                      className="w-full h-auto"
                    />
                  </DialogContent>
                </Dialog>
                <div className="p-6">
                  <h3 className={`font-black text-xl mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'التكاملات النشطة' : 'Active Integrations'}
                  </h3>
                  <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'ربط مباشر مع Maersk API وFASAH Customs والمنصات الأخرى مع معدل نجاح 99%'
                      : 'Direct connection with Maersk API, FASAH Customs, and other platforms with 99% success rate'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features Grid */}
        <section id="features" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'الميزات الرئيسية' : 'Key Features'}
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'كل ما تحتاجه لإدارة عمليات الشحن والخدمات اللوجستية بكفاءة'
                  : 'Everything you need to manage freight forwarding and logistics operations efficiently'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {keyFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 bg-primary/10 p-3 rounded-lg">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-right' : ''}`}>{feature.title}</h3>
                        <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-right' : ''}`}>{feature.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Use Cases Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'حالات الاستخدام' : 'Use Cases'}
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'حلول مصممة خصيصاً لاحتياجات اللوجستيات المختلفة'
                  : 'Solutions tailored for different logistics needs'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {useCases.map((useCase, index) => {
                const Icon = useCase.icon;
                return (
                  <div key={index} className="bg-gray-50 p-8 rounded-lg">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className={`font-black text-xl ${language === 'ar' ? 'text-right' : ''}`}>{useCase.title}</h3>
                    </div>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>{useCase.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'الفوائد' : 'Benefits'}
              </h2>
              <p className={`text-lg text-gray-700 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'لماذا تختار نظامنا لإدارة الشحن والخدمات اللوجستية'
                  : 'Why choose our freight forwarding and logistics management system'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
                    <div className="inline-block bg-primary/10 p-4 rounded-full mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className={`font-black text-lg mb-2 ${language === 'ar' ? 'text-center' : ''}`}>{benefit.title}</h3>
                    <p className={`text-gray-700 text-sm ${language === 'ar' ? 'text-center' : ''}`}>{benefit.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
                </h2>
              </div>

              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className={`text-left ${language === 'ar' ? 'text-right' : ''}`}>
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
                <h2 className={`text-3xl md:text-4xl font-black mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
                  {language === 'ar' 
                    ? 'جاهز لتحويل عمليات الشحن الخاصة بك؟'
                    : 'Ready to Transform Your Freight Operations?'}
                </h2>
                <p className={`text-lg mb-8 ${language === 'ar' ? 'text-center' : ''}`}>
                  {language === 'ar'
                    ? 'تواصل معنا اليوم للحصول على عرض توضيحي مخصص لنظام إدارة الشحن والخدمات اللوجستية'
                    : 'Contact us today for a personalized demo of our freight forwarding and logistics management system'}
                </p>
              </div>

              <div className="bg-white rounded-lg p-8 shadow-lg">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700">{language === 'ar' ? 'الاسم' : 'Name'}</FormLabel>
                            <FormControl>
                              <Input {...field} className="bg-white" data-testid="input-name" />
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
                            <FormLabel className="text-gray-700">{language === 'ar' ? 'البريد الإلكتروني' : 'Email'}</FormLabel>
                            <FormControl>
                              <Input {...field} type="email" className="bg-white" data-testid="input-email" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700">{language === 'ar' ? 'رقم الهاتف' : 'Phone'}</FormLabel>
                            <FormControl>
                              <Input {...field} type="tel" className="bg-white" data-testid="input-phone" />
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
                            <FormLabel className="text-gray-700">{language === 'ar' ? 'الشركة' : 'Company'}</FormLabel>
                            <FormControl>
                              <Input {...field} className="bg-white" data-testid="input-company" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-700">{language === 'ar' ? 'الرسالة' : 'Message'}</FormLabel>
                          <FormControl>
                            <Textarea {...field} rows={4} className="bg-white" data-testid="input-message" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="text-center">
                      <Button 
                        type="submit" 
                        size="lg" 
                        className="rounded-full bg-primary hover:bg-primary/90 text-white px-8"
                        disabled={isSubmitting}
                        data-testid="button-submit-form"
                      >
                        {isSubmitting 
                          ? (language === 'ar' ? 'جاري الإرسال...' : 'Sending...') 
                          : (language === 'ar' ? 'إرسال الرسالة' : 'Send Message')}
                      </Button>
                    </div>
                  </form>
                </Form>
              </div>

              <div className="mt-8 text-center">
                <p className="text-sm mb-4">
                  {language === 'ar' ? 'أو تواصل معنا مباشرة:' : 'Or contact us directly:'}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <a href="mailto:info@accurates.com.sa" className="flex items-center gap-2 hover:underline">
                    <Mail className="h-5 w-5" />
                    <span>info@accurates.com.sa</span>
                  </a>
                  <a href="tel:+966112293144" className="flex items-center gap-2 hover:underline">
                    <Phone className="h-5 w-5" />
                    <span dir="ltr">+966 11 229 3144</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

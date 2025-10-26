import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import {
  Shield,
  Users,
  Lock,
  RefreshCw,
  HeadphonesIcon,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  Truck,
  MessageSquare,
  Wrench,
  FileCheck,
  Drill,
  Ship,
  Mail,
  Phone,
  MapPin,
  ExternalLink
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import industrySALogo from "@assets/Industry SA Logo_1761069181920.jpg";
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

export default function CustomWebApps() {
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
          ? 'طلب عرض سعر لتطبيق ويب مخصص'
          : 'Request quote for custom web application'
      });
      toast({
        title: language === 'ar' ? "تم إرسال الطلب بنجاح!" : "Request sent successfully!",
        description: language === 'ar' ? "سنتواصل معك قريباً مع عرض سعر مخصص." : "We'll contact you soon with a custom quote.",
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

  const webApps = [
    {
      title: language === 'ar' ? "نظام إدارة السلامة في مكان العمل" : "Workplace Safety Management System",
      features: language === 'ar' 
        ? ["الإبلاغ عن الحوادث وتتبعها", "مراقبة الامتثال للسلامة", "إدارة تقييم المخاطر"]
        : ["Incident reporting and tracking", "Safety compliance monitoring", "Risk assessment management"],
      icon: AlertTriangle,
    },
    {
      title: language === 'ar' ? "نظام إدارة النقل" : "Transportation Management System",
      features: language === 'ar'
        ? ["تتبع ومراقبة الأسطول", "تحسين المسار", "تحليلات أداء السائق"]
        : ["Fleet tracking and monitoring", "Route optimization", "Driver performance analytics"],
      icon: Truck,
    },
    {
      title: language === 'ar' ? "نظام إدارة تذاكر الواتساب" : "WhatsApp Ticket Management System",
      features: language === 'ar'
        ? ["إنشاء تذاكر آلي", "دعم متعدد القنوات", "إشعارات في الوقت الفعلي"]
        : ["Automated ticket creation", "Multi-channel support", "Real-time notifications"],
      icon: MessageSquare,
    },
    {
      title: language === 'ar' ? "منصة مكتب خدمة المؤسسات" : "Enterprise Service Desk Platform",
      features: language === 'ar'
        ? ["إدارة خدمات تكنولوجيا المعلومات", "تتبع الأصول", "تكامل قاعدة المعرفة"]
        : ["IT service management", "Asset tracking", "Knowledge base integration"],
      icon: HeadphonesIcon,
    },
    {
      title: language === 'ar' ? "نظام إدارة شهادات المعايرة" : "Calibration Certificate Management System",
      features: language === 'ar'
        ? ["تتبع الشهادات", "جدولة المعايرة", "تقارير الامتثال"]
        : ["Certificate tracking", "Calibration scheduling", "Compliance reporting"],
      icon: FileCheck,
    },
    {
      title: language === 'ar' ? "نظام إدارة المنصات" : "Rig Management System",
      features: language === 'ar'
        ? ["مراقبة المعدات", "جدولة الصيانة", "تحليلات الأداء"]
        : ["Equipment monitoring", "Maintenance scheduling", "Performance analytics"],
      icon: Drill,
    },
    {
      title: language === 'ar' ? "نظام إدارة الشحن والخدمات اللوجستية" : "Freight Forwarding & Logistics",
      features: language === 'ar'
        ? ["تتبع متعدد الوسائط", "امتثال الزاتكا", "إدارة الحاويات"]
        : ["Multimodal tracking", "ZATCA compliance", "Container management"],
      icon: Ship,
    },
  ];

  const benefits = [
    {
      title: language === 'ar' ? "حلول مخصصة 100%" : "100% Custom Solutions",
      description: language === 'ar' ? "تطبيقات مصممة خصيصاً لاحتياجات عملك الفريدة." : "Applications designed specifically for your unique business needs.",
      icon: Wrench,
    },
    {
      title: language === 'ar' ? "دعم سعودي محلي" : "Local Saudi Support",
      description: language === 'ar' ? "فريق خبراء محلي يفهم السوق السعودي." : "Local expert team that understands the Saudi market.",
      icon: Users,
    },
    {
      title: language === 'ar' ? "أمان متقدم" : "Advanced Security",
      description: language === 'ar' ? "حماية عالية المستوى لبياناتك الحساسة." : "High-level protection for your sensitive data.",
      icon: Lock,
    },
    {
      title: language === 'ar' ? "تكامل سلس" : "Seamless Integration",
      description: language === 'ar' ? "تكامل سهل مع أنظمتك الحالية." : "Easy integration with your existing systems.",
      icon: RefreshCw,
    },
    {
      title: language === 'ar' ? "دعم مستمر" : "Ongoing Support",
      description: language === 'ar' ? "صيانة وتحديثات مستمرة لتطبيقك." : "Continuous maintenance and updates for your application.",
      icon: Shield,
    },
    {
      title: language === 'ar' ? "حلول قابلة للتوسع" : "Scalable Solutions",
      description: language === 'ar' ? "حلول تنمو مع عملك." : "Solutions that grow with your business.",
      icon: TrendingUp,
    },
  ];

  const faqs = [
    {
      question: language === 'ar' ? "كم من الوقت يستغرق تطوير تطبيق ويب مخصص؟" : "How long does it take to develop a custom web application?",
      answer: language === 'ar' ? "يختلف وقت التطوير بناءً على التعقيد. عادة، تتراوح المشاريع من 4 إلى 12 أسبوعاً." : "Development time varies based on complexity. Typically, projects range from 4–12 weeks.",
    },
    {
      question: language === 'ar' ? "هل تدعمون التطبيقات متعددة اللغات؟" : "Do you support multilingual applications?",
      answer: language === 'ar' ? "نعم، ندعم كلاً من الإنجليزية والعربية (RTL)." : "Yes, we support both English and Arabic (RTL).",
    },
    {
      question: language === 'ar' ? "ما التقنيات التي تستخدمونها؟" : "What technologies do you use?",
      answer: language === 'ar' ? "نستخدم أطر عمل حديثة على مستوى المؤسسات للأمان وقابلية التوسع." : "We use modern, enterprise-grade frameworks for security and scalability.",
    },
    {
      question: language === 'ar' ? "هل تقدمون خدمات الصيانة بعد التسليم؟" : "Do you provide maintenance services after delivery?",
      answer: language === 'ar' ? "نعم، نقدم الصيانة والتحديثات والدعم المستمر." : "Yes, we provide continuous maintenance, updates, and support.",
    },
    {
      question: language === 'ar' ? "كيف تضمنون أمان التطبيق؟" : "How do you ensure application security?",
      answer: language === 'ar' ? "نتبع أفضل الممارسات في التشفير والتحكم في الوصول والامتثال لقانون حماية البيانات الشخصية." : "We follow best practices in encryption, access control, and PDPL compliance.",
    },
  ];

  return (
    <>
      <SEO
        title="Custom Web Apps from Accurates | Enterprise Solutions Saudi Arabia"
        description="Enterprise-grade custom web applications tailored for Saudi businesses. From workplace safety to fleet management - we build solutions that grow with your business."
        keywords={[
          "custom web applications Saudi Arabia",
          "enterprise web development",
          "workplace safety management system",
          "fleet management software",
          "custom ERP solutions",
          "Saudi business software",
          "Industry.sa registered provider"
        ]}
        canonicalUrl={`https://accurates.com.sa${language === 'ar' ? '/ar' : ''}/custom-web-apps`}
        enableAutoHreflang={true}
        ogType="website"
      />

      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                {language === 'ar' ? 'تطبيقات ويب مخصصة من أكيوريت' : 'Custom Web Apps from Accurates'}
              </h1>
              <p className="text-lg mb-6 mx-auto">
                {language === 'ar' 
                  ? 'حلول مخصصة على مستوى المؤسسات مصممة للشركات السعودية وما بعدها.'
                  : 'Enterprise-grade custom solutions tailored for Saudi businesses and beyond.'}
              </p>
              <Dialog open={isDemoDialogOpen} onOpenChange={setIsDemoDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="lg" className="rounded-full bg-white text-primary hover:bg-gray-100" data-testid="button-hero-request-quote">
                    {language === 'ar' ? 'طلب عرض سعر' : 'Request Quote'}
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <div className="p-4">
                    <h3 className={`text-2xl font-black text-[#000000] mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'طلب عرض سعر' : 'Request a Quote'}
                    </h3>
                    <p className={`text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' 
                        ? 'املأ النموذج أدناه وسنتواصل معك قريباً مع عرض سعر مخصص'
                        : 'Fill out the form below and we\'ll contact you soon with a custom quote'}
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
                                  data-testid="input-quote-name" 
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
                                  data-testid="input-quote-email" 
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
                                  data-testid="input-quote-phone" 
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
                          data-testid="button-submit-quote"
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
          </div>
        </section>

        {/* Custom Web Apps Grid */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {webApps.map((app, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                    <app.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-black text-[#000000] mb-4">{app.title}</h3>
                  <ul className="space-y-2 mb-6">
                    {app.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-2 flex-wrap">
                    <Dialog open={isDemoDialogOpen} onOpenChange={setIsDemoDialogOpen}>
                      <DialogTrigger asChild>
                        <Button size="sm" className="rounded-full" data-testid={`button-request-quote-${index}`}>
                          {language === 'ar' ? 'طلب عرض سعر' : 'Request Quote'}
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <div className="p-4">
                          <h3 className={`text-2xl font-black text-[#000000] mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar' ? 'طلب عرض سعر' : 'Request a Quote'}
                          </h3>
                          <p className={`text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar' 
                              ? 'املأ النموذج أدناه وسنتواصل معك قريباً مع عرض سعر مخصص'
                              : 'Fill out the form below and we\'ll contact you soon with a custom quote'}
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
                                        data-testid="input-quote-name" 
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
                                        data-testid="input-quote-email" 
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
                                        data-testid="input-quote-phone" 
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
                                data-testid="button-submit-quote"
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
                    {index === 0 ? (
                      <Button asChild variant="outline" size="sm" className="rounded-full" data-testid={`button-learn-more-${index}`}>
                        <Link href={language === 'ar' ? '/ar/custom-web-apps/workplace-safety' : '/custom-web-apps/workplace-safety'}>
                          {language === 'ar' ? 'معرفة المزيد' : 'Learn More'}
                        </Link>
                      </Button>
                    ) : index === 1 ? (
                      <Button asChild variant="outline" size="sm" className="rounded-full" data-testid={`button-learn-more-${index}`}>
                        <Link href={language === 'ar' ? '/ar/custom-web-apps/transportation-management' : '/custom-web-apps/transportation-management'}>
                          {language === 'ar' ? 'معرفة المزيد' : 'Learn More'}
                        </Link>
                      </Button>
                    ) : index === 2 ? (
                      <Button asChild variant="outline" size="sm" className="rounded-full" data-testid={`button-learn-more-${index}`}>
                        <Link href={language === 'ar' ? '/ar/custom-web-apps/whatsapp-ticket-system' : '/custom-web-apps/whatsapp-ticket-system'}>
                          {language === 'ar' ? 'معرفة المزيد' : 'Learn More'}
                        </Link>
                      </Button>
                    ) : index === 3 ? (
                      <Button asChild variant="outline" size="sm" className="rounded-full" data-testid={`button-learn-more-${index}`}>
                        <Link href={language === 'ar' ? '/ar/custom-web-apps/enterprise-service-desk' : '/custom-web-apps/enterprise-service-desk'}>
                          {language === 'ar' ? 'معرفة المزيد' : 'Learn More'}
                        </Link>
                      </Button>
                    ) : index === 4 ? (
                      <Button asChild variant="outline" size="sm" className="rounded-full" data-testid={`button-learn-more-${index}`}>
                        <Link href={language === 'ar' ? '/ar/custom-web-apps/calibration-certificate-system' : '/custom-web-apps/calibration-certificate-system'}>
                          {language === 'ar' ? 'معرفة المزيد' : 'Learn More'}
                        </Link>
                      </Button>
                    ) : index === 5 ? (
                      <Button asChild variant="outline" size="sm" className="rounded-full" data-testid={`button-learn-more-${index}`}>
                        <Link href={language === 'ar' ? '/ar/custom-web-apps/rig-management-system' : '/custom-web-apps/rig-management-system'}>
                          {language === 'ar' ? 'معرفة المزيد' : 'Learn More'}
                        </Link>
                      </Button>
                    ) : index === 6 ? (
                      <Button asChild variant="outline" size="sm" className="rounded-full" data-testid={`button-learn-more-${index}`}>
                        <Link href={language === 'ar' ? '/ar/custom-web-apps/freight-forwarding' : '/custom-web-apps/freight-forwarding'}>
                          {language === 'ar' ? 'معرفة المزيد' : 'Learn More'}
                        </Link>
                      </Button>
                    ) : (
                      <Button variant="outline" size="sm" className="rounded-full" disabled data-testid={`button-learn-more-${index}`}>
                        {language === 'ar' ? 'معرفة المزيد (قريباً)' : 'Learn More (Coming Soon)'}
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className={`max-w-4xl mx-auto text-center mb-12 ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'لماذا تختار تطبيقات الويب المخصصة لدينا؟' : 'Why Choose Our Custom Web Applications?'}
              </h2>
              <p className={`text-lg text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'استمتع بمزايا العمل مع فريق تطوير الويب المخصص الرائد في المملكة العربية السعودية.'
                  : "Experience the advantages of working with Saudi Arabia's leading custom web development team."}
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
          </div>
        </section>

        {/* Government Support Section */}
        <section className="py-20 bg-gradient-to-b from-white to-gray-50">
          <div className="container mx-auto px-6">
            {/* Header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {language === 'ar' ? 'حلول مدعومة من الحكومة' : 'Government-Supported Solutions'}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? 'شركة أكيوريتس هي مزود خدمة مسجل على منصة Industry.sa، وتقدم حلولاً مدعومة من الحكومة لأعمالك.'
                  : 'Accurates is a registered service provider on the Industry.sa platform, offering government-supported solutions for your business.'}
              </p>
            </div>

            {/* Main Content Grid */}
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {/* Industry.sa Card */}
              <div className="p-8 bg-white shadow-lg hover:shadow-xl transition-shadow rounded-lg">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Shield className="w-12 h-12 text-[#1ea18c]" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Industry.sa</h3>
                    <p className="text-gray-600">
                      {language === 'ar' ? 'وزارة الصناعة والثروة المعدنية' : 'Ministry of Industry & Mineral Resources'}
                    </p>
                  </div>
                  <Button
                    asChild
                    variant="outline"
                    className="mt-4"
                    data-testid="button-visit-industry-platform"
                  >
                    <a
                      href="https://industry.sa"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      {language === 'ar' ? 'زيارة منصة Industry.sa' : 'Visit Industry.sa Platform'}
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </div>

              {/* Benefits Card */}
              <div className="p-8 bg-white shadow-lg hover:shadow-xl transition-shadow rounded-lg">
                <h3 className="text-xl font-bold mb-4">
                  {language === 'ar' ? 'فوائد التسجيل الحكومي' : 'Government Registration Benefits'}
                </h3>
                <p className="text-gray-600 mb-6 text-sm">
                  {language === 'ar'
                    ? 'هذا التسجيل مفيد لأنه يعني أن العملاء لن يضطروا إلى دفع المبلغ الكامل لنا؛ سيحصلون على بعض الدعم/الإعانة الحكومية.'
                    : "This registration is beneficial because it means clients won't have to pay the full amount to us; they will get some government support/subsidy."}
                </p>
                <div className="grid grid-cols-3 gap-4">
                  <div className="flex flex-col items-center text-center space-y-2">
                    <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                    </div>
                    <p className="text-sm font-semibold">
                      {language === 'ar' ? 'مسجل رسميًا' : 'Officially Registered'}
                    </p>
                  </div>
                  <div className="flex flex-col items-center text-center space-y-2">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                      <Shield className="w-6 h-6 text-blue-600" />
                    </div>
                    <p className="text-sm font-semibold">
                      {language === 'ar' ? 'دعم حكومي' : 'Government Support'}
                    </p>
                  </div>
                  <div className="flex flex-col items-center text-center space-y-2">
                    <div className="w-12 h-12 bg-cyan-50 rounded-full flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-cyan-600" />
                    </div>
                    <p className="text-sm font-semibold">
                      {language === 'ar' ? 'إعانات متاحة' : 'Subsidies Available'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 80% Subsidy Highlight */}
            <div className="mt-12 max-w-4xl mx-auto">
              <div className="p-8 bg-gradient-to-r from-[#1ea18c] to-[#178c77] text-white shadow-xl rounded-lg">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl md:text-3xl font-bold mb-3">
                      {language === 'ar' ? 'دعم حكومي بنسبة 80%' : '80% Government Subsidy'}
                    </h3>
                    <p className="text-white/90 text-lg">
                      {language === 'ar'
                        ? 'احصل على دعم حكومي يصل إلى 80% على مشاريع تطوير الويب المخصصة من خلال منصة Industry.sa.'
                        : 'Get up to 80% government subsidy on custom web development projects through the Industry.sa platform.'}
                    </p>
                  </div>
                  <Button
                    asChild
                    size="lg"
                    className="bg-white text-[#1ea18c] hover:bg-gray-100 font-bold whitespace-nowrap"
                    data-testid="button-learn-subsidy"
                  >
                    <a href={language === 'ar' ? '/ar/contact' : '/contact'}>
                      {language === 'ar' ? 'اتصل بنا للمزيد من المعلومات' : 'Contact Us to Learn More'}
                    </a>
                  </Button>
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
                  ? 'احصل على إجابات للأسئلة الشائعة حول خدمات تطوير تطبيقات الويب المخصصة لدينا.'
                  : 'Get answers to common questions about our custom web application development services.'}
              </p>

              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left font-bold" data-testid={`faq-question-${index}`}>
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-700" data-testid={`faq-answer-${index}`}>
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
              {language === 'ar' ? 'هل تحتاج إلى تطبيق ويب مخصص لمؤسستك؟' : 'Need a bespoke web app for your enterprise?'}
            </h2>
            <p className={`text-lg mb-8 max-w-3xl mx-auto ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? 'دعنا نبني الحل المثالي لاحتياجات عملك.' : "Let's build the perfect solution for your business needs."}
            </p>
            <Dialog open={isDemoDialogOpen} onOpenChange={setIsDemoDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="secondary" className="rounded-full" size="lg" data-testid="button-cta-request-quote">
                  {language === 'ar' ? 'طلب عرض سعر' : 'Request Quote'}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <div className="p-4">
                  <h3 className={`text-2xl font-black text-[#000000] mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'طلب عرض سعر' : 'Request a Quote'}
                  </h3>
                  <p className={`text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' 
                      ? 'املأ النموذج أدناه وسنتواصل معك قريباً مع عرض سعر مخصص'
                      : 'Fill out the form below and we\'ll contact you soon with a custom quote'}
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
                                data-testid="input-quote-name" 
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
                                data-testid="input-quote-email" 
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
                                data-testid="input-quote-phone" 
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
                        data-testid="button-submit-quote"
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
                {language === 'ar' ? 'دعنا نبني حلك' : "Let's Build Your Solution"}
              </h2>
              <p className={`text-lg text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'تواصل مع خبرائنا لمناقشة احتياجات تطبيق الويب المخصص الخاص بك.'
                  : 'Get in touch with our experts to discuss your custom web application needs.'}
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
                                ? 'أخبرنا عن متطلبات مشروعك...' 
                                : 'Tell us about your project requirements...'}
                            </FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder={language === 'ar' 
                                  ? 'صف احتياجات تطبيق الويب المخصص الخاص بك...' 
                                  : 'Describe your custom web app needs...'} 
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

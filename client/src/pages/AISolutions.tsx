import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import {
  Phone,
  MessageSquare,
  Settings,
  Mail,
  Mic,
  FileText,
  Search,
  ArrowRight,
  Calendar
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
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";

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

export default function AISolutions() {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false);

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
      await apiRequest("POST", "/api/contact", {
        ...data,
        message: `${language === 'ar' ? 'استفسار عن حلول الذكاء الاصطناعي' : 'AI Solutions Inquiry'}\n\n${data.message}`
      });
      toast({
        title: language === 'ar' ? "تم إرسال الرسالة بنجاح!" : "Message sent successfully!",
        description: language === 'ar' ? "سنتواصل معك في أقرب وقت ممكن." : "We'll get back to you as soon as possible.",
        variant: "default",
      });
      form.reset();
      setIsContactDialogOpen(false);
    } catch (error) {
      toast({
        title: language === 'ar' ? "خطأ في إرسال الرسالة" : "Error sending message",
        description: language === 'ar' ? "يرجى المحاولة مرة أخرى لاحقاً." : "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const aiSolutions = [
    {
      icon: Phone,
      emoji: "🛡️",
      title: language === 'ar' ? "ذكاء السلامة الاصطناعي" : "Safety AI",
      subtitle: language === 'ar' ? "مراقبة السلامة المدعومة بالذكاء الاصطناعي في الوقت الفعلي" : "AI-powered real-time safety monitoring",
      description: language === 'ar'
        ? "تحويل سلامة مكان العمل من خلال المراقبة المدعومة بالذكاء الاصطناعي وأنظمة الامتثال. حلولنا الذكية تساعدك على منع الحوادث، وضمان الامتثال التنظيمي، وإنشاء ثقافة السلامة عبر مؤسستك."
        : "Transform your workplace safety with AI-powered monitoring and compliance systems. Our intelligent solutions help you prevent accidents, ensure regulatory compliance, and create a culture of safety across your organization.",
      link: "/ai-solutions/safety-ai",
    },
    {
      icon: Phone,
      emoji: "📞",
      title: language === 'ar' ? "وكيل الصوت الذكي" : "AI Voice Agent",
      subtitle: language === 'ar' ? "روبوت صوتي ذكي يحول التفاعلات" : "Smart voice bot that transforms interactions",
      description: language === 'ar' 
        ? "أتمتة المكالمات الباردة، وتعزيز دعم العملاء، وتقديم خدمات الاستقبال الافتراضي بسهولة. يضمن وكيل الصوت الذكي لدينا محادثات واضحة وشبيهة بالبشر، مما يزيد من التفاعل والكفاءة التشغيلية."
        : "Automate cold calling, enhance customer support, and provide virtual receptionist services effortlessly. Our AI Voice Agent ensures clear, human-like conversations, maximizing engagement and operational efficiency.",
      link: "/ai-solutions/ai-voice-agent",
    },
    {
      icon: MessageSquare,
      emoji: "💬",
      title: language === 'ar' ? "روبوت المحادثة" : "Chatbot",
      subtitle: language === 'ar' ? "مساعد محادثة ذكي للدعم الفوري" : "Intelligent chat assistance for instant support",
      description: language === 'ar'
        ? "تفاعل مع الزوار فورًا باستخدام مساعد الدردشة المدعوم بالذكاء الاصطناعي المتكامل بسلاسة في موقعك الإلكتروني أو تطبيقاتك. عزز رضا العملاء، واحصل على العملاء المحتملين في الوقت الفعلي، وقدم دعمًا على مدار الساعة مع فهم متقدم للغة الطبيعية."
        : "Engage visitors instantly with our AI-powered chat assistant integrated seamlessly into your website or apps. Boost customer satisfaction, capture leads in real-time, and provide round-the-clock support with advanced natural language understanding.",
      link: "/ai-solutions/chatbot",
    },
    {
      icon: Settings,
      emoji: "⚙️",
      title: language === 'ar' ? "أتمتة الذكاء الاصطناعي" : "AI Automations",
      subtitle: language === 'ar' ? "أتمتة مخصصة للذكاء الاصطناعي لاحتياجاتك الفريدة" : "Tailored AI automations for your unique needs",
      description: language === 'ar'
        ? "نصنع حلول أتمتة مخصصة للذكاء الاصطناعي باستخدام تقنيات متطورة مثل معالجة اللغة الطبيعية (NLP)، ونماذج اللغة الكبيرة (LLMs)، وأطر عمل OpenAI، والذكاء الاصطناعي التوليدي، والرؤية الحاسوبية المتقدمة. قم بتبسيط سير العمل المعقد بالأتمتة الذكية."
        : "We craft customized AI automation solutions leveraging cutting-edge technologies such as natural language processing (NLP), Large Language Models (LLMs), OpenAI frameworks, Generative AI, and advanced Computer Vision. Streamline complex workflows with intelligent automation.",
      link: "/ai-solutions/ai-automations",
    },
    {
      icon: Mail,
      emoji: "📧",
      title: language === 'ar' ? "محلل البريد الإلكتروني" : "Email Parser",
      subtitle: language === 'ar' ? "استخراج وتنظيم بيانات البريد الإلكتروني بسهولة" : "Effortlessly extract and organize email data",
      description: language === 'ar'
        ? "حدد وخزن التفاصيل المهمة من رسائل البريد الإلكتروني تلقائيًا، بما في ذلك معلومات المرسل وتفاصيل الطلب وبيانات الاتصال. حافظ على قواعد بياناتك دقيقة ومنظمة ومحدثة دون تدخل يدوي."
        : "Automatically identify and store critical details from your emails, including sender information, order specifics, and contact data. Keep your databases accurate, organized, and up-to-date without manual intervention.",
      link: "/ai-solutions/email-parser",
    },
    {
      icon: Mic,
      emoji: "🎙️",
      title: language === 'ar' ? "تحويل الصوت إلى نص" : "Voice to Text",
      subtitle: language === 'ar' ? "تحويل الصوت المنطوق إلى نص دقيق" : "Convert spoken audio to precise text",
      description: language === 'ar'
        ? "قم بتحويل المكالمات الصوتية والرسائل الصوتية بدقة إلى تنسيقات نصية واضحة وقابلة للقراءة. عزز دقة التوثيق وإمكانية الوصول، مما يضمن عدم فقدان أي معلومات مهمة."
        : "Accurately transcribe audio calls and voice messages into clear, readable text formats. Enhance documentation accuracy and accessibility, ensuring no critical information is missed.",
      link: "/ai-solutions/voice-to-text",
    },
    {
      icon: FileText,
      emoji: "📄",
      title: language === 'ar' ? "ذكاء المستندات" : "Doc AI",
      subtitle: language === 'ar' ? "استخراج البيانات المنظمة من المستندات بسهولة" : "Extract structured data from documents effortlessly",
      description: language === 'ar'
        ? "استخدم تقنية OCR القوية لتحويل المستندات الممسوحة ضوئيًا وملفات PDF والصور إلى بيانات منظمة وقابلة للبحث. قم بتبسيط مهام إدخال البيانات وجعل إدارة المستندات فعالة وخالية من الأخطاء."
        : "Utilize powerful OCR technology to transform scanned documents, PDFs, and images into structured, searchable data. Simplify data entry tasks and make document management efficient and error-free.",
      link: "/ai-solutions/doc-ai",
    },
    {
      icon: Search,
      emoji: "🔍",
      title: language === 'ar' ? "استخراج النص" : "Text Extract",
      subtitle: language === 'ar' ? "استخراج ذكي لمعلومات النص الرقمي" : "Smart extraction of digital text information",
      description: language === 'ar'
        ? "استخرج رؤى قيمة مثل الملخصات والكلمات الرئيسية والكيانات الأساسية من النص الرقمي. عزز قدرات تحليل المحتوى الخاص بك واتخذ قرارات مستنيرة قائمة على البيانات بسرعة وسهولة."
        : "Extract valuable insights such as summaries, keywords, and essential entities from digital text. Boost your content analysis capabilities and make informed, data-driven decisions quickly and easily.",
      link: "/ai-solutions/text-extract",
    },
  ];

  return (
    <>
      <SEO
        title="AI Solutions from Accurates | Transform Your Business with AI"
        description="Discover powerful AI-driven solutions that boost efficiency, enhance customer interactions, and streamline data processing. AI Voice Agents, Chatbots, Automations and more."
        keywords={[
          "AI solutions Saudi Arabia",
          "AI voice agent",
          "AI chatbot",
          "AI automations",
          "email parser AI",
          "voice to text",
          "document AI OCR",
          "text extraction AI",
          "artificial intelligence Saudi Arabia"
        ]}
        canonicalUrl={`https://accurates.com.sa${language === 'ar' ? '/ar' : ''}/ai-solutions`}
        enableAutoHreflang={true}
        ogType="website"
      />

      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                {language === 'ar' ? 'حلول الذكاء الاصطناعي' : 'AI Solutions'}
              </h1>
              <p className="text-lg md:text-xl mb-8">
                {language === 'ar' 
                  ? 'اكتشف حلول الذكاء الاصطناعي القوية التي تعزز الكفاءة وتحسن تفاعلات العملاء وتبسط معالجة البيانات.'
                  : 'Discover powerful AI-driven solutions that boost efficiency, enhance customer interactions, and streamline data processing.'}
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <Dialog open={isContactDialogOpen} onOpenChange={setIsContactDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="lg" className="rounded-full bg-white text-primary hover:bg-gray-100" data-testid="button-hero-get-started">
                      {language === 'ar' ? 'ابدأ اليوم' : 'Get Started Today'}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <div className="p-4">
                      <h3 className={`text-2xl font-black text-[#000000] mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                      </h3>
                      <p className={`text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' 
                          ? 'املأ النموذج أدناه وسنتواصل معك قريباً'
                          : 'Fill out the form below and we\'ll contact you soon'}
                      </p>
                      <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>{language === 'ar' ? 'الاسم' : 'Name'}</FormLabel>
                                <FormControl>
                                  <Input 
                                    placeholder={language === 'ar' ? 'اسمك الكامل' : 'Your full name'} 
                                    {...field} 
                                    data-testid="input-contact-name" 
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
                                    data-testid="input-contact-email" 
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
                                <FormLabel>{language === 'ar' ? 'رقم الجوال' : 'Mobile Number'}</FormLabel>
                                <FormControl>
                                  <Input 
                                    placeholder={language === 'ar' ? 'رقم جوالك' : 'Your mobile number'} 
                                    {...field} 
                                    data-testid="input-contact-phone" 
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
                                <FormLabel>{language === 'ar' ? 'الشركة (اختياري)' : 'Company (Optional)'}</FormLabel>
                                <FormControl>
                                  <Input 
                                    placeholder={language === 'ar' ? 'اسم شركتك' : 'Your company name'} 
                                    {...field} 
                                    data-testid="input-contact-company" 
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
                                <FormLabel>{language === 'ar' ? 'الرسالة' : 'Message'}</FormLabel>
                                <FormControl>
                                  <Textarea 
                                    placeholder={language === 'ar' ? 'أخبرنا عن احتياجاتك من الذكاء الاصطناعي' : 'Tell us about your AI needs'} 
                                    {...field} 
                                    data-testid="input-contact-message"
                                    rows={4}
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
                            data-testid="button-submit-contact"
                          >
                            {isSubmitting 
                              ? (language === 'ar' ? 'جارٍ الإرسال...' : 'Submitting...') 
                              : (language === 'ar' ? 'إرسال' : 'Submit')}
                          </Button>
                        </form>
                      </Form>
                    </div>
                  </DialogContent>
                </Dialog>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="rounded-full bg-transparent text-white border-white hover:bg-white/10"
                  asChild
                  data-testid="button-hero-schedule-demo"
                >
                  <Link href="/contact">
                    <Calendar className={`${language === 'ar' ? 'ml-2' : 'mr-2'} h-5 w-5`} />
                    {language === 'ar' ? 'جدولة عرض توضيحي' : 'Schedule Demo'}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* AI Solutions Grid */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {aiSolutions.map((solution, index) => (
                <div 
                  key={index} 
                  className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="mb-4">
                    <div className="text-5xl" role="img" aria-label={solution.title}>
                      {solution.emoji}
                    </div>
                  </div>
                  <h3 className="text-xl font-black text-[#000000] mb-2">{solution.title}</h3>
                  <p className="text-sm font-semibold text-primary mb-3">{solution.subtitle}</p>
                  <p className="text-gray-700 text-sm mb-6 leading-relaxed">{solution.description}</p>
                  <Button 
                    variant="link" 
                    className="p-0 h-auto text-primary font-semibold group" 
                    data-testid={`button-know-more-${index}`}
                    asChild
                  >
                    <Link href={solution.link}>
                      {language === 'ar' ? 'اعرف المزيد' : 'Know More'}
                      <ArrowRight className={`${language === 'ar' ? 'mr-1' : 'ml-1'} h-4 w-4 group-hover:translate-x-1 transition-transform`} />
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className={`container mx-auto px-4 text-center ${language === 'ar' ? 'rtl' : ''}`}>
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              {language === 'ar' ? 'هل أنت مستعد لتحويل عملك؟' : 'Ready to Transform Your Business?'}
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
              {language === 'ar' 
                ? 'اكتشف كيف يمكن لحلول الذكاء الاصطناعي لدينا أن تحدث ثورة في عملياتك وتدفع نموًا غير مسبوق.'
                : 'Discover how our AI solutions can revolutionize your operations and drive unprecedented growth.'}
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Dialog open={isContactDialogOpen} onOpenChange={setIsContactDialogOpen}>
                <DialogTrigger asChild>
                  <Button 
                    size="lg" 
                    className="rounded-full bg-white text-primary hover:bg-gray-100"
                    data-testid="button-cta-get-started"
                  >
                    {language === 'ar' ? 'ابدأ اليوم' : 'Get Started Today'}
                  </Button>
                </DialogTrigger>
              </Dialog>
              <Button 
                variant="outline" 
                size="lg" 
                className="rounded-full bg-transparent text-white border-white hover:bg-white/10"
                asChild
                data-testid="button-cta-schedule-demo"
              >
                <Link href="/contact">
                  <Calendar className={`${language === 'ar' ? 'ml-2' : 'mr-2'} h-5 w-5`} />
                  {language === 'ar' ? 'جدولة عرض توضيحي' : 'Schedule Demo'}
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

import { useState, useEffect } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { apiRequest } from "@/lib/queryClient";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { useHreflang } from "@/hooks/useHreflang";
import { 
  CheckCircle, 
  Users, 
  Award, 
  MapPin, 
  Clock, 
  ArrowRight,
  Building2,
  Shield,
  Target,
  HeadphonesIcon,
  Zap,
  ChevronDown,
  ChevronUp
} from "lucide-react";

// Import client logos from assets
import gulfMarineLogo from "@assets/Gulf Marine.png";
import industrialTechLogo from "@assets/Industrial Technology Co Ltd.png";
import petrogistixLogo from "@assets/Petrogistix.png";
import zamilMorrisLogo from "@assets/Zamil Eastern Morris Cranes.png";
import gulfConsolidatedLogo from "@assets/Gulf Consolidated.png";
import tanajibHoldingLogo from "@assets/Tanajib holding.png";
import zamilPromechLogo from "@assets/ZAMIL PROMECH.png";
import alFarajArtsLogo from "@assets/Al Faraj Arts.png";

// Lead form schema
const leadFormSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone/WhatsApp number is required"),
  company: z.string().min(2, "Company name is required"),
  city: z.string().min(2, "City is required"),
  service: z.enum(["Implementation", "Migration", "Support", "ZATCA"], {
    required_error: "Please select a service",
  }),
  email: z.string().email("Valid email address").optional().or(z.literal("")),
  utmSource: z.string().optional(),
  utmMedium: z.string().optional(),
  utmCampaign: z.string().optional(),
  utmTerm: z.string().optional(),
  utmContent: z.string().optional(),
  gclid: z.string().optional(),
});

type LeadFormValues = z.infer<typeof leadFormSchema>;

export default function GoogleAdsLanding() {
  const { language } = useLanguage();
  const hreflangLinks = useHreflang();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Capture UTM parameters on page load
  const [utmParams, setUtmParams] = useState({
    utmSource: "",
    utmMedium: "",
    utmCampaign: "",
    utmTerm: "",
    utmContent: "",
    gclid: "",
  });

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    setUtmParams({
      utmSource: urlParams.get("utm_source") || "",
      utmMedium: urlParams.get("utm_medium") || "",
      utmCampaign: urlParams.get("utm_campaign") || "",
      utmTerm: urlParams.get("utm_term") || "",
      utmContent: urlParams.get("utm_content") || "",
      gclid: urlParams.get("gclid") || "",
    });
  }, []);

  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      company: "",
      city: "",
      service: undefined,
      email: "",
      ...utmParams,
    },
  });

  // Update form with UTM params when they're loaded
  useEffect(() => {
    form.setValue("utmSource", utmParams.utmSource);
    form.setValue("utmMedium", utmParams.utmMedium);
    form.setValue("utmCampaign", utmParams.utmCampaign);
    form.setValue("utmTerm", utmParams.utmTerm);
    form.setValue("utmContent", utmParams.utmContent);
    form.setValue("gclid", utmParams.gclid);
  }, [utmParams, form]);

  async function onSubmit(data: LeadFormValues) {
    setIsSubmitting(true);
    try {
      await apiRequest("POST", "/api/contact-submissions", {
        name: data.name,
        phone: data.phone,
        company: data.company,
        city: data.city,
        service: `Odoo ${data.service}`,
        email: data.email || null,
        message: `Service Needed: ${data.service}\nCity: ${data.city}\n\nLead Source: Google Ads Landing Page`,
        utmSource: data.utmSource,
        utmMedium: data.utmMedium,
        utmCampaign: data.utmCampaign,
        utmTerm: data.utmTerm,
        utmContent: data.utmContent,
        gclid: data.gclid,
      });
      
      setIsSubmitted(true);
      toast({
        title: "Request Sent Successfully!",
        description: "We'll contact you soon during business hours.",
        variant: "default",
      });
    } catch (error) {
      toast({
        title: "Error Sending Request",
        description: "Please try again or call us directly at +966 13 811 4102",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const scrollToForm = () => {
    document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  if (isSubmitted) {
    return (
      <>
        <SEO 
          title={language === 'ar' ? "شكراً لك - طلب استشارة مجانية | شريك أودو الرسمي" : "Thank You - Free Consultation Request | Accurate Odoo Partner"}
          description={language === 'ar' ? "تم استلام طلب الاستشارة الخاص بك. سيتواصل معك خبراء أودو قريباً لمناقشة متطلبات عملك." : "Your consultation request has been received. Our Odoo experts will contact you shortly to discuss your business requirements."}
          keywords={language === 'ar' ? ["استشارة أودو", "شكراً لك", "شريك رسمي", "السعودية"] : ["Odoo consultation", "thank you", "official partner", "Saudi Arabia"]}
          alternateLanguages={hreflangLinks.map(link => ({ hrefLang: link.lang, href: link.url }))}
        />
        
        <div className="min-h-screen bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center p-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h1 className={`text-3xl md:text-4xl font-bold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? 'شكراً لك على طلبك!' : 'Thank You for Your Request!'}
            </h1>
            <p className={`text-lg text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? 
                'تم استلام طلب الاستشارة الخاص بك بنجاح. سيتواصل معك أحد خبرائنا المعتمدين في أودو قريباً خلال ساعات العمل لمناقشة متطلباتك.' 
                : 'Your consultation request has been received successfully. One of our certified Odoo experts will contact you soon during business hours to discuss your requirements.'
              }
            </p>
            <div className="mb-8">
              <Button 
                className="bg-primary hover:bg-primary/90 text-white px-6 py-2"
                onClick={() => window.open('https://accurates.com.sa/', '_blank')}
                data-testid="button-visit-website"
              >
                {language === 'ar' ? 'زر موقعنا' : 'Visit Our Website'}
              </Button>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-lg">
              <h2 className={`text-xl font-semibold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? 'ما هي الخطوة التالية؟' : "What's Next?"}
              </h2>
              <div className={`space-y-3 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                <div className={`flex items-start gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">
                    {language === 'ar' ? 'استشارة مجانية وتقييم الاحتياجات' : 'Free consultation and needs assessment'}
                  </span>
                </div>
                <div className={`flex items-start gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">
                    {language === 'ar' ? 'خارطة طريق الامتثال لزاتكا والجدول الزمني' : 'ZATCA compliance roadmap and timeline'}
                  </span>
                </div>
                <div className={`flex items-start gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">
                    {language === 'ar' ? 'عرض مباشر لحلول أودو' : 'Live demonstration of Odoo solutions'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <SEO 
        title={language === 'ar' ? "شريك أودو الرسمي في السعودية | أنظمة الإدارة الدقيقة" : "Official Odoo Partner in Saudi Arabia | Accurate"}
        description={language === 'ar' ? "جاهز للامتثال لزاتكا - تسليم سريع وموثوق مع حضور محلي سعودي من شريك أودو الرسمي في المملكة العربية السعودية." : "ZATCA-ready — fast, reliable delivery with local Saudi presence from official Odoo Partner in Saudi Arabia."}
        keywords={language === 'ar' ? ["شريك أودو الرسمي", "السعودية", "جاهز لزاتكا", "تطبيق أودو", "حضور سعودي محلي"] : ["Official Odoo Partner", "Saudi Arabia", "ZATCA ready", "Odoo implementation", "local Saudi presence"]}
        alternateLanguages={hreflangLinks.map(link => ({ hrefLang: link.lang, href: link.url }))}
      />
      
      <div className="min-h-screen bg-white" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        {/* 1. Hero Section */}
        <section className="bg-gradient-to-br from-primary to-primary/90 text-white py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="bg-secondary/20 rounded-lg p-4 mb-6 border border-secondary/30">
                <p className={`text-lg font-bold text-white mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? '🎯 عرض ترويجي خاص' : '🎯 SPECIAL PROMO OFFER'}
                </p>
                <p className={`text-secondary-foreground/90 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'وفر حتى 5000 ريال على التطبيق' : 'Save up to 5,000 SAR on implementation'}
                </p>
              </div>
              <h1 className={`text-4xl md:text-6xl font-bold mb-6 leading-tight ${language === 'ar' ? 'text-right' : ''}`} data-testid="hero-heading">
                {language === 'ar' ? 'شريك أودو الرسمي في السعودية' : 'Official Odoo Partner in Saudi Arabia'}
              </h1>
              <p className={`text-xl md:text-2xl mb-8 text-primary-foreground/90 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`} data-testid="hero-subhead">
                {language === 'ar' ? 'جاهز لزاتكا - تسليم سريع وموثوق مع حضور محلي سعودي' : 'ZATCA-ready — fast, reliable delivery with local Saudi presence'}
              </p>
              <div className="bg-white/10 rounded-lg p-6 mb-8 backdrop-blur-sm">
                <h3 className={`text-2xl font-bold text-white mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? '🎁 احصل على عرضك الترويجي حتى 5000 ريال' : '🎁 Get Your Promo Offer Up To 5,000 SAR'}
                </h3>
                <div className={`grid md:grid-cols-2 gap-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                  <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span className="text-white">
                      {language === 'ar' ? 'تدقيق مجاني لامتثال زاتكا (قيمته 5000 ريال)' : 'Free ZATCA Compliance Audit (Worth 5,000 SAR)'}
                    </span>
                  </div>
                  <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span className="text-white">
                      {language === 'ar' ? 'عرض سعر تطبيق مخصص' : 'Custom Implementation Quote'}
                    </span>
                  </div>
                  <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span className="text-white">
                      {language === 'ar' ? 'جلسة عرض مباشرة لأودو' : 'Live Odoo Demo Session'}
                    </span>
                  </div>
                  <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span className="text-white">
                      {language === 'ar' ? 'وفر حتى 5000 ريال على التطبيق' : 'Save up to 5,000 SAR on implementation'}
                    </span>
                  </div>
                </div>
              </div>
              <Button 
                size="lg" 
                className="bg-secondary hover:bg-secondary/90 text-white px-8 py-4 text-lg mb-6 shadow-lg transform hover:scale-105 transition-all duration-200"
                onClick={scrollToForm}
                data-testid="button-cta-hero"
              >
                {language === 'ar' ? '🔓 احصل على عرضك الترويجي الآن' : '🔓 Get Your Promo Offer Now'} <ArrowRight className={`w-5 h-5 ${language === 'ar' ? 'mr-2' : 'ml-2'}`} />
              </Button>
              <p className={`text-sm text-primary-foreground/80 ${language === 'ar' ? 'text-right' : ''}`} data-testid="text-trust-line">
                {language === 'ar' ? 
                  '⭐ احتفاظ 100% بالعملاء • 🏢 حضور محلي سعودي (مكتب الدمام)' 
                  : '⭐ 100% client retention • 🏢 Local Saudi presence (Dammam office)'
                }
              </p>
            </div>
          </div>
        </section>

        {/* 2. Why Accurates Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className={`text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`} data-testid="heading-why-accurates">
                {language === 'ar' ? 'لماذا تختار أنظمة الإدارة الدقيقة' : 'Why Choose Accurates'}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow" data-testid="card-trusted-partner">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className={`text-xl font-black text-black ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'شراكة موثوقة' : 'Official Odoo Partner'}
                    </h3>
                  </div>
                  <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'شريك أودو رسمي معتمد مع خبرة موثقة وسجل حافل في تطبيق الحلول الرقمية للشركات.' : 'Certified Official Odoo Partner with proven expertise and track record in delivering digital solutions for businesses.'}
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow" data-testid="card-client-retention">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6 text-secondary" />
                    </div>
                    <h3 className={`text-xl font-black text-black ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? '🏆 احتفاظ 100% بالعملاء' : '🏆 100% Client Retention'}
                    </h3>
                  </div>
                  <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'جميع عملائنا راضون ومستمرون معنا. نحن نبني علاقات طويلة الأمد من خلال النتائج الحقيقية والدعم المتميز.' : 'All our clients are satisfied and continue working with us. We build long-term relationships through real results and exceptional support.'}
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow" data-testid="card-local-presence">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-secondary" />
                    </div>
                    <h3 className={`text-xl font-black text-black ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'حضور سعودي محلي' : 'Local Saudi Presence'}
                    </h3>
                  </div>
                  <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'دعم في الموقع من مكتبنا في الدمام مع فهم واضح لاحتياجات العمل المحلية والمتطلبات الثقافية.' : 'On-site support from our Dammam office with clear understanding of local business needs and cultural requirements.'}
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow" data-testid="card-zatca-ready">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Shield className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className={`text-xl font-black text-black ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'حلول جاهزة لزاتكا' : 'ZATCA-Ready Solutions'}
                    </h3>
                  </div>
                  <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'بدء التشغيل بسرعة مع ضوابط المرحلة 2، وإنشاء رمز الاستجابة السريعة، والتقارير المفصلة للامتثال الكامل لمتطلبات السعودية.' : 'Fast go-live with Phase 2 controls, QR code generation, and detailed reporting for full Saudi compliance requirements.'}
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow" data-testid="card-complete-services">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Target className="w-6 h-6 text-secondary" />
                    </div>
                    <h3 className={`text-xl font-black text-black ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'خدمات عمل متكاملة' : 'Complete Business Services'}
                    </h3>
                  </div>
                  <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'تطبيق كامل، وترحيل البيانات، والتدريب، والدعم المستمر لنجاح عملك مع فريق دعم محلي مخصص.' : 'Full implementation, migration, training, and ongoing support for your business success with dedicated local support team.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Clients Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto text-center">
              <h2 className={`text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`} data-testid="heading-clients">
                {language === 'ar' ? '100+ عميل راض' : '100+ Satisfied Clients'}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8" data-testid="client-logos">
                <div className="bg-gray-100 rounded-lg p-6 flex items-center justify-center h-24" data-testid="logo-gulf-marine">
                  <img src={gulfMarineLogo} alt="Gulf Marine" className="max-h-16 max-w-full object-contain opacity-70 hover:opacity-100 transition-opacity" />
                </div>
                <div className="bg-gray-100 rounded-lg p-6 flex items-center justify-center h-24" data-testid="logo-industrial-tech">
                  <img src={industrialTechLogo} alt="Industrial Technology Co Ltd" className="max-h-16 max-w-full object-contain opacity-70 hover:opacity-100 transition-opacity" />
                </div>
                <div className="bg-gray-100 rounded-lg p-6 flex items-center justify-center h-24" data-testid="logo-petrogistix">
                  <img src={petrogistixLogo} alt="Petrogistix" className="max-h-16 max-w-full object-contain opacity-70 hover:opacity-100 transition-opacity" />
                </div>
                <div className="bg-gray-100 rounded-lg p-6 flex items-center justify-center h-24" data-testid="logo-zamil-morris">
                  <img src={zamilMorrisLogo} alt="Zamil Eastern Morris Cranes" className="max-h-16 max-w-full object-contain opacity-70 hover:opacity-100 transition-opacity" />
                </div>
                <div className="bg-gray-100 rounded-lg p-6 flex items-center justify-center h-24" data-testid="logo-gulf-consolidated">
                  <img src={gulfConsolidatedLogo} alt="Gulf Consolidated" className="max-h-16 max-w-full object-contain opacity-70 hover:opacity-100 transition-opacity" />
                </div>
                <div className="bg-gray-100 rounded-lg p-6 flex items-center justify-center h-24" data-testid="logo-tanajib-holding">
                  <img src={tanajibHoldingLogo} alt="Tanajib Holding" className="max-h-16 max-w-full object-contain opacity-70 hover:opacity-100 transition-opacity" />
                </div>
                <div className="bg-gray-100 rounded-lg p-6 flex items-center justify-center h-24" data-testid="logo-zamil-promech">
                  <img src={zamilPromechLogo} alt="Zamil Promech" className="max-h-16 max-w-full object-contain opacity-70 hover:opacity-100 transition-opacity" />
                </div>
                <div className="bg-gray-100 rounded-lg p-6 flex items-center justify-center h-24" data-testid="logo-al-faraj-arts">
                  <img src={alFarajArtsLogo} alt="Al Faraj Arts & Glass" className="max-h-16 max-w-full object-contain opacity-70 hover:opacity-100 transition-opacity" />
                </div>
              </div>
              <p className={`text-gray-600 font-medium ${language === 'ar' ? 'text-right' : ''}`} data-testid="text-client-caption">
                {language === 'ar' ? 'موثوق به من الفرق في جميع أنحاء المنطقة الشرقية — الدمام • الخبر • الجبيل' : 'Trusted by teams across the Eastern Province — Dammam • Al Khobar • Jubail'}
              </p>
            </div>
          </div>
        </section>

        {/* 4. Testimonials Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className={`text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 ${language === 'ar' ? 'text-right' : ''}`} data-testid="heading-testimonials">
                {language === 'ar' ? 'ماذا يقول عملاؤنا' : 'What Our Clients Say'}
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-lg shadow-sm" data-testid="testimonial-1">
                  <p className="text-gray-600 mb-4">"We are extremely satisfied with the after-sales support provided by Accurate Management System. After transitioning from another service provider, we have experienced a significant improvement in the quality of support and service. We highly recommend Accurate Management System to other companies seeking reliable solutions."</p>
                  <div className="font-semibold text-gray-900">Ahmed Shkoukani</div>
                  <div className="text-sm text-gray-500">Group Finance Director — Tanajib Group, Saudi Arabia</div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm" data-testid="testimonial-2">
                  <p className="text-gray-600 mb-4">"Accurate Management System has greatly improved our business operations with its ERP solution. Their expertise in multi-company management has streamlined our processes and improved decision-making. The team is professional, supportive, and always available when needed."</p>
                  <div className="font-semibold text-gray-900">Sirajudheen Thambi</div>
                  <div className="text-sm text-gray-500">General Manager — Industrial Technology Co. Ltd, Saudi Arabia</div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm" data-testid="testimonial-3">
                  <p className="text-gray-600 mb-4">"I was very pleased with the work and efforts provided. They really have the ground level of understanding of the systems I was working with. I will definitely hire them again."</p>
                  <div className="font-semibold text-gray-900">Daniel Santiago</div>
                  <div className="text-sm text-gray-500">Owner — Finally Good IT, USA</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Process Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900" data-testid="heading-process">
                Our Proven Process
              </h2>
              <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                From initial assessment to ongoing support, our streamlined 5-step process ensures successful Odoo implementation
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                {[
                  { 
                    step: "1", 
                    title: "Assess", 
                    description: "Detailed analysis of your current processes, systems, and requirements",
                    icon: "🔍"
                  },
                  { 
                    step: "2", 
                    title: "Configure & Localize", 
                    description: "Custom Odoo setup tailored for Saudi market with Arabic localization",
                    icon: "⚙️"
                  },
                  { 
                    step: "3", 
                    title: "ZATCA Testing", 
                    description: "Thorough testing of e-invoicing, QR codes, and compliance reporting",
                    icon: "🛡️"
                  },
                  { 
                    step: "4", 
                    title: "Go Live", 
                    description: "Smooth transition with data migration and complete user training",
                    icon: "🚀"
                  },
                  { 
                    step: "5", 
                    title: "Ongoing Support", 
                    description: "Regular updates, improvements, and dedicated local support team",
                    icon: "🤝"
                  }
                ].map((item, index) => (
                  <div key={index} className="relative" data-testid={`process-step-${index + 1}`}>
                    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 h-full">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4 shadow-lg">
                          {item.step}
                        </div>
                        <div className="text-4xl mb-3">{item.icon}</div>
                        <h3 className="text-lg font-black text-black mb-3">{item.title}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                    
                    {/* Arrow connector (hidden on mobile, shown on desktop) */}
                    {index < 4 && (
                      <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                        <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-md">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="text-center mt-12">
                <p className="text-gray-600 font-medium">
                  ⏱️ <strong>Timeline:</strong> Most implementations complete in 3-5 weeks
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Contact Form Section */}
        <section id="lead-form" className="py-16 bg-secondary text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="bg-white/10 rounded-lg p-6 mb-8 text-center">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Zap className="w-6 h-6 text-white" />
                  <span className="text-lg font-bold text-white">🎯 Special Promo Offer Available</span>
                </div>
                <p className="text-white/90">Get up to 5,000 SAR savings on your Odoo implementation</p>
              </div>
              <h2 className={`text-3xl md:text-4xl font-bold text-center mb-8 ${language === 'ar' ? 'text-right' : ''}`} data-testid="heading-contact-form">
                {language === 'ar' ? '🔓 احصل على عرضك الترويجي' : '🔓 Get Your Promo Offer'}
              </h2>
              <div className="grid md:grid-cols-3 gap-4 mb-8 text-center">
                <div className="bg-white/10 rounded-lg p-4">
                  <Shield className="w-8 h-8 text-white mx-auto mb-2" />
                  <p className="text-white font-semibold">Free ZATCA Audit</p>
                  <p className="text-white/80 text-sm">Worth 5,000 SAR</p>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <Target className="w-8 h-8 text-white mx-auto mb-2" />
                  <p className="text-white font-semibold">Custom Quote</p>
                  <p className="text-white/80 text-sm">Tailored pricing</p>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <Zap className="w-8 h-8 text-white mx-auto mb-2" />
                  <p className="text-white font-semibold">Up to 5,000 SAR</p>
                  <p className="text-white/80 text-sm">Implementation savings</p>
                </div>
              </div>
              <p className={`text-center text-secondary-foreground/80 mb-8 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '📞 سيتواصل معك خبير زاتكا قريباً (أيام العمل)' : '📞 Get contacted by our ZATCA expert soon (business days)'}
              </p>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="form-lead">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">{language === 'ar' ? 'الاسم *' : 'Name *'}</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder={language === 'ar' ? 'اسمك الكامل' : 'Your full name'} className="bg-white text-gray-900" data-testid="input-name" />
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
                          <FormLabel className="text-white">{language === 'ar' ? 'هاتف/واتسآب *' : 'Phone/WhatsApp *'}</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="+966 50 123 4567" className="bg-white text-gray-900" data-testid="input-phone" dir="ltr" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">{language === 'ar' ? 'الشركة *' : 'Company *'}</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder={language === 'ar' ? 'اسم شركتك' : 'Your company name'} className="bg-white text-gray-900" data-testid="input-company" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">{language === 'ar' ? 'المدينة *' : 'City *'}</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder={language === 'ar' ? 'الدمام، الخبر، وغيرها' : 'Dammam, Al Khobar, etc.'} className="bg-white text-gray-900" data-testid="input-city" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="service"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">{language === 'ar' ? 'الخدمة المطلوبة *' : 'Service Needed *'}</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-white text-gray-900" data-testid="select-service">
                              <SelectValue placeholder="Select service needed" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Implementation">Implementation</SelectItem>
                            <SelectItem value="Migration">Migration</SelectItem>
                            <SelectItem value="Support">Support</SelectItem>
                            <SelectItem value="ZATCA">ZATCA</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">{language === 'ar' ? 'البريد الإلكتروني (اختياري)' : 'Email (optional)'}</FormLabel>
                        <FormControl>
                          <Input {...field} type="email" placeholder="your.email@company.com" className="bg-white text-gray-900" data-testid="input-email" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Hidden UTM fields */}
                  <input type="hidden" {...form.register("utmSource")} />
                  <input type="hidden" {...form.register("utmMedium")} />
                  <input type="hidden" {...form.register("utmCampaign")} />
                  <input type="hidden" {...form.register("utmTerm")} />
                  <input type="hidden" {...form.register("utmContent")} />
                  <input type="hidden" {...form.register("gclid")} />

                  <div className="bg-white/10 rounded-lg p-4 mb-6 text-center border border-white/20">
                    <p className={`text-white font-bold mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? '🎯 عرض ترويجي خاص متاح الآن' : '🎯 Special Promo Offer Available Now'}
                    </p>
                    <p className={`text-white/90 text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar' ? 'انضم إلى 100+ عميل راض اختاروا أنظمة الإدارة الدقيقة' : 'Join 100+ satisfied clients who chose Accurates'}
                    </p>
                  </div>
                  <Button 
                    type="submit" 
                    size="lg" 
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary/90 text-white py-4 text-lg font-bold shadow-lg transform hover:scale-105 transition-all duration-200"
                    data-testid="button-submit"
                  >
                    {isSubmitting ? 
                      (language === 'ar' ? '🚀 جاري حجز عرضك...' : '🚀 Securing Your Offer...') : 
                      (language === 'ar' ? '🔓 احصل على عرضك الترويجي الآن' : '🔓 Get My Promo Offer Now')
                    }
                  </Button>
                  <div className="mt-4 text-center">
                    <p className="text-white/80 text-sm mb-2">✅ No spam, no sales pressure • ✅ 100% client retention</p>
                    <div className="flex items-center justify-center gap-4 text-white/70 text-xs">
                      <span>🛡️ Privacy Protected</span>
                      <span>📞 +966 13 811 4102</span>
                      <span>🏢 Dammam Office</span>
                    </div>
                  </div>

                  
                  <div className="mt-6 text-center">
                    <div className="flex items-center justify-center gap-4 mb-3 flex-wrap">
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
                        <span className="text-white/90 text-sm ml-2">4.9/5 Client Rating</span>
                      </div>
                      <span className="text-white/60">|</span>
                      <span className="text-white/90 text-sm">🏆 100% Client Retention</span>
                    </div>
                    <p className="text-white/70 text-sm">🔒 Your information is 100% secure and never shared with third parties.</p>
                  </div>
                </form>
              </Form>
            </div>
          </div>
        </section>

        {/* 7. FAQ Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900" data-testid="heading-faq">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {[
                  {
                    question: "What does Official Odoo Partner status mean?",
                    answer: "As an Official Odoo Partner, we have direct access to Odoo's latest updates, specialized training, and technical support. This ensures we deliver certified solutions with the highest quality standards and stay current with all platform developments."
                  },
                  {
                    question: "How does Odoo ensure ZATCA compliance?",
                    answer: "Odoo includes built-in ZATCA e-invoicing features with QR code generation, Arabic/English invoice templates, and automated tax reporting. We configure everything for Phase-2 compliance including integration with ZATCA's Fatoora system."
                  },
                  {
                    question: "What's the typical implementation timeline?",
                    answer: "Most implementations complete within 3-5 weeks depending on complexity. Simple setups can go live in 3 weeks, while complex multi-module implementations may take up to 5 weeks. We provide detailed timelines during consultation."
                  },
                  {
                    question: "Can you help migrate from our current system?",
                    answer: "Yes, we specialize in data migration from legacy systems, Excel files, SAP, QuickBooks, and other ERP systems. Our migration process preserves your historical data while ensuring accuracy and integrity."
                  },
                  {
                    question: "Do you provide on-site support in Eastern Province?",
                    answer: "Absolutely. Our Dammam office serves the entire Eastern Province including Al Khobar, Jubail, and surrounding areas. We provide on-site implementation, training, and ongoing support as needed."
                  },
                  {
                    question: "What's included in your post go-live support?",
                    answer: "Our support includes bug fixes, user training, system improvements, regular updates, and technical assistance. We also provide ongoing consultation for business process enhancements and module additions as your business grows."
                  }
                ].map((faq, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-sm" data-testid={`faq-${index + 1}`}>
                    <button
                      className="w-full text-left p-6 flex justify-between items-start gap-4 hover:bg-gray-50"
                      onClick={() => toggleFaq(index)}
                      data-testid={`button-faq-${index + 1}`}
                    >
                      <h3 className="font-bold text-black">{faq.question}</h3>
                      {expandedFaq === index ? 
                        <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0 mt-1" /> : 
                        <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0 mt-1" />
                      }
                    </button>
                    {expandedFaq === index && (
                      <div className="px-6 pb-6" data-testid={`faq-answer-${index + 1}`}>
                        <p className="text-gray-600">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
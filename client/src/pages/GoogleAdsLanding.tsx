import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { apiRequest } from "@/lib/queryClient";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  CheckCircle, 
  Users, 
  Award, 
  MapPin, 
  Clock, 
  Phone, 
  Mail,
  ArrowRight,
  Star,
  Shield,
  Zap,
  Target,
  TrendingUp,
  Building2
} from "lucide-react";

// Import assets for visual enhancement
import gulfMarineLogo from "@assets/Gulf Marine.png";
import industrialTechLogo from "@assets/Industrial Technology Co Ltd.png";
import petrogistixLogo from "@assets/Petrogistix.png";
import zamilMorrisLogo from "@assets/Zamil Eastern Morris Cranes.png";
import gulfConsolidatedLogo from "@assets/Gulf Consolidated.png";
import zamilPromechLogo from "@assets/ZAMIL PROMECH.png";
import tanajibHoldingLogo from "@assets/Tanajib holding.png";
import innovationsEquipmentLogo from "@assets/Innovations Equipment Rental Co..png";

import odooOperationsManagement from "@assets/Odoo Manufacturing - Operations Management.png";
import odooWorkOrdersOverview from "@assets/Odoo Manufacturing - Work Orders Overview.png";
import odooProductionAnalysis from "@assets/Odoo Manufacturing - Production Analysis Chart.png";
import odooOeeAnalysis from "@assets/Odoo Manufacturing - Overall Equipment Effectiveness (OEE) Analysis.png";
import odooWorkCentersOverview from "@assets/Odoo Manufacturing - Work Centers Overview.png";

import saudiComplianceSpectrum from "@assets/saudi-compliance-spectrum.png";
import odooImplementationChallenges from "@assets/odoo-implementation-challenges-new.png";
import odooIntegratedOverview from "@assets/odoo-integrated-overview.png";

const getQuoteFormSchema = (language: string) => z.object({
  name: z.string().min(2, { 
    message: language === 'ar' ? "الاسم يجب أن يكون على الأقل حرفين." : "Name must be at least 2 characters." 
  }),
  email: z.string().email({ 
    message: language === 'ar' ? "يرجى إدخال عنوان بريد إلكتروني صحيح." : "Please enter a valid email address." 
  }),
  phone: z.string().min(10, { 
    message: language === 'ar' ? "يرجى إدخال رقم هاتف صحيح." : "Please enter a valid phone number." 
  }),
  company: z.string().min(2, { 
    message: language === 'ar' ? "اسم الشركة مطلوب." : "Company name is required." 
  }),
  industry: z.string().min(1, { 
    message: language === 'ar' ? "يرجى اختيار الصناعة." : "Please select your industry." 
  }),
  employees: z.string().min(1, { 
    message: language === 'ar' ? "يرجى اختيار عدد الموظفين." : "Please select number of employees." 
  }),
  currentSystem: z.string().optional(),
  urgency: z.string().min(1, { 
    message: language === 'ar' ? "يرجى اختيار الإطار الزمني." : "Please select timeframe." 
  }),
  message: z.string().optional(),
});

type QuoteFormValues = z.infer<ReturnType<typeof getQuoteFormSchema>>;

export default function GoogleAdsLanding() {
  const { toast } = useToast();
  const { language } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const quoteFormSchema = getQuoteFormSchema(language);

  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      industry: "",
      employees: "",
      currentSystem: "",
      urgency: "",
      message: "",
    },
  });

  async function onSubmit(data: QuoteFormValues) {
    setIsSubmitting(true);
    try {
      const submissionData = {
        name: data.name,
        email: data.email,
        phone: data.phone,
        company: data.company,
        service: `Odoo ERP Implementation - ${data.industry}`,
        message: `Industry: ${data.industry}
Company Size: ${data.employees} employees
Current System: ${data.currentSystem || 'None specified'}
Implementation Urgency: ${data.urgency}
Additional Details: ${data.message || 'None provided'}

Lead Source: Google Ads Landing Page`
      };

      await apiRequest("POST", "/api/contact-submissions", submissionData);
      
      setIsSubmitted(true);
      toast({
        title: language === 'ar' ? "تم إرسال طلبك بنجاح!" : "Quote Request Sent Successfully!",
        description: language === 'ar' ? "سنتواصل معك خلال 24 ساعة لمناقشة متطلباتك." : "We'll contact you within 24 hours to discuss your requirements.",
        variant: "default",
      });
    } catch (error) {
      toast({
        title: language === 'ar' ? "خطأ في إرسال الطلب" : "Error Sending Request",
        description: language === 'ar' ? "يرجى المحاولة مرة أخرى أو الاتصال بنا مباشرة." : "Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isSubmitted) {
    return (
      <>
        <SEO 
          title={language === 'ar' 
            ? "شكرًا لك - طلب عرض سعر أودو | أكيوريت السعودية" 
            : "Thank You - Odoo Quote Request | Accurate Saudi Arabia"
          }
          description={language === 'ar'
            ? "تم استلام طلبك بنجاح. سيتواصل معك خبراء أودو لدينا قريباً لمناقشة متطلبات مشروعك."
            : "Your request has been received successfully. Our Odoo experts will contact you soon to discuss your project requirements."
          }
          keywords={["Odoo Quote Confirmation", "ERP Implementation", "Saudi Arabia"]}
        />
        
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {language === 'ar' ? 'شكرًا لطلبك!' : 'Thank You for Your Request!'}
            </h1>
            <p className="text-lg text-gray-700 mb-8">
              {language === 'ar' 
                ? 'تم استلام طلبك بنجاح. سيتواصل معك أحد خبراء أودو المعتمدين لدينا خلال 24 ساعة لمناقشة متطلباتك وتقديم عرض سعر مخصص.'
                : 'Your request has been received successfully. One of our certified Odoo experts will contact you within 24 hours to discuss your requirements and provide a customized quote.'
              }
            </p>
            <div className="bg-white rounded-lg p-6 shadow-lg mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {language === 'ar' ? 'ماذا بعد؟' : "What's Next?"}
              </h2>
              <div className="space-y-3 text-left">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">
                    {language === 'ar' 
                      ? 'تحليل احتياجاتك وتقديم استشارة مجانية'
                      : 'Analysis of your needs and free consultation'
                    }
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">
                    {language === 'ar' 
                      ? 'عرض سعر مفصل وخطة تنفيذ مخصصة'
                      : 'Detailed quote and customized implementation plan'
                    }
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">
                    {language === 'ar' 
                      ? 'عرض توضيحي مباشر لحلول أودو المناسبة لعملك'
                      : 'Live demonstration of Odoo solutions for your business'
                    }
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="flex items-center gap-2 text-primary">
                <Phone className="w-5 h-5" />
                <span className="font-semibold">+966 13 811 4102</span>
              </div>
              <div className="flex items-center gap-2 text-primary">
                <Mail className="w-5 h-5" />
                <span className="font-semibold">info@accurates.com.sa</span>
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
        title={language === 'ar' 
          ? "أودو السعودية - احصل على عرض سعر مجاني | أكيوريت شريك أودو الرسمي" 
          : "Odoo Saudi Arabia - Get Free Quote | Accurate Official Odoo Partner"
        }
        description={language === 'ar'
          ? "احصل على عرض سعر مجاني لتنفيذ أودو من أكيوريت، الشريك الرسمي لأودو في السعودية. 100% نسبة احتفاظ بالعملاء، خبرة محلية، ودعم شامل."
          : "Get a free Odoo implementation quote from Accurate, Official Odoo Partner in Saudi Arabia. 100% client retention, local expertise, and comprehensive support."
        }
        keywords={["Odoo Saudi Arabia", "Free Quote", "ERP Implementation", "Official Partner", "Business Software"]}
      />
      
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
        {/* Hero Section - Problem & Agitation */}
        <section className="bg-gradient-to-br from-red-600 to-red-700 text-white py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <div className="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                  <span className="text-sm font-semibold">
                    {language === 'ar' ? '🚨 مشكلة شائعة في الشركات السعودية' : '🚨 Common Problem in Saudi Businesses'}
                  </span>
                </div>
              </div>
              <h1 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">
                {language === 'ar' 
                  ? 'هل تعاني شركتك من الفوضى في إدارة العمليات؟'
                  : 'Is Your Business Struggling with Chaotic Operations Management?'
                }
              </h1>
              <p className="text-xl md:text-2xl mb-8 leading-relaxed">
                {language === 'ar' 
                  ? 'الأنظمة المتناثرة، البيانات المفقودة، والوقت المهدور يكلف شركتك آلاف الريالات شهرياً'
                  : 'Scattered systems, lost data, and wasted time are costing your business thousands of Riyals every month'
                }
              </p>
              
              {/* Pain Points with Visual Enhancement */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
                  <div className="flex items-center justify-center w-16 h-16 bg-red-500/20 rounded-full mb-4 mx-auto">
                    <div className="text-2xl">📊</div>
                  </div>
                  <h3 className="font-bold mb-2">
                    {language === 'ar' ? 'تقارير غير دقيقة' : 'Inaccurate Reports'}
                  </h3>
                  <p className="text-sm">
                    {language === 'ar' 
                      ? 'لا يمكنك اتخاذ قرارات صحيحة بدون بيانات موثوقة'
                      : 'You cannot make correct decisions without reliable data'
                    }
                  </p>
                </div>
                <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
                  <div className="flex items-center justify-center w-16 h-16 bg-red-500/20 rounded-full mb-4 mx-auto">
                    <div className="text-2xl">⏰</div>
                  </div>
                  <h3 className="font-bold mb-2">
                    {language === 'ar' ? 'هدر في الوقت' : 'Time Wastage'}
                  </h3>
                  <p className="text-sm">
                    {language === 'ar' 
                      ? 'ساعات يومية مهدورة في المهام اليدوية المتكررة'
                      : 'Daily hours wasted on repetitive manual tasks'
                    }
                  </p>
                </div>
                <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
                  <div className="flex items-center justify-center w-16 h-16 bg-red-500/20 rounded-full mb-4 mx-auto">
                    <div className="text-2xl">💸</div>
                  </div>
                  <h3 className="font-bold mb-2">
                    {language === 'ar' ? 'تكاليف خفية' : 'Hidden Costs'}
                  </h3>
                  <p className="text-sm">
                    {language === 'ar' 
                      ? 'أخطاء في المخزون والفواتير تكلف الآلاف شهرياً'
                      : 'Inventory and billing errors cost thousands monthly'
                    }
                  </p>
                </div>
              </div>
              
              {/* Chaos Visualization */}
              <div className="bg-white/5 rounded-lg p-6 mb-8 backdrop-blur-sm">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="md:w-1/3">
                    <img 
                      src={odooImplementationChallenges} 
                      alt={language === 'ar' ? 'تحديات الأنظمة المتناثرة' : 'Scattered Systems Challenges'} 
                      className="w-full h-auto rounded-lg shadow-lg"
                      loading="lazy"
                    />
                  </div>
                  <div className="md:w-2/3 text-center md:text-left">
                    <h3 className="text-xl font-bold mb-3">
                      {language === 'ar' ? 'هذا ما يحدث بدون نظام موحد' : 'This is What Happens Without a Unified System'}
                    </h3>
                    <p className="text-sm leading-relaxed">
                      {language === 'ar' 
                        ? 'أنظمة متناثرة، بيانات مفقودة، تقارير متضاربة، وأخطاء مكلفة تحدث يومياً في شركتك'
                        : 'Scattered systems, lost data, conflicting reports, and costly errors happening daily in your business'
                      }
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-yellow-400 text-black p-4 rounded-lg mb-8 font-semibold">
                ⚠️ {language === 'ar' 
                  ? 'كل يوم تأخير في الحل يعني خسائر أكبر في الإيرادات والكفاءة'
                  : 'Every day of delay in solution means bigger losses in revenue and efficiency'
                }
              </div>
            </div>
          </div>
        </section>

        {/* Client Logo Strip - Social Proof */}
        <section className="bg-white py-8 border-b border-gray-100">
          <div className="container mx-auto px-4">
            <div className="text-center mb-6">
              <p className="text-sm text-gray-600 font-medium">
                {language === 'ar' 
                  ? 'يثق بنا أكثر من 200 شركة في المملكة العربية السعودية'
                  : 'Trusted by 200+ companies across Saudi Arabia'
                }
              </p>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-70 hover:opacity-100 transition-opacity duration-300">
              <img 
                src={gulfMarineLogo} 
                alt={language === 'ar' ? 'Gulf Marine' : 'Gulf Marine'} 
                className="h-12 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                loading="lazy"
              />
              <img 
                src={industrialTechLogo} 
                alt={language === 'ar' ? 'Industrial Technology Co Ltd' : 'Industrial Technology Co Ltd'} 
                className="h-12 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                loading="lazy"
              />
              <img 
                src={petrogistixLogo} 
                alt={language === 'ar' ? 'Petrogistix' : 'Petrogistix'} 
                className="h-12 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                loading="lazy"
              />
              <img 
                src={zamilMorrisLogo} 
                alt={language === 'ar' ? 'Zamil Eastern Morris Cranes' : 'Zamil Eastern Morris Cranes'} 
                className="h-12 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                loading="lazy"
              />
              <img 
                src={gulfConsolidatedLogo} 
                alt={language === 'ar' ? 'Gulf Consolidated' : 'Gulf Consolidated'} 
                className="h-12 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                loading="lazy"
              />
              <img 
                src={tanajibHoldingLogo} 
                alt={language === 'ar' ? 'Tanajib Holding' : 'Tanajib Holding'} 
                className="h-12 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section className="bg-gradient-to-br from-primary to-primary/90 text-white py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <div className="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                  <span className="text-sm font-semibold">
                    {language === 'ar' ? '✅ الحل الأمثل' : '✅ The Perfect Solution'}
                  </span>
                </div>
              </div>
              <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">
                {language === 'ar' 
                  ? 'أودو: النظام الوحيد الذي تحتاجه لإدارة عملك بالكامل'
                  : 'Odoo: The Only System You Need to Manage Your Entire Business'
                }
              </h2>
              <p className="text-xl mb-8 leading-relaxed">
                {language === 'ar' 
                  ? 'احصل على نظام متكامل يربط كل أقسام شركتك في منصة واحدة - من المحاسبة إلى المخازن إلى المبيعات'
                  : 'Get an integrated system that connects all your company departments in one platform - from accounting to inventory to sales'
                }
              </p>

              {/* Benefits */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm text-left">
                  <Zap className="w-8 h-8 mb-3 text-yellow-300" />
                  <h3 className="font-bold text-lg mb-2">
                    {language === 'ar' ? 'تحسين الكفاءة بنسبة 60%' : '60% Efficiency Improvement'}
                  </h3>
                  <p className="text-sm">
                    {language === 'ar' 
                      ? 'أتمتة العمليات اليدوية وتقليل الأخطاء البشرية'
                      : 'Automate manual processes and reduce human errors'
                    }
                  </p>
                </div>
                <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm text-left">
                  <TrendingUp className="w-8 h-8 mb-3 text-green-300" />
                  <h3 className="font-bold text-lg mb-2">
                    {language === 'ar' ? 'توفير 40% من التكاليف' : '40% Cost Savings'}
                  </h3>
                  <p className="text-sm">
                    {language === 'ar' 
                      ? 'تقليل الحاجة لأنظمة متعددة ومنع الأخطاء المكلفة'
                      : 'Reduce need for multiple systems and prevent costly errors'
                    }
                  </p>
                </div>
                <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm text-left">
                  <Target className="w-8 h-8 mb-3 text-blue-300" />
                  <h3 className="font-bold text-lg mb-2">
                    {language === 'ar' ? 'تقارير في الوقت الفعلي' : 'Real-time Reports'}
                  </h3>
                  <p className="text-sm">
                    {language === 'ar' 
                      ? 'رؤية واضحة لأداء عملك واتخاذ قرارات مدروسة'
                      : 'Clear visibility of your business performance and make informed decisions'
                    }
                  </p>
                </div>
                <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm text-left">
                  <Shield className="w-8 h-8 mb-3 text-purple-300" />
                  <h3 className="font-bold text-lg mb-2">
                    {language === 'ar' ? 'امتثال كامل للوائح' : 'Full Regulatory Compliance'}
                  </h3>
                  <p className="text-small">
                    {language === 'ar' 
                      ? 'متوافق مع ZATCA والفوترة الإلكترونية السعودية'
                      : 'Compliant with ZATCA and Saudi e-invoicing regulations'
                    }
                  </p>
                </div>
              </div>
              
              {/* Product Demonstration with Odoo Screenshots */}
              <div className="mt-12">
                <h3 className="text-2xl md:text-3xl font-bold text-center mb-8">
                  {language === 'ar' ? 'شاهد أودو في العمل' : 'See Odoo in Action'}
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <img 
                      src={odooOperationsManagement} 
                      alt={language === 'ar' ? 'إدارة العمليات في أودو' : 'Odoo Operations Management'} 
                      className="w-full h-auto rounded-lg shadow-lg mb-4"
                      loading="lazy"
                    />
                    <h4 className="font-bold text-lg mb-2">
                      {language === 'ar' ? 'إدارة العمليات المتكاملة' : 'Integrated Operations Management'}
                    </h4>
                    <p className="text-sm">
                      {language === 'ar' 
                        ? 'تحكم كامل في جميع عمليات التصنيع والإنتاج من مكان واحد'
                        : 'Complete control over all manufacturing and production operations from one place'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <img 
                      src={odooProductionAnalysis} 
                      alt={language === 'ar' ? 'تحليل الإنتاج في أودو' : 'Odoo Production Analysis'} 
                      className="w-full h-auto rounded-lg shadow-lg mb-4"
                      loading="lazy"
                    />
                    <h4 className="font-bold text-lg mb-2">
                      {language === 'ar' ? 'تحليلات الإنتاج المتقدمة' : 'Advanced Production Analytics'}
                    </h4>
                    <p className="text-sm">
                      {language === 'ar' 
                        ? 'تقارير مفصلة وتحليلات في الوقت الفعلي لتحسين الأداء'
                        : 'Detailed reports and real-time analytics to optimize performance'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <img 
                      src={odooWorkOrdersOverview} 
                      alt={language === 'ar' ? 'إدارة أوامر العمل' : 'Work Orders Management'} 
                      className="w-full h-auto rounded-lg shadow-lg mb-4"
                      loading="lazy"
                    />
                    <h4 className="font-bold text-lg mb-2">
                      {language === 'ar' ? 'إدارة أوامر العمل' : 'Work Orders Management'}
                    </h4>
                    <p className="text-sm">
                      {language === 'ar' 
                        ? 'تتبع ومراقبة جميع أوامر العمل بكفاءة عالية'
                        : 'Track and monitor all work orders with high efficiency'
                      }
                    </p>
                  </div>
                  
                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <img 
                      src={odooOeeAnalysis} 
                      alt={language === 'ar' ? 'تحليل الكفاءة العامة للمعدات' : 'Overall Equipment Effectiveness Analysis'} 
                      className="w-full h-auto rounded-lg shadow-lg mb-4"
                      loading="lazy"
                    />
                    <h4 className="font-bold text-lg mb-2">
                      {language === 'ar' ? 'تحليل الكفاءة العامة' : 'Overall Equipment Effectiveness'}
                    </h4>
                    <p className="text-sm">
                      {language === 'ar' 
                        ? 'قياس وتحليل كفاءة المعدات لتحسين الإنتاجية'
                        : 'Measure and analyze equipment efficiency to improve productivity'
                      }
                    </p>
                  </div>
                </div>
                
                <div className="text-center mt-8">
                  <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm inline-block">
                    <img 
                      src={odooIntegratedOverview} 
                      alt={language === 'ar' ? 'نظرة عامة على أودو المتكامل' : 'Odoo Integrated Overview'} 
                      className="w-full max-w-md h-auto rounded-lg shadow-lg mb-4"
                      loading="lazy"
                    />
                    <h4 className="font-bold text-lg mb-2">
                      {language === 'ar' ? 'منصة واحدة لكل شيء' : 'One Platform for Everything'}
                    </h4>
                    <p className="text-sm">
                      {language === 'ar' 
                        ? 'جميع عمليات عملك في نظام واحد متكامل وسهل الاستخدام'
                        : 'All your business operations in one integrated and easy-to-use system'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Accurate Section */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
                  {language === 'ar' 
                    ? 'لماذا أكيوريت هو الخيار الأمثل؟'
                    : 'Why is Accurate the Best Choice?'
                  }
                </h2>
                <p className="text-lg text-gray-600">
                  {language === 'ar' 
                    ? 'أكثر من 10 سنوات من الخبرة المحلية في تنفيذ أنظمة أودو'
                    : 'Over 10 years of local expertise in Odoo implementation'
                  }
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8 mb-12">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {language === 'ar' ? '100% معدل احتفاظ بالعملاء' : '100% Client Retention Rate'}
                  </h3>
                  <p className="text-gray-600">
                    {language === 'ar' 
                      ? 'جميع عملائنا يجددون معنا - دليل على جودة خدماتنا'
                      : 'All our clients renew with us - proof of our service quality'
                    }
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {language === 'ar' ? 'خبرة محلية سعودية' : 'Saudi Local Expertise'}
                  </h3>
                  <p className="text-gray-600">
                    {language === 'ar' 
                      ? 'فهم عميق للسوق السعودي والتحديات المحلية'
                      : 'Deep understanding of Saudi market and local challenges'
                    }
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {language === 'ar' ? 'فريق معتمد من أودو' : 'Odoo Certified Team'}
                  </h3>
                  <p className="text-gray-600">
                    {language === 'ar' 
                      ? 'شريك أودو الرسمي مع فريق من الخبراء المعتمدين'
                      : 'Official Odoo Partner with certified expert team'
                    }
                  </p>
                </div>
              </div>

              {/* Success Stats */}
              <div className="bg-gray-50 rounded-2xl p-8 mb-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-black text-primary mb-2">200+</div>
                    <p className="text-sm text-gray-600">
                      {language === 'ar' ? 'مشروع ناجح' : 'Successful Projects'}
                    </p>
                  </div>
                  <div>
                    <div className="text-3xl font-black text-primary mb-2">10+</div>
                    <p className="text-sm text-gray-600">
                      {language === 'ar' ? 'سنوات خبرة' : 'Years Experience'}
                    </p>
                  </div>
                  <div>
                    <div className="text-3xl font-black text-primary mb-2">24/7</div>
                    <p className="text-sm text-gray-600">
                      {language === 'ar' ? 'دعم فني' : 'Technical Support'}
                    </p>
                  </div>
                  <div>
                    <div className="text-3xl font-black text-primary mb-2">100%</div>
                    <p className="text-sm text-gray-600">
                      {language === 'ar' ? 'رضا العملاء' : 'Client Satisfaction'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quote Form Section */}
        <section className="bg-gradient-to-br from-gray-900 to-black text-white py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tight">
                  {language === 'ar' 
                    ? 'احصل على عرض سعر مجاني الآن'
                    : 'Get Your Free Quote Now'
                  }
                </h2>
                <p className="text-xl mb-6">
                  {language === 'ar' 
                    ? 'استشارة مجانية وعرض سعر مخصص خلال 24 ساعة'
                    : 'Free consultation and customized quote within 24 hours'
                  }
                </p>
                <div className="flex items-center justify-center gap-2 text-yellow-300">
                  <Clock className="w-5 h-5" />
                  <span className="font-semibold">
                    {language === 'ar' 
                      ? 'عرض محدود - وفر 25% على أول مشروع'
                      : 'Limited Offer - Save 25% on First Project'
                    }
                  </span>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-8 text-gray-900">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-semibold">
                              {language === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}
                            </FormLabel>
                            <FormControl>
                              <Input 
                                placeholder={language === 'ar' ? 'أدخل اسمك الكامل' : 'Enter your full name'} 
                                {...field} 
                                data-testid="input-name"
                                className="border-gray-300 focus:border-primary"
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
                            <FormLabel className="text-sm font-semibold">
                              {language === 'ar' ? 'البريد الإلكتروني *' : 'Email Address *'}
                            </FormLabel>
                            <FormControl>
                              <Input 
                                type="email" 
                                placeholder={language === 'ar' ? 'your.email@company.com' : 'your.email@company.com'} 
                                {...field} 
                                data-testid="input-email"
                                className="border-gray-300 focus:border-primary"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-semibold">
                              {language === 'ar' ? 'رقم الهاتف *' : 'Phone Number *'}
                            </FormLabel>
                            <FormControl>
                              <Input 
                                placeholder={language === 'ar' ? '+966 5X XXX XXXX' : '+966 5X XXX XXXX'} 
                                {...field} 
                                data-testid="input-phone"
                                className="border-gray-300 focus:border-primary"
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
                            <FormLabel className="text-sm font-semibold">
                              {language === 'ar' ? 'اسم الشركة *' : 'Company Name *'}
                            </FormLabel>
                            <FormControl>
                              <Input 
                                placeholder={language === 'ar' ? 'اسم شركتك' : 'Your company name'} 
                                {...field} 
                                data-testid="input-company"
                                className="border-gray-300 focus:border-primary"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="industry"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-semibold">
                              {language === 'ar' ? 'الصناعة *' : 'Industry *'}
                            </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-industry" className="border-gray-300 focus:border-primary">
                                  <SelectValue placeholder={language === 'ar' ? 'اختر الصناعة' : 'Select industry'} />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="manufacturing">{language === 'ar' ? 'التصنيع' : 'Manufacturing'}</SelectItem>
                                <SelectItem value="trading">{language === 'ar' ? 'التجارة' : 'Trading'}</SelectItem>
                                <SelectItem value="services">{language === 'ar' ? 'الخدمات' : 'Services'}</SelectItem>
                                <SelectItem value="retail">{language === 'ar' ? 'التجزئة' : 'Retail'}</SelectItem>
                                <SelectItem value="construction">{language === 'ar' ? 'البناء والمقاولات' : 'Construction'}</SelectItem>
                                <SelectItem value="healthcare">{language === 'ar' ? 'الرعاية الصحية' : 'Healthcare'}</SelectItem>
                                <SelectItem value="education">{language === 'ar' ? 'التعليم' : 'Education'}</SelectItem>
                                <SelectItem value="logistics">{language === 'ar' ? 'اللوجستيات' : 'Logistics'}</SelectItem>
                                <SelectItem value="other">{language === 'ar' ? 'أخرى' : 'Other'}</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="employees"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-semibold">
                              {language === 'ar' ? 'عدد الموظفين *' : 'Number of Employees *'}
                            </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-employees" className="border-gray-300 focus:border-primary">
                                  <SelectValue placeholder={language === 'ar' ? 'اختر العدد' : 'Select number'} />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="1-10">{language === 'ar' ? '1-10 موظفين' : '1-10 employees'}</SelectItem>
                                <SelectItem value="11-50">{language === 'ar' ? '11-50 موظف' : '11-50 employees'}</SelectItem>
                                <SelectItem value="51-200">{language === 'ar' ? '51-200 موظف' : '51-200 employees'}</SelectItem>
                                <SelectItem value="201-500">{language === 'ar' ? '201-500 موظف' : '201-500 employees'}</SelectItem>
                                <SelectItem value="500+">{language === 'ar' ? 'أكثر من 500 موظف' : '500+ employees'}</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="currentSystem"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-semibold">
                              {language === 'ar' ? 'النظام الحالي' : 'Current System'}
                            </FormLabel>
                            <FormControl>
                              <Input 
                                placeholder={language === 'ar' ? 'Excel, SAP, Oracle, أخرى...' : 'Excel, SAP, Oracle, Others...'} 
                                {...field} 
                                data-testid="input-current-system"
                                className="border-gray-300 focus:border-primary"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="urgency"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-semibold">
                              {language === 'ar' ? 'الإطار الزمني للتنفيذ *' : 'Implementation Timeframe *'}
                            </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-urgency" className="border-gray-300 focus:border-primary">
                                  <SelectValue placeholder={language === 'ar' ? 'اختر الإطار الزمني' : 'Select timeframe'} />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="immediate">{language === 'ar' ? 'فوري (خلال شهر)' : 'Immediate (within 1 month)'}</SelectItem>
                                <SelectItem value="3months">{language === 'ar' ? 'خلال 3 شهور' : 'Within 3 months'}</SelectItem>
                                <SelectItem value="6months">{language === 'ar' ? 'خلال 6 شهور' : 'Within 6 months'}</SelectItem>
                                <SelectItem value="planning">{language === 'ar' ? 'مرحلة التخطيط' : 'Planning phase'}</SelectItem>
                              </SelectContent>
                            </Select>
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
                          <FormLabel className="text-sm font-semibold">
                            {language === 'ar' ? 'تفاصيل إضافية (اختياري)' : 'Additional Details (Optional)'}
                          </FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder={language === 'ar' ? 'أخبرنا المزيد عن احتياجاتك...' : 'Tell us more about your requirements...'} 
                              rows={4} 
                              {...field} 
                              data-testid="textarea-message"
                              className="border-gray-300 focus:border-primary"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="text-center pt-6">
                      <Button 
                        type="submit" 
                        disabled={isSubmitting} 
                        size="lg" 
                        className="w-full md:w-auto px-12 py-4 text-lg font-bold rounded-full bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white shadow-lg hover:shadow-xl transition-all duration-300"
                        data-testid="button-submit"
                      >
                        {isSubmitting ? (
                          <div className="flex items-center gap-2">
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            {language === 'ar' ? 'جاري الإرسال...' : 'Sending...'}
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            {language === 'ar' ? 'احصل على عرض سعر مجاني' : 'Get Free Quote'}
                            <ArrowRight className="w-5 h-5" />
                          </div>
                        )}
                      </Button>
                      <p className="text-sm text-gray-500 mt-3">
                        {language === 'ar' 
                          ? 'سنتواصل معك خلال 24 ساعة أو أقل'
                          : "We'll contact you within 24 hours or less"
                        }
                      </p>
                    </div>
                  </form>
                </Form>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="bg-gray-50 py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Shield className="w-6 h-6 text-green-600" />
                  <span className="font-semibold text-gray-700">
                    {language === 'ar' ? 'معتمد ومضمون' : 'Certified & Guaranteed'}
                  </span>
                </div>
                <div className="grid md:grid-cols-3 gap-6 text-sm text-gray-600 mb-8">
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>{language === 'ar' ? 'شريك أودو الرسمي' : 'Official Odoo Partner'}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>{language === 'ar' ? 'متوافق مع ZATCA' : 'ZATCA Compliant'}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>{language === 'ar' ? 'دعم مدى الحياة' : 'Lifetime Support'}</span>
                  </div>
                </div>
              </div>
              
              {/* Saudi Compliance Visualization */}
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-bold text-center text-gray-900 mb-6">
                  {language === 'ar' ? 'امتثال شامل للوائح السعودية' : 'Complete Saudi Regulatory Compliance'}
                </h3>
                <div className="flex justify-center">
                  <img 
                    src={saudiComplianceSpectrum} 
                    alt={language === 'ar' ? 'طيف الامتثال التنظيمي السعودي' : 'Saudi Regulatory Compliance Spectrum'} 
                    className="w-full max-w-2xl h-auto rounded-lg shadow-md"
                    loading="lazy"
                  />
                </div>
                <p className="text-sm text-gray-600 text-center mt-4">
                  {language === 'ar' 
                    ? 'حلول أودو متوافقة بالكامل مع جميع اللوائح السعودية بما في ذلك ZATCA والفوترة الإلكترونية'
                    : 'Odoo solutions are fully compliant with all Saudi regulations including ZATCA and e-invoicing'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
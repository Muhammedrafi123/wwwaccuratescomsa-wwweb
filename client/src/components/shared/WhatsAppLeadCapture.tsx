import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { MessageCircle, ArrowRight } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useLanguage } from "@/contexts/LanguageContext";

const getWhatsAppLeadSchema = (language: string) => z.object({
  name: z.string().min(2, { 
    message: language === 'ar' ? "الاسم يجب أن يكون على الأقل حرفين." : "Name must be at least 2 characters." 
  }),
  whatsapp: z.string().min(8, { 
    message: language === 'ar' ? "يرجى إدخال رقم واتساب صحيح." : "Please enter a valid WhatsApp number." 
  }),
  email: z.string().email({ 
    message: language === 'ar' ? "يرجى إدخال عنوان بريد إلكتروني صحيح." : "Please enter a valid email address." 
  }).optional().or(z.literal("")),
});

type WhatsAppLeadValues = z.infer<ReturnType<typeof getWhatsAppLeadSchema>>;

interface WhatsAppLeadCaptureProps {
  className?: string;
  compact?: boolean;
  title?: string;
  description?: string;
}

export default function WhatsAppLeadCapture({ 
  className = "", 
  compact = false,
  title,
  description 
}: WhatsAppLeadCaptureProps) {
  const { toast } = useToast();
  const { language } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const whatsAppLeadSchema = getWhatsAppLeadSchema(language);

  const form = useForm<WhatsAppLeadValues>({
    resolver: zodResolver(whatsAppLeadSchema),
    defaultValues: {
      name: "",
      whatsapp: "",
      email: "",
    },
  });

  async function onSubmit(data: WhatsAppLeadValues) {
    setIsSubmitting(true);
    try {
      const submitData = {
        name: data.name,
        phone: data.whatsapp,
        email: data.email || "",
        service: "Free Quote Request - WhatsApp Lead",
        message: "User requested free quote through WhatsApp lead capture form",
      };

      await apiRequest("POST", "/api/contact-submissions", submitData);
      
      toast({
        title: language === 'ar' ? "تم الإرسال بنجاح!" : "Submitted successfully!",
        description: language === 'ar' ? "سنتواصل معك على واتساب في أقرب وقت ممكن." : "We'll contact you on WhatsApp as soon as possible.",
        variant: "default",
      });

      // Redirect to WhatsApp after successful submission
      const message = encodeURIComponent(
        language === 'ar' 
          ? `مرحبا، أنا ${data.name} وأود الحصول على عرض سعر مجاني لخدمات أودو. وفر لي حتى 5000 ريال سعودي.`
          : `Hi, I'm ${data.name} and I'd like to get a free quote for Odoo services. Save me up to 5000 SAR.`
      );
      
      const whatsappUrl = `https://wa.me/966536326303?text=${message}`;
      window.open(whatsappUrl, '_blank');
      
      form.reset();
    } catch (error) {
      toast({
        title: language === 'ar' ? "خطأ في الإرسال" : "Submission error",
        description: language === 'ar' ? "يرجى المحاولة مرة أخرى أو التواصل معنا مباشرة على واتساب." : "Please try again or contact us directly on WhatsApp.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const defaultTitle = language === 'ar' 
    ? "احصل على عرض سعر مجاني على واتساب"
    : "Get Free Quote on WhatsApp";
    
  const defaultDescription = language === 'ar'
    ? "وفر حتى 5000 ريال سعودي على تطبيق وتخصيص أودو"
    : "Save up to 5000 SAR on Odoo implementation and customizations";

  return (
    <div className={`bg-white rounded-xl shadow-lg border border-green-100 ${className}`}>
      <div className={`${compact ? 'p-4' : 'p-6'}`}>
        {/* Header */}
        <div className="text-center mb-4">
          <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <MessageCircle className="h-6 w-6 text-white" />
          </div>
          <h3 className={`font-bold text-green-800 ${compact ? 'text-lg' : 'text-xl'}`}>
            {title || defaultTitle}
          </h3>
          <p className={`text-green-700 ${compact ? 'text-sm' : 'text-base'} mt-1`}>
            {description || defaultDescription}
          </p>
        </div>

        {/* Form */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700">
                    {language === 'ar' ? "الاسم *" : "Name *"}
                  </FormLabel>
                  <FormControl>
                    <Input 
                      placeholder={language === 'ar' ? "اسمك الكامل" : "Your full name"} 
                      {...field} 
                      className="border-green-200 focus:border-green-500"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="whatsapp"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700">
                    {language === 'ar' ? "رقم واتساب *" : "WhatsApp Number *"}
                  </FormLabel>
                  <FormControl>
                    <Input 
                      placeholder={language === 'ar' ? "+966 5XX XXX XXX" : "+966 5XX XXX XXX"} 
                      {...field} 
                      className="border-green-200 focus:border-green-500"
                      dir="ltr"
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
                  <FormLabel className="text-gray-500 text-sm">
                    {language === 'ar' ? "البريد الإلكتروني (اختياري)" : "Email (Optional)"}
                  </FormLabel>
                  <FormControl>
                    <Input 
                      placeholder={language === 'ar' ? "بريدك.الإلكتروني@مثال.com" : "your.email@example.com"} 
                      {...field} 
                      className="border-gray-200 focus:border-green-500"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button 
              type="submit" 
              className="w-full bg-green-500 hover:bg-green-600 text-white rounded-lg flex items-center justify-center gap-2" 
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                language === 'ar' ? "جاري الإرسال..." : "Sending..."
              ) : (
                <>
                  <MessageCircle className="h-4 w-4" />
                  {language === 'ar' ? "احصل على عرض سعر مجاني" : "Get Free Quote"}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </form>
        </Form>

        {/* Trust indicators */}
        <div className="mt-4 text-center">
          <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            <span>{language === 'ar' ? "رد فوري" : "Instant Response"}</span>
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            <span>{language === 'ar' ? "استشارة مجانية" : "Free Consultation"}</span>
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            <span>{language === 'ar' ? "شريك أودو معتمد" : "Certified Odoo Partner"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
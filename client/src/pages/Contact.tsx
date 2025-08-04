import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin } from "lucide-react";
import BlobShape from "@/assets/svg/BlobShape";
import { apiRequest } from "@/lib/queryClient";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import WhatsAppLeadCapture from "@/components/shared/WhatsAppLeadCapture";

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
  service: z.string().optional(),
  message: z.string().min(10, { 
    message: language === 'ar' ? "الرسالة يجب أن تكون على الأقل 10 أحرف." : "Message must be at least 10 characters." 
  }),
});

type ContactFormValues = z.infer<ReturnType<typeof getContactFormSchema>>;

export default function Contact() {
  const { toast } = useToast();
  const { language } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactFormSchema = getContactFormSchema(language);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "",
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

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "تواصل مع شريك أودو في المملكة العربية السعودية"
          : "Contact Your Odoo Partner in Saudi Arabia"
        }
        description={language === 'ar'
          ? "تواصل مع أكيوريت لإدارة الأنظمة، شريك أودو الفضي الموثوق مع أكثر من 10 سنوات من الخبرة في جميع أنحاء المملكة العربية السعودية. اتصل بنا للاستفسارات حول أودو، أو الدعم، أو لجدولة استشارة."
          : "Get in touch with Accurate Management System, your trusted Odoo Silver Partner with over 10 years of experience across Saudi Arabia. Contact us for Odoo inquiries, support, or to schedule a consultation."
        }
        keywords={language === 'ar'
          ? [
              "شريك أودو المملكة العربية السعودية",
              "التواصل مع استشاري أودو",
              "دعم أودو السعودية",
              "التواصل لخدمات الفوترة الإلكترونية زاتكا",
              "تخطيط موارد المؤسسات أودو الرياض",
              "تخطيط موارد المؤسسات أودو الدمام",
              "تخطيط موارد المؤسسات أودو جدة",
              "دعم أودو باللغة العربية",
              "تطبيق أودو المملكة العربية السعودية"
            ]
          : [
              "Odoo Partner Saudi Arabia", 
              "Odoo consultant contact", 
              "Odoo support Saudi", 
              "ZATCA e-invoicing contact", 
              "Odoo ERP Riyadh", 
              "Odoo ERP Dammam", 
              "Odoo ERP Jeddah", 
              "Arabic Odoo support", 
              "Odoo implementation KSA"
            ]
        }
        ogType="website"
      />
      <main>
        {/* Hero Section */}
        <section className="relative py-16 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className="absolute top-0 right-0 -z-10 opacity-20">
            <BlobShape className="w-96 h-96 text-primary" />
          </div>
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl font-black text-[#000000] mb-8">
                {language === 'ar' 
                  ? "شركاء تطبيق أودو في المملكة العربية السعودية - اتصل بنا"
                  : "Odoo Implementation Partners in Saudi Arabia - Contact Us"
                }
              </h1>
              <p className="text-lg mb-6">
                {language === 'ar'
                  ? "نود أن نسمع منك. بصفتنا شريك أودو فضي معتمد، فإن فريقنا من متخصصي أودو مستعد لمناقشة كيف يمكننا مساعدة عملك على النمو من خلال حلول تخطيط موارد المؤسسات أودو المخصصة."
                  : "We'd love to hear from you. As a Certified Odoo Silver Partner, our team of Odoo specialists is ready to discuss how we can help your business grow with tailored Odoo ERP solutions."
                }
              </p>
              <div className="flex justify-center mb-6">
                <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-4 py-2 rounded-lg inline-flex items-center">
                  {language === 'ar' ? (
                    <>
                      <span className="ml-1 font-medium">شريك</span>
                      <span className="font-black text-xl mx-1">أودو</span>
                      <span className="mr-1 font-medium">فضي معتمد</span>
                    </>
                  ) : (
                    <>
                      <span className="mr-1 font-medium">Certified</span>
                      <span className="font-black text-xl mx-1">Odoo</span>
                      <span className="ml-1 font-medium">Silver Partner</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-12">
              {/* Contact Information */}
              <div className="lg:w-1/3">
                <h2 className="text-2xl font-black text-[#000000] mb-6">
                  {language === 'ar' ? "تواصل معنا" : "Get In Touch"}
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mr-4 flex-shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-lg">
                        {language === 'ar' ? "مكتبنا" : "Our Office"}
                      </h3>
                      <div className="text-neutral-700">
                        <p>{language === 'ar' ? "الطابق الثالث، مبنى رقم 2869" : "3rd Floor, Bldg No 2869"}</p>
                        <p>{language === 'ar' ? "شارع الملك فيصل، الطبيشي" : "King Faisal St, At Tubayshi"}</p>
                        <p>{language === 'ar' ? "الدمام، المملكة العربية السعودية" : "Ad Dammam, Saudi Arabia"}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mr-4 flex-shrink-0">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-lg">
                        {language === 'ar' ? "راسلنا عبر البريد الإلكتروني" : "Email Us"}
                      </h3>
                      <a href="mailto:info@accurates.com.sa" className="text-neutral-700 hover:text-primary transition-colors">info@accurates.com.sa</a>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mr-4 flex-shrink-0">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-lg">
                        {language === 'ar' ? "اتصل بنا" : "Call Us"}
                      </h3>
                      <a href="tel:+966536326303" className="text-neutral-700 hover:text-primary transition-colors" dir="ltr">
                        +966 53 632 6303
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-12">
                  <h2 className="text-2xl font-black text-[#000000] mb-6">
                    {language === 'ar' ? "ساعات العمل" : "Working Hours"}
                  </h2>
                  <ul className="space-y-3">
                    <li className="flex justify-between">
                      <span className="font-medium">
                        {language === 'ar' ? "الأحد - الخميس:" : "Sunday - Thursday:"}
                      </span>
                      <span>
                        {language === 'ar' ? "٩:٠٠ ص - ٥:٠٠ م" : "9:00 AM - 5:00 PM"}
                      </span>
                    </li>
                    <li className="flex justify-between">
                      <span className="font-medium">
                        {language === 'ar' ? "الجمعة - السبت:" : "Friday - Saturday:"}
                      </span>
                      <span>
                        {language === 'ar' ? "مغلق" : "Closed"}
                      </span>
                    </li>
                  </ul>
                </div>
                
                {/* Google Map */}
                <div className="mt-12 rounded-lg overflow-hidden shadow-md">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3574.371649538716!2d50.12120341503525!3d26.436805483350326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e49fb046c828847%3A0xd6513376f82ebe29!2sAccurate%20Management%20System!5e0!3m2!1sen!2sus!4v1684847264389!5m2!1sen!2sus" 
                    width="100%" 
                    height="250" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Accurate Management System Location"
                    className="rounded-lg"
                  ></iframe>
                </div>
              </div>

              {/* Contact Options */}
              <div className="lg:w-2/3 space-y-8">
                {/* WhatsApp Quick Contact */}
                <div>
                  <h3 className="text-xl font-black text-[#000000] mb-4">
                    {language === 'ar' ? "الطريقة السريعة - واتساب" : "Quick Way - WhatsApp"}
                  </h3>
                  <WhatsAppLeadCapture 
                    compact={true}
                    title={language === 'ar' ? "تواصل سريع عبر واتساب" : "Quick WhatsApp Contact"}
                    description={language === 'ar' ? "احصل على رد فوري على استفساراتك" : "Get instant response to your inquiries"}
                  />
                </div>
                
                {/* Traditional Contact Form */}
                <div className="bg-white rounded-xl shadow-md p-8">
                  <h2 className="text-2xl font-black text-[#000000] mb-4">
                    {language === 'ar' 
                      ? "تواصل معنا لخدمات تطبيق أودو"
                      : "Get in Touch for Odoo Implementation Services"
                    }
                  </h2>
                  <p className="mb-6 text-neutral-700">
                    {language === 'ar'
                      ? "هل لديك أي أسئلة حول خدماتنا أو تحتاج إلى مشورة خبراء حول تطبيق تخطيط موارد المؤسسات؟ فريقنا من الاستشاريين المعتمدين في أودو مستعد لمساعدتك. يرجى ملء النموذج أدناه للتواصل معك."
                      : "Do you have any questions about our services or need expert advice on ERP implementation? Our team of Odoo-certified consultants is ready to assist you. Please complete the form below to be contacted."
                    }
                  </p>
                  
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>
                                {language === 'ar' ? "الاسم الكامل *" : "Full Name *"}
                              </FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder={language === 'ar' ? "اسمك" : "Your name"} 
                                  {...field} 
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
                              <FormLabel>
                                {language === 'ar' ? "عنوان البريد الإلكتروني *" : "Email Address *"}
                              </FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder={language === 'ar' ? "بريدك.الإلكتروني@مثال.com" : "your.email@example.com"} 
                                  {...field} 
                                />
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
                              <FormLabel>
                                {language === 'ar' ? "رقم الهاتف" : "Phone Number"}
                              </FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder={language === 'ar' ? "أدخل رقم هاتفك" : "Enter your phone number"} 
                                  {...field} 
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
                              <FormLabel>
                                {language === 'ar' ? "الشركة (اختياري)" : "Company (Optional)"}
                              </FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder={language === 'ar' ? "اسم شركتك" : "Your company name"} 
                                  {...field} 
                                />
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
                            <FormLabel>
                              {language === 'ar' ? "الخدمة المهتم بها" : "Service of Interest"}
                            </FormLabel>
                            <FormControl>
                              <Input 
                                placeholder={language === 'ar' 
                                  ? "مثال: تطبيق أودو ERP، الفوترة الإلكترونية زاتكا" 
                                  : "e.g., Odoo ERP Implementation, ZATCA E-invoicing"
                                } 
                                {...field} 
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
                              {language === 'ar' ? "رسالتك *" : "Your Message *"}
                            </FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder={language === 'ar' 
                                  ? "كيف يمكننا مساعدتك في تطبيق تخطيط موارد المؤسسات؟" 
                                  : "How can we help you with your ERP implementation?"
                                } 
                                className="min-h-[120px]" 
                                {...field} 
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
                      >
                        {isSubmitting 
                          ? (language === 'ar' ? "جاري إرسال الرسالة..." : "Sending Message...") 
                          : (language === 'ar' ? "إرسال الرسالة" : "Send Message")
                        }
                      </Button>
                    </form>
                  </Form>
                </div>
                
                {/* WhatsApp Contact */}
                <div className="mt-8 bg-green-50 rounded-xl p-6 border border-green-200">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                        <path d="M17.6 6.31999C16.8669 5.58141 15.9943 4.99596 15.033 4.60351C14.0716 4.21106 13.0406 4.02053 12 4.03999C10.6089 4.03999 9.24248 4.38559 8.03279 5.04064C6.82311 5.69568 5.8086 6.63781 5.09912 7.77919C4.38965 8.92058 4.00843 10.2184 3.99232 11.5479C3.97621 12.8774 4.32582 14.1848 5.00001 15.34L4.00001 19.96L8.64001 19C9.73923 19.6408 10.9745 20.0133 12.24 20.0C14.0743 20.0289 15.8492 19.3418 17.2 18.08C18.5508 16.8181 19.3878 15.0768 19.5621 13.2243C19.7364 11.3718 19.2355 9.52079 18.1568 8.00192C17.0781 6.48304 15.4925 5.40958 13.7 5.00999" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-green-800">
                        {language === 'ar' ? "تحتاج مساعدة فورية؟" : "Need immediate assistance?"}
                      </h3>
                      <p className="text-green-700">
                        {language === 'ar' 
                          ? "تواصل معنا مباشرة عبر واتساب للحصول على ردود سريعة لاستفساراتك حول أودو."
                          : "Contact us directly on WhatsApp for quick responses to your Odoo inquiries."
                        }
                      </p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <a 
                      href="https://wa.me/966536326303" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="block w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-md text-center font-medium transition-colors"
                    >
                      {language === 'ar' ? "تحدث معنا على واتساب" : "Chat with Us on WhatsApp"}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Call to Action */}
        <section className="py-12 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className={`container mx-auto px-4 text-center max-w-3xl ${language === 'ar' ? 'text-right' : ''}`}>
            <h2 className="text-3xl font-black text-[#000000] mb-4">
              {language === 'ar' ? "لنحول عملك باستخدام أودو" : "Let's Transform Your Business With Odoo"}
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              {language === 'ar' 
                ? "فريق متخصصي أودو لدينا في المملكة العربية السعودية جاهز لمساعدتك في تنفيذ وتخصيص وتحسين نظام أودو ERP الخاص بك لتحقيق أقصى قيمة تجارية."
                : "Our team of Odoo specialists in Saudi Arabia is ready to help you implement, customize, and optimize your Odoo ERP system for maximum business value."
              }
            </p>
            <div className="flex justify-center">
              <a 
                href="tel:+966536326303" 
                className={`bg-primary hover:bg-primary/90 text-white font-medium py-3 px-6 rounded-full inline-flex items-center mr-4 transition-colors ${language === 'ar' ? 'flex-row-reverse' : ''}`}
              >
                <Phone className={`h-5 w-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} /> 
                {language === 'ar' ? "اتصل بنا الآن" : "Call Us Now"}
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

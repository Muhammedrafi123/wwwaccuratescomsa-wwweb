import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, ExternalLink, Facebook, Twitter, Linkedin, Instagram, Youtube } from "lucide-react";
import ContactIcon from "@/assets/svg/ContactIcon";
import { apiRequest } from "@/lib/queryClient";
import { SEO } from "@/components/shared/SEO";
import { Link } from "wouter";

const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(7, { message: "Please enter a valid phone number." }),
  company: z.string().optional(),
  subject: z.string().min(2, { message: "Subject must be at least 2 characters." }),
  question: z.string().min(10, { message: "Question must be at least 10 characters." }),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      subject: "",
      question: "",
    },
  });

  async function onSubmit(data: ContactFormValues) {
    setIsSubmitting(true);
    try {
      await apiRequest("POST", "/api/contact", data);
      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you as soon as possible.",
        variant: "default",
      });
      form.reset();
    } catch (error) {
      toast({
        title: "Error sending message",
        description: "Please try again later or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <SEO
        title="Odoo Implementation Partners in Saudi Arabia - Contact Us"
        description="Get in touch with Accurate Management System, your trusted Odoo Silver Partner in Saudi Arabia. Contact us for Odoo inquiries, support, or to schedule a consultation."
        keywords={[
          "Odoo Partner Saudi Arabia", 
          "Odoo consultant contact", 
          "Odoo support Saudi", 
          "ZATCA e-invoicing contact", 
          "Odoo ERP Riyadh", 
          "Odoo ERP Dammam", 
          "Odoo ERP Jeddah", 
          "Arabic Odoo support", 
          "Odoo implementation KSA"
        ]}
        ogType="website"
      />
      <main>
        {/* Hero Banner */}
        <section className="relative py-16 bg-[#5c5c5c] text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl font-bold mb-4">Odoo Implementation Partners in Saudi Arabia - Contact Us</h1>
            </div>
          </div>
        </section>

        {/* Contact Information Section */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              {/* Contact Icon */}
              <div className="lg:w-1/3 flex justify-center">
                <div className="relative w-64 h-64">
                  <ContactIcon className="w-full h-full text-black" />
                  <a 
                    href="https://wa.me/966536263303" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="absolute top-2 right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.6 6.31999C16.8669 5.58141 15.9943 4.99596 15.033 4.60351C14.0716 4.21106 13.0406 4.02053 12 4.03999C10.6089 4.03999 9.24248 4.38559 8.03279 5.04064C6.82311 5.69568 5.8086 6.63781 5.09912 7.77919C4.38965 8.92058 4.00843 10.2184 3.99232 11.5479C3.97621 12.8774 4.32582 14.1848 5.00001 15.34L4.00001 19.96L8.64001 19C9.73923 19.6408 10.9745 20.0133 12.24 20.0C14.0743 20.0289 15.8492 19.3418 17.2 18.08C18.5508 16.8181 19.3878 15.0768 19.5621 13.2243C19.7364 11.3718 19.2355 9.52079 18.1568 8.00192C17.0781 6.48304 15.4925 5.40958 13.7 5.00999" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                </div>
              </div>
              
              {/* Descriptive Text */}
              <div className="lg:w-2/3">
                <p className="text-gray-700 mb-8">
                  We're here to help your business thrive with our tailored ERP solutions. As a leading Odoo implementation partner in Saudi Arabia, Accurate is your trusted partner for successful Odoo implementation. Reach out to us today, and let's discuss how we can support your business growth.
                </p>
                
                {/* Company Information */}
                <div className="mb-8">
                  <h2 className="text-xl font-bold mb-4">Accurate Management System</h2>
                  <div className="flex items-start gap-2 mb-2">
                    <MapPin className="w-5 h-5 text-gray-700 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-gray-700">
                        3rd Floor, Bldg No 2839<br />
                        King Faisal St, Al-Tubaishi<br />
                        Ad Dammam, Saudi Arabia
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <Phone className="w-5 h-5 text-gray-700 flex-shrink-0" />
                    <a href="tel:+966536263303" className="text-gray-700 hover:text-primary">+966 53 626 3303</a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-5 h-5 text-gray-700 flex-shrink-0" />
                    <a href="mailto:info@accurates.com.sa" className="text-gray-700 hover:text-primary">info@accurates.com.sa</a>
                  </div>
                </div>
                
                {/* Social Media Links */}
                <div className="flex gap-4 mb-8">
                  <a href="https://www.facebook.com/accurates.sa/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    <Facebook className="w-5 h-5 text-gray-600 hover:text-primary" />
                  </a>
                  <a href="https://twitter.com/accurates_sa" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                    <Twitter className="w-5 h-5 text-gray-600 hover:text-primary" />
                  </a>
                  <a href="https://www.linkedin.com/company/accurate-management-system/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <Linkedin className="w-5 h-5 text-gray-600 hover:text-primary" />
                  </a>
                  <a href="https://www.instagram.com/accurates_sa/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <Instagram className="w-5 h-5 text-gray-600 hover:text-primary" />
                  </a>
                  <a href="https://www.youtube.com/channel/UCz0RuDqL4JfQ9TdJ1Xnw8Kw" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                    <Youtube className="w-5 h-5 text-gray-600 hover:text-primary" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold mb-6">Get in Touch for Odoo Implementation Services</h2>
              <p className="text-gray-700 mb-8">
                Do you have any questions about our services or need expert advice on ERP implementation? Our team of Odoo-certified consultants is ready to assist you. Please complete the form below to be contacted.
              </p>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700">Your Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your full name" {...field} />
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
                        <FormLabel className="text-gray-700">Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your phone number" {...field} />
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
                        <FormLabel className="text-gray-700">Your Email *</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your email address" {...field} />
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
                        <FormLabel className="text-gray-700">Your Company</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your company name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700">Subject *</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter subject" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="question"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700">Your Question *</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Enter your question or message" 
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
                    className="bg-green-500 hover:bg-green-600 text-white" 
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </section>

        {/* Google Map Section */}
        <section className="h-[400px] relative">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3576.1307905936406!2d50.1116834!3d26.3341651!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e49e75de4cbe3e5%3A0xdc63b57f9be17b4a!2sAccurate%20Management%20System!5e0!3m2!1sen!2ssa!4v1686149095969!5m2!1sen!2ssa" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Accurate Management System Location"
          ></iframe>
        </section>

        {/* Company Description */}
        <section className="py-10 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-xl font-bold mb-4 text-primary">Accurates</h2>
              <p className="text-gray-700 mb-6">
                We are a team of passionate people whose goal is to improve everyone's life. Our services are designed for small to medium-sized companies.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <Link href="/">
                  <a className="text-gray-700 hover:text-primary">Home</a>
                </Link>
                <Link href="/contact">
                  <a className="text-gray-700 hover:text-primary">Contact us</a>
                </Link>
                <Link href="/privacy-policy">
                  <a className="text-gray-700 hover:text-primary">Privacy Policy</a>
                </Link>
                <Link href="/forum">
                  <a className="text-gray-700 hover:text-primary">Forum</a>
                </Link>
              </div>
              <div className="mt-6 flex justify-center items-center gap-6">
                <div className="flex items-center">
                  <Phone className="w-4 h-4 text-gray-700 mr-2" />
                  <a href="tel:+966536263303" className="text-gray-700">+966 53 626 3303</a>
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 text-gray-700 mr-2" />
                  <a href="mailto:info@accurates.com.sa" className="text-gray-700">info@accurates.com.sa</a>
                </div>
              </div>
              <div className="mt-6 flex justify-center gap-4">
                <a href="https://www.facebook.com/accurates.sa/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="https://twitter.com/accurates_sa" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/company/accurate-management-system/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="https://www.instagram.com/accurates_sa/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </section>
        
        {/* WhatsApp floating button */}
        <a
          href="https://wa.me/966536263303"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-green-600 transition-colors"
          aria-label="Contact us on WhatsApp"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.6 6.31999C16.8669 5.58141 15.9943 4.99596 15.033 4.60351C14.0716 4.21106 13.0406 4.02053 12 4.03999C10.6089 4.03999 9.24248 4.38559 8.03279 5.04064C6.82311 5.69568 5.8086 6.63781 5.09912 7.77919C4.38965 8.92058 4.00843 10.2184 3.99232 11.5479C3.97621 12.8774 4.32582 14.1848 5.00001 15.34L4.00001 19.96L8.64001 19C9.73923 19.6408 10.9745 20.0133 12.24 20.0C14.0743 20.0289 15.8492 19.3418 17.2 18.08C18.5508 16.8181 19.3878 15.0768 19.5621 13.2243C19.7364 11.3718 19.2355 9.52079 18.1568 8.00192C17.0781 6.48304 15.4925 5.40958 13.7 5.00999" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </main>
    </>
  );
}

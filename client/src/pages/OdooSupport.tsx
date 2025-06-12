import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { HeadphonesIcon, Clock, Shield, Wrench, MessageCircle, Phone, Mail, CheckCircle } from "lucide-react";

export default function OdooSupport() {
  const { language } = useLanguage();

  const supportServices = [
    {
      icon: Clock,
      title: language === 'ar' ? "دعم على مدار الساعة" : "24/7 Support",
      description: language === 'ar' 
        ? "فريق دعم متاح على مدار الساعة طوال أيام الأسبوع لحل أي مشاكل تقنية فورياً"
        : "Round-the-clock support team available 24/7 to resolve any technical issues immediately"
    },
    {
      icon: Wrench,
      title: language === 'ar' ? "الصيانة الاستباقية" : "Proactive Maintenance",
      description: language === 'ar'
        ? "مراقبة مستمرة وصيانة استباقية لضمان الأداء الأمثل لنظام أودو"
        : "Continuous monitoring and proactive maintenance to ensure optimal Odoo system performance"
    },
    {
      icon: Shield,
      title: language === 'ar' ? "الأمان والنسخ الاحتياطي" : "Security & Backup",
      description: language === 'ar'
        ? "حلول أمان متقدمة ونسخ احتياطية منتظمة لحماية بيانات شركتك"
        : "Advanced security solutions and regular backups to protect your company data"
    }
  ];

  const supportChannels = [
    {
      icon: Phone,
      title: language === 'ar' ? "الدعم الهاتفي" : "Phone Support",
      description: language === 'ar'
        ? "تواصل مباشر مع خبرائنا عبر الهاتف للحصول على حلول فورية"
        : "Direct contact with our experts via phone for immediate solutions"
    },
    {
      icon: Mail,
      title: language === 'ar' ? "دعم البريد الإلكتروني" : "Email Support",
      description: language === 'ar'
        ? "أرسل استفساراتك عبر البريد الإلكتروني واحصل على ردود مفصلة"
        : "Send your inquiries via email and receive detailed responses"
    },
    {
      icon: MessageCircle,
      title: language === 'ar' ? "الدعم المباشر" : "Live Chat Support",
      description: language === 'ar'
        ? "دردشة مباشرة مع فريق الدعم للحصول على مساعدة فورية"
        : "Live chat with support team for instant assistance"
    }
  ];

  const supportPlans = [
    {
      title: language === 'ar' ? "الدعم الأساسي" : "Basic Support",
      features: [
        language === 'ar' ? "دعم خلال ساعات العمل" : "Business hours support",
        language === 'ar' ? "دعم عبر البريد الإلكتروني" : "Email support",
        language === 'ar' ? "حل المشاكل الأساسية" : "Basic issue resolution",
        language === 'ar' ? "تحديثات النظام" : "System updates"
      ]
    },
    {
      title: language === 'ar' ? "الدعم المتقدم" : "Premium Support",
      features: [
        language === 'ar' ? "دعم على مدار الساعة" : "24/7 support",
        language === 'ar' ? "دعم هاتفي ومباشر" : "Phone and live chat support",
        language === 'ar' ? "صيانة استباقية" : "Proactive maintenance",
        language === 'ar' ? "نسخ احتياطية يومية" : "Daily backups",
        language === 'ar' ? "أولوية في الحلول" : "Priority resolution"
      ]
    },
    {
      title: language === 'ar' ? "الدعم المؤسسي" : "Enterprise Support",
      features: [
        language === 'ar' ? "مدير حساب مخصص" : "Dedicated account manager",
        language === 'ar' ? "دعم في الموقع" : "On-site support",
        language === 'ar' ? "مراقبة مستمرة" : "Continuous monitoring",
        language === 'ar' ? "اتفاقية مستوى خدمة مضمونة" : "Guaranteed SLA",
        language === 'ar' ? "تخصيصات مجانية" : "Free customizations"
      ]
    }
  ];

  const supportSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Odoo ERP Support",
    "description": "Comprehensive Odoo ERP support services for businesses in Saudi Arabia",
    "provider": {
      "@type": "Organization",
      "name": "Accurate Management System",
      "url": "https://accurates.com.sa"
    },
    "serviceType": "Technical Support",
    "areaServed": {
      "@type": "Country",
      "name": "Saudi Arabia"
    },
    "availableChannel": [
      {
        "@type": "ServiceChannel",
        "name": "Phone Support",
        "servicePhone": "+966-XX-XXX-XXXX"
      },
      {
        "@type": "ServiceChannel",
        "name": "Email Support",
        "email": "support@accurates.com.sa"
      }
    ]
  };

  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "دعم أودو في المملكة العربية السعودية - أكيوريت لأنظمة الإدارة"
          : "Odoo Support in Saudi Arabia - Accurate Management System"
        }
        description={language === 'ar'
          ? "احصل على دعم أودو موثوق على مدار الساعة مع فريقنا المتخصص. صيانة استباقية، حلول أمان متقدمة، ودعم تقني شامل لنظام أودو."
          : "Get reliable 24/7 Odoo support with our expert team. Proactive maintenance, advanced security solutions, and comprehensive technical support for your Odoo system."
        }
        keywords={[
          "Odoo support Saudi Arabia",
          "24/7 Odoo support",
          "ERP support KSA",
          "Odoo maintenance",
          "Technical support Arabic",
          "Odoo help desk",
          "ERP technical support"
        ]}
        structuredData={supportSchema}
      />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-16 bg-gradient-to-r from-green-50 to-teal-100">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <HeadphonesIcon className="w-16 h-16 text-primary" />
              </div>
              <h1 className="text-4xl font-black text-[#000000] mb-6">
                {language === 'ar' 
                  ? "دعم أودو الموثوق في المملكة العربية السعودية"
                  : "Reliable Odoo Support in Saudi Arabia"
                }
              </h1>
              <p className={`text-lg mb-8 max-w-3xl mx-auto ${language === 'ar' ? 'rtl' : ''}`}>
                {language === 'ar'
                  ? "احصل على دعم فني متخصص على مدار الساعة لنظام أودو الخاص بك. فريقنا من الخبراء جاهز لحل أي مشكلة وضمان استمرارية عملك بكفاءة."
                  : "Get specialized technical support around the clock for your Odoo system. Our team of experts is ready to solve any issue and ensure your business continuity efficiently."
                }
              </p>
              <Button asChild size="lg" className="rounded-full">
                <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                  {language === 'ar' ? "احصل على الدعم الآن" : "Get Support Now"}
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Support Services Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] mb-12 text-center">
              {language === 'ar' ? "خدمات الدعم لدينا" : "Our Support Services"}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {supportServices.map((service, index) => (
                <div key={index} className="bg-gray-50 p-8 rounded-xl">
                  <div className="bg-primary/10 p-4 rounded-full w-fit mb-6 mx-auto">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className={`text-xl font-black text-[#000000] mb-4 text-center ${language === 'ar' ? 'rtl' : ''}`}>
                    {service.title}
                  </h3>
                  <p className={`text-gray-700 text-center ${language === 'ar' ? 'rtl' : ''}`}>
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Support Channels Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] mb-12 text-center">
              {language === 'ar' ? "قنوات الدعم" : "Support Channels"}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {supportChannels.map((channel, index) => (
                <div key={index} className="bg-white p-8 rounded-xl shadow-md">
                  <div className="bg-primary/10 p-4 rounded-full w-fit mb-6 mx-auto">
                    <channel.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className={`text-xl font-black text-[#000000] mb-4 text-center ${language === 'ar' ? 'rtl' : ''}`}>
                    {channel.title}
                  </h3>
                  <p className={`text-gray-700 text-center ${language === 'ar' ? 'rtl' : ''}`}>
                    {channel.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Support Plans Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] mb-12 text-center">
              {language === 'ar' ? "خطط الدعم" : "Support Plans"}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {supportPlans.map((plan, index) => (
                <div key={index} className={`bg-white p-8 rounded-xl shadow-lg border-2 ${index === 1 ? 'border-primary' : 'border-gray-200'}`}>
                  <h3 className={`text-xl font-black text-[#000000] mb-6 text-center ${language === 'ar' ? 'rtl' : ''}`}>
                    {plan.title}
                  </h3>
                  <ul className="space-y-4">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                        <CheckCircle className={`w-5 h-5 text-primary ${language === 'ar' ? 'ml-3 mr-0' : 'mr-3'} mt-0.5 flex-shrink-0`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 text-center">
                    <Button asChild variant={index === 1 ? "default" : "outline"} className="rounded-full">
                      <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                        {language === 'ar' ? "اختر هذه الخطة" : "Choose This Plan"}
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Our Support Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-black text-[#000000] mb-8">
                {language === 'ar' ? "لماذا تختار دعمنا؟" : "Why Choose Our Support?"}
              </h2>
              <div className="grid md:grid-cols-2 gap-8 text-left">
                <div className={`${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className="text-xl font-black text-[#000000] mb-4">
                    {language === 'ar' ? "خبرة محلية" : "Local Expertise"}
                  </h3>
                  <p className="text-gray-700 mb-6">
                    {language === 'ar'
                      ? "فريقنا يفهم السوق السعودي ومتطلبات الأعمال المحلية، مما يضمن حلول مناسبة لبيئة عملك."
                      : "Our team understands the Saudi market and local business requirements, ensuring solutions suitable for your work environment."
                    }
                  </p>
                </div>
                <div className={`${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className="text-xl font-black text-[#000000] mb-4">
                    {language === 'ar' ? "دعم باللغة العربية" : "Arabic Language Support"}
                  </h3>
                  <p className="text-gray-700 mb-6">
                    {language === 'ar'
                      ? "تواصل مع فريق الدعم باللغة العربية للحصول على مساعدة واضحة ومفهومة."
                      : "Communicate with our support team in Arabic for clear and understandable assistance."
                    }
                  </p>
                </div>
                <div className={`${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className="text-xl font-black text-[#000000] mb-4">
                    {language === 'ar' ? "شريك أودو معتمد" : "Certified Odoo Partner"}
                  </h3>
                  <p className="text-gray-700 mb-6">
                    {language === 'ar'
                      ? "كشريك أودو فضي معتمد، نضمن أعلى مستويات الجودة في الدعم والخدمة."
                      : "As a certified Odoo Silver Partner, we guarantee the highest levels of quality in support and service."
                    }
                  </p>
                </div>
                <div className={`${language === 'ar' ? 'text-right' : ''}`}>
                  <h3 className="text-xl font-black text-[#000000] mb-4">
                    {language === 'ar' ? "استجابة سريعة" : "Fast Response"}
                  </h3>
                  <p className="text-gray-700 mb-6">
                    {language === 'ar'
                      ? "أوقات استجابة سريعة لضمان عدم تأثر إنتاجية عملك بأي مشاكل تقنية."
                      : "Fast response times to ensure your business productivity is not affected by any technical issues."
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary/10 to-purple-100">
          <div className="container mx-auto px-4">
            <div className={`max-w-3xl mx-auto text-center ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className="text-3xl font-black text-[#000000] mb-6">
                {language === 'ar' 
                  ? "تحتاج مساعدة مع نظام أودو؟"
                  : "Need Help with Your Odoo System?"
                }
              </h2>
              <p className="text-lg mb-8">
                {language === 'ar'
                  ? "فريق الدعم لدينا جاهز لمساعدتك في حل أي مشكلة وتحسين أداء نظامك"
                  : "Our support team is ready to help you solve any issue and improve your system performance"
                }
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" className="rounded-full">
                  <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                    {language === 'ar' ? "تواصل معنا" : "Contact Us"}
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full">
                  <Link href="tel:+966XXXXXXXXX">
                    {language === 'ar' ? "اتصل الآن" : "Call Now"}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
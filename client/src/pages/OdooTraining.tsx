import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { GraduationCap, Users, Clock, Award, BookOpen, Video, FileText, CheckCircle } from "lucide-react";

export default function OdooTraining() {
  const { language } = useLanguage();

  const trainingPrograms = [
    {
      icon: Users,
      title: language === 'ar' ? "تدريب المستخدمين النهائيين" : "End-User Training",
      description: language === 'ar' 
        ? "تدريب شامل للموظفين على استخدام وحدات أودو المختلفة في أعمالهم اليومية"
        : "Comprehensive training for staff on using various Odoo modules in their daily work"
    },
    {
      icon: Award,
      title: language === 'ar' ? "تدريب المديرين" : "Administrator Training",
      description: language === 'ar'
        ? "تدريب متقدم لمديري النظام على إدارة وتكوين نظام أودو بكفاءة"
        : "Advanced training for system administrators on managing and configuring Odoo efficiently"
    },
    {
      icon: BookOpen,
      title: language === 'ar' ? "تدريب مخصص" : "Custom Training",
      description: language === 'ar'
        ? "برامج تدريبية مصممة خصيصاً لتلبية احتياجات عملك وصناعتك المحددة"
        : "Training programs specifically designed to meet your business and industry-specific needs"
    }
  ];

  const deliveryMethods = [
    {
      icon: Video,
      title: language === 'ar' ? "تدريب مباشر عبر الإنترنت" : "Live Online Training",
      description: language === 'ar'
        ? "جلسات تدريبية تفاعلية عبر الإنترنت مع خبرائنا المعتمدين"
        : "Interactive online training sessions with our certified experts"
    },
    {
      icon: Users,
      title: language === 'ar' ? "تدريب في الموقع" : "On-Site Training",
      description: language === 'ar'
        ? "تدريب مباشر في مقر شركتك لتجربة تعليمية شخصية أكثر"
        : "Direct training at your company premises for a more personalized learning experience"
    },
    {
      icon: FileText,
      title: language === 'ar' ? "مواد تدريبية" : "Training Materials",
      description: language === 'ar'
        ? "أدلة ومواد تدريبية شاملة باللغتين العربية والإنجليزية"
        : "Comprehensive training guides and materials in both Arabic and English"
    }
  ];

  const benefits = [
    {
      icon: CheckCircle,
      title: language === 'ar' ? "تدريب باللغة المحلية" : "Local Language Training",
      description: language === 'ar'
        ? "تدريب باللغة العربية والإنجليزية حسب تفضيل فريقك"
        : "Training in Arabic and English according to your team's preference"
    },
    {
      icon: Clock,
      title: language === 'ar' ? "جداول مرنة" : "Flexible Schedules",
      description: language === 'ar'
        ? "أوقات تدريب مرنة تناسب جدول عمل شركتك"
        : "Flexible training times that suit your company's work schedule"
    },
    {
      icon: Award,
      title: language === 'ar' ? "شهادات معتمدة" : "Certified Certificates",
      description: language === 'ar'
        ? "شهادات إتمام معتمدة من شريك أودو الفضي"
        : "Certified completion certificates from Odoo Silver Partner"
    }
  ];

  const trainingSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": "Odoo ERP Training",
    "description": "Comprehensive Odoo ERP training programs for businesses in Saudi Arabia",
    "provider": {
      "@type": "Organization",
      "name": "Accurate Management System",
      "url": "https://accurates.com.sa"
    },
    "courseMode": ["online", "onsite"],
    "inLanguage": ["ar", "en"],
    "teaches": "Odoo ERP system usage and administration",
    "audience": {
      "@type": "Audience",
      "audienceType": "Business professionals and IT administrators"
    }
  };

  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "تدريب أودو في المملكة العربية السعودية - أكيوريت لأنظمة الإدارة"
          : "Odoo Training in Saudi Arabia - Accurate Management System"
        }
        description={language === 'ar'
          ? "احصل على تدريب أودو شامل مع خبرائنا المعتمدين. برامج تدريبية مخصصة باللغتين العربية والإنجليزية لضمان إتقان فريقك لنظام أودو."
          : "Get comprehensive Odoo training with our certified experts. Customized training programs in Arabic and English to ensure your team masters the Odoo system."
        }
        keywords={[
          "Odoo training Saudi Arabia",
          "Odoo training Arabic",
          "ERP training KSA",
          "Odoo user training",
          "Odoo administrator training",
          "Online Odoo training",
          "On-site Odoo training"
        ]}
        structuredData={trainingSchema}
      />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-16 bg-gradient-to-r from-blue-50 to-indigo-100">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <GraduationCap className="w-16 h-16 text-primary" />
              </div>
              <h1 className="text-4xl font-black text-[#000000] mb-6">
                {language === 'ar' 
                  ? "تدريب أودو المتخصص في المملكة العربية السعودية"
                  : "Expert Odoo Training in Saudi Arabia"
                }
              </h1>
              <p className={`text-lg mb-8 max-w-3xl mx-auto ${language === 'ar' ? 'rtl' : ''}`}>
                {language === 'ar'
                  ? "اكتسب المهارات اللازمة للاستفادة القصوى من نظام أودو مع برامجنا التدريبية الشاملة. نقدم تدريباً مخصصاً باللغتين العربية والإنجليزية لضمان نجاح فريقك."
                  : "Gain the skills needed to maximize your Odoo system with our comprehensive training programs. We offer customized training in both Arabic and English to ensure your team's success."
                }
              </p>
              <Button asChild size="lg" className="rounded-full">
                <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                  {language === 'ar' ? "احجز تدريبك الآن" : "Book Your Training Now"}
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Training Programs Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] mb-12 text-center">
              {language === 'ar' ? "برامجنا التدريبية" : "Our Training Programs"}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {trainingPrograms.map((program, index) => (
                <div key={index} className="bg-gray-50 p-8 rounded-xl">
                  <div className="bg-primary/10 p-4 rounded-full w-fit mb-6 mx-auto">
                    <program.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className={`text-xl font-black text-[#000000] mb-4 text-center ${language === 'ar' ? 'rtl' : ''}`}>
                    {program.title}
                  </h3>
                  <p className={`text-gray-700 text-center ${language === 'ar' ? 'rtl' : ''}`}>
                    {program.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Delivery Methods Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] mb-12 text-center">
              {language === 'ar' ? "طرق التدريب" : "Training Delivery Methods"}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {deliveryMethods.map((method, index) => (
                <div key={index} className="bg-white p-8 rounded-xl shadow-md">
                  <div className="bg-primary/10 p-4 rounded-full w-fit mb-6 mx-auto">
                    <method.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className={`text-xl font-black text-[#000000] mb-4 text-center ${language === 'ar' ? 'rtl' : ''}`}>
                    {method.title}
                  </h3>
                  <p className={`text-gray-700 text-center ${language === 'ar' ? 'rtl' : ''}`}>
                    {method.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] mb-12 text-center">
              {language === 'ar' ? "مزايا تدريب أودو معنا" : "Benefits of Training with Us"}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="text-center">
                  <div className="bg-primary/10 p-4 rounded-full w-fit mb-6 mx-auto">
                    <benefit.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className={`text-xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'rtl' : ''}`}>
                    {benefit.title}
                  </h3>
                  <p className={`text-gray-700 ${language === 'ar' ? 'rtl' : ''}`}>
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary/10 to-purple-100">
          <div className="container mx-auto px-4">
            <div className={`max-w-3xl mx-auto text-center ${language === 'ar' ? 'rtl' : ''}`}>
              <h2 className="text-3xl font-black text-[#000000] mb-6">
                {language === 'ar' 
                  ? "ابدأ رحلة التدريب اليوم"
                  : "Start Your Training Journey Today"
                }
              </h2>
              <p className="text-lg mb-8">
                {language === 'ar'
                  ? "تواصل معنا لتخطيط برنامج تدريبي مخصص يناسب احتياجات فريقك"
                  : "Contact us to plan a customized training program that fits your team's needs"
                }
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" className="rounded-full">
                  <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                    {language === 'ar' ? "تواصل معنا" : "Contact Us"}
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full">
                  <Link href={`${language === 'ar' ? '/ar' : ''}/training-portal`}>
                    {language === 'ar' ? "بوابة التدريب" : "Training Portal"}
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
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { Mail, CheckCircle2, ArrowLeft, Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function EmailParser() {
  const { language } = useLanguage();

  const features = [
    {
      title: language === 'ar' ? "استخراج تلقائي للبيانات" : "Automatic Data Extraction",
      description: language === 'ar' 
        ? "استخراج معلومات المرسل، تفاصيل الطلبات، وبيانات الاتصال تلقائيًا."
        : "Automatically extract sender info, order details, and contact data.",
    },
    {
      title: language === 'ar' ? "تكامل قاعدة البيانات" : "Database Integration",
      description: language === 'ar'
        ? "تخزين البيانات المستخرجة مباشرة في قاعدة البيانات الخاصة بك."
        : "Store extracted data directly in your database.",
    },
    {
      title: language === 'ar' ? "معالجة المرفقات" : "Attachment Processing",
      description: language === 'ar'
        ? "معالجة واستخراج البيانات من مرفقات البريد الإلكتروني."
        : "Process and extract data from email attachments.",
    },
    {
      title: language === 'ar' ? "تصنيف ذكي" : "Smart Classification",
      description: language === 'ar'
        ? "تصنيف رسائل البريد الإلكتروني حسب النوع والأولوية تلقائيًا."
        : "Automatically classify emails by type and priority.",
    },
    {
      title: language === 'ar' ? "قواعد مخصصة" : "Custom Rules",
      description: language === 'ar'
        ? "إنشاء قواعد مخصصة لاستخراج البيانات حسب احتياجاتك."
        : "Create custom rules for data extraction based on your needs.",
    },
    {
      title: language === 'ar' ? "معالجة في الوقت الفعلي" : "Real-time Processing",
      description: language === 'ar'
        ? "معالجة رسائل البريد الإلكتروني فور وصولها."
        : "Process emails as soon as they arrive.",
    },
  ];

  const benefits = [
    language === 'ar' ? "القضاء على إدخال البيانات اليدوي" : "Eliminate manual data entry",
    language === 'ar' ? "تحسين دقة البيانات" : "Improve data accuracy",
    language === 'ar' ? "توفير ساعات من العمل اليومي" : "Save hours of work daily",
    language === 'ar' ? "تقليل الأخطاء البشرية" : "Reduce human errors",
  ];

  return (
    <>
      <SEO
        title="Email Parser AI | Automated Email Data Extraction | Accurates"
        description="Effortlessly extract and organize email data with our AI email parser. Automatically identify sender info, order details, and contact data."
        keywords={[
          "email parser Saudi Arabia",
          "email automation",
          "data extraction",
          "email processing AI",
          "automated email parsing",
          "email data extraction"
        ]}
        canonicalUrl={`https://accurates.com.sa${language === 'ar' ? '/ar' : ''}/ai-solutions/email-parser`}
        enableAutoHreflang={true}
        ogType="website"
      />

      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="max-w-4xl mx-auto">
              <Link href="/ai-solutions">
                <Button variant="ghost" className="text-white hover:bg-white/10 mb-6" data-testid="button-back">
                  <ArrowLeft className={`${language === 'ar' ? 'ml-2' : 'mr-2'} h-4 w-4`} />
                  {language === 'ar' ? 'العودة إلى حلول الذكاء الاصطناعي' : 'Back to AI Solutions'}
                </Button>
              </Link>
              <div className="flex items-center gap-4 mb-6">
                <div className="text-6xl">📧</div>
                <div className="bg-white/20 p-4 rounded-full">
                  <Mail className="h-8 w-8" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                {language === 'ar' ? 'محلل البريد الإلكتروني' : 'Email Parser'}
              </h1>
              <p className="text-lg md:text-xl mb-8">
                {language === 'ar' 
                  ? 'استخراج وتنظيم بيانات البريد الإلكتروني بسهولة وتلقائيًا'
                  : 'Effortlessly extract and organize email data automatically'}
              </p>
              <Button 
                size="lg" 
                className="rounded-full bg-white text-primary hover:bg-gray-100"
                asChild
                data-testid="button-hero-contact"
              >
                <Link href="/contact">
                  <Calendar className={`${language === 'ar' ? 'ml-2' : 'mr-2'} h-5 w-5`} />
                  {language === 'ar' ? 'احجز استشارة' : 'Book Consultation'}
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-black text-[#000000] text-center mb-12">
                {language === 'ar' ? 'المميزات الرئيسية' : 'Key Features'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-6">
                    <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-black text-[#000000] mb-2">{feature.title}</h3>
                    <p className="text-gray-700 text-sm">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-black text-[#000000] text-center mb-12">
                {language === 'ar' ? 'الفوائد' : 'Benefits'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3 bg-white p-6 rounded-lg shadow-sm">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <span className="text-gray-800 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className={`container mx-auto px-4 text-center ${language === 'ar' ? 'rtl' : ''}`}>
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              {language === 'ar' ? 'هل أنت مستعد لأتمتة معالجة البريد الإلكتروني؟' : 'Ready to Automate Email Processing?'}
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
              {language === 'ar' 
                ? 'اتصل بنا اليوم لمعرفة كيف يمكننا مساعدتك'
                : 'Contact us today to learn how we can help you'}
            </p>
            <Button 
              size="lg" 
              className="rounded-full bg-white text-primary hover:bg-gray-100"
              asChild
              data-testid="button-cta-contact"
            >
              <Link href="/contact">
                {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
              </Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}

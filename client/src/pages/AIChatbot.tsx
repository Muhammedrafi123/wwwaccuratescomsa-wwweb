import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { MessageSquare, CheckCircle2, ArrowLeft, Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function AIChatbot() {
  const { language } = useLanguage();

  const features = [
    {
      title: language === 'ar' ? "ردود فورية" : "Instant Responses",
      description: language === 'ar' 
        ? "الرد على استفسارات العملاء على الفور دون أي انتظار."
        : "Respond to customer inquiries instantly without any wait time.",
    },
    {
      title: language === 'ar' ? "فهم اللغة الطبيعية" : "Natural Language Understanding",
      description: language === 'ar'
        ? "فهم متقدم لنوايا العملاء وسياق المحادثة."
        : "Advanced understanding of customer intent and conversation context.",
    },
    {
      title: language === 'ar' ? "التكامل السلس" : "Seamless Integration",
      description: language === 'ar'
        ? "تكامل سهل مع موقعك الإلكتروني، تطبيقات الجوال، والواتساب."
        : "Easy integration with your website, mobile apps, and WhatsApp.",
    },
    {
      title: language === 'ar' ? "التقاط العملاء المحتملين" : "Lead Capture",
      description: language === 'ar'
        ? "التقاط وتأهيل العملاء المحتملين تلقائيًا من خلال المحادثات."
        : "Automatically capture and qualify leads through conversations.",
    },
    {
      title: language === 'ar' ? "تحليلات متقدمة" : "Advanced Analytics",
      description: language === 'ar'
        ? "احصل على رؤى حول سلوك العملاء والأسئلة الشائعة."
        : "Gain insights into customer behavior and frequently asked questions.",
    },
    {
      title: language === 'ar' ? "تصعيد بشري" : "Human Escalation",
      description: language === 'ar'
        ? "التصعيد السلس إلى الوكلاء البشريين عند الحاجة."
        : "Seamless escalation to human agents when needed.",
    },
  ];

  const benefits = [
    language === 'ar' ? "دعم على مدار الساعة طوال أيام الأسبوع" : "24/7 support availability",
    language === 'ar' ? "تحسين رضا العملاء" : "Improved customer satisfaction",
    language === 'ar' ? "تقليل عبء العمل على فريق الدعم" : "Reduced support team workload",
    language === 'ar' ? "زيادة معدلات التحويل" : "Increased conversion rates",
  ];

  return (
    <>
      <SEO
        title="AI Chatbot | Intelligent Chat Assistant | Accurates"
        description="Engage visitors instantly with our AI-powered chatbot. Provide 24/7 support, capture leads, and boost customer satisfaction with advanced NLP."
        keywords={[
          "AI chatbot Saudi Arabia",
          "chat assistant",
          "website chatbot",
          "WhatsApp chatbot",
          "customer support bot",
          "conversational AI"
        ]}
        canonicalUrl={`https://accurates.com.sa${language === 'ar' ? '/ar' : ''}/ai-solutions/chatbot`}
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
                <div className="text-6xl">💬</div>
                <div className="bg-white/20 p-4 rounded-full">
                  <MessageSquare className="h-8 w-8" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                {language === 'ar' ? 'روبوت المحادثة الذكي' : 'AI Chatbot'}
              </h1>
              <p className="text-lg md:text-xl mb-8">
                {language === 'ar' 
                  ? 'مساعد محادثة ذكي للدعم الفوري وتحسين تجربة العملاء'
                  : 'Intelligent chat assistance for instant support and enhanced customer experience'}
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
              {language === 'ar' ? 'هل أنت مستعد لبدء استخدام روبوت المحادثة؟' : 'Ready to Get Started with AI Chatbot?'}
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
              {language === 'ar' 
                ? 'اتصل بنا اليوم لمعرفة المزيد عن كيفية تحسين تفاعلات العملاء'
                : 'Contact us today to learn how we can enhance your customer interactions'}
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

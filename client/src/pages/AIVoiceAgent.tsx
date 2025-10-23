import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { Phone, CheckCircle2, ArrowLeft, Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function AIVoiceAgent() {
  const { language } = useLanguage();

  const features = [
    {
      title: language === 'ar' ? "أتمتة المكالمات الباردة" : "Cold Call Automation",
      description: language === 'ar' 
        ? "قم بأتمتة حملات الاتصال الخارجية وزيادة الإنتاجية مع وكيل الصوت الذكي الخاص بنا."
        : "Automate outbound calling campaigns and increase productivity with our intelligent voice agent.",
    },
    {
      title: language === 'ar' ? "دعم العملاء على مدار الساعة" : "24/7 Customer Support",
      description: language === 'ar'
        ? "قدم دعمًا للعملاء على مدار الساعة مع استجابات صوتية ذكية تشبه البشر."
        : "Provide round-the-clock customer support with intelligent, human-like voice responses.",
    },
    {
      title: language === 'ar' ? "خدمة الاستقبال الافتراضي" : "Virtual Receptionist",
      description: language === 'ar'
        ? "التعامل مع المكالمات الواردة وتوجيه المكالمات وجدولة المواعيد تلقائيًا."
        : "Handle incoming calls, route calls, and schedule appointments automatically.",
    },
    {
      title: language === 'ar' ? "محادثات طبيعية" : "Natural Conversations",
      description: language === 'ar'
        ? "محادثات صوتية واضحة وطبيعية تحاكي التفاعل البشري الحقيقي."
        : "Clear, natural voice conversations that mimic real human interaction.",
    },
    {
      title: language === 'ar' ? "دعم متعدد اللغات" : "Multi-language Support",
      description: language === 'ar'
        ? "التواصل مع العملاء بلغاتهم المفضلة، بما في ذلك العربية والإنجليزية."
        : "Communicate with customers in their preferred languages, including Arabic and English.",
    },
    {
      title: language === 'ar' ? "تكامل CRM" : "CRM Integration",
      description: language === 'ar'
        ? "التكامل السلس مع أنظمة CRM الموجودة لديك لتتبع جميع التفاعلات."
        : "Seamless integration with your existing CRM systems to track all interactions.",
    },
  ];

  const benefits = [
    language === 'ar' ? "تقليل التكاليف التشغيلية بنسبة تصل إلى 70%" : "Reduce operational costs by up to 70%",
    language === 'ar' ? "زيادة معدلات الاتصال والمشاركة" : "Increase call connection and engagement rates",
    language === 'ar' ? "تحسين تجربة العملاء" : "Improve customer experience",
    language === 'ar' ? "قابلية التوسع الفورية" : "Instant scalability",
  ];

  return (
    <>
      <SEO
        title="AI Voice Agent | Automated Voice Solutions | Accurates"
        description="Transform your customer interactions with our AI Voice Agent. Automate cold calling, provide 24/7 support, and deliver human-like voice conversations."
        keywords={[
          "AI voice agent Saudi Arabia",
          "automated calling system",
          "virtual receptionist AI",
          "voice bot",
          "AI phone system",
          "cold calling automation"
        ]}
        canonicalUrl={`https://accurates.com.sa${language === 'ar' ? '/ar' : ''}/ai-solutions/ai-voice-agent`}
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
                <div className="text-6xl">📞</div>
                <div className="bg-white/20 p-4 rounded-full">
                  <Phone className="h-8 w-8" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                {language === 'ar' ? 'وكيل الصوت الذكي' : 'AI Voice Agent'}
              </h1>
              <p className="text-lg md:text-xl mb-8">
                {language === 'ar' 
                  ? 'روبوت صوتي ذكي يحول تفاعلاتك مع العملاء ويزيد من الكفاءة التشغيلية'
                  : 'Smart voice bot that transforms your customer interactions and maximizes operational efficiency'}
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
              {language === 'ar' ? 'هل أنت مستعد لبدء استخدام وكيل الصوت الذكي؟' : 'Ready to Get Started with AI Voice Agent?'}
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
              {language === 'ar' 
                ? 'اتصل بنا اليوم لمعرفة المزيد عن كيفية تحويل تفاعلاتك الصوتية'
                : 'Contact us today to learn how we can transform your voice interactions'}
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

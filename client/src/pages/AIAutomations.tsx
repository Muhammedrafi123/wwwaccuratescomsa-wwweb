import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { Settings, CheckCircle2, ArrowLeft, Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function AIAutomations() {
  const { language } = useLanguage();

  const features = [
    {
      title: language === 'ar' ? "معالجة اللغة الطبيعية (NLP)" : "Natural Language Processing (NLP)",
      description: language === 'ar' 
        ? "تحليل وفهم النصوص والبيانات اللغوية بدقة عالية."
        : "Analyze and understand text and linguistic data with high accuracy.",
    },
    {
      title: language === 'ar' ? "نماذج اللغة الكبيرة (LLMs)" : "Large Language Models (LLMs)",
      description: language === 'ar'
        ? "الاستفادة من أحدث نماذج الذكاء الاصطناعي للمهام المعقدة."
        : "Leverage the latest AI models for complex tasks.",
    },
    {
      title: language === 'ar' ? "أطر عمل OpenAI" : "OpenAI Frameworks",
      description: language === 'ar'
        ? "تكامل متقدم مع تقنيات OpenAI وGPT."
        : "Advanced integration with OpenAI and GPT technologies.",
    },
    {
      title: language === 'ar' ? "الذكاء الاصطناعي التوليدي" : "Generative AI",
      description: language === 'ar'
        ? "إنشاء محتوى ذكي ومخصص تلقائيًا."
        : "Create intelligent, customized content automatically.",
    },
    {
      title: language === 'ar' ? "الرؤية الحاسوبية" : "Computer Vision",
      description: language === 'ar'
        ? "تحليل الصور والفيديو للحصول على رؤى قيمة."
        : "Analyze images and video for valuable insights.",
    },
    {
      title: language === 'ar' ? "أتمتة سير العمل" : "Workflow Automation",
      description: language === 'ar'
        ? "أتمتة العمليات المعقدة وسير العمل بذكاء."
        : "Automate complex processes and workflows intelligently.",
    },
  ];

  const benefits = [
    language === 'ar' ? "توفير الوقت والموارد بشكل كبير" : "Save significant time and resources",
    language === 'ar' ? "تقليل الأخطاء البشرية" : "Reduce human errors",
    language === 'ar' ? "زيادة الإنتاجية" : "Increase productivity",
    language === 'ar' ? "حلول قابلة للتخصيص بالكامل" : "Fully customizable solutions",
  ];

  return (
    <>
      <SEO
        title="AI Automations | Custom AI Solutions | Accurates"
        description="Tailored AI automation solutions using NLP, LLMs, OpenAI, Generative AI, and Computer Vision to streamline your complex workflows."
        keywords={[
          "AI automation Saudi Arabia",
          "NLP solutions",
          "LLM integration",
          "OpenAI solutions",
          "generative AI",
          "computer vision",
          "workflow automation"
        ]}
        canonicalUrl={`https://accurates.com.sa${language === 'ar' ? '/ar' : ''}/ai-solutions/ai-automations`}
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
                <div className="text-6xl">⚙️</div>
                <div className="bg-white/20 p-4 rounded-full">
                  <Settings className="h-8 w-8" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                {language === 'ar' ? 'أتمتة الذكاء الاصطناعي' : 'AI Automations'}
              </h1>
              <p className="text-lg md:text-xl mb-8">
                {language === 'ar' 
                  ? 'حلول أتمتة مخصصة للذكاء الاصطناعي لتبسيط عملياتك وزيادة الكفاءة'
                  : 'Tailored AI automation solutions to streamline your operations and boost efficiency'}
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
                {language === 'ar' ? 'التقنيات المتقدمة' : 'Advanced Technologies'}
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
              {language === 'ar' ? 'هل أنت مستعد لأتمتة عملياتك؟' : 'Ready to Automate Your Operations?'}
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
              {language === 'ar' 
                ? 'اتصل بنا اليوم لمناقشة احتياجات الأتمتة الخاصة بك'
                : 'Contact us today to discuss your automation needs'}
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

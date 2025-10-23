import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { Search, CheckCircle2, ArrowLeft, Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function TextExtract() {
  const { language } = useLanguage();

  const features = [
    {
      title: language === 'ar' ? "استخراج الملخصات" : "Summary Extraction",
      description: language === 'ar' 
        ? "إنشاء ملخصات تلقائية من النصوص الطويلة."
        : "Generate automatic summaries from long texts.",
    },
    {
      title: language === 'ar' ? "استخراج الكلمات الرئيسية" : "Keyword Extraction",
      description: language === 'ar'
        ? "تحديد الكلمات والعبارات الرئيسية تلقائيًا."
        : "Automatically identify key words and phrases.",
    },
    {
      title: language === 'ar' ? "التعرف على الكيانات" : "Entity Recognition",
      description: language === 'ar'
        ? "استخراج الأسماء، الأماكن، التواريخ، والكيانات الأخرى."
        : "Extract names, places, dates, and other entities.",
    },
    {
      title: language === 'ar' ? "تحليل المشاعر" : "Sentiment Analysis",
      description: language === 'ar'
        ? "تحليل المشاعر الإيجابية والسلبية في النصوص."
        : "Analyze positive and negative sentiments in texts.",
    },
    {
      title: language === 'ar' ? "تصنيف النصوص" : "Text Classification",
      description: language === 'ar'
        ? "تصنيف النصوص حسب الموضوع أو الفئة تلقائيًا."
        : "Automatically classify texts by topic or category.",
    },
    {
      title: language === 'ar' ? "استخراج المعلومات" : "Information Extraction",
      description: language === 'ar'
        ? "استخراج معلومات محددة من النصوص غير المنظمة."
        : "Extract specific information from unstructured texts.",
    },
  ];

  const benefits = [
    language === 'ar' ? "اتخاذ قرارات أسرع وأكثر استنارة" : "Faster, more informed decision making",
    language === 'ar' ? "تحسين تحليل المحتوى" : "Improved content analysis",
    language === 'ar' ? "توفير الوقت في معالجة المعلومات" : "Save time on information processing",
    language === 'ar' ? "فهم أعمق لاحتياجات العملاء" : "Deeper understanding of customer needs",
  ];

  return (
    <>
      <SEO
        title="Text Extract AI | Intelligent Text Analysis | Accurates"
        description="Extract valuable insights like summaries, keywords, and entities from digital text. Boost your content analysis capabilities with AI."
        keywords={[
          "text extraction Saudi Arabia",
          "text analysis AI",
          "keyword extraction",
          "entity recognition",
          "sentiment analysis",
          "content analysis"
        ]}
        canonicalUrl={`https://accurates.com.sa${language === 'ar' ? '/ar' : ''}/ai-solutions/text-extract`}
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
                <div className="text-6xl">🔍</div>
                <div className="bg-white/20 p-4 rounded-full">
                  <Search className="h-8 w-8" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                {language === 'ar' ? 'استخراج النص الذكي' : 'Text Extract'}
              </h1>
              <p className="text-lg md:text-xl mb-8">
                {language === 'ar' 
                  ? 'استخراج ذكي لمعلومات النص الرقمي والرؤى القيمة'
                  : 'Smart extraction of digital text information and valuable insights'}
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
              {language === 'ar' ? 'هل أنت مستعد لتحليل النصوص بذكاء؟' : 'Ready for Intelligent Text Analysis?'}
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

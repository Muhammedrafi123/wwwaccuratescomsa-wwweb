import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { Mic, CheckCircle2, ArrowLeft, Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function VoiceToText() {
  const { language } = useLanguage();

  const features = [
    {
      title: language === 'ar' ? "دقة عالية" : "High Accuracy",
      description: language === 'ar' 
        ? "تحويل دقيق للصوت إلى نص مع معدلات دقة تتجاوز 95%."
        : "Accurate voice-to-text conversion with accuracy rates exceeding 95%.",
    },
    {
      title: language === 'ar' ? "دعم متعدد اللغات" : "Multi-language Support",
      description: language === 'ar'
        ? "دعم اللغة العربية والإنجليزية واللهجات المختلفة."
        : "Support for Arabic, English, and various dialects.",
    },
    {
      title: language === 'ar' ? "تحويل في الوقت الفعلي" : "Real-time Transcription",
      description: language === 'ar'
        ? "تحويل المحادثات الصوتية إلى نص فوريًا."
        : "Convert voice conversations to text instantly.",
    },
    {
      title: language === 'ar' ? "معالجة دفعية" : "Batch Processing",
      description: language === 'ar'
        ? "معالجة عدة ملفات صوتية في وقت واحد."
        : "Process multiple audio files at once.",
    },
    {
      title: language === 'ar' ? "تحديد المتحدثين" : "Speaker Identification",
      description: language === 'ar'
        ? "التمييز بين المتحدثين المختلفين في المحادثة."
        : "Distinguish between different speakers in the conversation.",
    },
    {
      title: language === 'ar' ? "تنسيقات متعددة" : "Multiple Formats",
      description: language === 'ar'
        ? "دعم جميع تنسيقات الملفات الصوتية الشائعة."
        : "Support for all common audio file formats.",
    },
  ];

  const benefits = [
    language === 'ar' ? "توثيق دقيق للمكالمات والاجتماعات" : "Accurate documentation of calls and meetings",
    language === 'ar' ? "سهولة البحث في المحتوى الصوتي" : "Easy searching through audio content",
    language === 'ar' ? "تحسين إمكانية الوصول" : "Improved accessibility",
    language === 'ar' ? "توفير الوقت في التوثيق اليدوي" : "Save time on manual documentation",
  ];

  return (
    <>
      <SEO
        title="Voice to Text AI | Audio Transcription Service | Accurates"
        description="Convert spoken audio to precise text with our AI voice-to-text service. Transcribe calls, meetings, and voice messages accurately."
        keywords={[
          "voice to text Saudi Arabia",
          "audio transcription",
          "speech to text",
          "call transcription",
          "meeting transcription",
          "Arabic transcription"
        ]}
        canonicalUrl={`https://accurates.com.sa${language === 'ar' ? '/ar' : ''}/ai-solutions/voice-to-text`}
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
                <div className="text-6xl">🎙️</div>
                <div className="bg-white/20 p-4 rounded-full">
                  <Mic className="h-8 w-8" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                {language === 'ar' ? 'تحويل الصوت إلى نص' : 'Voice to Text'}
              </h1>
              <p className="text-lg md:text-xl mb-8">
                {language === 'ar' 
                  ? 'تحويل الصوت المنطوق إلى نص دقيق ومنسق'
                  : 'Convert spoken audio to precise, formatted text'}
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
              {language === 'ar' ? 'هل أنت مستعد لبدء تحويل الصوت إلى نص؟' : 'Ready to Start Voice to Text Conversion?'}
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
              {language === 'ar' 
                ? 'اتصل بنا اليوم لمعرفة المزيد عن خدمات النسخ الصوتي'
                : 'Contact us today to learn more about our transcription services'}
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

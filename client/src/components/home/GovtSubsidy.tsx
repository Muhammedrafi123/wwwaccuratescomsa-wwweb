import { CheckCircle, Shield, TrendingUp, ExternalLink } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import industrySALogo from "@assets/Industry SA Logo_1761069181920.jpg";

export default function GovtSubsidy() {
  const { language } = useLanguage();

  const content = {
    en: {
      title: "Government-Supported Solutions",
      description: "Accurates is a registered service provider on the Industry.sa platform, offering government-supported solutions for your business.",
      platformTitle: "Industry.sa",
      platformSubtitle: "Ministry of Industry & Mineral Resources",
      benefitsTitle: "Government Registration Benefits",
      benefitsDescription: "This registration is beneficial because it means clients won't have to pay the full amount to us; they will get some government support/subsidy.",
      benefit1: "Officially Registered",
      benefit2: "Government Support",
      benefit3: "Subsidies Available",
      subsidyTitle: "80% Government Subsidy",
      subsidyDescription: "Get up to 80% government subsidy on custom web development projects through the Industry.sa platform.",
      visitButton: "Visit Industry.sa Platform",
      learnMore: "Learn More About Custom Web Development"
    },
    ar: {
      title: "حلول مدعومة من الحكومة",
      description: "شركة أكيوريتس هي مزود خدمة مسجل على منصة Industry.sa، وتقدم حلولاً مدعومة من الحكومة لأعمالك.",
      platformTitle: "Industry.sa",
      platformSubtitle: "وزارة الصناعة والثروة المعدنية",
      benefitsTitle: "فوائد التسجيل الحكومي",
      benefitsDescription: "هذا التسجيل مفيد لأنه يعني أن العملاء لن يضطروا إلى دفع المبلغ الكامل لنا؛ سيحصلون على بعض الدعم/الإعانة الحكومية.",
      benefit1: "مسجل رسميًا",
      benefit2: "دعم حكومي",
      benefit3: "إعانات متاحة",
      subsidyTitle: "دعم حكومي بنسبة 80%",
      subsidyDescription: "احصل على دعم حكومي يصل إلى 80% على مشاريع تطوير الويب المخصصة من خلال منصة Industry.sa.",
      visitButton: "زيارة منصة Industry.sa",
      learnMore: "تعرف على المزيد حول تطوير الويب المخصص"
    }
  };

  const t = content[language as keyof typeof content];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">
            {t.title}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t.description}
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Industry.sa Card */}
          <Card className="p-8 bg-white shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex flex-col items-center text-center space-y-4">
              <img 
                src={industrySALogo} 
                alt="Industry.sa Logo" 
                className="h-20 w-auto object-contain"
              />
              <div>
                <h3 className="text-2xl font-bold mb-2 text-black">{t.platformTitle}</h3>
                <p className="text-gray-600">{t.platformSubtitle}</p>
              </div>
              <Button
                asChild
                variant="outline"
                className="mt-4"
                data-testid="button-visit-industry-platform"
              >
                <a
                  href="https://industry.sa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  {t.visitButton}
                  <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </Card>

          {/* Benefits Card */}
          <Card className="p-8 bg-white shadow-lg hover:shadow-xl transition-shadow">
            <h3 className="text-xl font-bold mb-4 text-black">{t.benefitsTitle}</h3>
            <p className="text-gray-600 mb-6 text-sm">
              {t.benefitsDescription}
            </p>
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-sm font-semibold">{t.benefit1}</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
                <p className="text-sm font-semibold">{t.benefit2}</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-12 h-12 bg-cyan-50 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-cyan-600" />
                </div>
                <p className="text-sm font-semibold">{t.benefit3}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* 80% Subsidy Highlight */}
        <div className="mt-12 max-w-4xl mx-auto">
          <Card className="p-8 bg-gradient-to-r from-[#1ea18c] to-[#178c77] text-white shadow-xl">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl md:text-3xl font-bold mb-3">
                  {t.subsidyTitle}
                </h3>
                <p className="text-white/90 text-lg">
                  {t.subsidyDescription}
                </p>
              </div>
              <Button
                asChild
                size="lg"
                className="bg-white text-[#1ea18c] hover:bg-gray-100 font-bold whitespace-nowrap"
                data-testid="button-learn-custom-web"
              >
                <a href={language === 'ar' ? '/ar/custom-web-apps' : '/custom-web-apps'}>
                  {t.learnMore}
                </a>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

import { useLanguage } from "@/contexts/LanguageContext";

// Import specific client logos
import tanajibHoldingLogo from "@assets/Tanajib holding.png";
import zamilEasternLogo from "@assets/Zamil Eastern Morris Cranes.png";
import zamilPromechLogo from "@assets/ZAMIL PROMECH.png";
import gulfConsolidatedLogo from "@assets/Gulf Consolidated.png";
import petrogistixLogo from "@assets/Petrogistix.png";

export default function ClientsSlider() {
  const { t, language } = useLanguage();

  const clients = [
    {
      name: "Tanajib Holding",
      logo: tanajibHoldingLogo,
    },
    {
      name: "Zamil Eastern Morris Cranes",
      logo: zamilEasternLogo,
    },
    {
      name: "Zamil Promech",
      logo: zamilPromechLogo,
    },
    {
      name: "Gulf Consolidated",
      logo: gulfConsolidatedLogo,
    },
    {
      name: "Petrogistix LLC",
      logo: petrogistixLogo,
    },
  ];

  // Duplicate the array for seamless infinite scroll
  const duplicatedClients = [...clients, ...clients];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-[#000000] mb-4">
            {language === 'ar' ? 'عملاؤنا الموثوقون' : 'Trusted by Leading Companies'}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'نفخر بخدمة أكبر الشركات والمؤسسات في المملكة العربية السعودية'
              : 'Proud to serve some of the biggest companies and institutions in Saudi Arabia'
            }
          </p>
        </div>

        {/* Horizontal Scrolling Container */}
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll-horizontal">
            {duplicatedClients.map((client, index) => (
              <div
                key={index}
                className="flex-shrink-0 mx-8 w-48 h-24 flex items-center justify-center bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  className="h-16 max-w-40 object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <div className="text-4xl font-bold text-primary mb-2">100+</div>
            <div className="text-gray-600">
              {language === 'ar' ? 'عميل راضٍ' : 'Happy Clients'}
            </div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-4xl font-bold text-primary mb-2">12+</div>
            <div className="text-gray-600">
              {language === 'ar' ? 'سنة خبرة' : 'Years Experience'}
            </div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-4xl font-bold text-primary mb-2">6</div>
            <div className="text-gray-600">
              {language === 'ar' ? 'قطاعات مخدومة' : 'Industries Served'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
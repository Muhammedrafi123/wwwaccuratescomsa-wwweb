import { useLanguage } from "@/contexts/LanguageContext";

// Import specific client logos
import tanajibHoldingLogo from "@assets/Tanajib holding.png";
import zamilEasternLogo from "@assets/Zamil Eastern Morris Cranes.png";
import zamilPromechLogo from "@assets/ZAMIL PROMECH.png";
import gulfConsolidatedLogo from "@assets/Gulf Consolidated.png";
import petrogistixLogo from "@assets/Petrogistix.png";

const bechemsGroupLogo = "/bechems-group-logo.png";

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
    {
      name: "Bechems Group",
      logo: bechemsGroupLogo,
    },
  ];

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

        {/* Moving Client Slider */}
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll-horizontal">
            {/* First set of clients */}
            {clients.map((client, index) => (
              <div
                key={`first-${index}`}
                className="flex-shrink-0 w-64 mx-4 flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={client.logo} 
                    alt={`${client.name} logo`} 
                    title=""
                    className="h-20 object-contain"
                  />
                </div>
                <h3 className="font-bold text-center text-sm">{client.name}</h3>
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {clients.map((client, index) => (
              <div
                key={`second-${index}`}
                className="flex-shrink-0 w-64 mx-4 flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={client.logo} 
                    alt={`${client.name} logo`} 
                    title=""
                    className="h-20 object-contain"
                  />
                </div>
                <h3 className="font-bold text-center text-sm">{client.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
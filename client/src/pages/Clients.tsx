import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import Testimonials from "@/components/home/Testimonials";

// Import client logos
import absoluteSolutionsLogo from "@assets/Absolute Solutions Co.png";
import advancedLinesGroupLogo from "@assets/Advanced Lines Group.jpg";
import advancedLinesTransportationLogo from "@assets/Advanced Lines Transportation.png";
import alAtkaalLogo from "@assets/Al Atkaal.png";
import alFarajArtsLogo from "@assets/Al Faraj Arts.png";
import alKharoubiLogo from "@assets/Al Kharoubi Est..png";
import amdadSolutionsLogo from "@assets/Amdad Solutions.png";
import completeSolutionsLogo from "@assets/Complete Solutions.png";
import dammamNurseriesLogo from "@assets/Dammam Nurseries.png";
import dammamWireMeshLogo from "@assets/Dammam Wire Mesh Coating and Wires Company.png";
import dareenInternationalLogo from "@assets/Dareen International Security and Safety Co..png";
import delmasApparelsLogo from "@assets/Delmas Apparels (Pvt.) Ltd.​.jpg";
import gulfConsolidatedLogo from "@assets/Gulf Consolidated.png";
import gulfMarineLogo from "@assets/Gulf Marine.png";
import industrialTechnologyLogo from "@assets/Industrial Technology Co Ltd.png";
import innovationsEquipmentLogo from "@assets/Innovations Equipment Rental Co..png";
import nawafAlMelihiLogo from "@assets/Nawaf Al- Melihi Contracting Est..png";
import petrogistixLogo from "@assets/Petrogistix.png";
import relianceSteelLogo from "@assets/Reliance Steel Industries Company.png";
import saudiCyprianLogo from "@assets/Saudi Cyprian Construction Co.jpg";
import tanajibHoldingLogo from "@assets/Tanajib holding.png";
import technicalTradeLogo from "@assets/TECHNICAL TRADE COMPANY FOR TRADING.png";
import transformLineLogo from "@assets/Transform Line Trading Est..png";
import zamilEasternLogo from "@assets/Zamil Eastern Morris Cranes.png";
import zamilPromechLogo from "@assets/ZAMIL PROMECH.png";
const bechemsGroupLogo = "/bechems-group-logo.png";

export default function Clients() {
  const { t, language } = useLanguage();

  // Client data with logos
  const clientsByCategory = {
    construction: [
      { 
        name: "Saudi Cyprian Construction Co. Ltd.", 
        location: "Al Jubail",
        logo: saudiCyprianLogo
      },
      { 
        name: "Al Atkaal Company Limited", 
        location: "Dammam",
        logo: alAtkaalLogo
      },
      { 
        name: "Nawaf Al-Melihi Contracting Est.", 
        location: "Riyadh",
        logo: nawafAlMelihiLogo
      }
    ],
    retail: [
      { 
        name: "Al Faraj Arts & Glass", 
        location: "Dammam",
        logo: alFarajArtsLogo
      },
      { 
        name: "Technical Trade Company", 
        location: "Riyadh",
        logo: technicalTradeLogo
      },
      { 
        name: "Dammam Nurseries", 
        location: "Dammam",
        logo: dammamNurseriesLogo
      },
      { 
        name: "Dareen International Security and Safety Co.", 
        location: "Jeddah",
        logo: dareenInternationalLogo
      }
    ],
    manufacturing: [
      { 
        name: "Zamil Eastern Morris Cranes", 
        location: "Dammam",
        logo: zamilEasternLogo
      },
      { 
        name: "Zamil Promech", 
        location: "Dammam",
        logo: zamilPromechLogo
      },
      { 
        name: "Dammam Wire Mesh Coating and Wires Company", 
        location: "Dammam",
        logo: dammamWireMeshLogo
      },
      { 
        name: "Reliance Steel Industries Company", 
        location: "Dammam",
        logo: relianceSteelLogo
      },
      { 
        name: "Industrial Technology Co. Ltd.", 
        location: "Jeddah",
        logo: industrialTechnologyLogo
      },
      { 
        name: "Transform Line Trading Est.", 
        location: "Al Khobar",
        logo: transformLineLogo
      }
    ],
    contracting: [
      { 
        name: "Petrogistix LLC", 
        location: "Jeddah",
        logo: petrogistixLogo
      },
      { 
        name: "Nawaf Al-Melihi Contracting Est.", 
        location: "Al Khobar",
        logo: nawafAlMelihiLogo
      },
      { 
        name: "Tanajib Holding", 
        location: "Al Khobar",
        logo: tanajibHoldingLogo
      },
      { 
        name: "Al Kharoubi Est.", 
        location: "Dammam",
        logo: alKharoubiLogo
      },
      { 
        name: "Amdad Solutions Company Ltd.", 
        location: "Qatif",
        logo: amdadSolutionsLogo
      },
      { 
        name: "Absolute Solutions Company for Iron", 
        location: "Al Jubail",
        logo: absoluteSolutionsLogo
      }
    ],
    rental: [
      { 
        name: "Advanced Lines Group", 
        location: "Al Khobar",
        logo: advancedLinesGroupLogo
      },
      { 
        name: "Innovations Equipment Rental Co.", 
        location: "Al Khobar",
        logo: innovationsEquipmentLogo
      },
      { 
        name: "Gulf Consolidated", 
        location: "Dammam",
        logo: gulfConsolidatedLogo
      }
    ],
    transportation: [
      { 
        name: "Advanced Lines Transportation", 
        location: "Al Khobar",
        logo: advancedLinesTransportationLogo
      },
      { 
        name: "Gulf Marine", 
        location: "Dammam",
        logo: gulfMarineLogo
      },
      { 
        name: "Delmas Apparels (Pvt.) Ltd.", 
        location: "Riyadh",
        logo: delmasApparelsLogo
      }
    ],
    chemical: [
      { 
        name: "Bechems Group - Bevil, Chembo, Mondo, Spechim", 
        location: "Belgium",
        logo: bechemsGroupLogo
      }
    ]
  };

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "عملاؤنا | أنظمة الإدارة الدقيقة" 
          : "Our Clientele | Accurate Management Systems"
        }
        description={language === 'ar'
          ? "اكتشف قائمة عملائنا المثيرة للإعجاب عبر قطاعات البناء والتجارة والتصنيع والمقاولات والتأجير والنقل في المملكة العربية السعودية."
          : "Discover our impressive list of clients across construction, retail, manufacturing, contracting, rental, and transportation sectors in Saudi Arabia."
        }
        keywords={[
          "Odoo clients Saudi Arabia", 
          "ERP clients Dammam", 
          "Saudi construction ERP", 
          "Odoo retail clients", 
          "manufacturing ERP customers",
          "Saudi contracting companies",
          "Al Jubail ERP implementation",
          "Dammam business software clients"
        ]}
        ogType="website"
      />

      <main>
        {/* Hero Section */}
        <section className="relative py-16 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className="container mx-auto px-4">
            <div className={`max-w-4xl mx-auto text-center ${language === 'ar' ? 'rtl' : ''}`}>
              <h1 className="text-4xl font-black text-[#000000] mb-4">
                {language === 'ar' ? 'عملاؤنا' : 'Our Clientele'}
              </h1>
              <p className="text-lg mb-6">
                {language === 'ar'
                  ? 'موثوق بنا من قبل المؤسسات الرائدة في جميع أنحاء المملكة العربية السعودية'
                  : 'Trusted by leading organizations across Saudi Arabia'
                }
              </p>
              <div className={`flex justify-center items-center ${language === 'ar' ? 'space-x-reverse space-x-6' : 'space-x-6'} mb-8`}>
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-bold text-primary mb-1">130+</span>
                  <span className="text-sm text-gray-600">
                    {language === 'ar' ? 'عميل سعيد' : 'Happy Clients'}
                  </span>
                </div>
                <div className="h-12 w-px bg-gray-300"></div>
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-bold text-primary mb-1">12+</span>
                  <span className="text-sm text-gray-600">
                    {language === 'ar' ? 'سنة خبرة' : 'Years Experience'}
                  </span>
                </div>
                <div className="h-12 w-px bg-gray-300"></div>
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-bold text-primary mb-1">15+</span>
                  <span className="text-sm text-gray-600">
                    {language === 'ar' ? 'الدول المخدومة' : 'Countries Served'}
                  </span>
                </div>
              </div>
              <Button asChild size="lg" className="rounded-full">
                <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                  {language === 'ar' ? 'اتصل بنا' : 'Contact Us'}
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Construction Clients */}
        <section className="py-12 border-b border-gray-200">
          <div className="container mx-auto px-4">
            <h2 className="text-xl font-black text-[#000000] uppercase mb-8 text-center">
              {language === 'ar' ? 'البناء' : 'CONSTRUCTION'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {clientsByCategory.construction.map((client, index) => (
                <div key={index} className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-24 w-full flex items-center justify-center mb-4">
                    <img 
                      src={client.logo} 
                      alt={`${client.name} logo`} 
                      title=""
                      className="h-20 object-contain"
                    />
                  </div>
                  <h3 className="font-bold text-center">{client.name}</h3>
                  <p className="text-sm text-gray-500 text-center">{client.location}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Retail Clients */}
        <section className="py-12 border-b border-gray-200">
          <div className="container mx-auto px-4">
            <h2 className="text-xl font-black text-[#000000] uppercase mb-8 text-center">
              {language === 'ar' ? 'التجارة' : 'RETAIL'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {clientsByCategory.retail.map((client, index) => (
                <div key={index} className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-24 w-full flex items-center justify-center mb-4">
                    <img 
                      src={client.logo} 
                      alt={`${client.name} logo`} 
                      title=""
                      className="h-20 object-contain"
                    />
                  </div>
                  <h3 className="font-bold text-center">{client.name}</h3>
                  <p className="text-sm text-gray-500 text-center">{client.location}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Manufacturing Clients */}
        <section className="py-12 border-b border-gray-200">
          <div className="container mx-auto px-4">
            <h2 className="text-xl font-black text-[#000000] uppercase mb-8 text-center">
              {language === 'ar' ? 'التصنيع' : 'MANUFACTURING'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {clientsByCategory.manufacturing.map((client, index) => (
                <div key={index} className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-24 w-full flex items-center justify-center mb-4">
                    <img 
                      src={client.logo} 
                      alt={`${client.name} logo`} 
                      title=""
                      className="h-20 object-contain"
                    />
                  </div>
                  <h3 className="font-bold text-center">{client.name}</h3>
                  <p className="text-sm text-gray-500 text-center">{client.location}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contracting Clients */}
        <section className="py-12 border-b border-gray-200">
          <div className="container mx-auto px-4">
            <h2 className="text-xl font-black text-[#000000] uppercase mb-8 text-center">
              {language === 'ar' ? 'المقاولات' : 'CONTRACTING'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {clientsByCategory.contracting.map((client, index) => (
                <div key={index} className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-24 w-full flex items-center justify-center mb-4">
                    <img 
                      src={client.logo} 
                      alt={`${client.name} logo`} 
                      title=""
                      className="h-20 object-contain"
                    />
                  </div>
                  <h3 className="font-bold text-center">{client.name}</h3>
                  <p className="text-sm text-gray-500 text-center">{client.location}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Rental Clients */}
        <section className="py-12 border-b border-gray-200">
          <div className="container mx-auto px-4">
            <h2 className="text-xl font-black text-[#000000] uppercase mb-8 text-center">
              {language === 'ar' ? 'التأجير' : 'RENTAL'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {clientsByCategory.rental.map((client, index) => (
                <div key={index} className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-24 w-full flex items-center justify-center mb-4">
                    <img 
                      src={client.logo} 
                      alt={`${client.name} logo`} 
                      title=""
                      className="h-20 object-contain"
                    />
                  </div>
                  <h3 className="font-bold text-center">{client.name}</h3>
                  <p className="text-sm text-gray-500 text-center">{client.location}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Transportation Clients */}
        <section className="py-12 border-b border-gray-200">
          <div className="container mx-auto px-4">
            <h2 className="text-xl font-black text-[#000000] uppercase mb-8 text-center">
              {language === 'ar' ? 'النقل' : 'TRANSPORTATION'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {clientsByCategory.transportation.map((client, index) => (
                <div key={index} className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-24 w-full flex items-center justify-center mb-4">
                    <img 
                      src={client.logo} 
                      alt={`${client.name} logo`} 
                      title=""
                      className="h-20 object-contain"
                    />
                  </div>
                  <h3 className="font-bold text-center">{client.name}</h3>
                  <p className="text-sm text-gray-500 text-center">{client.location}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Chemical Clients */}
        <section className="py-12 border-b border-gray-200">
          <div className="container mx-auto px-4">
            <h2 className="text-xl font-black text-[#000000] uppercase mb-8 text-center">
              {language === 'ar' ? 'الكيماويات' : 'CHEMICAL'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {clientsByCategory.chemical.map((client, index) => (
                <div key={index} className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-24 w-full flex items-center justify-center mb-4">
                    <img 
                      src={client.logo} 
                      alt={`${client.name} logo`} 
                      title=""
                      className="h-20 object-contain"
                    />
                  </div>
                  <h3 className="font-bold text-center">{client.name}</h3>
                  <p className="text-sm text-gray-500 text-center">{client.location}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <Testimonials />

        {/* Trust Badges Section */}
        <section className="py-12 bg-white border-t border-b border-gray-200">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl font-black text-[#000000] mb-8">
              {language === 'ar' ? 'لماذا يثق العملاء بنا' : 'Why Clients Trust Us'}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="flex flex-col items-center">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path><path d="m14.5 9-5 5"></path><path d="m9.5 9 5 5"></path></svg>
                </div>
                <h3 className={`font-bold ${language === 'ar' ? 'text-center' : ''}`}>
                  {language === 'ar' ? 'شريك أودو معتمد' : 'Certified Odoo Partner'}
                </h3>
                <p className={`text-sm text-gray-600 mt-1 ${language === 'ar' ? 'text-center' : ''}`}>
                  {language === 'ar' 
                    ? 'شريك أودو الفضي الرسمي في المملكة العربية السعودية'
                    : 'Official Odoo Silver Partner in Saudi Arabia'
                  }
                </p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M12 3c1.2 0 2.4.6 3 1.5a4 4 0 0 0 5.5 5.5c.9.6 1.5 1.8 1.5 3s-.6 2.4-1.5 3a4 4 0 0 0-5.5 5.5c-.6.9-1.8 1.5-3 1.5s-2.4-.6-3-1.5a4 4 0 0 0-5.5-5.5C3.6 15.4 3 14.2 3 13s.6-2.4 1.5-3a4 4 0 0 0 5.5-5.5C10.6 3.6 10.8 3 12 3"></path><circle cx="12" cy="13" r="2"></circle></svg>
                </div>
                <h3 className={`font-bold ${language === 'ar' ? 'text-center' : ''}`}>
                  {language === 'ar' ? 'امتثال زاتكا' : 'ZATCA Compliance'}
                </h3>
                <p className={`text-sm text-gray-600 mt-1 ${language === 'ar' ? 'text-center' : ''}`}>
                  {language === 'ar'
                    ? 'متوافق بالكامل مع أنظمة الفوترة الإلكترونية'
                    : 'Fully compliant with e-invoicing regulations'
                  }
                </p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z"></path><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"></path></svg>
                </div>
                <h3 className={`font-bold ${language === 'ar' ? 'text-center' : ''}`}>
                  {language === 'ar' ? 'دعم محلي' : 'Local Support'}
                </h3>
                <p className={`text-sm text-gray-600 mt-1 ${language === 'ar' ? 'text-center' : ''}`}>
                  {language === 'ar'
                    ? 'دعم على مدار الساعة طوال أيام الأسبوع باللغتين العربية والإنجليزية'
                    : '24/7 support in both Arabic and English'
                  }
                </p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path><path d="M8 11h6"></path><path d="M11 8v6"></path></svg>
                </div>
                <h3 className={`font-bold ${language === 'ar' ? 'text-center' : ''}`}>
                  {language === 'ar' ? 'حلول مخصصة' : 'Custom Solutions'}
                </h3>
                <p className={`text-sm text-gray-600 mt-1 ${language === 'ar' ? 'text-center' : ''}`}>
                  {language === 'ar'
                    ? 'مصممة خصيصاً لمتطلبات الأعمال السعودية'
                    : 'Tailored to Saudi business requirements'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] text-center mb-12">
              {language === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
            </h2>
            <div className={`max-w-3xl mx-auto space-y-6 ${language === 'ar' ? 'rtl' : ''}`}>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className={`text-lg font-black text-[#000000] mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' 
                    ? 'كيف تختار أكيوريت عملاءها؟'
                    : 'How does Accurate select its clients?'
                  }
                </h3>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'نعمل مع الشركات من جميع الأحجام في جميع أنحاء المملكة العربية السعودية وخارجها. يركز اختيار عملائنا على المؤسسات الملتزمة بالتحول الرقمي والباحثة عن شراكات طويلة الأمد وليس مجرد موردي برمجيات.'
                    : 'We work with businesses of all sizes across Saudi Arabia and beyond. Our client selection focuses on organizations committed to digital transformation and looking for long-term partnerships rather than just software vendors.'
                  }
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className={`text-lg font-black text-[#000000] mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'ما هي الصناعات التي تتخصص فيها أكيوريت؟'
                    : 'What industries does Accurate specialize in?'
                  }
                </h3>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'بينما نخدم العملاء عبر قطاعات مختلفة، لدينا خبرة عميقة في صناعات البناء والتصنيع والتجارة والمقاولات والتأجير والنقل مع تكوينات أودو متخصصة لكل قطاع.'
                    : 'While we serve clients across various sectors, we have deep expertise in construction, manufacturing, retail, contracting, rental, and transportation industries with specialized Odoo configurations for each sector.'
                  }
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className={`text-lg font-black text-[#000000] mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'هل تقدمون الدعم بعد التنفيذ؟'
                    : 'Do you provide support after implementation?'
                  }
                </h3>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'بالطبع. نقدم خدمات شاملة للدعم والصيانة بعد التنفيذ. فريق الدعم الخاص بنا متاح على مدار الساعة طوال أيام الأسبوع باللغتين العربية والإنجليزية لمساعدتك في أي مشكلة قد تنشأ.'
                    : 'Absolutely. We offer comprehensive post-implementation support and maintenance services. Our support team is available 24/7 in both Arabic and English to assist with any issues that may arise.'
                  }
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className={`text-lg font-black text-[#000000] mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'كم من الوقت يستغرق التنفيذ عادة؟'
                    : 'How long does a typical implementation take?'
                  }
                </h3>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تختلف جداول التنفيذ الزمنية بناءً على تعقيد احتياجات أعمالك. يمكن إكمال التطبيقات البسيطة في 4-6 أسابيع، بينما قد تستغرق عمليات النشر المؤسسية الأكثر تعقيداً 3-6 أشهر. نوفر جداول زمنية مفصلة أثناء عملية الاستشارة.'
                    : 'Implementation timelines vary based on the complexity of your business needs. Simple implementations can be completed in 4-6 weeks, while more complex enterprise deployments may take 3-6 months. We provide detailed timelines during our consultation process.'
                  }
                </p>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-16 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-black text-white mb-6">
              {language === 'ar' ? 'انضم إلى قائمة عملائنا المتنامية' : 'Join Our Growing List of Clients'}
            </h2>
            <p className={`text-lg mb-8 max-w-3xl mx-auto ${language === 'ar' ? 'text-center' : ''}`}>
              {language === 'ar'
                ? 'تشارك مع أنظمة الإدارة الدقيقة في رحلة التحول الرقمي الخاصة بك واختبر نفس مستوى التميز الذي اعتاد عليه عملاؤنا في جميع أنحاء المملكة العربية السعودية.'
                : 'Partner with Accurate Management Systems for your digital transformation journey and experience the same level of excellence that our clients across Saudi Arabia have come to trust.'
              }
            </p>
            <Button asChild variant="secondary" className="rounded-full" size="lg">
              <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                {language === 'ar' ? 'تواصل معنا اليوم' : 'Contact Us Today'}
              </Link>
            </Button>
          </div>
        </section>

        
      </main>
    </>
  );
}
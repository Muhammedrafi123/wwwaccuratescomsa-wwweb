import { CheckIcon } from "@/assets/svg/ServiceIcons";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";

export default function About() {
  const { language } = useLanguage();
  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "عن أكيوريت - شريك أودو الفضي المعتمد" 
          : "About Accurate - Certified Odoo Silver Partner"
        }
        description={language === 'ar'
          ? "تعرف على أكيوريت لأنظمة الإدارة، شريك أودو الفضي المعتمد في المملكة العربية السعودية مع أكثر من 12 عامًا من خبرة تنفيذ أودو ومقرها في الدمام وتخدم جميع المناطق."
          : "Learn about Accurate Management System, a certified Odoo Silver Partner in Saudi Arabia with 12+ years of Odoo implementation experience based in Dammam and serving all regions."
        }
        keywords={[
          "Odoo Silver Partner", 
          "Odoo Saudi Arabia", 
          "Odoo consultants Dammam", 
          "Odoo consultants Riyadh",
          "Odoo consultants Jeddah", 
          "ZATCA compliant Odoo", 
          "Odoo Arabic support", 
          "Odoo ERP Saudi"
        ]}
        ogType="website"
      />
      <main>
        <section className="relative py-16 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className="absolute top-0 right-0 -z-10 opacity-20">
            <BlobShape className="w-96 h-96 text-primary" />
          </div>
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl font-black text-[#000000] text-center mb-8">Your Trusted Odoo Silver Partner in Saudi Arabia</h1>
              <p className="text-lg mb-6">
                Welcome to Accurate Management System, a Certified Odoo Silver Partner serving businesses across 14+ regions in Saudi Arabia. With over 12 years of specialized Odoo ERP experience, we've successfully implemented 100+ Odoo solutions for Saudi businesses of all sizes.
              </p>
              <div className="flex justify-center my-6">
                <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-4 py-2 rounded-lg inline-flex items-center">
                  <span className="mr-1 font-medium">Certified</span>
                  <span className="font-black text-xl mx-1">Odoo</span>
                  <span className="ml-1 font-medium">Silver Partner</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-10">
              <div className="bg-white p-8 rounded-xl shadow-md">
                <h2 className="text-2xl font-black text-[#000000] mb-4">Our Mission</h2>
                <p className="mb-4">
                  At Accurate Management System, our mission is to empower businesses by providing them with the tools they need to grow, adapt, and succeed. We specialize in offering customized management solutions that are designed to streamline business processes and maximize productivity.
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-md">
                <h2 className="text-2xl font-black text-[#000000] mb-4">Our Vision</h2>
                <p className="mb-4">
                  Our vision is to be the leading management system partner for businesses across Saudi Arabia. We believe in creating software solutions that not only simplify day-to-day operations but also foster innovation and growth.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] text-center mb-12">Our Odoo Services in Saudi Arabia</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-black text-[#000000] mb-4">Odoo ERP Consulting</h3>
                <p>
                  Our certified Odoo consultants work with you to assess your business needs, recommend the right Odoo modules, and guide you through the entire implementation process with Saudi-specific customizations.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-black text-[#000000] mb-4">Odoo ZATCA Integration</h3>
                <p>
                  We provide fully ZATCA-compliant Odoo customization services, ensuring that your e-invoicing system meets all Saudi tax authority requirements with proper QR codes and XML validation.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-black text-[#000000] mb-4">Arabic Odoo Support</h3>
                <p>
                  We offer bilingual (Arabic/English) Odoo training and ongoing technical support from our local office in Dammam, ensuring your team gets maximum value from your Odoo implementation.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] text-center mb-12">Our Odoo Partnership Commitment</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex items-start">
                <div className="mr-4 bg-green-100 p-3 rounded-full">
                  <CheckIcon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-[#000000] mb-2">Official Odoo Expertise</h3>
                  <p>
                    As a Certified Odoo Silver Partner, we maintain the highest levels of technical certification and ongoing training directly from Odoo to deliver superior implementations.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="mr-4 bg-green-100 p-3 rounded-full">
                  <CheckIcon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-[#000000] mb-2">Saudi Arabia Specialists</h3>
                  <p>
                    With 12+ years of Odoo implementation experience across Saudi Arabia, we bring unparalleled local expertise in ZATCA regulations, Arabic localization, and Saudi business requirements.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="mr-4 bg-green-100 p-3 rounded-full">
                  <CheckIcon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-[#000000] mb-2">Regional Support Network</h3>
                  <p>
                    We provide comprehensive Odoo support across 14+ regions with Arabic-speaking consultants and technicians serving clients throughout the Kingdom.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50 text-center">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] mb-6">Our Odoo Implementation Highlights</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-10">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl font-black text-primary mb-2">12+</div>
                <div className="text-sm text-gray-600">Years of Odoo Experience</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl font-black text-primary mb-2">100+</div>
                <div className="text-sm text-gray-600">Successful Odoo Projects</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl font-black text-primary mb-2">15+</div>
                <div className="text-sm text-gray-600">Certified Odoo Experts</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl font-black text-primary mb-2">14+</div>
                <div className="text-sm text-gray-600">Regions Served</div>
              </div>
            </div>
            <p className="text-xl font-medium max-w-3xl mx-auto">
              As your Odoo Silver Partner in Saudi Arabia, we're committed to delivering ERP solutions that drive real business growth for companies of all sizes across the Kingdom.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

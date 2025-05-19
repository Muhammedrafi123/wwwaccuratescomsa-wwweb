import { ManufacturingIllustration } from "@/assets/svg/SolutionIllustrations";
import BlobShape from "@/assets/svg/BlobShape";
import { Link } from "wouter";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Solutions() {
  const { language } = useLanguage();
  // Define all solution types
  const solutionTypes = [
    {
      title: language === 'ar' ? "إدارة التصنيع" : "Manufacturing Management",
      icon: <ManufacturingIllustration className="w-10 h-10 text-primary" />,
      description: language === 'ar' 
        ? "نظام إدارة إنتاج شامل يبسط عمليات التصنيع" 
        : "End-to-end production management system that streamlines manufacturing operations",
      link: language === 'ar' ? "/ar/solutions/manufacturing" : "/solutions/manufacturing"
    },
    {
      title: language === 'ar' ? "إدارة المالية" : "Finance Management",
      icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 1V23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17 5H9.5C8.57174 5 7.6815 5.36875 7.02513 6.02513C6.36875 6.6815 6 7.57174 6 8.5C6 9.42826 6.36875 10.3185 7.02513 10.9749C7.6815 11.6313 8.57174 12 9.5 12H14.5C15.4283 12 16.3185 12.3687 16.9749 13.0251C17.6313 13.6815 18 14.5717 18 15.5C18 16.4283 17.6313 17.3185 16.9749 17.9749C16.3185 18.6313 15.4283 19 14.5 19H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>,
      description: language === 'ar' 
        ? "برنامج محاسبة وإدارة مالية شامل للشركات" 
        : "Comprehensive accounting and financial management software for businesses",
      link: language === 'ar' ? "/ar/solutions/finance-management" : "/solutions/finance-management"
    },
    {
      title: language === 'ar' ? "إدارة الموارد البشرية" : "HRMS",
      icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>,
      description: language === 'ar' 
        ? "نظام إدارة موارد بشرية كامل مع التوظيف وإدارة الموظفين والرواتب" 
        : "Complete Human Resource Management System with recruitment, employee management, and payroll",
      link: language === 'ar' ? "/ar/solutions/hrms" : "/solutions/hrms"
    },
    {
      title: language === 'ar' ? "إدارة الأسطول" : "Fleet Management",
      icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 17H5V15C5 13.8954 5.89543 13 7 13H17C18.1046 13 19 13.8954 19 15V17Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5 17H3V15C3 13.8954 3.89543 13 5 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M19 17H21V15C21 13.8954 20.1046 13 19 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7 13L8 8L16 8L17 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5 17C5 18.1046 5.89543 19 7 19C8.10457 19 9 18.1046 9 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15 17C15 18.1046 15.8954 19 17 19C18.1046 19 19 18.1046 19 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>,
      description: language === 'ar' 
        ? "نظام إدارة أسطول المركبات الفعال لعمليات النقل" 
        : "Efficient vehicle fleet management system for transport operations",
      link: language === 'ar' ? "/ar/solutions/fleet-management" : "/solutions/fleet-management"
    },
    {
      title: language === 'ar' ? "إدارة دورة حياة المنتج" : "PLM",
      icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M21 16V8.00002C20.9996 7.6493 20.9071 7.30483 20.7315 7.00119C20.556 6.69754 20.3037 6.44539 20 6.27002L13 2.27002C12.696 2.09449 12.3511 2.00208 12 2.00208C11.6489 2.00208 11.304 2.09449 11 2.27002L4 6.27002C3.69626 6.44539 3.44398 6.69754 3.26846 7.00119C3.09294 7.30483 3.00036 7.6493 3 8.00002V16C3.00036 16.3508 3.09294 16.6952 3.26846 16.9989C3.44398 17.3025 3.69626 17.5547 4 17.73L11 21.73C11.304 21.9056 11.6489 21.998 12 21.998C12.3511 21.998 12.696 21.9056 13 21.73L20 17.73C20.3037 17.5547 20.556 17.3025 20.7315 16.9989C20.9071 16.6952 20.9996 16.3508 21 16Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3.27002 6.96002L12 12L20.73 6.96002" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 22.08V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>,
      description: language === 'ar' 
        ? "إدارة دورة حياة المنتج: من المفهوم إلى التصنيع وما بعده" 
        : "Product Lifecycle Management: from concept to manufacturing and beyond",
      link: language === 'ar' ? "/ar/solutions/plm" : "/solutions/plm"
    },
    {
      title: language === 'ar' ? "تأجير المعدات" : "Equipment Rental",
      icon: <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 6L20 12L14 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M6 6L12 12L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>,
      description: language === 'ar' 
        ? "حل متخصص لشركات تأجير المعدات في المملكة العربية السعودية" 
        : "Specialized solution for equipment rental businesses in Saudi Arabia",
      link: language === 'ar' ? "/ar/solutions/equipment-rental" : "/solutions/equipment-rental"
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "حلول أودو التجارية من أكيوريت | حلول تخطيط موارد المؤسسات في المملكة العربية السعودية"
          : "Odoo Business Solutions by Accurate | ERP Solutions in Saudi Arabia"
        }
        description={language === 'ar'
          ? "اكتشف مجموعتنا الشاملة من حلول أودو بما في ذلك التصنيع والمالية والموارد البشرية وإدارة الأسطول وإدارة دورة حياة المنتج - مصممة للشركات في المملكة العربية السعودية."
          : "Discover our comprehensive suite of Odoo-based solutions including Manufacturing, Finance, HR, Fleet Management and PLM - designed for businesses in Saudi Arabia."
        }
        keywords={language === 'ar'
          ? [
              "حلول أودو لتخطيط موارد المؤسسات",
              "أودو للتصنيع",
              "أودو للمالية",
              "أودو لإدارة الموارد البشرية",
              "أودو لإدارة الأسطول",
              "أودو لإدارة دورة حياة المنتج",
              "حلول تخطيط موارد المؤسسات في السعودية",
              "برامج إدارة الأعمال",
              "شريك أودو الفضي في السعودية",
              "حلول أودو في الرياض"
            ]
          : [
              "Odoo ERP Solutions", 
              "Odoo Manufacturing", 
              "Odoo Finance", 
              "Odoo HR Management", 
              "Odoo Fleet Management",
              "Odoo PLM", 
              "ERP Solutions Saudi Arabia", 
              "Business Management Software",
              "Odoo Silver Partner Saudi",
              "Odoo solutions Riyadh"
            ]
        }
        ogType="website"
      />
      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                {language === 'ar' ? 'شريك أودو الفضي المعتمد' : 'CERTIFIED ODOO SILVER PARTNER'}
              </span>
              <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
                {language === 'ar' ? 'حلول أودو الشاملة' : 'Comprehensive Odoo Solutions'}
              </h1>
              <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
                {language === 'ar' 
                  ? 'حلول أودو مخصصة مصممة لتلبية احتياجات الأعمال المحددة في جميع أنحاء المملكة العربية السعودية. من التصنيع إلى التمويل، تساعد حلولنا في تبسيط العمليات ودفع النمو.'
                  : 'Tailored Odoo-based solutions designed to address specific business needs across Saudi Arabia. From manufacturing to finance, our solutions help streamline operations and drive growth.'
                }
              </p>
              <Button asChild size="lg" className="rounded-full bg-white text-primary hover:bg-gray-100">
                <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                  {language === 'ar' ? 'طلب استشارة' : 'Request a Consultation'}
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Solutions Grid Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000]">
                {language === 'ar' ? 'حلولنا المتخصصة' : 'Our Specialized Solutions'}
              </h2>
              <p className="text-lg text-gray-600 mt-2 max-w-2xl mx-auto">
                {language === 'ar'
                  ? 'استكشف مجموعة حلولنا في أودو المصممة لمساعدة الشركات على تحسين عملياتها وتحقيق أهدافها.'
                  : 'Explore our range of Odoo solutions designed to help businesses optimize their operations and achieve their goals.'
                }
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {solutionTypes.map((solution, index) => (
                <Link key={index} href={solution.link}>
                  <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-all duration-300 cursor-pointer h-full border border-gray-100 hover:border-primary/20">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                      {solution.icon}
                    </div>
                    <h3 className="text-xl font-black text-[#000000] mb-3">{solution.title}</h3>
                    <p className="text-gray-600 mb-4">
                      {solution.description}
                    </p>
                    <div className={`flex items-center text-primary font-medium ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <span>{language === 'ar' ? 'اعرف المزيد' : 'Learn more'}</span>
                      <ArrowRight className={`${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'} h-4 w-4`} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-black text-[#000000] mb-6">
                {language === 'ar' ? 'هل أنت مستعد لتحويل عملك؟' : 'Ready to Transform Your Business?'}
              </h2>
              <p className="text-lg mb-8">
                {language === 'ar'
                  ? 'دع خبراء أودو المعتمدين لدينا يساعدونك في تنفيذ الحل المناسب لاحتياجات عملك. مع أكثر من 12+ عامًا من الخبرة في خدمة 14+ منطقة في جميع أنحاء المملكة العربية السعودية، نقدم حلولًا مخصصة تدفع الكفاءة والنمو.'
                  : 'Let our certified Odoo experts help you implement the right solution for your business needs. With over 12+ years of experience serving 14+ regions across Saudi Arabia, we deliver tailored solutions that drive efficiency and growth.'
                }
              </p>
              <div className={`flex flex-col sm:flex-row justify-center gap-4 ${language === 'ar' ? 'sm:flex-row-reverse' : ''}`}>
                <Button asChild size="lg" className="rounded-full">
                  <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                    {language === 'ar' ? 'جدولة عرض توضيحي' : 'Schedule a Demo'}
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full">
                  <Link href={language === 'ar' ? '/ar/services/odoo-consultation' : '/services/odoo-consultation'}>
                    {language === 'ar' ? 'احصل على استشارة' : 'Get a Consultation'}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
import { useLanguage } from "@/contexts/LanguageContext";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { CheckCircle2, FileText, CreditCard, Package, Users, PlayCircle, Truck, Calendar } from "lucide-react";
import { Link } from "wouter";

// Import authentic client logos
import petrogistixLogo from "@assets/Petrogistix.png";
import nawafAlMelihiLogo from "@assets/Nawaf Al- Melihi Contracting Est..png";
import tanajibHoldingLogo from "@assets/Tanajib holding.png";
import alKharoubiLogo from "@assets/Al Kharoubi Est..png";

export default function OdooContracting() {
  const { language } = useLanguage();

  const pageTitle = language === 'ar' 
    ? 'حلول أودو للمقاولات • أكوريتس السعودية'
    : 'Odoo Contracting ERP • Accurates Saudi Arabia';
    
  const pageDescription = language === 'ar'
    ? 'حلول ERP متكاملة لقطاع المقاولات في السعودية مع إدارة المشاريع والمحاسبة والموارد البشرية'
    : 'Integrated ERP solutions for Saudi contracting sector with project management, accounting, and HR';

  const keyBenefits = language === 'ar' ? [
    {
      title: 'إدارة العقود والمشاريع',
      description: 'تتبع شامل لجميع العقود والمشاريع من التوقيع حتى التسليم النهائي'
    },
    {
      title: 'تحكم في التكاليف والربحية',
      description: 'مراقبة دقيقة لتكاليف المشاريع والربحية مع تحليل مالي مفصل'
    },
    {
      title: 'إدارة المقاولين الفرعيين',
      description: 'نظام شامل لإدارة المقاولين الفرعيين وأوامر الشراء والمدفوعات'
    },
    {
      title: 'جدولة الموارد والعمالة',
      description: 'تخصيص الموارد والعمالة للمشاريع المختلفة مع تتبع الإنتاجية'
    },
    {
      title: 'الفوترة والمحاسبة ZATCA',
      description: 'نظام فوترة متقدم متوافق مع معايير الزكاة والضريبة والجمارك'
    },
    {
      title: 'تقارير الأداء والتحليل',
      description: 'تقارير مفصلة عن أداء المشاريع والفرق والربحية'
    }
  ] : [
    {
      title: 'Contract & Project Management',
      description: 'Comprehensive tracking of all contracts and projects from signing to final delivery'
    },
    {
      title: 'Cost Control & Profitability',
      description: 'Precise monitoring of project costs and profitability with detailed financial analysis'
    },
    {
      title: 'Subcontractor Management',
      description: 'Complete system for managing subcontractors, purchase orders, and payments'
    },
    {
      title: 'Resource & Workforce Scheduling',
      description: 'Allocate resources and workforce to different projects with productivity tracking'
    },
    {
      title: 'ZATCA-Compliant Invoicing',
      description: 'Advanced invoicing system compliant with Saudi tax and customs standards'
    },
    {
      title: 'Performance Reporting & Analytics',
      description: 'Detailed reports on project performance, team efficiency, and profitability'
    }
  ];

  return (
    <>
      <SEO
        title={pageTitle}
        description={pageDescription}
        keywords={[
          language === 'ar' ? 'أودو المقاولات' : 'Odoo Contracting',
          language === 'ar' ? 'ERP المقاولات' : 'Contracting ERP',
          language === 'ar' ? 'إدارة المشاريع' : 'Project Management',
          language === 'ar' ? 'المقاولات السعودية' : 'Saudi Contracting'
        ]}
        ogType="website"
      />

      <div className={`min-h-screen bg-gray-50 ${language === 'ar' ? 'rtl' : ''}`}>
        {/* Hero Section */}
        <div className="relative bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="container mx-auto px-4 py-20 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="bg-white/20 rounded-full p-4 w-20 h-20 mx-auto mb-8 flex items-center justify-center backdrop-blur-sm">
                <FileText className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-5xl font-bold mb-6 leading-tight">
                {language === 'ar' 
                  ? 'حلول أودو الشاملة لقطاع المقاولات' 
                  : 'Complete Odoo Solutions for Contracting Industry'
                }
              </h1>
              <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
                {language === 'ar'
                  ? 'نظام ERP متكامل لإدارة المقاولات والمشاريع مع التحكم في التكاليف وإدارة المقاولين الفرعيين'
                  : 'Integrated ERP system for contracting and project management with cost control and subcontractor management'
                }
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <Link href="/contact">
                  <Button size="lg" className="bg-white text-primary hover:bg-gray-100 font-semibold shadow-xl">
                    <PlayCircle className={`h-5 w-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    {language === 'ar' ? 'احصل على عرض مجاني' : 'Get Free Demo'}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16">
          {/* Key Benefits */}
          <div className="bg-white rounded-2xl p-12 shadow-xl border border-gray-100 mb-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                {language === 'ar' ? 'الفوائد الرئيسية' : 'Key Benefits'}
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? 'كيف تحسن حلول أودو من كفاءة عمليات المقاولات والمشاريع'
                  : 'How Odoo solutions improve contracting and project operations efficiency'
                }
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {keyBenefits.map((benefit, index) => (
                <div key={index} className="bg-gradient-to-br from-primary/10 to-primary/20 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
                  <div className="bg-primary/10 rounded-full p-3 w-12 h-12 flex items-center justify-center mb-6">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Related Solutions */}
          <div className="bg-white rounded-2xl p-12 shadow-xl border border-gray-100 mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                {language === 'ar' ? 'الحلول ذات الصلة' : 'Related Solutions'}
              </h3>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? 'اكتشف المزيد من حلول أودو التي تكمل احتياجات قطاع المقاولات'
                  : 'Discover more Odoo solutions that complement contracting industry needs'
                }
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Link href="/solutions/finance-management">
                <div className="group bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="bg-blue-500/10 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors duration-300">
                    <CreditCard className="h-8 w-8 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    💰 {language === 'ar' ? 'إدارة الأموال' : 'Finance Management'}
                  </h4>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    {language === 'ar'
                      ? 'نظام محاسبي متكامل مع الفوترة الإلكترونية المتوافقة مع الزكاة والضريبة والجمارك'
                      : 'Integrated accounting system with ZATCA-compliant e-invoicing for contracting businesses'
                    }
                  </p>
                  <div className="mt-4 text-blue-600 font-semibold group-hover:text-blue-700 transition-colors duration-300">
                    {language === 'ar' ? 'اعرف المزيد ←' : 'Learn More →'}
                  </div>
                </div>
              </Link>

              <Link href="/solutions/fleet-management">
                <div className="group bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="bg-indigo-500/10 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors duration-300">
                    <Truck className="h-8 w-8 text-indigo-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors duration-300">
                    🚚 {language === 'ar' ? 'إدارة الأسطول' : 'Fleet Management'}
                  </h4>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    {language === 'ar'
                      ? 'إدارة شاملة للمركبات والمعدات الثقيلة مع صيانة وقائية وتتبع GPS'
                      : 'Complete vehicle and heavy equipment management with preventive maintenance and GPS tracking'
                    }
                  </p>
                  <div className="mt-4 text-indigo-600 font-semibold group-hover:text-indigo-700 transition-colors duration-300">
                    {language === 'ar' ? 'اعرف المزيد ←' : 'Learn More →'}
                  </div>
                </div>
              </Link>

              <Link href="/solutions/rental">
                <div className="group bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="bg-purple-500/10 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors duration-300">
                    <Calendar className="h-8 w-8 text-purple-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors duration-300">
                    🔧 {language === 'ar' ? 'تأجير المعدات' : 'Equipment Rental'}
                  </h4>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    {language === 'ar'
                      ? 'نظام شامل لإدارة تأجير المعدات والأدوات مع الحجوزات والصيانة'
                      : 'Complete equipment and tools rental management system with bookings and maintenance'
                    }
                  </p>
                  <div className="mt-4 text-purple-600 font-semibold group-hover:text-purple-700 transition-colors duration-300">
                    {language === 'ar' ? 'اعرف المزيد ←' : 'Learn More →'}
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* Our Contracting Clients */}
          <div className="bg-white rounded-2xl p-12 shadow-xl border border-gray-100 mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                {language === 'ar' ? 'عملاؤنا في قطاع المقاولات' : 'Our Contracting Clients'}
              </h3>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? 'نفخر بخدمة الشركات الرائدة في قطاع المقاولات في المملكة العربية السعودية'
                  : 'Proudly serving leading contracting companies across Saudi Arabia'
                }
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Petrogistix */}
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={petrogistixLogo} 
                    alt="Petrogistix LLC logo" 
                    className="h-20 object-contain"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">
                  {language === 'ar' ? 'بتروجيستكس المحدودة' : 'Petrogistix LLC'}
                </h4>
                <p className="text-gray-600 text-sm">
                  {language === 'ar' ? 'جدة' : 'Jeddah'}
                </p>
              </div>

              {/* Nawaf Al-Melihi */}
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={nawafAlMelihiLogo} 
                    alt="Nawaf Al-Melihi Contracting Est. logo" 
                    className="h-20 object-contain"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">
                  {language === 'ar' ? 'مؤسسة نواف المليحي للمقاولات' : 'Nawaf Al-Melihi Contracting Est.'}
                </h4>
                <p className="text-gray-600 text-sm">
                  {language === 'ar' ? 'الخبر' : 'Al Khobar'}
                </p>
              </div>

              {/* Tanajib Holding */}
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={tanajibHoldingLogo} 
                    alt="Tanajib Holding logo" 
                    className="h-20 object-contain"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">
                  {language === 'ar' ? 'مجموعة تناجيب القابضة' : 'Tanajib Holding'}
                </h4>
                <p className="text-gray-600 text-sm">
                  {language === 'ar' ? 'الخبر' : 'Al Khobar'}
                </p>
              </div>

              {/* Al Kharoubi */}
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={alKharoubiLogo} 
                    alt="Al Kharoubi Est. logo" 
                    className="h-20 object-contain"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">
                  {language === 'ar' ? 'مؤسسة الخاروبي' : 'Al Kharoubi Est.'}
                </h4>
                <p className="text-gray-600 text-sm">
                  {language === 'ar' ? 'الدمام' : 'Dammam'}
                </p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-br from-primary to-primary/80 text-white rounded-2xl p-12 text-center hover:shadow-2xl transition-shadow duration-300">
            <div className="bg-white/20 rounded-full p-4 w-20 h-20 mx-auto mb-8 flex items-center justify-center">
              <FileText className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-4xl font-bold mb-6">
              {language === 'ar' ? 'مستعد لتطوير أعمال المقاولات؟' : 'Ready to Modernize Your Contracting Business?'}
            </h3>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              {language === 'ar'
                ? 'احجز عرضاً توضيحياً مجانياً واكتشف كيف يمكن لحلول أودو للمقاولات تحسين إدارة مشاريعك وزيادة أرباحك'
                : 'Book a free demo and discover how Odoo contracting solutions can transform your project management and boost your profits'
              }
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 shadow-xl text-lg px-8 py-4">
                <PlayCircle className={`h-6 w-6 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                {language === 'ar' ? 'احصل على عرض مجاني' : 'Get Free Demo'}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
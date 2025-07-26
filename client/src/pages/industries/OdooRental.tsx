import { useLanguage } from "@/contexts/LanguageContext";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Calendar, CreditCard, Package, Users, PlayCircle, Truck } from "lucide-react";
import { Link } from "wouter";

// Import authentic client logos
import advancedLinesGroupLogo from "@assets/Advanced Lines Group.jpg";
import innovationsEquipmentLogo from "@assets/Innovations Equipment Rental Co..png";
import gulfConsolidatedLogo from "@assets/Gulf Consolidated.png";

export default function OdooRental() {
  const { language } = useLanguage();

  const pageTitle = language === 'ar' 
    ? 'حلول أودو للتأجير والإيجار • أكوريتس السعودية'
    : 'Odoo Rental ERP • Accurates Saudi Arabia';
    
  const pageDescription = language === 'ar'
    ? 'حلول ERP متكاملة لقطاع التأجير في السعودية مع إدارة الأصول والحجوزات والصيانة'
    : 'Integrated ERP solutions for Saudi rental sector with asset management, bookings, and maintenance';

  const keyBenefits = language === 'ar' ? [
    {
      title: 'إدارة الحجوزات الذكية',
      description: 'نظام حجوزات متطور يمنع التعارضات مع تقويم تفاعلي وإشعارات تلقائية'
    },
    {
      title: 'تتبع الأصول والمعدات',
      description: 'إدارة شاملة لجميع المعدات والأصول مع تتبع المواقع وحالة الاستخدام'
    },
    {
      title: 'إدارة الودائع والغرامات',
      description: 'حساب تلقائي للودائع والغرامات مع نظام فوترة متقدم'
    },
    {
      title: 'جدولة الصيانة الذكية',
      description: 'برمجة الصيانة الوقائية بين فترات التأجير لضمان جودة المعدات'
    },
    {
      title: 'تحليل الإيرادات والربحية',
      description: 'تقارير مفصلة عن معدلات الاستخدام والإيرادات وربحية كل معدة'
    },
    {
      title: 'إدارة العقود والاتفاقيات',
      description: 'نظام شامل لإدارة عقود التأجير طويلة وقصيرة الأجل'
    }
  ] : [
    {
      title: 'Smart Booking Management',
      description: 'Advanced booking system preventing conflicts with interactive calendar and automatic notifications'
    },
    {
      title: 'Asset & Equipment Tracking',
      description: 'Comprehensive management of all equipment and assets with location tracking and usage status'
    },
    {
      title: 'Deposit & Penalty Management',
      description: 'Automatic calculation of deposits and penalties with advanced invoicing system'
    },
    {
      title: 'Smart Maintenance Scheduling',
      description: 'Schedule preventive maintenance between rental periods to ensure equipment quality'
    },
    {
      title: 'Revenue & Profitability Analysis',
      description: 'Detailed reports on utilization rates, revenue, and profitability of each equipment'
    },
    {
      title: 'Contract & Agreement Management',
      description: 'Comprehensive system for managing long and short-term rental contracts'
    }
  ];

  return (
    <>
      <SEO
        title={pageTitle}
        description={pageDescription}
        keywords={[
          language === 'ar' ? 'أودو التأجير' : 'Odoo Rental',
          language === 'ar' ? 'ERP التأجير' : 'Rental ERP',
          language === 'ar' ? 'إدارة المعدات' : 'Equipment Management',
          language === 'ar' ? 'التأجير السعودية' : 'Saudi Rental'
        ]}
        ogType="website"
      />

      <div className={`min-h-screen bg-gray-50 ${language === 'ar' ? 'rtl' : ''}`}>
        {/* Hero Section */}
        <div className="relative bg-gradient-to-br from-purple-900 via-purple-800 to-purple-700 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="container mx-auto px-4 py-20 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="bg-white/20 rounded-full p-4 w-20 h-20 mx-auto mb-8 flex items-center justify-center backdrop-blur-sm">
                <Calendar className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-5xl font-bold mb-6 leading-tight">
                {language === 'ar' 
                  ? 'حلول أودو الشاملة لقطاع التأجير والإيجار' 
                  : 'Complete Odoo Solutions for Rental Industry'
                }
              </h1>
              <p className="text-xl text-purple-100 mb-8 max-w-3xl mx-auto leading-relaxed">
                {language === 'ar'
                  ? 'نظام ERP متكامل لإدارة عمليات التأجير مع الحجوزات الذكية وتتبع الأصول والصيانة المجدولة'
                  : 'Integrated ERP system for rental operations management with smart bookings, asset tracking, and scheduled maintenance'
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
                  ? 'كيف تحسن حلول أودو من كفاءة عمليات التأجير والإيجار'
                  : 'How Odoo solutions improve rental and leasing operations efficiency'
                }
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {keyBenefits.map((benefit, index) => (
                <div key={index} className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
                  <div className="bg-purple-500/10 rounded-full p-3 w-12 h-12 flex items-center justify-center mb-6">
                    <CheckCircle2 className="h-6 w-6 text-purple-600" />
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
                  ? 'اكتشف المزيد من حلول أودو التي تكمل احتياجات قطاع التأجير'
                  : 'Discover more Odoo solutions that complement rental industry needs'
                }
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Link href="/solutions/rental">
                <div className="group bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="bg-purple-500/10 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors duration-300">
                    <Calendar className="h-8 w-8 text-purple-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors duration-300">
                    🔧 {language === 'ar' ? 'وحدة تأجير المعدات' : 'Equipment Rental Module'}
                  </h4>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    {language === 'ar'
                      ? 'نظام متخصص لإدارة تأجير المعدات مع الحجوزات الذكية وإدارة العقود'
                      : 'Specialized equipment rental management system with smart bookings and contract management'
                    }
                  </p>
                  <div className="mt-4 text-purple-600 font-semibold group-hover:text-purple-700 transition-colors duration-300">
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
                      ? 'إدارة شاملة لأسطول المركبات مع صيانة وقائية وتتبع GPS'
                      : 'Complete fleet management with preventive maintenance and GPS tracking'
                    }
                  </p>
                  <div className="mt-4 text-indigo-600 font-semibold group-hover:text-indigo-700 transition-colors duration-300">
                    {language === 'ar' ? 'اعرف المزيد ←' : 'Learn More →'}
                  </div>
                </div>
              </Link>

              <Link href="/solutions/finance-management">
                <div className="group bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="bg-blue-500/10 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors duration-300">
                    <CreditCard className="h-8 w-8 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    💳 {language === 'ar' ? 'إدارة الأموال' : 'Finance Management'}
                  </h4>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    {language === 'ar'
                      ? 'نظام محاسبي متكامل مع الفوترة الإلكترونية المتوافقة مع الزكاة والضريبة والجمارك'
                      : 'Integrated accounting system with ZATCA-compliant e-invoicing for rental businesses'
                    }
                  </p>
                  <div className="mt-4 text-blue-600 font-semibold group-hover:text-blue-700 transition-colors duration-300">
                    {language === 'ar' ? 'اعرف المزيد ←' : 'Learn More →'}
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* Our Rental Clients */}
          <div className="bg-white rounded-2xl p-12 shadow-xl border border-gray-100 mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                {language === 'ar' ? 'عملاؤنا في قطاع التأجير' : 'Our Rental Clients'}
              </h3>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? 'نفخر بخدمة الشركات الرائدة في قطاع التأجير في المملكة العربية السعودية'
                  : 'Proudly serving leading rental companies across Saudi Arabia'
                }
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Advanced Lines Group */}
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={advancedLinesGroupLogo} 
                    alt="Advanced Lines Group logo" 
                    className="h-20 object-contain"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">
                  {language === 'ar' ? 'مجموعة الخطوط المتقدمة' : 'Advanced Lines Group'}
                </h4>
                <p className="text-gray-600 text-sm">
                  {language === 'ar' ? 'الخبر' : 'Al Khobar'}
                </p>
              </div>

              {/* Innovations Equipment */}
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={innovationsEquipmentLogo} 
                    alt="Innovations Equipment Rental Co. logo" 
                    className="h-20 object-contain"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">
                  {language === 'ar' ? 'شركة الابتكارات لتأجير المعدات' : 'Innovations Equipment Rental Co.'}
                </h4>
                <p className="text-gray-600 text-sm">
                  {language === 'ar' ? 'الخبر' : 'Al Khobar'}
                </p>
              </div>

              {/* Gulf Consolidated */}
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={gulfConsolidatedLogo} 
                    alt="Gulf Consolidated logo" 
                    className="h-20 object-contain"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">
                  {language === 'ar' ? 'الخليج الموحد' : 'Gulf Consolidated'}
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
              <Calendar className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-4xl font-bold mb-6">
              {language === 'ar' ? 'مستعد لتطوير أعمال التأجير؟' : 'Ready to Modernize Your Rental Business?'}
            </h3>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              {language === 'ar'
                ? 'احجز عرضاً توضيحياً مجانياً واكتشف كيف يمكن لحلول أودو للتأجير تحسين إدارة معداتك وزيادة أرباحك'
                : 'Book a free demo and discover how Odoo rental solutions can transform your equipment management and boost your profits'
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
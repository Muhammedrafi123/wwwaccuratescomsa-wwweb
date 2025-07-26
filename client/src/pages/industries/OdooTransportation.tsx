import { useLanguage } from "@/contexts/LanguageContext";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Truck, CreditCard, Package, Users, PlayCircle } from "lucide-react";
import { Link } from "wouter";

// Import authentic client logos
import advancedLinesTransportationLogo from "@assets/Advanced Lines Transportation.png";
import gulfMarineLogo from "@assets/Gulf Marine.png";
import delmasApparelsLogo from "@assets/Delmas Apparels (Pvt.) Ltd.​.jpg";

export default function OdooTransportation() {
  const { language } = useLanguage();

  const pageTitle = language === 'ar' 
    ? 'حلول أودو للنقل واللوجستيات • أكوريتس السعودية'
    : 'Odoo Transportation ERP • Accurates Saudi Arabia';
    
  const pageDescription = language === 'ar'
    ? 'حلول ERP متكاملة لقطاع النقل في السعودية مع إدارة الأسطول وتخطيط المسارات واللوجستيات'
    : 'Integrated ERP solutions for Saudi transportation sector with fleet management, route planning, and logistics';

  const keyBenefits = language === 'ar' ? [
    {
      title: 'إدارة الأسطول الذكية',
      description: 'تتبع شامل لجميع المركبات مع صيانة وقائية وإدارة الوقود والسائقين'
    },
    {
      title: 'تخطيط المسارات المتقدم',
      description: 'تحسين المسارات باستخدام الذكاء الاصطناعي لتوفير الوقت والوقود'
    },
    {
      title: 'إدارة الشحنات واللوجستيات',
      description: 'تتبع الشحنات من الاستلام حتى التسليم مع إشعارات العملاء'
    },
    {
      title: 'مراقبة الأداء والكفاءة',
      description: 'مؤشرات الأداء الرئيسية لاستهلاك الوقود وأوقات التسليم'
    },
    {
      title: 'إدارة التكاليف والربحية',
      description: 'حساب تكلفة النقل لكل شحنة مع تحليل الربحية المفصل'
    },
    {
      title: 'الامتثال واللوائح',
      description: 'ضمان الامتثال لقوانين النقل السعودية وإدارة التراخيص'
    }
  ] : [
    {
      title: 'Smart Fleet Management',
      description: 'Comprehensive tracking of all vehicles with preventive maintenance, fuel, and driver management'
    },
    {
      title: 'Advanced Route Planning',
      description: 'AI-powered route optimization to save time and fuel costs'
    },
    {
      title: 'Shipment & Logistics Management',
      description: 'Track shipments from pickup to delivery with customer notifications'
    },
    {
      title: 'Performance & Efficiency Monitoring',
      description: 'Key performance indicators for fuel consumption and delivery times'
    },
    {
      title: 'Cost & Profitability Management',
      description: 'Calculate transport costs per shipment with detailed profitability analysis'
    },
    {
      title: 'Compliance & Regulations',
      description: 'Ensure compliance with Saudi transport laws and license management'
    }
  ];

  return (
    <>
      <SEO
        title={pageTitle}
        description={pageDescription}
        keywords={[
          language === 'ar' ? 'أودو النقل' : 'Odoo Transportation',
          language === 'ar' ? 'ERP النقل' : 'Transportation ERP',
          language === 'ar' ? 'إدارة الأسطول' : 'Fleet Management',
          language === 'ar' ? 'النقل السعودية' : 'Saudi Transportation'
        ]}
        ogType="website"
      />

      <div className={`min-h-screen bg-gray-50 ${language === 'ar' ? 'rtl' : ''}`}>
        {/* Hero Section */}
        <div className="relative bg-gradient-to-br from-indigo-900 via-indigo-800 to-indigo-700 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="container mx-auto px-4 py-20 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="bg-white/20 rounded-full p-4 w-20 h-20 mx-auto mb-8 flex items-center justify-center backdrop-blur-sm">
                <Truck className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-5xl font-bold mb-6 leading-tight">
                {language === 'ar' 
                  ? 'حلول أودو الشاملة لقطاع النقل واللوجستيات' 
                  : 'Complete Odoo Solutions for Transportation & Logistics'
                }
              </h1>
              <p className="text-xl text-indigo-100 mb-8 max-w-3xl mx-auto leading-relaxed">
                {language === 'ar'
                  ? 'نظام ERP متكامل لإدارة عمليات النقل واللوجستيات مع إدارة الأسطول وتخطيط المسارات الذكي'
                  : 'Integrated ERP system for transportation and logistics operations with fleet management and smart route planning'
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
                  ? 'كيف تحسن حلول أودو من كفاءة عمليات النقل واللوجستيات'
                  : 'How Odoo solutions improve transportation and logistics operations efficiency'
                }
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {keyBenefits.map((benefit, index) => (
                <div key={index} className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
                  <div className="bg-indigo-500/10 rounded-full p-3 w-12 h-12 flex items-center justify-center mb-6">
                    <CheckCircle2 className="h-6 w-6 text-indigo-600" />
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
                  ? 'اكتشف المزيد من حلول أودو التي تكمل احتياجات قطاع النقل'
                  : 'Discover more Odoo solutions that complement transportation industry needs'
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
                    💳 {language === 'ar' ? 'إدارة الأموال' : 'Finance Management'}
                  </h4>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    {language === 'ar'
                      ? 'نظام محاسبي متكامل مع الفوترة الإلكترونية المتوافقة مع الزكاة والضريبة والجمارك'
                      : 'Integrated accounting system with ZATCA-compliant e-invoicing for transportation businesses'
                    }
                  </p>
                  <div className="mt-4 text-blue-600 font-semibold group-hover:text-blue-700 transition-colors duration-300">
                    {language === 'ar' ? 'اعرف المزيد ←' : 'Learn More →'}
                  </div>
                </div>
              </Link>

              <Link href="/solutions/manufacturing">
                <div className="group bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="bg-green-500/10 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center group-hover:bg-green-500/20 transition-colors duration-300">
                    <Package className="h-8 w-8 text-green-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors duration-300">
                    🛠 {language === 'ar' ? 'المخزون والتصنيع' : 'Inventory & Manufacturing'}
                  </h4>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    {language === 'ar'
                      ? 'إدارة شاملة للمخزون مع تتبع في الوقت الفعلي وإدارة سلسلة التوريد'
                      : 'Comprehensive inventory management with real-time tracking and supply chain management'
                    }
                  </p>
                  <div className="mt-4 text-green-600 font-semibold group-hover:text-green-700 transition-colors duration-300">
                    {language === 'ar' ? 'اعرف المزيد ←' : 'Learn More →'}
                  </div>
                </div>
              </Link>

              <Link href="/solutions/hrms">
                <div className="group bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="bg-purple-500/10 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors duration-300">
                    <Users className="h-8 w-8 text-purple-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors duration-300">
                    👥 {language === 'ar' ? 'إدارة الموارد البشرية' : 'HRMS'}
                  </h4>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    {language === 'ar'
                      ? 'نظام شامل لإدارة الموظفين والرواتب والحضور والغياب'
                      : 'Complete HR management system for employee records, payroll, and attendance tracking'
                    }
                  </p>
                  <div className="mt-4 text-purple-600 font-semibold group-hover:text-purple-700 transition-colors duration-300">
                    {language === 'ar' ? 'اعرف المزيد ←' : 'Learn More →'}
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* Our Transportation Clients */}
          <div className="bg-white rounded-2xl p-12 shadow-xl border border-gray-100 mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                {language === 'ar' ? 'عملاؤنا في قطاع النقل' : 'Our Transportation Clients'}
              </h3>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {language === 'ar'
                  ? 'نفخر بخدمة الشركات الرائدة في قطاع النقل واللوجستيات في المملكة العربية السعودية'
                  : 'Proudly serving leading transportation and logistics companies across Saudi Arabia'
                }
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Advanced Lines Transportation */}
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={advancedLinesTransportationLogo} 
                    alt="Advanced Lines Transportation logo" 
                    className="h-20 object-contain"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">
                  {language === 'ar' ? 'الخطوط المتقدمة للنقل' : 'Advanced Lines Transportation'}
                </h4>
                <p className="text-gray-600 text-sm">
                  {language === 'ar' ? 'الخبر' : 'Al Khobar'}
                </p>
              </div>

              {/* Gulf Marine */}
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={gulfMarineLogo} 
                    alt="Gulf Marine logo" 
                    className="h-20 object-contain"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">
                  {language === 'ar' ? 'الخليج البحري' : 'Gulf Marine'}
                </h4>
                <p className="text-gray-600 text-sm">
                  {language === 'ar' ? 'الدمام' : 'Dammam'}
                </p>
              </div>

              {/* Delmas Apparels */}
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="h-24 w-full flex items-center justify-center mb-4">
                  <img 
                    src={delmasApparelsLogo} 
                    alt="Delmas Apparels (Pvt.) Ltd. logo" 
                    className="h-20 object-contain"
                  />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">
                  {language === 'ar' ? 'ديلماس للألبسة المحدودة' : 'Delmas Apparels (Pvt.) Ltd.'}
                </h4>
                <p className="text-gray-600 text-sm">
                  {language === 'ar' ? 'الرياض' : 'Riyadh'}
                </p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-br from-primary to-primary/80 text-white rounded-2xl p-12 text-center hover:shadow-2xl transition-shadow duration-300">
            <div className="bg-white/20 rounded-full p-4 w-20 h-20 mx-auto mb-8 flex items-center justify-center">
              <Truck className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-4xl font-bold mb-6">
              {language === 'ar' ? 'مستعد لتطوير عمليات النقل؟' : 'Ready to Modernize Your Transportation Operations?'}
            </h3>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              {language === 'ar'
                ? 'احجز عرضاً توضيحياً مجانياً واكتشف كيف يمكن لحلول أودو للنقل تحسين كفاءة أسطولك وزيادة أرباحك'
                : 'Book a free demo and discover how Odoo transportation solutions can transform your fleet efficiency and boost your profits'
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
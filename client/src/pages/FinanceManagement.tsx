import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  Calculator, 
  BarChart2, 
  DollarSign,
  TrendingUp,
  Star,
  Clock,
  CheckCircle2,
  FileText,
  Briefcase,
  PieChart,
  LayoutDashboard
} from "lucide-react";
import BlobShape from "@/assets/svg/BlobShape";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";

export default function FinanceManagement() {
  const { t, language } = useLanguage();
  // Define the key features
  const features = [
    {
      title: language === 'ar' ? "الفواتير" : "Invoicing",
      description: language === 'ar' 
        ? "إنشاء وإدارة الفواتير بسهولة، بما في ذلك قوالب قابلة للتخصيص وتسليم تلقائي."
        : "Create and manage invoices with ease, including customizable templates and automatic delivery.",
      icon: <FileText className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "دعم متعدد العملات" : "Multi-currency Support",
      description: language === 'ar'
        ? "التعامل مع المعاملات بعملات متعددة مع تحديثات تلقائية لسعر الصرف."
        : "Handle transactions in multiple currencies with automatic exchange rate updates.",
      icon: <DollarSign className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "التقارير المالية" : "Financial Reports",
      description: language === 'ar'
        ? "إنشاء تقارير مالية شاملة بما في ذلك الميزانيات العمومية وبيانات الربح والخسارة والتدفق النقدي."
        : "Generate comprehensive financial reports including balance sheets, P&L statements, and cash flow.",
      icon: <BarChart2 className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "إدارة الميزانية" : "Budget Management",
      description: language === 'ar'
        ? "إنشاء وتتبع الميزانيات عبر الإدارات والمشاريع."
        : "Create and track budgets across departments and projects.",
      icon: <Calculator className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "إدارة الأصول" : "Asset Management",
      description: language === 'ar'
        ? "تتبع الأصول الثابتة وجداول الاستهلاك وتكاليف الصيانة."
        : "Track fixed assets, depreciation schedules, and maintenance costs.",
      icon: <Briefcase className="h-5 w-5" />
    },
    {
      title: language === 'ar' ? "لوحة معلومات في الوقت الحقيقي" : "Real-time Dashboard",
      description: language === 'ar'
        ? "الحصول على رؤى فورية حول أدائك المالي مع لوحات معلومات قابلة للتخصيص."
        : "Get instant insights into your financial performance with customizable dashboards.",
      icon: <LayoutDashboard className="h-5 w-5" />
    }
  ];

  // Define benefits
  const benefits = [
    {
      title: language === 'ar' ? "أتمتة المهام المالية" : "Automation of Financial Tasks",
      description: language === 'ar' 
        ? "تقليل العمل اليدوي والأخطاء من خلال أتمتة العمليات المالية المتكررة"
        : "Reduce manual work and errors by automating recurring financial processes",
      icon: <Clock className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "تعزيز اتخاذ القرارات" : "Enhanced Decision Making",
      description: language === 'ar'
        ? "الوصول إلى بيانات مالية دقيقة في الوقت الحقيقي لاتخاذ قرارات تجارية مستنيرة"
        : "Access accurate financial data in real-time to make informed business decisions",
      icon: <TrendingUp className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "عمليات الأعمال المتكاملة" : "Integrated Business Processes",
      description: language === 'ar'
        ? "ربط العمليات المالية بالمبيعات والمشتريات وإدارة المخزون"
        : "Connect finance operations with sales, procurement, and inventory management",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: language === 'ar' ? "رؤى مرنة" : "Flexible Insights",
      description: language === 'ar'
        ? "تخصيص التقارير والتحليلات لتناسب احتياجات عملك المحددة"
        : "Customize reports and analyses to fit your specific business needs",
      icon: <PieChart className="h-6 w-6 text-primary" />
    }
  ];

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? "إدارة المالية أودو | أكيوريت - شريك أودو معتمد" 
          : "Odoo Finance Management | Accurate - Certified Odoo Partner"
        }
        description={language === 'ar'
          ? "قم بتبسيط أمورك المالية مع حل إدارة المالية من أودو. أدوات شاملة للمحاسبة والفواتير وإعداد التقارير المالية للشركات في المملكة العربية السعودية."
          : "Streamline your finances with our Odoo Finance Management solution. Comprehensive accounting, invoicing, and financial reporting tools for businesses in Saudi Arabia."
        }
        keywords={[
          "Odoo Finance Management",
          "Odoo Accounting Saudi Arabia",
          "Financial management software",
          "ERP financial solutions",
          "Odoo invoicing system",
          "Business finance software",
          "Financial reporting tools"
        ]}
        ogType="website"
      />
      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className={`flex flex-col md:flex-row md:items-center ${language === 'ar' ? 'rtl' : ''}`}>
              <div className={`md:w-1/2 mb-10 md:mb-0 ${language === 'ar' ? 'md:order-2' : ''}`}>
                <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                  {language === 'ar' ? "شريك أودو الفضي المعتمد" : "CERTIFIED ODOO SILVER PARTNER"}
                </span>
                <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                  {language === 'ar' ? "المحاسبة وإدارة المالية" : "Accounting & Finance Management"}
                </h1>
                <p className={`text-lg mb-6 max-w-xl ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' 
                    ? "تبسيط أمورك المالية مع حلول المحاسبة وإدارة المالية الشاملة من أودو المصممة خصيصًا للشركات في المملكة العربية السعودية."
                    : "Streamline your finances with Odoo's comprehensive accounting and finance management solutions tailored for businesses in Saudi Arabia."}
                </p>
              </div>
              <div className={`md:w-1/2 flex justify-center ${language === 'ar' ? 'md:order-1' : ''}`}>
                <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20 max-w-md">
                  <h3 className={`text-xl font-bold mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? "تبسيط أمورك المالية" : "Streamline Your Finances"}
                  </h3>
                  <p className={`mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? "توفر إدارة المالية من أودو أدوات شاملة للمحاسبة والإدارة المالية تبسط العمليات المالية للشركات من جميع الأحجام. مع قدرات متكاملة للفواتير وإعداد التقارير والميزانية، يمكنك الحصول على تحكم كامل في أمور شركتك المالية."
                      : "Odoo Finance Management offers comprehensive accounting and financial management tools that simplify financial operations for businesses of all sizes. With integrated invoicing, reporting, and budgeting capabilities, you can gain complete control over your company's finances."}
                  </p>
                  <Button asChild size="lg" className="w-full rounded-full bg-white text-primary hover:bg-gray-100">
                    <Link href="/contact">
                      {language === 'ar' ? "طلب عرض توضيحي" : "Request Demo"}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Overview Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-black text-[#000000] mb-6">
                {language === 'ar' 
                  ? "تبسيط أمورك المالية مع برنامج إدارة المالية من أودو"
                  : "Streamline Your Finances with Odoo Finance Management Software"
                }
              </h2>
              <p className={`text-lg text-gray-700 ${language === 'ar' ? 'rtl' : ''}`}>
                {language === 'ar'
                  ? "محاسبة وإدارة مالية فعالة لكل عمل تجاري. يوفر حل إدارة المالية من أودو جميع الأدوات التي تحتاجها لتتبع وتحليل وتحسين الأداء المالي لشركتك بشكل فعال. من مسك الدفاتر إلى إعداد التقارير المالية والتحليل، يساعد حلنا الشركات من جميع الأحجام على تحقيق وضوح وتحكم مالي أكبر."
                  : "Efficient accounting and financial management for every business. Our Odoo Finance Management solution provides all the tools you need to effectively track, analyze, and optimize your company's financial performance. From bookkeeping to financial reporting and analysis, our solution helps businesses of all sizes achieve greater financial clarity and control."
                }
              </p>
            </div>

            <div className="mt-12">
              <div className="bg-gray-50 p-8 rounded-xl">
                <h3 className={`text-2xl font-black text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' 
                    ? "لماذا تختار برنامج إدارة المالية من أودو؟"
                    : "Why Choose Odoo Finance Management Software?"
                  }
                </h3>
                <ul className="space-y-4">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`bg-green-100 p-1 rounded-full ${language === 'ar' ? 'ml-3 mr-0' : 'mr-3'} mt-1`}>
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    </div>
                    <p>
                      {language === 'ar'
                        ? "حل شامل للمحاسبة والفواتير وإعداد التقارير المالية والتحليل"
                        : "A comprehensive solution for accounting, invoicing, financial reporting, and analysis"
                      }
                    </p>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`bg-green-100 p-1 rounded-full ${language === 'ar' ? 'ml-3 mr-0' : 'mr-3'} mt-1`}>
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    </div>
                    <p>
                      {language === 'ar'
                        ? "يتكامل بسلاسة مع وحدات أودو الأخرى لنظام موحد لإدارة الأعمال"
                        : "Integrates seamlessly with other Odoo modules for a unified business management system"
                      }
                    </p>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`bg-green-100 p-1 rounded-full ${language === 'ar' ? 'ml-3 mr-0' : 'mr-3'} mt-1`}>
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    </div>
                    <p>
                      {language === 'ar'
                        ? "قدرات متعددة العملات والشركات المدمجة للشركات من أي حجم"
                        : "Built-in multi-currency and multi-company capabilities for businesses of any size"
                      }
                    </p>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`bg-green-100 p-1 rounded-full ${language === 'ar' ? 'ml-3 mr-0' : 'mr-3'} mt-1`}>
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    </div>
                    <p>
                      {language === 'ar'
                        ? "يعزز اتخاذ القرارات من خلال توفير رؤى مالية في الوقت الحقيقي وإعداد تقارير قابلة للتخصيص"
                        : "Enhances decision making by providing real-time financial insights and customizable reporting"
                      }
                    </p>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`bg-green-100 p-1 rounded-full ${language === 'ar' ? 'ml-3 mr-0' : 'mr-3'} mt-1`}>
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    </div>
                    <p>
                      {language === 'ar'
                        ? "تدقيق مبسط مع سجلات مفصلة للمعاملات ومسارات التدقيق"
                        : "Streamlined auditing with detailed transaction histories and audit trails"
                      }
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] mb-12 text-center">
              {language === 'ar' 
                ? "مميزات فريدة لبرنامج إدارة المالية من أودو"
                : "Unique Features of Odoo Finance Management Software"
              }
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition duration-300">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <div className="text-primary">
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className={`font-black text-lg mb-2 text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                    {feature.title}
                  </h3>
                  <p className={`text-gray-600 ${language === 'ar' ? 'text-right' : ''}`}>
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section with Illustration */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-black text-[#000000] mb-12 text-center">
              {language === 'ar' 
                ? "الفوائد الرئيسية لبرنامج إدارة المالية من أودو"
                : "Key Benefits of Odoo Finance Management Software"
              }
            </h2>

            <div className={`flex flex-col lg:flex-row items-center gap-12 ${language === 'ar' ? 'rtl' : ''}`}>
              <div className={`lg:w-1/2 ${language === 'ar' ? 'lg:order-2' : ''}`}>
                <div className="relative">
                  <div className="w-full h-auto">
                    <img 
                      src="/images/finance-illustration.svg" 
                      alt={language === 'ar' ? "توضيح إدارة المالية" : "Finance Management Illustration"} 
                      title=""
                      className="w-full h-auto"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.onerror = null;
                        target.src = "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400' viewBox='0 0 500 400' fill='none'%3E%3Crect width='500' height='400' fill='%23f0f9ff'/%3E%3Cpath d='M250 180C275.376 180 296 159.376 296 134C296 108.624 275.376 88 250 88C224.624 88 204 108.624 204 134C204 159.376 224.624 180 250 180Z' fill='%231ea18c' fill-opacity='0.2'/%3E%3Cpath d='M318 284C318 306.091 288.66 324 250 324C211.34 324 182 306.091 182 284C182 261.909 211.34 244 250 244C288.66 244 318 261.909 318 284Z' fill='%231ea18c' fill-opacity='0.2'/%3E%3Cpath d='M250 244V180M250 180C275.376 180 296 159.376 296 134C296 108.624 275.376 88 250 88C224.624 88 204 108.624 204 134C204 159.376 224.624 180 250 180ZM318 284C318 306.091 288.66 324 250 324C211.34 324 182 306.091 182 284C182 261.909 211.34 244 250 244C288.66 244 318 261.909 318 284Z' stroke='%231ea18c' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpath d='M350 200L370 220M150 200L130 220' stroke='%231ea18c' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E";
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className={`lg:w-1/2 ${language === 'ar' ? 'lg:order-1' : ''}`}>
                <div className="space-y-8">
                  {benefits.map((benefit, index) => (
                    <div key={index} className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <div className={`bg-primary/10 p-3 rounded-lg ${language === 'ar' ? 'ml-4 mr-0' : 'mr-4'} shrink-0`}>
                        {benefit.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-black text-[#000000] mb-2">{benefit.title}</h3>
                        <p className="text-gray-700">{benefit.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-black text-[#000000] mb-8">
              {language === 'ar' 
                ? "تمكين عملك مع إدارة المالية من أودو"
                : "Empower Your Business with Odoo Finance Management"
              }
            </h2>
            <p className={`text-lg text-gray-700 max-w-3xl mx-auto mb-10 ${language === 'ar' ? 'rtl' : ''}`}>
              {language === 'ar'
                ? "من خلال الجمع بين الأدوات المالية البديهية والتحليلات القوية، يسمح برنامج إدارة المالية من أودو للشركات بما يلي:"
                : "By combining intuitive financial tools with powerful analytics, Odoo Finance Management Software allows businesses to:"
              }
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="bg-white p-8 rounded-xl shadow-md flex flex-col items-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Star className="h-8 w-8 text-primary" />
                </div>
                <h3 className={`font-bold text-lg mb-3 ${language === 'ar' ? 'text-center' : ''}`}>
                  {language === 'ar'
                    ? "إدارة احتياجات المحاسبة بدقة عالية"
                    : "Manage the accounting needs with great accuracy"
                  }
                </h3>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-md flex flex-col items-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <BarChart2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className={`font-bold text-lg mb-3 ${language === 'ar' ? 'text-center' : ''}`}>
                  {language === 'ar'
                    ? "العمل بكفاءة معززة"
                    : "Operate with Enhanced Efficiency"
                  }
                </h3>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-md flex flex-col items-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
                <h3 className={`font-bold text-lg mb-3 ${language === 'ar' ? 'text-center' : ''}`}>
                  {language === 'ar'
                    ? "اكتساب السهولة والثقة في الإدارة المالية"
                    : "Gain Ease and confidence in financial Management"
                  }
                </h3>
              </div>
            </div>

            <div className="mt-12">
              <Button asChild size="lg" className="rounded-full px-8">
                <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>
                  {language === 'ar'
                    ? "ابدأ مع إدارة المالية من أودو"
                    : "Get Started with Odoo Finance Management"
                  }
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
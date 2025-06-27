import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";

// Import Odoo icons
import salesIcon from "@assets/image_1751019027929.png";
import inventoryIcon from "@assets/image_1751019050902.png";
import accountingIcon from "@assets/image_1751019060682.png";
import purchaseIcon from "@assets/image_1751019076332.png";
import hrIcon from "@assets/image_1751019303572.png";

// Helper Components
const MessageBox = ({ message, onClose }: { message: string; onClose: () => void }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 bg-primary text-white py-3 px-6 rounded-lg shadow-2xl flex items-center animate-fade-in-out z-50">
      <span className="text-lg" dangerouslySetInnerHTML={{ __html: message }}></span>
      <button onClick={onClose} className="ml-4 text-2xl font-light hover:text-primary-foreground/80 transition-colors">&times;</button>
    </div>
  );
};

const Checkbox = ({ 
  id, 
  label, 
  checked, 
  onChange, 
  price, 
  icon 
}: { 
  id: string; 
  label: string; 
  checked: boolean; 
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; 
  price?: string; 
  icon?: React.ReactNode; 
}) => (
  <label htmlFor={id} className="flex items-center p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:border-primary cursor-pointer transition-all duration-200 ease-in-out">
    <input
      type="checkbox"
      id={id}
      checked={checked}
      onChange={onChange}
      className="h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary"
    />
    {icon && <div className="ml-4 text-primary">{icon}</div>}
    <span className="ml-3 text-lg font-medium text-gray-800">{label}</span>
    {price && <span className="ml-auto text-lg font-semibold text-gray-600">{price}</span>}
  </label>
);

const RadioButton = ({ 
  id, 
  name, 
  label, 
  value, 
  checked, 
  onChange, 
  price 
}: { 
  id: string; 
  name: string; 
  label: string; 
  value: string; 
  checked: boolean; 
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; 
  price: string; 
}) => (
  <label htmlFor={id} className={`flex items-center p-4 border rounded-lg shadow-sm cursor-pointer transition-all duration-200 ease-in-out ${checked ? 'bg-primary/5 border-primary ring-2 ring-primary' : 'bg-white border-gray-200 hover:border-primary/60'}`}>
    <input 
      type="radio" 
      id={id} 
      name={name} 
      value={value} 
      checked={checked} 
      onChange={onChange} 
      className="h-5 w-5 text-primary border-gray-300 focus:ring-primary" 
    />
    <div className="ml-4">
      <span className="text-lg font-medium text-gray-800">{label}</span>
      <span className="block text-sm text-gray-500">{price}</span>
    </div>
  </label>
);

const Section = ({ 
  title, 
  description, 
  children 
}: { 
  title: string; 
  description?: string; 
  children: React.ReactNode; 
}) => (
  <div className="bg-white rounded-xl shadow-md p-6 md:p-8 mb-8">
    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">{title}</h2>
    {description && <p className="mt-2 text-md text-gray-600">{description}</p>}
    <div className="mt-6">
      {children}
    </div>
  </div>
);

export default function OdooImplementationPricing() {
  const { t, language } = useLanguage();
  
  // State Management
  const [coreModules, setCoreModules] = useState({ 
    sales: false, 
    purchase: false, 
    inventory: false, 
    accounting: false 
  });
  const [hrModuleSelected, setHrModuleSelected] = useState(false);
  const [employeeTier, setEmployeeTier] = useState('');
  const [coreModulesCost, setCoreModulesCost] = useState(0);
  const [hrModuleCost, setHrModuleCost] = useState(0);
  const [totalCost, setTotalCost] = useState(0);
  const [message, setMessage] = useState('');
  const messageTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Data and Constants
  const coreModulePrices = [7000, 6000, 5000, 4000];
  const coreModuleDetails = [
    { 
      id: 'sales', 
      label: language === 'ar' ? 'المبيعات' : 'Sales', 
      icon: <img src={salesIcon} alt="Sales" className="h-8 w-8" />
    },
    { 
      id: 'purchase', 
      label: language === 'ar' ? 'المشتريات' : 'Purchase', 
      icon: <img src={accountingIcon} alt="Purchase" className="h-8 w-8" />
    },
    { 
      id: 'inventory', 
      label: language === 'ar' ? 'المخزون' : 'Inventory', 
      icon: <img src={inventoryIcon} alt="Inventory" className="h-8 w-8" />
    },
    { 
      id: 'accounting', 
      label: language === 'ar' ? 'المحاسبة' : 'Accounting', 
      icon: <img src={purchaseIcon} alt="Accounting" className="h-8 w-8" />
    },
  ];

  const hrTiers = [
    { 
      id: 'tier1', 
      label: language === 'ar' ? 'حتى 30 موظف' : 'Up to 30 Employees', 
      value: '15000', 
      price: 15000 
    },
    { 
      id: 'tier2', 
      label: language === 'ar' ? '31 - 100 موظف' : '31 - 100 Employees', 
      value: '18000', 
      price: 18000 
    },
    { 
      id: 'tier3', 
      label: language === 'ar' ? '100 - 200 موظف' : '100 - 200 Employees', 
      value: '20000', 
      price: 20000 
    },
    { 
      id: 'tier4', 
      label: language === 'ar' ? 'أكثر من 200 موظف' : 'More than 200 Employees', 
      value: 'contact', 
      price: 0 
    },
  ];
  
  const prevSelectedCount = useRef(0);

  // Helper function for formatting currency
  const formatCurrency = (amount: number) => 
    new Intl.NumberFormat('en-SA', { 
      style: 'currency', 
      currency: 'SAR', 
      minimumFractionDigits: 0, 
      maximumFractionDigits: 0 
    }).format(amount);

  // Effects
  useEffect(() => {
    const selectedModules = Object.values(coreModules).filter(Boolean);
    const selectedCount = selectedModules.length;
    
    const cost = coreModulePrices.slice(0, selectedCount).reduce((acc, price) => acc + price, 0);
    setCoreModulesCost(cost);

    // Discount Message Logic
    if (selectedCount > prevSelectedCount.current) {
      let messageText = '';
      const nextPrice = coreModulePrices[selectedCount];
      const originalPrice = coreModulePrices[0];
      
      if (selectedCount === 1) {
        messageText = language === 'ar' 
          ? `بداية رائعة! أضف الوحدة التالية مقابل <strong>${formatCurrency(nextPrice)}</strong> فقط.`
          : `Great start! Add the next module for just <strong>${formatCurrency(nextPrice)}</strong>.`;
      } else if (selectedCount < 4) {
        const discount = originalPrice - nextPrice;
        messageText = language === 'ar'
          ? `ممتاز! أضف أخرى مقابل <strong>${formatCurrency(nextPrice)}</strong> (خصم ${formatCurrency(discount)}!).`
          : `Nice! Add another for <strong>${formatCurrency(nextPrice)}</strong> (a ${formatCurrency(discount)} discount!).`;
      } else if (selectedCount === 4) {
        const totalSavings = (originalPrice * 4) - cost;
        messageText = language === 'ar'
          ? `🎉 الحزمة مكتملة! لقد وفرت إجمالي <strong>${formatCurrency(totalSavings)}</strong>!`
          : `🎉 Package complete! You've saved a total of <strong>${formatCurrency(totalSavings)}</strong>!`;
      }
      
      setMessage(messageText);

      if (messageTimeoutRef.current) clearTimeout(messageTimeoutRef.current);
      messageTimeoutRef.current = setTimeout(() => setMessage(''), 4000);
    }
    
    prevSelectedCount.current = selectedCount;
  }, [coreModules, language]);

  useEffect(() => {
    if (hrModuleSelected && employeeTier) {
      if (employeeTier === 'contact') {
        setHrModuleCost(0); // Contact us option doesn't have a fixed price
      } else {
        setHrModuleCost(parseInt(employeeTier, 10));
      }
    } else {
      setHrModuleCost(0);
      if (!hrModuleSelected) setEmployeeTier('');
    }
  }, [hrModuleSelected, employeeTier]);

  useEffect(() => {
    setTotalCost(coreModulesCost + hrModuleCost);
  }, [coreModulesCost, hrModuleCost]);

  // Event Handlers
  const handleCoreModuleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { id, checked } = event.target;
    setCoreModules(prev => ({ ...prev, [id]: checked }));
  };
  
  const handleEmployeeTierChange = (event: React.ChangeEvent<HTMLInputElement>) => 
    setEmployeeTier(event.target.value);

  const closeMessage = () => {
    if (messageTimeoutRef.current) clearTimeout(messageTimeoutRef.current);
    setMessage('');
  };

  return (
    <div className="min-h-screen font-sans" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <style>{`
        @keyframes fade-in-out {
          0% { opacity: 0; transform: translate(-50%, 20px); }
          10% { opacity: 1; transform: translate(-50%, 0); }
          90% { opacity: 1; transform: translate(-50%, 0); }
          100% { opacity: 0; transform: translate(-50%, 20px); }
        }
        .animate-fade-in-out {
          animation: fade-in-out 4s ease-in-out forwards;
        }
        .pricing-sidebar {
          max-height: calc(100vh - 8rem);
          overflow-y: auto;
        }
        @media (min-width: 1024px) {
          .pricing-sidebar {
            position: sticky;
            top: 6rem;
          }
        }
      `}</style>

      <MessageBox message={message} onClose={closeMessage} />
      
      {/* Hero Section with Teal Gradient */}
      <section className="relative bg-gradient-to-br from-primary to-primary/80 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block bg-white/20 text-white text-sm font-medium px-4 py-2 rounded-full mb-6">
              {language === 'ar' ? 'شريك أودو الفضي المعتمد' : 'CERTIFIED ODOO SILVER PARTNER'}
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {language === 'ar' ? 'أسعار تنفيذ أودو' : 'Odoo Implementation Pricing'}
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              {language === 'ar' 
                ? 'حلول أودو مخصصة مصممة خصيصاً لاحتياجات عملك، مما يبسط العمليات ويزيد من الكفاءة.'
                : 'Tailored Odoo solutions designed specifically for your business needs, streamlining operations and maximizing efficiency.'
              }
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="bg-gray-50 py-16 min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {language === 'ar' ? 'خدمات تسعير تنفيذ أودو' : 'Our Odoo Implementation Pricing Services'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {language === 'ar' 
                ? 'احصل على تقدير فوري لاحتياجات عملك. قد يختلف السعر النهائي بناءً على متطلبات التخصيص المحددة.'
                : 'Get an instant estimate for your business needs. The final price may vary based on specific customization requirements.'
              }
            </p>
          </div>

          {/* Pricing Calculator */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start pb-16">
            <div className="lg:col-span-2 space-y-8">
              <Section 
                title={language === 'ar' ? '1. وحدات الأعمال الأساسية' : '1. Core Business Modules'}
                description={language === 'ar' 
                  ? 'اختر الحزمة المثالية لك. الوحدة الأولى بـ 7,000 ريال، مع خصومات متدرجة للوحدات الإضافية بإجمالي 22,000 ريال للأربع وحدات.'
                  : 'Build your perfect package. The first module is SAR 7,000, with each additional module offered at a decreasing rate for a total of SAR 22,000 for all four.'
                }
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {coreModuleDetails.map(module => (
                    <Checkbox 
                      key={module.id} 
                      id={module.id} 
                      label={module.label} 
                      checked={coreModules[module.id as keyof typeof coreModules]} 
                      onChange={handleCoreModuleChange} 
                      icon={module.icon} 
                    />
                  ))}
                </div>
              </Section>

              <Section 
                title={language === 'ar' ? '2. وحدة الموارد البشرية' : '2. Human Resources (HR) Module'}
                description={language === 'ar' 
                  ? 'تسعير وحدة الموارد البشرية بناءً على عدد الموظفين في منظمتك.'
                  : 'Our HR module is priced based on the number of employees in your organization.'
                }
              >
                <Checkbox 
                  id="hr-module" 
                  label={language === 'ar' ? 'وحدة الموارد البشرية' : 'HR Module'} 
                  checked={hrModuleSelected} 
                  onChange={(e) => setHrModuleSelected(e.target.checked)}
                  icon={<img src={hrIcon} alt="HR Module" className="h-8 w-8" />}
                />
                {hrModuleSelected && (
                  <div className={`mt-6 ${language === 'ar' ? 'pr-6 border-r-2' : 'pl-6 border-l-2'} border-primary/20`}>
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">
                      {language === 'ar' ? 'يرجى اختيار حجم شركتك:' : 'Please select your company size:'}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {hrTiers.map(tier => (
                        <RadioButton 
                          key={tier.id} 
                          id={tier.id} 
                          name="employeeTier" 
                          label={tier.label} 
                          value={tier.value} 
                          checked={employeeTier === tier.value} 
                          onChange={handleEmployeeTierChange} 
                          price={tier.value === 'contact' 
                            ? (language === 'ar' ? 'اتصل بنا' : 'Contact Us')
                            : formatCurrency(tier.price)
                          } 
                        />
                      ))}
                    </div>
                  </div>
                )}
              </Section>
            </div>

            {/* Price Summary Sidebar */}
            <div className="pricing-sidebar">
              <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                <h3 className="text-2xl font-bold text-gray-900 border-b pb-4">
                  {language === 'ar' ? 'التقدير المبدئي' : 'Your Estimated Price'}
                </h3>
                <div className="space-y-4 my-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">
                      {language === 'ar' ? 'وحدات الأعمال الأساسية' : 'Core Business Modules'}
                    </span>
                    <span className="font-semibold text-lg text-gray-900">{formatCurrency(coreModulesCost)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">
                      {language === 'ar' ? 'وحدة الموارد البشرية' : 'HR Module'}
                    </span>
                    <span className="font-semibold text-lg text-gray-900">
                      {employeeTier === 'contact' && hrModuleSelected
                        ? (language === 'ar' ? 'اتصل بنا' : 'Contact Us')
                        : formatCurrency(hrModuleCost)
                      }
                    </span>
                  </div>
                </div>
                <div className="border-t pt-4 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-gray-900">
                      {language === 'ar' ? 'إجمالي التقدير' : 'Total Estimate'}
                    </span>
                    <span className="text-2xl font-extrabold text-primary">{formatCurrency(totalCost)}</span>
                  </div>
                </div>
                <Button asChild className="w-full mt-8">
                  <Link href="/contact">
                    {language === 'ar' ? 'اتصل بنا للحصول على عرض سعر مفصل' : 'Contact Us for a Detailed Quote'}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-primary to-primary/80 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {language === 'ar' 
                ? 'تبحث عن تبسيط عمليات عملك بنظام ERP قوي؟'
                : 'Looking to streamline your business operations with a robust ERP system?'
              }
            </h2>
            
            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-3xl mx-auto">
              {language === 'ar'
                ? 'اتصل بنا اليوم لمناقشة كيف يمكن لخدمات تنفيذ أودو لدينا أن تحول عملك. فريق الخبراء لدينا جاهز لإرشادك خلال العملية ومساعدتك في تحقيق أهداف عملك.'
                : 'Contact us today to discuss how our Odoo implementation services can transform your business. Our team of experts is ready to guide you through the process and help you achieve your business goals.'
              }
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button 
                asChild 
                className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-3 text-lg"
              >
                <Link href="/contact">
                  {language === 'ar' ? 'ابدأ الآن' : 'Get Started'}
                </Link>
              </Button>
              
              <Button 
                asChild 
                variant="outline" 
                className="border-white/80 bg-white/10 text-white hover:bg-white hover:text-primary font-semibold px-8 py-3 text-lg backdrop-blur-sm"
              >
                <Link href="/services">
                  {language === 'ar' ? 'استكشف الخدمات الأخرى' : 'Explore Other Services'}
                </Link>
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-white/90">
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-medium">
                  {language === 'ar' ? 'شريك أودو معتمد' : 'Certified Odoo Partner'}
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-medium">
                  {language === 'ar' ? '100+ عميل راضٍ' : '100+ Happy Clients'}
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-medium">
                  {language === 'ar' ? 'دعم محلي في السعودية' : 'Local Saudi Arabia Support'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";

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
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    },
    { 
      id: 'purchase', 
      label: language === 'ar' ? 'المشتريات' : 'Purchase', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z" />
        </svg>
      )
    },
    { 
      id: 'inventory', 
      label: language === 'ar' ? 'المخزون' : 'Inventory', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      )
    },
    { 
      id: 'accounting', 
      label: language === 'ar' ? 'المحاسبة' : 'Accounting', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      )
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
      label: language === 'ar' ? '31 - 50 موظف' : '31 - 50 Employees', 
      value: '18000', 
      price: 18000 
    },
    { 
      id: 'tier3', 
      label: language === 'ar' ? 'أكثر من 50 موظف' : 'More than 50 Employees', 
      value: '20000', 
      price: 20000 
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
      setHrModuleCost(parseInt(employeeTier, 10));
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
      `}</style>

      <MessageBox message={message} onClose={closeMessage} />
      
      {/* Hero Section with Teal Gradient */}
      <section className="relative bg-gradient-to-br from-primary to-primary/80 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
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
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6 text-white">
                {language === 'ar' ? 'تخصيص ERP حسب احتياجات عملك' : 'Tailoring ERP to Your Business Needs'}
              </h3>
              
              <p className="text-white/90 mb-8 leading-relaxed">
                {language === 'ar' 
                  ? 'يتضمن تخصيص أودو تعديل وتوسيع الميزات القياسية لنظام أودو ERP لتلبية متطلبات عملك الفريدة. فريق الخبراء لدينا ينشئ سير عمل وعمليات ووحدات مخصصة تلبي الاحتياجات المحددة لمجال صناعتك.'
                  : 'Odoo Customization involves modifying and extending the standard features of the Odoo ERP system to meet your business unique requirements. Our expert team creates custom workflows, processes, and modules that satisfy the specific needs of your industry domain.'
                }
              </p>
              
              <Button 
                asChild 
                className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-3 rounded-full"
              >
                <Link href="/contact">
                  {language === 'ar' ? 'طلب تخصيص' : 'Request Customization'}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="bg-gray-50 py-16">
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
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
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
                  label={language === 'ar' ? 'إضافة وحدة الموارد البشرية' : 'Add HR Module'} 
                  checked={hrModuleSelected} 
                  onChange={(e) => setHrModuleSelected(e.target.checked)}
                  icon={
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.122-1.28-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.122-1.28.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  }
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
                          price={formatCurrency(tier.price)} 
                        />
                      ))}
                    </div>
                  </div>
                )}
              </Section>
              
              <Section 
                title={language === 'ar' ? 'الوحدات المجانية' : 'Complimentary Modules'}
                description={language === 'ar' 
                  ? 'هذه الوحدات الأساسية مشمولة مع كل تنفيذ بدون تكلفة إضافية.'
                  : 'These essential modules are included with every implementation at no additional cost.'
                }
              >
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center p-3 bg-green-100 text-green-800 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                    <span className="font-medium">{language === 'ar' ? 'المناقشات' : 'Discuss'}</span>
                  </div>
                  <div className="flex items-center p-3 bg-blue-100 text-blue-800 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span className="font-medium">{language === 'ar' ? 'المستندات' : 'Documents'}</span>
                  </div>
                </div>
              </Section>
            </div>

            {/* Price Summary Sidebar */}
            <div className="lg:sticky lg:top-8">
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
                    <span className="font-semibold text-lg text-gray-900">{formatCurrency(hrModuleCost)}</span>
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
    </div>
  );
}
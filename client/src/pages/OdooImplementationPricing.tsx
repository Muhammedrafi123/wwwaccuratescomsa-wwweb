import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import QuoteRequestModal from "@/components/forms/QuoteRequestModal";
import GeolocationGuard from "@/components/shared/GeolocationGuard";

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
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [totalCost, setTotalCost] = useState(0);
  const [message, setMessage] = useState('');
  const messageTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Helper functions
  const getEmployeeTierLabel = (tier: string) => {
    const tierLabels = {
      'up-to-30': language === 'ar' ? 'حتى 30 موظف' : 'Up to 30 employees',
      '31-100': language === 'ar' ? '31-100 موظف' : '31-100 employees', 
      '101-200': language === 'ar' ? '101-200 موظف' : '101-200 employees',
      '200+': language === 'ar' ? 'أكثر من 200 موظف' : '200+ employees'
    };
    return tierLabels[tier as keyof typeof tierLabels] || tier;
  };

  // Get selected modules for the quote request modal
  const getSelectedModules = () => {
    const selected = [];
    
    // Add selected core modules
    if (coreModules.sales) selected.push(language === 'ar' ? 'المبيعات' : 'Sales');
    if (coreModules.purchase) selected.push(language === 'ar' ? 'المشتريات' : 'Purchase');
    if (coreModules.inventory) selected.push(language === 'ar' ? 'المخزون' : 'Inventory');
    if (coreModules.accounting) selected.push(language === 'ar' ? 'المحاسبة' : 'Accounting');
    
    // Add HR module if selected
    if (hrModuleSelected) {
      const hrLabel = language === 'ar' ? 'الموارد البشرية' : 'Human Resources';
      const tierLabel = employeeTier ? ` (${getEmployeeTierLabel(employeeTier)})` : '';
      selected.push(hrLabel + tierLabel);
    }
    
    return selected;
  };

  // Data and Constants
  const coreModulePrices = [7000, 6000, 5000, 5000];
  const coreModuleDetails = [
    { 
      id: 'sales', 
      label: language === 'ar' ? 'المبيعات' : 'Sales', 
      icon: <img src={salesIcon} alt="Sales" title="" className="h-8 w-8" />
    },
    { 
      id: 'purchase', 
      label: language === 'ar' ? 'المشتريات' : 'Purchase', 
      icon: <img src={accountingIcon} alt="Purchase" title="" className="h-8 w-8" />
    },
    { 
      id: 'inventory', 
      label: language === 'ar' ? 'المخزون' : 'Inventory', 
      icon: <img src={inventoryIcon} alt="Inventory" title="" className="h-8 w-8" />
    },
    { 
      id: 'accounting', 
      label: language === 'ar' ? 'المحاسبة' : 'Accounting', 
      icon: <img src={purchaseIcon} alt="Accounting" title="" className="h-8 w-8" />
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
    <GeolocationGuard allowedCountries={['SA']}>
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
                : 'Odoo solutions designed specifically for your business needs, streamlining operations and maximizing efficiency.'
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
                  ? 'اختر الحزمة المثالية لك. الوحدة الأولى بـ 7,000 ريال، مع خصومات متدرجة للوحدات الإضافية بإجمالي 23,000 ريال للأربع وحدات.'
                  : 'Build your perfect package. The first module is SAR 7,000, with each additional module offered at a decreasing rate for a total of SAR 23,000 for all four.'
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
                  icon={<img src={hrIcon} alt="HR Module" title="" className="h-8 w-8" />}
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
                <Button 
                  onClick={() => setShowQuoteModal(true)}
                  className="w-full mt-8"
                >
                  {language === 'ar' ? 'اتصل بنا للحصول على عرض سعر مفصل' : 'Contact Us for a Detailed Quote'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services Info */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {language === 'ar' 
                ? 'هل تحتاج لوحدات إضافية أو تخصيصات؟'
                : 'Need Additional Modules or Customizations?'
              }
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              {language === 'ar' 
                ? 'نحن نفهم أن كل عمل له احتياجات فريدة. إليك كيف يمكننا مساعدتك في توسيع تنفيذ أودو الخاص بك'
                : 'We understand every business has unique needs. Here\'s how we can help expand your Odoo implementation'
              }
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* Additional Modules */}
            <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-primary">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {language === 'ar' ? 'وحدات إضافية' : 'Additional Modules'}
              </h3>
              <p className="text-gray-600 mb-4">
                {language === 'ar' 
                  ? 'تكامل وحدات أودو الإضافية مثل التجارة الإلكترونية، نقاط البيع، إدارة الأحداث، والمزيد'
                  : 'Integrate additional Odoo modules like eCommerce, Point of Sale, Events Management, and more'
                }
              </p>
              <div className="text-sm text-gray-500">
                {language === 'ar' ? 'السعر: حسب المتطلبات' : 'Pricing: Based on requirements'}
              </div>
            </div>

            {/* Custom Development */}
            <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-secondary">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {language === 'ar' ? 'التطوير المخصص' : 'Custom Development'}
              </h3>
              <p className="text-gray-600 mb-4">
                {language === 'ar' 
                  ? 'تطوير ميزات مخصصة، تقارير متقدمة، وتكاملات خاصة لتلبية احتياجات عملك الفريدة'
                  : 'Develop custom features, advanced reports, and special integrations to meet your unique business needs'
                }
              </p>
              <div className="text-sm text-gray-500">
                {language === 'ar' ? 'السعر: 200-500 ريال/ساعة' : 'Pricing: SAR 200-500/hour'}
              </div>
            </div>

            {/* Third-party Integrations */}
            <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-primary">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {language === 'ar' ? 'التكاملات الخارجية' : 'Third-party Integrations'}
              </h3>
              <p className="text-gray-600 mb-4">
                {language === 'ar' 
                  ? 'ربط أودو مع الأنظمة الموجودة، منصات الدفع، البنوك، وخدمات الطرف الثالث'
                  : 'Connect Odoo with existing systems, payment gateways, banks, and third-party services'
                }
              </p>
              <div className="text-sm text-gray-500">
                {language === 'ar' ? 'السعر: 5,000-25,000 ريال' : 'Pricing: SAR 5,000-25,000'}
              </div>
            </div>

            {/* Enterprise Features */}
            <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-secondary">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {language === 'ar' ? 'الميزات المؤسسية' : 'Enterprise Features'}
              </h3>
              <p className="text-gray-600 mb-4">
                {language === 'ar' 
                  ? 'حلول متقدمة للشركات الكبيرة: تعدد الشركات، إدارة الفروع، والتقارير المتقدمة'
                  : 'Advanced solutions for large enterprises: multi-company, branch management, and advanced reporting'
                }
              </p>
              <div className="text-sm text-gray-500">
                {language === 'ar' ? 'السعر: استشارة مجانية' : 'Pricing: Free consultation'}
              </div>
            </div>

            {/* Training & Support */}
            <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-primary">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {language === 'ar' ? 'التدريب والدعم' : 'Training & Support'}
              </h3>
              <p className="text-gray-600 mb-4">
                {language === 'ar' 
                  ? 'تدريب شامل لفريقك، دعم مستمر، وصيانة دورية لضمان الأداء الأمثل'
                  : 'Comprehensive team training, ongoing support, and regular maintenance for optimal performance'
                }
              </p>
              <div className="text-sm text-gray-500">
                {language === 'ar' ? 'السعر: 2,000-8,000 ريال/شهر' : 'Pricing: SAR 2,000-8,000/month'}
              </div>
            </div>

            {/* Migration Services */}
            <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-secondary">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {language === 'ar' ? 'خدمات الترحيل' : 'Migration Services'}
              </h3>
              <p className="text-gray-600 mb-4">
                {language === 'ar' 
                  ? 'ترحيل آمن من الأنظمة القديمة إلى أودو مع ضمان سلامة البيانات والاستمرارية'
                  : 'Safe migration from legacy systems to Odoo with guaranteed data integrity and continuity'
                }
              </p>
              <div className="text-sm text-gray-500">
                {language === 'ar' ? 'السعر: 10,000-50,000 ريال' : 'Pricing: SAR 10,000-50,000'}
              </div>
            </div>
          </div>

          {/* Process Steps */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
              {language === 'ar' 
                ? 'كيف نعمل معك لتوسيع تنفيذ أودو'
                : 'How We Work With You to Expand Your Odoo Implementation'
              }
            </h3>
            
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">1</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  {language === 'ar' ? 'تحليل الاحتياجات' : 'Needs Analysis'}
                </h4>
                <p className="text-sm text-gray-600">
                  {language === 'ar' 
                    ? 'نحلل احتياجاتك الحالية والمستقبلية'
                    : 'We analyze your current and future needs'
                  }
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">2</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  {language === 'ar' ? 'اقتراح الحلول' : 'Solution Proposal'}
                </h4>
                <p className="text-sm text-gray-600">
                  {language === 'ar' 
                    ? 'نقترح أفضل الحلول مع التكاليف المفصلة'
                    : 'We propose the best solutions with detailed costs'
                  }
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">3</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  {language === 'ar' ? 'التطوير والتنفيذ' : 'Development & Implementation'}
                </h4>
                <p className="text-sm text-gray-600">
                  {language === 'ar' 
                    ? 'نطور وننفذ الحلول بأعلى جودة'
                    : 'We develop and implement solutions with highest quality'
                  }
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">4</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  {language === 'ar' ? 'الدعم المستمر' : 'Ongoing Support'}
                </h4>
                <p className="text-sm text-gray-600">
                  {language === 'ar' 
                    ? 'نقدم دعماً مستمراً وتحديثات منتظمة'
                    : 'We provide ongoing support and regular updates'
                  }
                </p>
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
                ? 'مستعد لبدء مشروع أودو الخاص بك؟'
                : 'Ready to Start Your Odoo Project?'
              }
            </h2>
            
            <p className="text-xl text-white/90 mb-8">
              {language === 'ar' 
                ? 'احصل على استشارة مجانية وعرض أسعار مفصل لاحتياجاتك الخاصة'
                : 'Get a free consultation and detailed quote for your specific needs'
              }
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button 
                onClick={() => setShowQuoteModal(true)}
                className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-3 text-lg"
              >
                {language === 'ar' ? 'احصل على استشارة مجانية' : 'Get Free Consultation'}
              </Button>
              
              <Button 
                asChild 
                variant="outline" 
                className="border-white/80 bg-white/10 text-white hover:bg-white hover:text-primary font-semibold px-8 py-3 text-lg backdrop-blur-sm"
              >
                <Link href="/services">
                  {language === 'ar' ? 'استكشف جميع خدماتنا' : 'Explore All Our Services'}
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
                  {language === 'ar' ? 'شريك أودو فضي معتمد' : 'Certified Odoo Silver Partner'}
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

      {/* Quote Request Modal */}
      <QuoteRequestModal
        isOpen={showQuoteModal}
        onClose={() => setShowQuoteModal(false)}
        selectedModules={getSelectedModules()}
        estimatedPrice={totalCost}
      />
      </div>
    </GeolocationGuard>
  );
}
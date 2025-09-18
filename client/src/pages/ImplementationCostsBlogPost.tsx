import { useState, useEffect } from "react";
import { SEO } from "@/components/shared/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  Link 
} from "wouter";
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Share2, 
  Mail, 
  Linkedin, 
  Twitter,
  ChevronRight,
  User,
  Copy,
  X,
  ArrowRight,
  Check,
  DollarSign,
  Calculator
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Slider } from "@/components/ui/slider";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import implementationCostsBannerImg from "@assets/Comprehensive Breakdown of Odoo ERP Implementation Costs (1)_1751450850894.png";
import costFactorsImg from "@assets/Odoo Implementation Cost Factors_1753818084329.png";
import costComparisonImg from "@assets/Odoo Implementation Cost Comparison_1753818689762.png";

// Interactive Cost Calculator Component
const InteractiveCostCalculator = ({ language }: { language: string }) => {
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

  // Data and Constants - Using the exact pricing structure from the pricing page
  const coreModulePrices = [7000, 6000, 5000, 5000];
  const coreModuleDetails = [
    { 
      id: 'sales', 
      label: language === 'ar' ? 'المبيعات' : 'Sales'
    },
    { 
      id: 'purchase', 
      label: language === 'ar' ? 'المشتريات' : 'Purchase'
    },
    { 
      id: 'inventory', 
      label: language === 'ar' ? 'المخزون' : 'Inventory'
    },
    { 
      id: 'accounting', 
      label: language === 'ar' ? 'المحاسبة' : 'Accounting'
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

  // Helper function for formatting currency
  const formatCurrency = (amount: number) => 
    new Intl.NumberFormat('en-SA', { 
      style: 'currency', 
      currency: 'SAR', 
      minimumFractionDigits: 0, 
      maximumFractionDigits: 0 
    }).format(amount);

  // Calculate costs using the exact logic from pricing page
  useEffect(() => {
    const selectedModules = Object.values(coreModules).filter(Boolean);
    const selectedCount = selectedModules.length;
    const cost = coreModulePrices.slice(0, selectedCount).reduce((acc, price) => acc + price, 0);
    setCoreModulesCost(cost);
  }, [coreModules]);

  useEffect(() => {
    if (hrModuleSelected && employeeTier) {
      if (employeeTier === 'contact') {
        setHrModuleCost(0);
      } else {
        setHrModuleCost(parseInt(employeeTier, 10));
      }
    } else {
      setHrModuleCost(0);
      if (!hrModuleSelected) setEmployeeTier('');
    }
  }, [hrModuleSelected, employeeTier]);

  const totalCost = coreModulesCost + hrModuleCost;
  const selectedModulesCount = Object.values(coreModules).filter(Boolean).length;

  // Event Handlers
  const handleCoreModuleChange = (moduleId: string) => {
    setCoreModules(prev => ({ ...prev, [moduleId]: !prev[moduleId as keyof typeof prev] }));
  };

  const handleEmployeeTierChange = (value: string) => {
    setEmployeeTier(value);
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-xl border border-blue-200 shadow-lg">
      <div className={`flex items-center mb-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
        <Calculator className={`h-6 w-6 text-blue-600 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
        <h3 className={`text-xl font-black text-blue-900 ${language === 'ar' ? 'text-right' : ''}`}>
          {language === 'ar' ? 'حاسبة تكلفة أودو المخصصة' : 'Custom Odoo Cost Calculator'}
        </h3>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          {/* Core Business Modules */}
          <div>
            <label className={`block text-lg font-bold text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' ? 'وحدات الأعمال الأساسية' : 'Core Business Modules'}
            </label>
            <div className="space-y-3">
              {coreModuleDetails.map((module, index) => {
                const price = coreModulePrices[selectedModulesCount] || coreModulePrices[coreModulePrices.length - 1];
                const isSelected = coreModules[module.id as keyof typeof coreModules];
                return (
                  <label key={module.id} className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
                    isSelected ? 'bg-primary/10 border-primary' : 'bg-white border-gray-200 hover:border-primary/50'
                  } ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleCoreModuleChange(module.id)}
                      className={`h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary ${language === 'ar' ? 'ml-3' : 'mr-3'}`}
                    />
                    <div className={`flex-1 ${language === 'ar' ? 'text-right' : ''}`}>
                      <span className="text-sm font-medium text-gray-800">{module.label}</span>
                      <span className={`block text-xs text-gray-500 ${language === 'ar' ? 'text-right' : ''}`}>
                        {!isSelected && selectedModulesCount < 4 ? formatCurrency(price) : ''}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>
            {selectedModulesCount > 0 && (
              <p className={`text-xs text-green-600 mt-2 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? `تم اختيار ${selectedModulesCount} وحدة - إجمالي: ${formatCurrency(coreModulesCost)}`
                  : `${selectedModulesCount} modules selected - Total: ${formatCurrency(coreModulesCost)}`
                }
              </p>
            )}
          </div>

          {/* HR Module */}
          <div>
            <label className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
              hrModuleSelected ? 'bg-primary/10 border-primary' : 'bg-white border-gray-200 hover:border-primary/50'
            } ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <input
                type="checkbox"
                checked={hrModuleSelected}
                onChange={(e) => setHrModuleSelected(e.target.checked)}
                className={`h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary ${language === 'ar' ? 'ml-3' : 'mr-3'}`}
              />
              <div className={`flex-1 ${language === 'ar' ? 'text-right' : ''}`}>
                <span className="text-lg font-bold text-gray-700">
                  {language === 'ar' ? 'وحدة الموارد البشرية' : 'Human Resources Module'}
                </span>
              </div>
            </label>
            
            {hrModuleSelected && (
              <div className="mt-3">
                <label className={`block text-sm font-bold text-gray-700 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'عدد الموظفين' : 'Number of Employees'}
                </label>
                <Select value={employeeTier} onValueChange={handleEmployeeTierChange}>
                  <SelectTrigger>
                    <SelectValue placeholder={language === 'ar' ? 'اختر عدد الموظفين' : 'Select employee count'} />
                  </SelectTrigger>
                  <SelectContent>
                    {hrTiers.map((tier) => (
                      <SelectItem key={tier.id} value={tier.value}>
                        {tier.label} {tier.value !== 'contact' ? `- ${formatCurrency(tier.price)}` : ''}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h4 className={`text-lg font-black text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
            {language === 'ar' ? 'تقدير التكلفة' : 'Cost Estimate'}
          </h4>
          <div className="space-y-3">
            <div className={`flex justify-between ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <span className="text-gray-600">
                {language === 'ar' ? 'وحدات الأعمال الأساسية:' : 'Core Business Modules:'}
              </span>
              <span className="font-bold">{formatCurrency(coreModulesCost)}</span>
            </div>
            {hrModuleSelected && hrModuleCost > 0 && (
              <div className={`flex justify-between ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <span className="text-gray-600">
                  {language === 'ar' ? 'وحدة الموارد البشرية:' : 'HR Module:'}
                </span>
                <span className="font-bold">{formatCurrency(hrModuleCost)}</span>
              </div>
            )}
            <hr className="border-gray-300" />
            <div className={`flex justify-between text-lg ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <span className="font-black text-blue-900">
                {language === 'ar' ? 'إجمالي التكلفة:' : 'Total Implementation:'}
              </span>
              <span className="font-black text-blue-900">
                {totalCost > 0 ? formatCurrency(totalCost) : formatCurrency(0)}
              </span>
            </div>
            {employeeTier === 'contact' && hrModuleSelected && (
              <div className={`text-sm text-primary font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' ? '+ اتصل بنا للحصول على سعر الموارد البشرية' : '+ Contact us for HR pricing'}
              </div>
            )}
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className={`text-xs text-blue-700 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'ar' 
                ? '* هذه أسعار التطبيق فقط. التراخيص السنوية والدعم منفصلان. اتصل بنا للحصول على عرض أسعار شامل.'
                : '* These are implementation prices only. Annual licensing and support are separate. Contact us for a comprehensive quote.'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function ImplementationCostsBlogPost() {
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { language } = useLanguage();
  
  const currentUrl = typeof window !== 'undefined' ? `https://accurates.com.sa${window.location.pathname}` : 'https://accurates.com.sa/blog/odoo-implementation-costs-guide';
  const blogTitle = language === 'ar' 
    ? "تكاليف تنفيذ أودو ERP (2025) - التسعير في KSA"
    : "Odoo ERP Implementation Costs (2025) – Pricing in KSA";
  
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy link:', error);
      // Fallback: try to select text if clipboard fails
      try {
        const textArea = document.createElement('textarea');
        textArea.value = currentUrl;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (fallbackError) {
        console.error('Fallback copy also failed:', fallbackError);
        // Show user-friendly message
        alert('Unable to copy link. Please copy manually from the address bar.');
      }
    }
  };
  
  const shareViaEmail = () => {
    window.location.href = `mailto:?subject=${encodeURIComponent(blogTitle)}&body=${encodeURIComponent(`Check out this article: ${currentUrl}`)}`;
  };
  
  const shareViaTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(blogTitle)}`, '_blank');
  };
  
  const shareViaLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`, '_blank');
  };
  
  const shareViaWhatsApp = () => {
    window.open(`https://wa.me/966536263303?text=${encodeURIComponent(`${blogTitle}: ${currentUrl}`)}`, '_blank');
  };
  
  return (
    <>
      <SEO
        title={blogTitle}
        description={language === 'ar'
          ? "تكاليف تنفيذ أودو ERP في السعودية (KSA) لعام 2025: من 42,000 إلى 123,000 ريال للشركات الصغيرة. دليل التسعير وتكاليف التملك وزكاتا والتدريب العربي مع حاسبة تكلفة."
          : "Odoo ERP implementation costs in Saudi Arabia (KSA) for 2025: SAR 42,000–123,000 for small teams. Full pricing/TCO guide, ZATCA, Arabic training, and cost calculator."
        }
        keywords={language === 'ar'
          ? [
              "تكلفة تطبيق أودو",
              "تكلفة أودو لكل مستخدم",
              "تسعير تخطيط موارد المؤسسات",
              "تكاليف ترخيص أودو",
              "خطة تطبيق أودو",
              "نفقات تطبيق أودو",
              "عائد الاستثمار لتطبيق أودو",
              "عوامل تكلفة أودو",
              "ميزانية تطبيق تخطيط موارد المؤسسات",
              "تطبيق أودو المملكة العربية السعودية"
            ]
          : [
              "Odoo implementation cost", 
              "Odoo cost per user", 
              "ERP pricing", 
              "Odoo licensing costs", 
              "Odoo implementation plan", 
              "Odoo implementation expenses", 
              "Odoo implementation ROI", 
              "Odoo cost factors", 
              "ERP implementation budget",
              "Odoo implementation Saudi Arabia"
            ]
        }
        ogType="article"
      />
      
      {/* Enhanced Schema Markup */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": language === 'ar' ? "تكاليف تنفيذ أودو ERP: دليل 2025 للمملكة العربية السعودية (KSA)" : "Odoo ERP Implementation Costs (2025) – Pricing in KSA",
          "description": language === 'ar' 
            ? "تكاليف تنفيذ أودو ERP في السعودية (KSA) لعام 2025: من 42,000 إلى 123,000 ريال للشركات الصغيرة. دليل التسعير وتكاليف التملك وزكاتا والتدريب العربي مع حاسبة تكلفة."
            : "Odoo ERP implementation costs in Saudi Arabia (KSA) for 2025: SAR 42,000–123,000 for small teams. Full pricing/TCO guide, ZATCA, Arabic training, and cost calculator.",
          "author": {
            "@type": "Person",
            "name": "محمد روشان",
            "jobTitle": language === 'ar' ? "مستشار أودو الوظيفي" : "Odoo Functional Consultant",
            "worksFor": {
              "@type": "Organization",
              "name": "Accurate Management System",
              "url": "https://accurates.com.sa"
            }
          },
          "publisher": {
            "@type": "Organization",
            "name": "Accurate Management System",
            "logo": {
              "@type": "ImageObject",
              "url": "https://accurates.com.sa/logo.png"
            }
          },
          "datePublished": "2025-01-29",
          "dateModified": "2025-08-25",
          "image": {
            "@type": "ImageObject", 
            "url": "https://accurates.com.sa/attached_assets/Comprehensive Breakdown of Odoo ERP Implementation Costs (1)_1751450850894.png"
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": currentUrl
          }
        })
      }} />
      
      {/* FAQ Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": language === 'ar' ? "كم تكلف تنفيذ أودو ERP في KSA؟" : "How much does Odoo ERP implementation cost in KSA?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": language === 'ar' 
                  ? "تاليف تنفيذ أودو ERP في السعودية تتراوح من 42,000-123,000 ريال للفرق الصغيرة و123,000-387,000 ريال للشركات المتوسطة، بما يشمل التراخيص والتنفيذ وزكاتا والتدريب العربي."
                  : "Odoo ERP implementation costs in KSA range from SAR 42,000-123,000 for small teams and SAR 123,000-387,000 for mid-market, including licenses, implementation, ZATCA, and Arabic training."
              }
            },
            {
              "@type": "Question", 
              "name": language === 'ar' ? "ما الذي يؤثر على تكاليف أودو ERP (المستخدمين، الوحدات، الاستضافة، التكامل)؟" : "What drives Odoo ERP costs (users, modules, hosting, integrations)?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": language === 'ar'
                  ? "تأثر تكاليف أودو ERP بعدد المستخدمين، والوحدات المطلوبة، وخيار الاستضافة (Online/ذاتي)، والتكامل مع الأنظمة الموجودة، ومستوى التخصيص في KSA."
                  : "Odoo ERP costs in KSA are driven by user count, required modules, hosting choice (Online/self-host), existing system integrations, and customization level."
              }
            },
            {
              "@type": "Question",
              "name": language === 'ar' ? "Odoo Online مقابل Odoo.sh مقابل الاستضافة الذاتية - اختلافات التكلفة في المملكة العربية السعودية؟" : "Odoo Online vs Odoo.sh vs self-host — cost differences in Saudi Arabia?",
              "acceptedAnswer": {
                "@type": "Answer", 
                "text": language === 'ar'
                  ? "Odoo Online: 45-75 ريال/مستخدم/شهر، Odoo.sh: 60-90 ريال/مستخدم/شهر مع مرونة أكبر، الاستضافة الذاتية: ترخيص + خادم + صيانة في KSA."
                  : "Odoo Online: SAR 45-75/user/month, Odoo.sh: SAR 60-90/user/month with more flexibility, self-host: licenses + server + maintenance costs in KSA."
              }
            },
            {
              "@type": "Question",
              "name": language === 'ar' ? "التكاليف الخفية في KSA: نقل البيانات، زكاتا الفوترة الإلكترونية، التدريب، الرعاية الفائقة؟" : "Hidden costs in KSA: data migration, ZATCA e-invoicing, training, hypercare?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": language === 'ar'
                  ? "التكاليف الإضافية في KSA: نقل البيانات (15,000-45,000 ريال)، تنفيذ زكاتا (8,000-25,000 ريال)، التدريب بالعربية (12,000-30,000 ريال)، ودعم 90 يوم (10,000-20,000 ريال)."
                  : "Hidden costs in KSA: data migration (SAR 15,000-45,000), ZATCA implementation (SAR 8,000-25,000), Arabic training (SAR 12,000-30,000), and 90-day hypercare (SAR 10,000-20,000)."
              }
            },
            {
              "@type": "Question",
              "name": language === 'ar' ? "كم تستغرق عملية تنفيذ أودو في المملكة العربية السعودية؟" : "How long does an Odoo implementation take in Saudi Arabia?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": language === 'ar'
                  ? "تنفيذ أودو في KSA يستغرق عادة 3-6 شهور للشركات الصغيرة، و6-12 شهر للمتوسطة، بما يشمل زكاتا والتدريب بالعربية والدعم لـ90 يوم."
                  : "Odoo implementation in KSA typically takes 3-6 months for small businesses and 6-12 months for mid-market, including ZATCA setup, Arabic training, and 90-day hypercare support."
              }
            }
          ]
        })
      }} />
      
      {/* HowTo Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          "name": language === 'ar' ? "كيفية تخطيط ميزانية تطبيق أودو" : "How to Budget for Odoo Implementation",
          "description": language === 'ar' 
            ? "دليل خطوة بخطوة لتخطيط ميزانية تطبيق أودو بفعالية"
            : "Step-by-step guide to effectively budget for Odoo implementation",
          "step": [
            {
              "@type": "HowToStep",
              "name": language === 'ar' ? "تحديد متطلبات الأعمال" : "Identify Business Requirements",
              "text": language === 'ar' 
                ? "حدد احتياجات شركتك من الوحدات والمستخدمين والتخصيصات"
                : "Determine your business needs for modules, users, and customizations"
            },
            {
              "@type": "HowToStep", 
              "name": language === 'ar' ? "تقدير تكاليف الترخيص" : "Calculate Licensing Costs",
              "text": language === 'ar'
                ? "احسب تكاليف الترخيص بناءً على عدد المستخدمين والتطبيقات المطلوبة"
                : "Calculate licensing costs based on number of users and required applications"
            },
            {
              "@type": "HowToStep",
              "name": language === 'ar' ? "تخطيط تكاليف التطبيق" : "Plan Implementation Costs", 
              "text": language === 'ar'
                ? "ضع ميزانية لخدمات التطبيق والتخصيص وترحيل البيانات والتدريب"
                : "Budget for implementation services, customization, data migration, and training"
            },
            {
              "@type": "HowToStep",
              "name": language === 'ar' ? "النظر في التكاليف المستمرة" : "Consider Ongoing Costs",
              "text": language === 'ar' 
                ? "خطط للدعم السنوي والصيانة والتحديثات"
                : "Plan for annual support, maintenance, and updates"
            }
          ]
        })
      }} />
      <main className="pb-8">
        {/* Hero Section */}
        {/* Banner */}
        <section className="relative">
          <div className="w-full h-auto">
            <img 
              src={implementationCostsBannerImg} 
              alt="Odoo ERP implementation costs in KSA - 2025 pricing guide"
              title=""
              className="w-full h-auto object-contain"
            />
          </div>
          <div className="container mx-auto px-4 absolute top-0 left-0 right-0 pt-4 z-10">
            <div className="max-w-6xl mx-auto">
              <Link href="/blog">
                <Button variant="secondary" className={`mb-4 rounded-full ${language === 'ar' ? 'flex-row-reverse' : ''}`} size="sm">
                  <ArrowLeft className={`h-4 w-4 ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} /> 
                  {language === 'ar' ? 'العودة إلى المدونة' : 'Back to Blog'}
                </Button>
              </Link>
            </div>
          </div>
        </section>
        
        {/* Blog Header */}
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className={`flex flex-wrap items-center gap-3 mb-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <span className="inline-block bg-primary/10 text-primary text-sm px-3 py-1 rounded-full font-black">
                  {language === 'ar' ? 'تطبيق تخطيط موارد المؤسسات' : 'ERP Implementation'}
                </span>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Calendar className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '15 يناير 2024' : 'January 15, 2024'}</span>
                </div>
                <div className={`flex items-center text-gray-500 text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Clock className={`h-4 w-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  <span>{language === 'ar' ? '8 دقائق قراءة' : '8 min read'}</span>
                </div>
                <div className={`flex items-center ${language === 'ar' ? 'mr-auto' : 'ml-auto'}`}>
                  <Popover open={shareOpen} onOpenChange={setShareOpen}>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className={`rounded-full ${language === 'ar' ? 'flex-row-reverse' : ''}`} size="sm">
                        <Share2 className={`h-4 w-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} /> 
                        {language === 'ar' ? 'مشاركة' : 'Share'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-2" side="bottom" align="end">
                      <div className="grid gap-2">
                        <div className="flex items-center justify-between p-2">
                          <h4 className="font-semibold text-sm">
                            {language === 'ar' ? 'مشاركة هذا المقال' : 'Share this article'}
                          </h4>
                          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setShareOpen(false)}>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex gap-2 p-2">
                          <Button onClick={shareViaTwitter} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-[#1DA1F2] hover:bg-[#1DA1F2]/90 text-white">
                            <Twitter className="h-4 w-4" />
                          </Button>
                          <Button onClick={shareViaLinkedIn} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-[#0A66C2] hover:bg-[#0A66C2]/90 text-white">
                            <Linkedin className="h-4 w-4" />
                          </Button>
                          <Button onClick={shareViaEmail} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-gray-700 hover:bg-gray-700/90 text-white">
                            <Mail className="h-4 w-4" />
                          </Button>
                          <Button onClick={shareViaWhatsApp} variant="outline" size="icon" className="h-8 w-8 rounded-full bg-[#25D366] hover:bg-[#25D366]/90 text-white">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M17.6 6.31999C16.8669 5.58141 15.9943 4.99596 15.033 4.60351C14.0716 4.21106 13.0406 4.02053 12 4.03999C10.6089 4.03999 9.24248 4.38559 8.03279 5.04064C6.82311 5.69568 5.8086 6.63781 5.09912 7.77919C4.38965 8.92058 4.00843 10.2184 3.99232 11.5479C3.97621 12.8774 4.32582 14.1848 5.00001 15.34L4.00001 19.96L8.64001 19C9.73923 19.6408 10.9745 20.0133 12.24 20.0C14.0743 20.0289 15.8492 19.3418 17.2 18.08C18.5508 16.8181 19.3878 15.0768 19.5621 13.2243C19.7364 11.3718 19.2355 9.52079 18.1568 8.00192C17.0781 6.48304 15.4925 5.40958 13.7 5.00999" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </Button>
                        </div>
                        <div className="flex items-center rounded-md border p-2">
                          <input
                            className="w-full flex-1 bg-transparent text-sm outline-none"
                            type="text"
                            value={currentUrl}
                            readOnly
                          />
                          <Button onClick={handleCopyLink} variant="ghost" size="icon" className="h-6 w-6">
                            {copied ? <span className="text-xs text-green-600">{language === 'ar' ? 'تم النسخ!' : 'Copied!'}</span> : <Copy className="h-3 w-3" />}
                          </Button>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              
              <h1 className={`text-4xl lg:text-5xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? "تكاليف تنفيذ أودو ERP: دليل 2025 للمملكة العربية السعودية (KSA)"
                  : "Odoo ERP Implementation Costs: 2025 Guide for Saudi Arabia (KSA)"
                }
              </h1>
              
              <p className={`text-xl text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? "تكلفة تطبيق أودو تخطيط موارد المؤسسات تتراوح من 42,000-123,000 ريال سعودي للشركات الصغيرة و 123,000-387,000 ريال للمتوسطة. فهم العوامل التي تؤثر على تكاليف تطبيق نظام أودو لتخطيط موارد المؤسسات وكيفية وضع الميزانية بفعالية لمشروع التحول الرقمي الخاص بك."
                  : "Odoo implementation costs range from SAR 42,000-123,000 for small businesses and SAR 123,000-387,000 for mid-market projects. Understanding the factors that influence Odoo ERP implementation costs and how to budget effectively for your digital transformation project."
                }
              </p>
              
              {/* Author Info */}
              <div className={`flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-gray-500" />
                </div>
                <div>
                  <h3 className="font-black text-lg">محمد روشان</h3>
                  <p className="text-gray-600 text-sm mb-1">
                    {language === 'ar' 
                      ? "مستشار أودو الوظيفي | أنظمة الإدارة الدقيقة"
                      : "Odoo Functional Consultant | Accurate Management Systems"
                    }
                  </p>
                  <div className="flex items-center gap-3">
                    <a href="https://www.linkedin.com/in/mohammed-roshan-056b2bb4/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a href="mailto:info@accurates.com.sa" className="text-gray-600 hover:text-primary">
                      <Mail className="w-4 h-4" />
                    </a>
                    <a href="https://wa.me/966536326303" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.6 6.31999C16.8669 5.58141 15.9943 4.99596 15.033 4.60351C14.0716 4.21106 13.0406 4.02053 12 4.03999C10.6089 4.03999 9.24248 4.38559 8.03279 5.04064C6.82311 5.69568 5.8086 6.63781 5.09912 7.77919C4.38965 8.92058 4.00843 10.2184 3.99232 11.5479C3.97621 12.8774 4.32582 14.1848 5.00001 15.34L4.00001 19.96L8.64001 19C9.73923 19.6408 10.9745 20.0133 12.24 20.0C14.0743 20.0289 15.8492 19.3418 17.2 18.08C18.5508 16.8181 19.3878 15.0768 19.5621 13.2243C19.7364 11.3718 19.2355 9.52079 18.1568 8.00192C17.0781 6.48304 15.4925 5.40958 13.7 5.00999" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M14.5 14.05C14.17 14.15 13.79 14.22 13.36 14.27C12.93 14.32 12.5 14.34 12.06 14.34C11.3827 14.332 10.7092 14.2496 10.06 14.09C9.40243 13.9561 8.75759 13.7576 8.14001 13.5C7.59252 13.2677 7.0765 12.9621 6.60001 12.59C5.81124 11.9574 5.14845 11.1645 4.65001 10.26C4.36055 9.7868 4.16166 9.26251 4.06001 8.71C3.97304 8.21985 3.97304 7.72015 4.06001 7.23C4.1437 6.76081 4.31907 6.31145 4.57553 5.90625C4.83198 5.50105 5.16564 5.14883 5.56001 4.87C5.77404 4.7313 6.01253 4.63317 6.26001 4.58C6.36127 4.56226 6.46512 4.56561 6.56444 4.58986C6.66376 4.61411 6.75611 4.65865 6.83569 4.72021C6.91527 4.78177 6.98026 4.85877 7.02656 4.94593C7.07287 5.0331 7.09946 5.12844 7.10439 5.22686C7.10933 5.32527 7.09252 5.42339 7.05501 5.51412C7.0175 5.60486 6.96021 5.68624 6.88657 5.75331C6.81293 5.82038 6.72474 5.87162 6.62739 5.90405C6.53004 5.93648 6.42546 5.94935 6.32001 5.94C6.00001 5.94 5.85001 6.05 5.85001 6.3C5.85001 6.55 6.00001 7.14 7.33001 8.9C8.66001 10.66 9.89001 11.16 10.23 11.16C10.57 11.16 10.65 10.98 10.66 10.61C10.6681 10.4427 10.6214 10.2784 10.53 10.14C10.4344 10.0045 10.3171 9.88519 10.18 9.79C10.0222 9.68583 9.84557 9.61823 9.66001 9.59C9.54079 9.57475 9.42871 9.52711 9.33755 9.45369C9.24639 9.38027 9.18037 9.28415 9.14802 9.17682C9.11566 9.06949 9.11837 8.9555 9.15576 8.84968C9.19315 8.74387 9.26351 8.65054 9.35791 8.58077C9.4523 8.51099 9.5661 8.46786 9.68655 8.45659C9.80699 8.44533 9.92806 8.46642 10.0369 8.51745C10.1458 8.56847 10.2381 8.6477 10.304 8.74728C10.3699 8.84685 10.4068 8.96245 10.41 9.08C10.41 9.61 10.78 10.06 11.31 10.06C11.84 10.06 12.59 9.7 13.15 9.19C13.71 8.68 13.87 8.15 13.67 7.95C13.47 7.75 13.26 7.91 13.1 8.02C12.94 8.13 12.83 8.21 12.76 8.16C12.6876 8.11321 12.6319 8.04981 12.5992 7.9759C12.5664 7.90198 12.5579 7.82076 12.5746 7.74192C12.5913 7.66308 12.6327 7.5901 12.6933 7.5305C12.7539 7.4709 12.8307 7.42727 12.91 7.4C13.37 7.4 13.97 7.52 14.25 7.93C14.53 8.34 14.57 9.23 14.25 10.03C13.93 10.83 13.06 11.7 12.06 12.07C11.06 12.44 10.26 12.07 9.95001 11.67C9.64001 11.27 9.55001 10.08 9.89001 8.95V8.94C9.89001 8.83 9.77001 8.77 9.66001 8.83C9.55001 8.89 7.99001 9.92 7.95001 12.08C7.93202 12.6172 8.0359 13.1518 8.25665 13.6408C8.47739 14.1298 8.80896 14.5599 9.22541 14.9002C9.64186 15.2404 10.1323 15.483 10.6606 15.6102C11.189 15.7374 11.7414 15.7462 12.2733 15.6358C12.8052 15.5254 13.3024 15.2986 13.729 14.9721C14.1556 14.6455 14.5002 14.2271 14.7356 13.7466C14.971 13.2661 15.1013 12.7366 15.1165 12.1978C15.1317 11.6591 15.0313 11.1236 14.82 10.63C14.5 10.63 14.25 10.27 14.25 9.83C14.25 9.39 14.64 9.02 15.12 9.02C15.6 9.02 15.75 9.44 15.82 9.84C15.89 10.24 16.27 11.6 14.5 14.05Z" fill="currentColor"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              
              <div className={`flex mb-4 ${language === 'ar' ? 'justify-end' : 'justify-start'}`}>
                <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-4 py-2 rounded-lg inline-flex items-center">
                  <span className={`font-black ${language === 'ar' ? 'ml-1' : 'mr-1'}`}>
                    {language === 'ar' ? 'معتمد' : 'Certified'}
                  </span>
                  <span className="font-black text-xl mx-1">Odoo</span>
                  <span className={`font-black ${language === 'ar' ? 'mr-1' : 'ml-1'}`}>
                    {language === 'ar' ? 'شريك فضي' : 'Silver Partner'}
                  </span>
                </div>
              </div>
              
              {/* Table of Contents */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <h3 className={`font-black text-lg mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'جدول المحتويات' : 'Table of Contents'}
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#introduction" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'مقدمة: لماذا أودو تخطيط موارد المؤسسات؟' : 'Introduction: Why Odoo ERP?'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#key-factors" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'العوامل الرئيسية المؤثرة على تكاليف تطبيق أودو' : 'Key Factors Influencing Odoo ERP Implementation Costs'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#cost-breakdown" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'تفصيل تكاليف تطبيق أودو' : 'Odoo Implementation Cost Breakdown'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#roi" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'عائد الاستثمار المميز لتطبيق أودو تخطيط موارد المؤسسات' : 'ROI Highlights of Odoo ERP Implementation'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#cost-saving-tips" className="hover:text-primary transition-colors">
                        {language === 'ar' ? '7 طرق مثبتة لتقليل ميزانية أودو الخاصة بك' : '7 Proven Ways to Cut Your Odoo Budget'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#cost-calculator" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'حاسبة تكلفة أودو التفاعلية' : 'Interactive Odoo Cost Calculator'}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#how-accurate-helps" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'كيف تساعد خدمات أنظمة الإدارة الدقيقة' : "How Accurate's Services Help"}
                      </a>
                    </li>
                    <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight className={`w-4 h-4 text-primary ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
                      <a href="#why-choose" className="hover:text-primary transition-colors">
                        {language === 'ar' ? 'لماذا تختار أنظمة الإدارة الدقيقة لتطبيق أودو تخطيط موارد المؤسسات؟' : 'Why Choose Accurate for Odoo ERP Implementation?'}
                      </a>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
        
        {/* Blog Content */}
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="prose prose-lg prose-teal max-w-none">
                <h2 id="introduction" className={`scroll-mt-20 font-black text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'مقدمة: لماذا أودو تخطيط موارد المؤسسات؟' : 'Introduction: Why Odoo ERP?'}
                </h2>
                <p>
                  {language === 'ar'
                    ? "تكاليف تنفيذ أودو ERP في المملكة العربية السعودية (KSA) تتراوح عادة من 42,000-123,000 ريال للفرق الصغيرة و123,000-387,000 ريال للمشاريع المتوسطة. يركز دليل التسعير لعام 2025 على إجمالي تكاليف التملك (TCO) الخاصة بالKSA: التراخيص (إذا كان مؤسسي)، والاستضافة (Odoo Online، Odoo.sh، أو الاستضافة الذاتية)، وخدمات التنفيذ، ونقل البيانات، وإعداد الفواتير الإلكترونية زكاتا، والتدريب بالعربية/RTL، والدعم لـ90 يوم. استخدم حاسبة التكلفة أدناه لنمذجة سيناريوهاتك ومعرفة لماذا اختارت 500+ شركة في الKSA شراكة Accurate في مشاريع تحويلها الرقمي."
                    : "Odoo ERP implementation costs in Saudi Arabia (KSA) typically range from SAR 42,000–42,000 for small teams and SAR 123,000–387,000 for mid-market projects. This 2025 pricing guide focuses on KSA-specific total cost of ownership (TCO): licenses (if Enterprise), hosting (Odoo Online, Odoo.sh, or self-host), implementation services, data migration, ZATCA e-invoicing setup, Arabic/RTL user training, and 90-day hypercare. Use the cost calculator below to model your scenario and see why 500+ businesses in KSA chose Accurate as their digital transformation partner."
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? "على عكس حلول ERP الأخرى ذات التكاليف المخفية، يقدم أودو ERP شفافية في التراخيص، لكن التكاليف الإجمالية تعتمد على عوامل محددة في KSA: خبرة الشريك، ومتطلبات زكاتا، والتخصيصات المحلية، والتدريب بالعربية. هذا الدليل 2025 يبسط جميع التكاليف، ويتضمن حاسبة تفاعلية، ويعرض لماذا تعتبر Accurate الشريك الفضي الرائد في تنفيذ أودو ERP في الKSA."
                    : "Unlike other ERP solutions with hidden costs, Odoo ERP offers transparent licensing, but total expenses depend on KSA-specific factors: partner expertise, ZATCA requirements, local customizations, and Arabic training. This 2025 guide simplifies all costs, includes an interactive calculator, and shows why Accurate is the leading Silver Partner for Odoo ERP implementation in KSA."
                  }
                </p>
                
                <h2 id="key-factors" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'العوامل الرئيسية المؤثرة على تكاليف تطبيق أودو' : 'Key Factors Influencing Odoo ERP Implementation Costs'}
                </h2>
                <p>
                  {language === 'ar'
                    ? "عدة عوامل حاسمة تحدد التكلفة الإجمالية لمشروع تطبيق أودو تخطيط موارد المؤسسات:"
                    : "Several critical factors determine the overall cost of an Odoo ERP implementation project:"
                  }
                </p>
                
                <h3 className={`font-bold text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'حجم الأعمال وتعقيدها' : 'Business Size and Complexity'}
                </h3>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'حجم الشركة:' : 'Company Size:'}
                      </strong> {language === 'ar'
                        ? 'المؤسسات الأكبر تتطلب عادة تطبيقات أكثر تعقيداً ومستخدمين إضافيين وترحيل بيانات واسع النطاق، مما يزيد التكاليف.'
                        : 'Larger organizations typically require more complex implementations, additional users, and extensive data migration, which increase costs.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'العمليات التجارية:' : 'Business Processes:'}
                      </strong> {language === 'ar'
                        ? 'تعقيد عملياتك التجارية الحالية والحاجة لإعادة هندسة العمليات سيؤثر على وقت التطبيق والتكاليف.'
                        : 'The complexity of your existing business processes and the need for process re-engineering will impact implementation time and costs.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'عدد المستخدمين:' : 'Number of Users:'}
                      </strong> {language === 'ar'
                        ? 'تكاليف ترخيص أودو تزداد مع عدد المستخدمين، مما يؤثر مباشرة على إجمالي ميزانية المشروع.'
                        : 'Odoo licensing costs scale with the number of users, directly influencing the total project budget.'
                      }
                    </div>
                  </li>
                </ul>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'خيارات النشر' : 'Deployment Options'}
                </h3>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'السحابة مقابل المحلي:' : 'Cloud vs. On-premises:'}
                      </strong> {language === 'ar'
                        ? 'أودو السحابي يوفر الراحة مع تكاليف أولية أقل وتحديثات تلقائية، بينما النشر المحلي يوفر مزيد من التحكم لكن يتطلب نفقات إضافية للبنية التحتية والصيانة.'
                        : 'Odoo Cloud offers convenience with lower initial costs and automatic updates, while on-premises deployment provides more control but requires additional infrastructure and maintenance expenses.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'المجتمعي مقابل المؤسسي:' : 'Community vs. Enterprise:'}
                      </strong> {language === 'ar'
                        ? 'الإصدار المجتمعي المجاني يقدم وظائف أساسية لكنه يفتقر لميزات المؤسسات والدعم واستقرار الإصدار طويل المدى، مما يمكن أن يؤثر على إجمالي تكلفة الملكية.'
                        : 'The free Community edition offers basic functionality but lacks enterprise features, support, and long-term version stability, which can impact total cost of ownership.'
                      }
                    </div>
                  </li>
                </ul>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'متطلبات التخصيص' : 'Customization Requirements'}
                </h3>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'المعياري مقابل المخصص:' : 'Standard vs. Custom:'}
                      </strong> {language === 'ar'
                        ? 'استخدام وظائف أودو المعيارية أكثر فعالية من ناحية التكلفة من التخصيصات الواسعة، والتي تتطلب وقت تطوير إضافي وموارد.'
                        : "Using Odoo's standard functionality is more cost-effective than extensive customizations, which require additional development time and resources."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'الوحدات المخصصة:' : 'Custom Modules:'}
                      </strong> {language === 'ar'
                        ? 'الحاجة لتطوير وحدات مخصصة لمعالجة متطلبات الأعمال المحددة تؤثر بشكل كبير على تكاليف التطبيق.'
                        : 'The need for custom module development to address specific business requirements significantly impacts Odoo ERP implementation costs.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'التكاملات:' : 'Integrations:'}
                      </strong> {language === 'ar'
                        ? 'ربط أودو مع الأنظمة الحالية (إدارة علاقات العملاء، منصات التجارة الإلكترونية، بوابات الدفع، إلخ) يضيف تعقيداً وتكلفة للتطبيق.'
                        : 'Connecting Odoo with existing systems (CRM, e-commerce platforms, payment gateways, etc.) adds complexity and cost to the implementation.'
                      }
                    </div>
                  </li>
                </ul>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'نهج التطبيق' : 'Implementation Approach'}
                </h3>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'المرحلي مقابل البيج بانج:' : 'Phased vs. Big Bang:'}
                      </strong> {language === 'ar'
                        ? 'نهج التطبيق المرحلي المنتشر عبر الزمن قد يقلل التكاليف الأولية لكن يمكن أن يمدد الجدول الزمني الإجمالي للمشروع، بينما نهج البيج بانج يتطلب موارد أكثر مقدماً.'
                        : 'A phased implementation approach spread over time may reduce initial costs but can extend the overall project timeline, while a big bang approach requires more resources upfront.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'داخلي مقابل الشريك:' : 'In-house vs. Partner:'}
                      </strong> {language === 'ar'
                        ? 'العمل مع شريك أودو معتمد يوفر الخبرة لكن يضيف تكاليف خدمات احترافية، بينما التطبيق الداخلي قد يوفر رسوم الخدمات لكن يخاطر بتأخير المشروع وعدم الكفاءة.'
                        : 'Working with a certified Odoo partner provides expertise but adds professional service costs, while in-house implementation may save on service fees but risk project delays and inefficiencies.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'إدارة المشروع:' : 'Project Management:'}
                      </strong> {language === 'ar'
                        ? 'جودة وخبرة إدارة المشروع يمكن أن تؤثر بشكل كبير على كفاءة والتكلفة الإجمالية للتطبيق.'
                        : 'The quality and experience of project management can significantly impact the efficiency and overall cost of the implementation.'
                      }
                    </div>
                  </li>
                </ul>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'احتياجات التدريب' : 'Training Needs'}
                </h3>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'تدريب المستخدمين:' : 'User Training:'}
                      </strong> {language === 'ar'
                        ? 'برامج التدريب الشاملة تضمن الاعتماد الناجح لكن تضيف لتكاليف التطبيق.'
                        : 'Comprehensive training programs ensure successful adoption but add to the Odoo ERP implementation costs.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'تدريب المديرين:' : 'Admin Training:'}
                      </strong> {language === 'ar'
                        ? 'التدريب التقني لمديري النظام ضروري لإدارة النظام طويل المدى والصيانة.'
                        : 'Technical training for system administrators is essential for long-term system management and maintenance.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'التوثيق:' : 'Documentation:'}
                      </strong> {language === 'ar'
                        ? 'إنشاء توثيق شامل للمستخدمين يضيف تكاليف لكن يحسن الاعتماد ويقلل احتياجات الدعم طويل المدى.'
                        : 'Creating comprehensive user documentation adds costs but improves adoption and reduces long-term support needs.'
                      }
                    </div>
                  </li>
                </ul>
                
                <div className="my-8 flex justify-center">
                  <img 
                    src="/attached_assets/Odoo Implementation Cost Factors_1753818084329.png" 
                    alt={language === 'ar' ? "العوامل المؤثرة على تكاليف تطبيق أودو" : "Factors Influencing Odoo ERP Implementation Costs"}
                    className="w-full max-w-4xl h-auto object-contain rounded-lg shadow-lg"
                  />
                </div>
                
                <h2 id="cost-breakdown" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'تفصيل تكاليف تطبيق أودو' : 'Odoo Implementation Cost Breakdown'}
                </h2>
                <p>
                  {language === 'ar'
                    ? "لمساعدتك في فهم الآثار المالية لتطبيق أودو تخطيط موارد المؤسسات، دعنا نفصل التكاليف إلى فئات محددة مع نطاقات أسعار نموذجية بناءً على حجم الأعمال:"
                    : "To help you understand the financial implications of an Odoo ERP implementation, let's break down the costs into specific categories with typical price ranges based on business size:"
                  }
                </p>
                
                <div className="overflow-x-auto my-8">
                  <Table>
                    <TableCaption>
                      {language === 'ar' ? "تفصيل تكاليف تطبيق أودو حسب حجم الأعمال" : "Odoo Implementation Cost Breakdown by Business Size"}
                    </TableCaption>
                    <TableHeader className="bg-primary/10">
                      <TableRow>
                        <TableHead className={`w-[200px] font-bold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "مكون التكلفة" : "Cost Component"}
                        </TableHead>
                        <TableHead className={`font-bold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "الأعمال الصغيرة\n(5-50 موظف)" : "Small Business\n(5-50 employees)"}
                        </TableHead>
                        <TableHead className={`font-bold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "الأعمال المتوسطة\n(51-200 موظف)" : "Medium Business\n(51-200 employees)"}
                        </TableHead>
                        <TableHead className={`font-bold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "الأعمال الكبيرة\n(201+ موظف)" : "Large Business\n(201+ employees)"}
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className={`font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "الترخيص (سنوي)" : "Licensing (Annual)"}
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 15,000 - 45,000</TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 45,000 - 150,000</TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 150,000 - 450,000+</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className={`font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "خدمات التطبيق" : "Implementation Services"}
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 12,000 - 35,000</TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 35,000 - 120,000</TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 120,000 - 350,000+</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className={`font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "التخصيص" : "Customization"}
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 8,000 - 25,000</TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 25,000 - 80,000</TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 80,000 - 250,000+</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className={`font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "ترحيل البيانات" : "Data Migration"}
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 3,000 - 12,000</TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 12,000 - 35,000</TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 35,000 - 120,000+</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className={`font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "التدريب" : "Training"}
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 3,000 - 8,000</TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 8,000 - 22,000</TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 22,000 - 60,000+</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className={`font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "التكاملات" : "Integrations"}
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 4,000 - 12,000</TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 12,000 - 40,000</TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 40,000 - 120,000+</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className={`font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "البنية التحتية\n(محلي فقط)" : "Infrastructure\n(On-premises only)"}
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 6,000 - 18,000</TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 18,000 - 60,000</TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 60,000 - 200,000+</TableCell>
                      </TableRow>
                      <TableRow className="bg-gray-50">
                        <TableCell className={`font-bold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "المجموع السنة الأولى" : "Total First Year"}
                        </TableCell>
                        <TableCell className={`font-bold ${language === 'ar' ? 'text-right' : ''}`}>SAR 42,000 - 123,000</TableCell>
                        <TableCell className={`font-bold ${language === 'ar' ? 'text-right' : ''}`}>SAR 123,000 - 387,000</TableCell>
                        <TableCell className={`font-bold ${language === 'ar' ? 'text-right' : ''}`}>SAR 387,000 - 1,200,000+</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className={`font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                          {language === 'ar' ? "التكرار السنوي\n(التراخيص + الدعم)" : "Annual Recurring\n(Licenses + Support)"}
                        </TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 10,000 - 25,000</TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 25,000 - 80,000</TableCell>
                        <TableCell className={language === 'ar' ? 'text-right' : ''}>SAR 80,000 - 220,000+</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
                
                <p className={`text-sm text-gray-500 italic ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "ملاحظة: هذه الأرقام نطاقات تقريبية ويمكن أن تختلف بناءً على متطلبات الأعمال المحددة والعوامل الإقليمية وشريك التطبيق المختار. التكاليف بالريال السعودي وتمثل النطاقات التنافسية للشركات في المملكة العربية السعودية بأسعار أقل من متوسط السوق."
                    : "Note: These figures are approximate ranges and can vary based on specific business requirements, regional factors, and the chosen implementation partner. The costs are in SAR and represent competitive ranges for businesses in Saudi Arabia at below-market rates."
                  }
                </p>
                
                
                
                <h3 className={`font-bold text-[#000000] mt-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'شرح مفصل لمكونات التكلفة' : 'Detailed Explanation of Cost Components'}
                </h3>
                
                <h4 className={`font-semibold text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? '1. تكاليف الترخيص' : '1. Licensing Costs'}
                </h4>
                <ul className="space-y-2">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <DollarSign className={`h-4 w-4 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong>
                        {language === 'ar' ? 'التسعير القائم على المستخدم:' : 'User-based pricing:'}
                      </strong> {language === 'ar'
                        ? 'تراخيص أودو المؤسسي تكلف عادة 45-75 ريال سعودي لكل مستخدم شهرياً (تُفوتر سنوياً)، اعتماداً على عدد المستخدمين والتطبيقات.'
                        : 'Odoo Enterprise licenses typically cost SAR 45-75 per user per month (billed annually), depending on the number of users and apps.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <DollarSign className={`h-4 w-4 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong>
                        {language === 'ar' ? 'اختيار التطبيقات:' : 'App selection:'}
                      </strong> {language === 'ar'
                        ? 'كل تطبيق أودو إضافي يضيف لتكلفة الترخيص، رغم توفر خصومات الكمية.'
                        : 'Each additional Odoo app adds to the licensing cost, though volume discounts are available.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <DollarSign className={`h-4 w-4 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong>
                        {language === 'ar' ? 'إصدار المجتمع:' : 'Community Edition:'}
                      </strong> {language === 'ar'
                        ? 'الإصدار المجتمعي مفتوح المصدر ليس له تكاليف ترخيص لكنه يفتقر للعديد من ميزات المؤسسات والدعم الرسمي.'
                        : 'The open-source Community Edition has no licensing costs but lacks many enterprise features and official support.'
                      }
                    </div>
                  </li>
                </ul>
                
                <h4 className={`font-semibold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? '2. خدمات التطبيق' : '2. Implementation Services'}
                </h4>
                <ul className="space-y-2">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <DollarSign className={`h-4 w-4 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong>
                        {language === 'ar' ? 'الاكتشاف والتخطيط:' : 'Discovery and planning:'}
                      </strong> {language === 'ar'
                        ? 'تحليل الأعمال وجمع المتطلبات وتصميم الحلول (8,000-35,000+ ريال سعودي).'
                        : 'Business analysis, requirement gathering, and solution design (SAR 8,000-35,000+).'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <DollarSign className={`h-4 w-4 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong>
                        {language === 'ar' ? 'التهيئة:' : 'Configuration:'}
                      </strong> {language === 'ar'
                        ? 'إعداد أودو لمطابقة العمليات التجارية (8,000-60,000+ ريال سعودي).'
                        : 'Setting up Odoo to match business processes (SAR 8,000-60,000+).'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <DollarSign className={`h-4 w-4 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong>
                        {language === 'ar' ? 'إدارة المشروع:' : 'Project management:'}
                      </strong> {language === 'ar'
                        ? 'عادة 15-25% من إجمالي تكلفة التطبيق.'
                        : 'Typically 15-25% of the total implementation cost.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <DollarSign className={`h-4 w-4 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong>
                        {language === 'ar' ? 'الاختبار وضمان الجودة:' : 'Testing and quality assurance:'}
                      </strong> {language === 'ar'
                        ? 'ضمان أن النظام يلبي المتطلبات (5,000-40,000+ ريال سعودي).'
                        : 'Ensuring the system meets requirements (SAR 5,000-40,000+).'
                      }
                    </div>
                  </li>
                </ul>
                
                <h4 className={`font-semibold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? '3. التخصيص' : '3. Customization'}
                </h4>
                <ul className="space-y-2">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <DollarSign className={`h-4 w-4 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong>
                        {language === 'ar' ? 'تطوير الوحدات المخصصة:' : 'Custom module development:'}
                      </strong> {language === 'ar'
                        ? 'عادة 120-220 ريال سعودي في الساعة، مع الوحدات المخصصة تتراوح من 8,000 إلى 60,000+ ريال سعودي اعتماداً على التعقيد.'
                        : 'Typically SAR 120-220 per hour, with custom modules ranging from SAR 8,000 to 60,000+ depending on complexity.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <DollarSign className={`h-4 w-4 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong>
                        {language === 'ar' ? 'تعديلات واجهة المستخدم/التجربة:' : 'UI/UX modifications:'}
                      </strong> {language === 'ar'
                        ? 'واجهات مخصصة وتحسينات تجربة المستخدم (4,000-25,000+ ريال سعودي).'
                        : 'Custom interfaces and user experience enhancements (SAR 4,000-25,000+).'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <DollarSign className={`h-4 w-4 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong>
                        {language === 'ar' ? 'التقارير ولوحات المعلومات:' : 'Reports and dashboards:'}
                      </strong> {language === 'ar'
                        ? 'حلول التقارير المخصصة (2,000-18,000+ ريال سعودي).'
                        : 'Custom reporting solutions (SAR 2,000-18,000+).'
                      }
                    </div>
                  </li>
                </ul>
                
                <h4 className={`font-semibold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? '4. ترحيل البيانات' : '4. Data Migration'}
                </h4>
                <ul className="space-y-2">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <DollarSign className={`h-4 w-4 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong>
                        {language === 'ar' ? 'تنظيف وإعداد البيانات:' : 'Data cleaning and preparation:'}
                      </strong> {language === 'ar'
                        ? 'غالباً ما يُتجاهل لكنه بالغ الأهمية للترحيل الناجح (2,000-25,000+ ريال سعودي).'
                        : 'Often overlooked but crucial for successful migration (SAR 2,000-25,000+).'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <DollarSign className={`h-4 w-4 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong>
                        {language === 'ar' ? 'تخطيط وتحويل البيانات:' : 'Data mapping and transformation:'}
                      </strong> {language === 'ar'
                        ? 'تحويل البيانات لتطابق هيكل أودو (2,000-35,000+ ريال سعودي).'
                        : "Converting data to match Odoo's structure (SAR 2,000-35,000+)."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <DollarSign className={`h-4 w-4 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong>
                        {language === 'ar' ? 'تنفيذ وتحقق الترحيل:' : 'Migration execution and validation:'}
                      </strong> {language === 'ar'
                        ? 'ضمان دقة البيانات بعد الترحيل (3,000-60,000+ ريال سعودي).'
                        : 'Ensuring data accuracy after migration (SAR 3,000-60,000+).'
                      }
                    </div>
                  </li>
                </ul>
                
                <h4 className={`font-semibold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? '5. التدريب' : '5. Training'}
                </h4>
                <ul className="space-y-2">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <DollarSign className={`h-4 w-4 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong>
                        {language === 'ar' ? 'تدريب المستخدمين النهائيين:' : 'End-user training:'}
                      </strong> {language === 'ar'
                        ? 'تدريب قائم على الأدوار للموظفين (150-450 ريال سعودي لكل مستخدم).'
                        : 'Role-based training for staff (SAR 150-450 per user).'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <DollarSign className={`h-4 w-4 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong>
                        {language === 'ar' ? 'تدريب المديرين:' : 'Admin training:'}
                      </strong> {language === 'ar'
                        ? 'تدريب تقني لمديري النظام (3,000-15,000 ريال سعودي).'
                        : 'Technical training for system administrators (SAR 3,000-15,000).'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <DollarSign className={`h-4 w-4 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong>
                        {language === 'ar' ? 'التوثيق:' : 'Documentation:'}
                      </strong> {language === 'ar'
                        ? 'دلائل المستخدمين المخصصة وأدلة العمليات (2,000-18,000 ريال سعودي).'
                        : 'Custom user manuals and process guides (SAR 2,000-18,000).'
                      }
                    </div>
                  </li>
                </ul>
                
                <h4 className={`font-semibold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? '6. الدعم والصيانة المستمرة' : '6. Ongoing Support and Maintenance'}
                </h4>
                <ul className="space-y-2">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <DollarSign className={`h-4 w-4 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong>
                        {language === 'ar' ? 'حزم الدعم:' : 'Support packages:'}
                      </strong> {language === 'ar'
                        ? 'عادة 15-25% من تكلفة الترخيص سنوياً.'
                        : 'Typically 15-25% of the license cost annually.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <DollarSign className={`h-4 w-4 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong>
                        {language === 'ar' ? 'التحديثات والترقيات:' : 'Updates and upgrades:'}
                      </strong> {language === 'ar'
                        ? 'إدارة تحديثات الإصدار وضمان بقاء التخصيصات متوافقة.'
                        : 'Managing version updates and ensuring customizations remain compatible.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <DollarSign className={`h-4 w-4 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong>
                        {language === 'ar' ? 'الاستضافة والبنية التحتية:' : 'Hosting and infrastructure:'}
                      </strong> {language === 'ar'
                        ? 'التكاليف الشهرية للاستضافة السحابية أو صيانة الخوادم المحلية.'
                        : 'Monthly costs for cloud hosting or maintaining on-premises servers.'
                      }
                    </div>
                  </li>
                </ul>
                

                
                <h2 id="roi" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'عائد الاستثمار المميز لتطبيق أودو تخطيط موارد المؤسسات' : 'ROI Highlights of Odoo ERP Implementation'}
                </h2>
                <p>
                  {language === 'ar'
                    ? "بينما قد تبدو تكاليف تطبيق أودو تخطيط موارد المؤسسات كبيرة، من الضروري النظر في عائد الاستثمار الذي تحققه الشركات عادة:"
                    : "While the costs of implementing Odoo ERP may seem significant, it's essential to consider the return on investment (ROI) that businesses typically achieve:"
                  }
                </p>
                
                <h3 className={`font-bold text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'توفير التكاليف' : 'Cost Savings'}
                </h3>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'الكفاءة التشغيلية:' : 'Operational Efficiency:'}
                      </strong> {language === 'ar'
                        ? 'الشركات تقرر عادة تحسن 15-30% في الكفاءة التشغيلية من خلال أتمتة العمليات وتبسيطها.'
                        : 'Businesses typically report 15-30% improvement in operational efficiency through process automation and streamlining.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'تقليل تكاليف تقنية المعلومات:' : 'Reduced IT Costs:'}
                      </strong> {language === 'ar'
                        ? 'دمج أنظمة متعددة في حل تخطيط موارد مؤسسات متكامل واحد يمكن أن يقلل تكاليف صيانة تقنية المعلومات بنسبة 20-35%.'
                        : 'Consolidating multiple systems into one integrated ERP solution can reduce IT maintenance costs by 20-35%.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'تحسين المخزون:' : 'Inventory Optimization:'}
                      </strong> {language === 'ar'
                        ? 'إدارة المخزون الأفضل غالباً ما تؤدي إلى تقليل 10-25% في تكاليف حفظ المخزون.'
                        : 'Better inventory management often leads to 10-25% reduction in inventory holding costs.'
                      }
                    </div>
                  </li>
                </ul>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'تعزيز الإيرادات' : 'Revenue Enhancement'}
                </h3>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'تحسين خدمة العملاء:' : 'Improved Customer Service:'}
                      </strong> {language === 'ar'
                        ? 'قدرات إدارة علاقات العملاء المحسنة والعمليات المبسطة تحسن عادة رضا العملاء والاحتفاظ بهم بنسبة 15-25%.'
                        : 'Enhanced CRM capabilities and streamlined operations typically improve customer satisfaction and retention by 15-25%.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'اتخاذ قرارات أفضل:' : 'Better Decision Making:'}
                      </strong> {language === 'ar'
                        ? 'التحليلات والتقارير في الوقت الفعلي تمكن من قرارات أسرع قائمة على البيانات يمكن أن تزيد الربحية بنسبة 5-15%.'
                        : 'Real-time analytics and reporting enable faster, data-driven decisions that can increase profitability by 5-15%.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'قابلية التوسع:' : 'Scalability:'}
                      </strong> {language === 'ar'
                        ? 'نهج أودو المعياري يسمح للشركات بتوسيع العمليات ودخول أسواق جديدة بكفاءة أكبر، مما يدعم نمو الإيرادات.'
                        : "Odoo's modular approach allows businesses to scale operations and enter new markets more efficiently, supporting revenue growth."
                      }
                    </div>
                  </li>
                </ul>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'الإطار الزمني النموذجي لعائد الاستثمار' : 'Typical ROI Timeframe'}
                </h3>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'الشركات الصغيرة:' : 'Small Businesses:'}
                      </strong> {language === 'ar'
                        ? 'تحقق عادة عائد الاستثمار خلال 6-18 شهر بعد التطبيق.'
                        : 'Typically achieve ROI within 6-18 months after implementation.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'الشركات المتوسطة:' : 'Medium Businesses:'}
                      </strong> {language === 'ar'
                        ? 'ترى عادة عائد الاستثمار خلال 12-24 شهر.'
                        : 'Usually see ROI within 12-24 months.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'المؤسسات الكبيرة:' : 'Large Enterprises:'}
                      </strong> {language === 'ar'
                        ? 'تختبر عادة عائد الاستثمار خلال 18-36 شهر، مع فوائد استراتيجية طويلة المدى تستمر بعد ذلك.'
                        : 'Typically experience ROI within 18-36 months, with longer-term strategic benefits continuing beyond.'
                      }
                    </div>
                  </li>
                </ul>
                
                <h2 id="cost-saving-tips" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? '7 طرق مثبتة لتقليل ميزانية أودو الخاصة بك' : '7 Proven Ways to Cut Your Odoo Budget'}
                </h2>
                <p>
                  {language === 'ar'
                    ? "تطبيق استراتيجيات التوفير الذكية يمكن أن يقلل بشكل كبير من تكاليف تطبيق أودو دون التضحية بالوظائف:"
                    : "Implementing smart cost-saving strategies can significantly reduce your Odoo implementation costs without sacrificing functionality:"
                  }
                </p>
                
                <div className="grid md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <h3 className={`font-bold text-[#000000] flex items-center mb-3 ${language === 'ar' ? 'text-right flex-row-reverse' : ''}`}>
                      <span className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-black mr-3">1</span>
                      {language === 'ar' ? 'استخدم وحدات جاهزة' : 'Use Out-of-the-Box Modules'}
                    </h3>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? "الاستفادة من وظائف أودو المعيارية يمكن أن توفر 30-50% من تكاليف التخصيص. تجنب التخصيص المفرط عن طريق تكييف العمليات مع الوظائف المدمجة."
                        : "Leveraging Odoo's standard functionality can save 30-50% on customization costs. Avoid over-customization by adapting processes to built-in features."
                      }
                    </p>
                  </div>
                  
                  <div>
                    <h3 className={`font-bold text-[#000000] flex items-center mb-3 ${language === 'ar' ? 'text-right flex-row-reverse' : ''}`}>
                      <span className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-black mr-3">2</span>
                      {language === 'ar' ? 'تطبيق مرحلي' : 'Phased Rollouts'}
                    </h3>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? "ابدأ بالوحدات الأساسية (المحاسبة، إدارة علاقات العملاء) وأضف الوظائف تدريجياً. هذا يوزع التكاليف ويقلل المخاطر بنسبة 25-40%."
                        : "Start with core modules (Accounting, CRM) and add functionality gradually. This spreads costs and reduces risk by 25-40%."
                      }
                    </p>
                  </div>
                  
                  <div>
                    <h3 className={`font-bold text-[#000000] flex items-center mb-3 ${language === 'ar' ? 'text-right flex-row-reverse' : ''}`}>
                      <span className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-black mr-3">3</span>
                      {language === 'ar' ? 'اختر التسعير المناسب' : 'Choose Right Pricing Model'}
                    </h3>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? "فكر في إصدار المجتمع للشركات الصغيرة أو خطط تطوير مخصصة بدلاً من الترخيص الكامل للمؤسسات. وفر حتى 60% في تكاليف الترخيص."
                        : "Consider Community Edition for small businesses or custom development plans instead of full Enterprise licensing. Save up to 60% on licensing costs."
                      }
                    </p>
                  </div>
                  
                  <div>
                    <h3 className={`font-bold text-[#000000] flex items-center mb-3 ${language === 'ar' ? 'text-right flex-row-reverse' : ''}`}>
                      <span className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-black mr-3">4</span>
                      {language === 'ar' ? 'استفد من منح تقنية المعلومات السعودية' : 'Leverage KSA Tech Grants'}
                    </h3>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? "استخدم منح التحول الرقمي الحكومية السعودية ومبادرات دعم تقنية المعلومات التي يمكن أن تغطي 20-30% من تكاليف التطبيق."
                        : "Utilize Saudi government digital transformation grants and IT support initiatives that can cover 20-30% of implementation costs."
                      }
                    </p>
                  </div>
                  
                  <div>
                    <h3 className={`font-bold text-[#000000] flex items-center mb-3 ${language === 'ar' ? 'text-right flex-row-reverse' : ''}`}>
                      <span className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-black mr-3">5</span>
                      {language === 'ar' ? 'تفاوض على الحزم' : 'Negotiate Package Deals'}
                    </h3>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? "احصل على حزم شاملة تشمل التطبيق والتدريب والدعم. شركاء أودو غالباً ما يقدمون خصومات 15-25% للحزم المجمعة."
                        : "Secure comprehensive packages including implementation, training, and support. Odoo partners often offer 15-25% discounts for bundled packages."
                      }
                    </p>
                  </div>
                  
                  <div>
                    <h3 className={`font-bold text-[#000000] flex items-center mb-3 ${language === 'ar' ? 'text-right flex-row-reverse' : ''}`}>
                      <span className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-black mr-3">6</span>
                      {language === 'ar' ? 'استثمر في التدريب المناسب' : 'Invest in Proper Training'}
                    </h3>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? "التدريب الشامل الأولي يقلل حاجة الدعم طويل المدى والإعادة العمل، مما يوفر 20-35% من التكاليف المستمرة."
                        : "Comprehensive upfront training reduces long-term support needs and rework, saving 20-35% on ongoing costs."
                      }
                    </p>
                  </div>
                  
                  <div>
                    <h3 className={`font-bold text-[#000000] flex items-center mb-3 ${language === 'ar' ? 'text-right flex-row-reverse' : ''}`}>
                      <span className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-black mr-3">7</span>
                      {language === 'ar' ? 'اختر شريك محلي' : 'Choose Local Partner'}
                    </h3>
                    <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                      {language === 'ar'
                        ? "الشركاء المحليون مثل أنظمة الإدارة الدقيقة يقدمون أسعار تنافسية وفهم أفضل للمتطلبات المحلية، مما يقلل التكاليف الإجمالية."
                        : "Local partners like Accurate Management Systems offer competitive rates and better understanding of local requirements, reducing overall costs."
                      }
                    </p>
                  </div>
                </div>
                
                <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mt-8">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <h4 className={`text-lg font-black text-blue-800 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar' ? 'نصيحة للتوفير' : 'Pro Savings Tip'}
                      </h4>
                      <p className={`text-blue-700 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar'
                          ? "الجمع بين هذه الاستراتيجيات يمكن أن يقلل تكاليف تطبيق أودو الإجمالية بنسبة 40-60% مع الحفاظ على جميع الوظائف الأساسية والجودة."
                          : "Combining these strategies can reduce total Odoo implementation costs by 40-60% while maintaining all essential functionality and quality."
                        }
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Saudi Localization Sidebar */}
                <div className="bg-gradient-to-r from-green-50 to-green-100 border-l-4 border-green-500 p-6 mt-8">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h4 className={`text-lg font-black text-green-800 mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                        <span className="inline-flex items-center">
                          <span className="bg-green-600 text-white px-2 py-1 rounded text-xs font-bold mr-2">KSA</span>
                          {language === 'ar' ? 'التوطين الخاص بالمملكة العربية السعودية' : 'Saudi Arabia Localization'}
                        </span>
                      </h4>
                      <div className="space-y-3">
                        <div>
                          <p className={`text-green-800 font-semibold ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar' ? 'التكاليف الإضافية المحلية:' : 'Additional Local Costs:'}
                          </p>
                          <ul className={`text-green-700 text-sm mt-1 space-y-1 ${language === 'ar' ? 'text-right' : ''}`}>
                            <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 flex-shrink-0"></span>
                              {language === 'ar' 
                                ? 'فوترة زاتكا الإلكترونية: +5-8% من إجمالي المشروع'
                                : 'ZATCA E-Invoicing: +5-8% of total project cost'
                              }
                            </li>
                            <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 flex-shrink-0"></span>
                              {language === 'ar' 
                                ? 'كشوف المرتبات باللغة العربية وتصدير GOSI: +3-5%'
                                : 'Arabic Payroll & GOSI Export: +3-5%'
                              }
                            </li>
                            <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 flex-shrink-0"></span>
                              {language === 'ar' 
                                ? 'إعداد ضريبة القيمة المضافة السعودية: +2-3%'
                                : 'Saudi VAT Configuration: +2-3%'
                              }
                            </li>
                            <li className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 flex-shrink-0"></span>
                              {language === 'ar' 
                                ? 'ترجمة النظام للعربية: +2-4%'
                                : 'Arabic System Translation: +2-4%'
                              }
                            </li>
                          </ul>
                        </div>
                        <div className="bg-green-200 p-3 rounded">
                          <p className={`text-green-800 font-bold text-sm ${language === 'ar' ? 'text-right' : ''}`}>
                            {language === 'ar' 
                              ? '💡 المجموع: الإضافات الخاصة بالمملكة تضيف عادة 12-20% لميزانية أودو'
                              : '💡 Total: KSA-specific add-ons typically add 12-20% to your Odoo budget'
                            }
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <h2 id="cost-calculator" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'حاسبة تكلفة أودو التفاعلية' : 'Interactive Odoo Cost Calculator'}
                </h2>
                <p className={`mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "احصل على تقدير فوري مخصص لتكاليف تطبيق أودو بناءً على متطلبات شركتك المحددة:"
                    : "Get an instant, customized estimate for your Odoo implementation costs based on your specific business requirements:"
                  }
                </p>
                
                <InteractiveCostCalculator language={language} />
                
                <h2 id="how-accurate-helps" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'كيف تساعد خدمات أنظمة الإدارة الدقيقة' : "How Accurate's Services Help"}
                </h2>
                <p>
                  {language === 'ar'
                    ? "كشريك أودو فضي معتمد في المملكة العربية السعودية، تقدم أنظمة الإدارة الدقيقة عدة مزايا يمكنها المساعدة في تحسين تكاليف تطبيق أودو الخاص بك بينما تحقق أقصى قيمة:"
                    : "As a certified Odoo Silver Partner in Saudi Arabia, Accurate Management Systems offers several advantages that can help optimize your Odoo ERP implementation costs while maximizing value:"
                  }
                </p>
                
                <h3 className={`font-bold text-[#000000] ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'تطبيق بسعر ثابت' : 'Fixed Price Implementation'}
                </h3>
                <p>
                  {language === 'ar'
                    ? "نقدم حزم تطبيق بسعر ثابت توفر يقين التكلفة وتزيل مخاطر تجاوز الميزانية. نموذج التسعير الشفاف الخاص بنا يضمن معرفتك بالضبط ما تدفع مقابله ولماذا."
                    : "We offer fixed-price implementation packages that provide cost certainty and eliminate the risk of budget overruns. Our transparent pricing model ensures you know exactly what you're paying for and why."
                  }
                </p>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'النهج المرحلي' : 'Phased Approach'}
                </h3>
                <p>
                  {language === 'ar'
                    ? "نهج التطبيق المرحلي الموصى به لدينا يسمح لك بتوزيع التكاليف عبر الزمن بينما تعطي الأولوية لمجالات الأعمال الأكثر أهمية أولاً. هذا النهج يقدم القيمة أسرع بينما يدير التدفق النقدي بفعالية أكبر."
                    : "Our recommended phased implementation approach allows you to spread costs over time while prioritizing the most critical business areas first. This approach delivers value faster while managing cash flow more effectively."
                  }
                </p>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'الخبرة المحلية' : 'Local Expertise'}
                </h3>
                <p>
                  {language === 'ar'
                    ? "فهمنا العميق لبيئة الأعمال السعودية، بما في ذلك المتطلبات التنظيمية والممارسات التجارية المحلية والعوامل الثقافية، يساعد في تجنب إعادة العمل المكلفة ويضمن تحسين تطبيق أودو الخاص بك للسوق المحلي."
                    : "Our deep understanding of the Saudi Arabian business environment, including regulatory requirements, local business practices, and cultural factors, helps avoid costly rework and ensures your Odoo implementation is optimized for the local market."
                  }
                </p>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'تحسين التخصيص' : 'Customization Optimization'}
                </h3>
                <p>
                  {language === 'ar'
                    ? "نساعدك في الاستفادة من وظائف أودو المعيارية حيثما أمكن، مع تقليل التخصيصات غير الضرورية بينما نضمن تلبية متطلبات أعمالك الحاسمة. هذا النهج يقلل كلاً من تكاليف التطبيق الأولية ونفقات الصيانة طويلة المدى."
                    : "We help you use Odoo's standard functionality wherever possible, minimizing unnecessary customizations while ensuring your critical business requirements are met. This approach reduces both initial Odoo ERP implementation costs and long-term maintenance expenses."
                  }
                </p>
                
                <h3 className={`font-bold text-[#000000] mt-4 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'دعم ما بعد التطبيق' : 'Post-Implementation Support'}
                </h3>
                <p>
                  {language === 'ar'
                    ? "حزم الدعم المرنة الخاصة بنا تضمن استمرار نظام أودو الخاص بك في تقديم القيمة بعد التشغيل، مع خيارات مصممة خصيصاً لاحتياجاتك وميزانيتك المحددة."
                    : "Our flexible support packages ensure your Odoo system continues to deliver value after go-live, with options tailored to your specific needs and budget."
                  }
                </p>
                
                <h2 id="why-choose" className={`scroll-mt-20 font-black text-[#000000] mt-8 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'لماذا تختار أنظمة الإدارة الدقيقة لتطبيق أودو تخطيط موارد المؤسسات؟' : 'Why Choose Accurate for Odoo ERP Implementation?'}
                </h2>
                <p>
                  {language === 'ar'
                    ? "في أنظمة الإدارة الدقيقة، نميز أنفسنا بتقديم تطبيقات أودو فعالة التكلفة دون التنازل عن الجودة:"
                    : "At Accurate Management Systems, we differentiate ourselves by providing cost-effective Odoo implementations without compromising on quality:"
                  }
                </p>
                
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'الخبرة المعتمدة:' : 'Certified Expertise:'}
                      </strong> {language === 'ar'
                        ? 'كشريك أودو فضي معتمد، يمتلك فريقنا المعرفة التقنية وخبرة التطبيق لضمان نجاح مشروعك.'
                        : "As a certified Odoo Silver Partner, our team possesses the technical knowledge and implementation experience to ensure your project's success."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'الحضور المحلي:' : 'Local Presence:'}
                      </strong> {language === 'ar'
                        ? 'حضورنا القوي في المملكة العربية السعودية يعني أننا نفهم بيئة الأعمال المحلية والمتطلبات التنظيمية والفروق الثقافية، مما يقلل تحديات التطبيق.'
                        : 'Our strong presence in Saudi Arabia means we understand the local business environment, regulatory requirements, and cultural nuances, minimizing implementation challenges.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'منهجية مثبتة:' : 'Proven Methodology:'}
                      </strong> {language === 'ar'
                        ? 'منهجية التطبيق المنظمة لدينا، المحسنة من خلال مشاريع ناجحة عديدة، تضمن الاستخدام الفعال للموارد ونتائج قابلة للتنبؤ.'
                        : 'Our structured implementation methodology, refined through numerous successful projects, ensures efficient use of resources and predictable outcomes.'
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'خبرة الصناعة:' : 'Industry Experience:'}
                      </strong> {language === 'ar'
                        ? 'خبرة فريقنا الواسعة عبر صناعات مختلفة تسمح لنا بتقديم حلول مصممة خصيصاً تعالج متطلبات وتحديات القطاع المحددة.'
                        : "Our team's extensive experience across various industries allows us to provide tailored solutions that address specific sector requirements and challenges."
                      }
                    </div>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <Check className={`h-5 w-5 text-primary mt-1 flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    <div>
                      <strong className="text-black">
                        {language === 'ar' ? 'نهج محوره العميل:' : 'Customer-Centric Approach:'}
                      </strong> {language === 'ar'
                        ? 'نعطي الأولوية لفهم أهداف أعمالك وتحدياتها، مما يضمن أن التطبيق يقدم قيمة ملموسة متوافقة مع أهدافك.'
                        : 'We prioritize understanding your business objectives and challenges, ensuring the implementation delivers tangible value aligned with your goals.'
                      }
                    </div>
                  </li>
                </ul>
                
                <p className="mt-6">
                  {language === 'ar'
                    ? "تطبيق أودو تخطيط موارد المؤسسات يمثل استثماراً كبيراً، لكن عندما يُخطط له وينفذ بشكل صحيح، يقدم عوائد كبيرة من خلال تحسين الكفاءة وتعزيز اتخاذ القرارات والنمو المستدام. بفهم عوامل التكلفة والعمل مع شريك ذو خبرة مثل أنظمة الإدارة الدقيقة، يمكن للشركات تحسين استثمارها بينما تحقق أقصى فوائد من رحلة التحول الرقمي."
                    : "Implementing Odoo ERP represents a significant investment, but when properly planned and executed, it delivers substantial returns through improved efficiency, enhanced decision-making, and sustainable growth. By understanding the cost factors and working with an experienced partner like Accurate Management Systems, businesses can optimize their investment while maximizing the benefits of their digital transformation journey."
                  }
                </p>
                
                <div className="bg-gray-50 p-6 rounded-lg mt-10">
                  <h3 className={`font-black text-lg text-[#000000] mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar' ? 'هل أنت مستعد لبدء رحلة تطبيق أودو؟' : 'Ready to Start Your Odoo Implementation Journey?'}
                  </h3>
                  <p className="mb-4">
                    {language === 'ar'
                      ? "تواصل مع فريق الخبراء لدينا اليوم للحصول على استشارة شخصية وتقدير تكلفة مفصل مصمم خصيصاً لمتطلبات أعمالك المحددة. سنساعدك في وضع خطة تطبيق صديقة للميزانية تقدم أقصى قيمة."
                      : "Contact our expert team today for a personalized consultation and detailed cost estimate tailored to your specific business requirements. We'll help you develop a budget-friendly implementation plan that delivers maximum value."
                    }
                  </p>
                  <div className={`flex flex-wrap gap-3 ${language === 'ar' ? 'justify-end' : ''}`}>
                    <Link href="/contact">
                      <Button className="rounded-full">
                        {language === 'ar' ? 'احصل على تقدير تكلفة مجاني' : 'Get a Free Cost Estimate'}
                      </Button>
                    </Link>
                    <Link href="/services/odoo-implementation">
                      <Button variant="outline" className="rounded-full">
                        {language === 'ar' ? 'تعرف على المزيد حول خدمات التطبيق لدينا' : 'Learn More About Our Implementation Services'}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
              
              {/* Related Articles */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className={`font-black text-2xl text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'مقالات ذات صلة' : 'Related Articles'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="shadow-md hover:shadow-xl transition-shadow duration-300">
                    <CardContent className="p-6">
                      <h4 className={`font-black text-lg text-[#000000] mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                        <Link href="/blog/odoo-implementation-steps-guide" className="hover:text-primary">
                          {language === 'ar' 
                            ? 'تطبيق أودو تخطيط موارد المؤسسات المبسط: دليلك الشامل'
                            : 'Streamlined Odoo ERP Implementation: Your Complete Guide'
                          }
                        </Link>
                      </h4>
                      <p className={`text-gray-600 text-sm mb-3 line-clamp-2 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar'
                          ? 'دليل شامل لتطبيق أودو تخطيط موارد المؤسسات في مؤسستك، من التحضير إلى التشغيل وما بعده.'
                          : 'A comprehensive guide to implementing Odoo ERP in your organization, from preparation to go-live and beyond.'
                        }
                      </p>
                      <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : 'justify-between'}`}>
                        <span className="text-xs text-gray-500">
                          {language === 'ar' ? '10 مارس 2024' : 'March 10, 2024'}
                        </span>
                        <Link href="/blog/odoo-implementation-steps-guide" className={`text-primary text-sm font-semibold flex items-center hover:underline ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                          {language === 'ar' ? 'اقرأ المزيد' : 'Read More'} 
                          <ArrowRight className={`h-3 w-3 ${language === 'ar' ? 'mr-1 rotate-180' : 'ml-1'}`} />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="shadow-md hover:shadow-xl transition-shadow duration-300">
                    <CardContent className="p-6">
                      <h4 className={`font-black text-lg text-[#000000] mb-2 ${language === 'ar' ? 'text-right' : ''}`}>
                        <Link href="/blog/benefits-odoo-implementation-saudi-arabia" className="hover:text-primary">
                          {language === 'ar'
                            ? 'فوائد خدمات تطبيق أودو تخطيط موارد المؤسسات في المملكة العربية السعودية'
                            : 'Benefits of Odoo ERP Implementation Services in Saudi Arabia'
                          }
                        </Link>
                      </h4>
                      <p className={`text-gray-600 text-sm mb-3 line-clamp-2 ${language === 'ar' ? 'text-right' : ''}`}>
                        {language === 'ar'
                          ? 'اكتشف كيف يمكن لتطبيق أودو تخطيط موارد المؤسسات تحسين الكفاءة وتبسيط العمليات ودفع النمو للشركات في المملكة العربية السعودية.'
                          : 'Discover how Odoo ERP implementation can improve efficiency, streamline operations, and drive growth for businesses in Saudi Arabia.'
                        }
                      </p>
                      <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : 'justify-between'}`}>
                        <span className="text-xs text-gray-500">
                          {language === 'ar' ? '15 نوفمبر 2023' : 'November 15, 2023'}
                        </span>
                        <Link href="/blog/benefits-odoo-implementation-saudi-arabia" className={`text-primary text-sm font-semibold flex items-center hover:underline ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                          {language === 'ar' ? 'اقرأ المزيد' : 'Read More'} 
                          <ArrowRight className={`h-3 w-3 ${language === 'ar' ? 'mr-1 rotate-180' : 'ml-1'}`} />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Call to Action */}
        <section className="py-12 bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
          <div className={`container mx-auto px-4 max-w-3xl ${language === 'ar' ? 'text-center' : 'text-center'}`}>
            <h2 className={`text-3xl font-black text-[#000000] mb-4 ${language === 'ar' ? 'text-center' : ''}`}>
              {language === 'ar' 
                ? 'احصل على تقدير تكلفة شخصي لتطبيق أودو الخاص بك'
                : 'Get a Personalized Cost Estimate for Your Odoo Implementation'
              }
            </h2>
            <p className={`text-lg text-gray-700 mb-6 ${language === 'ar' ? 'text-center' : ''}`}>
              {language === 'ar'
                ? 'سيقوم فريق خبراء أودو لدينا بتحليل متطلبات أعمالك وتقديم تفصيل تكلفة مفصل مصمم خصيصاً لاحتياجاتك المحددة.'
                : 'Our team of Odoo experts will analyze your business requirements and provide a detailed cost breakdown tailored to your specific needs.'
              }
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <Button className="rounded-full" size="lg">
                  {language === 'ar' ? 'اطلب استشارة مجانية' : 'Request a Free Consultation'}
                </Button>
              </Link>
              <Link href="/services/odoo-implementation">
                <Button variant="outline" className="rounded-full" size="lg">
                  {language === 'ar' ? 'استكشف خدمات التطبيق لدينا' : 'Explore Our Implementation Services'}
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
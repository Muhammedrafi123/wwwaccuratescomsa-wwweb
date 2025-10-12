import { useLanguage } from '@/contexts/LanguageContext';
import { SEO } from '@/components/shared/SEO';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Link } from 'wouter';
import { Home, ChevronRight } from 'lucide-react';
import accountingBannerPath from "@assets/Simplify Your Business Finances with Odoo Accounting and Finance 1_1760298444353.png";

export default function OdooAccountingBlogPost() {
  const { language } = useLanguage();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <SEO
        title={language === 'ar' 
          ? 'أودو المحاسبة السعودية | إدارة الفواتير وضريبة القيمة المضافة والمالية بسهولة'
          : 'Odoo Accounting Saudi Arabia | Manage Invoices, VAT, and Finances Easily'
        }
        description={language === 'ar'
          ? 'اكتشف كيف تساعد أودو المحاسبة الشركات السعودية في التعامل مع الفواتير والتسوية المصرفية والامتثال لضريبة القيمة المضافة بنظام بسيط واحد.'
          : 'Discover how Odoo Accounting helps Saudi companies handle invoicing, bank reconciliation, and VAT compliance with one simple system.'
        }
        keywords={language === 'ar'
          ? [
              'أودو المحاسبة السعودية',
              'نظام المحاسبة أودو',
              'إدارة الفواتير أودو',
              'ضريبة القيمة المضافة أودو',
              'امتثال هيئة الزكاة والضريبة والجمارك',
              'الفواتير الإلكترونية السعودية',
              'التسوية المصرفية أودو',
              'التقارير المالية'
            ]
          : [
              'Odoo Accounting Saudi Arabia',
              'Odoo accounting system',
              'Odoo invoice management',
              'Odoo VAT compliance',
              'ZATCA compliance',
              'Saudi e-invoicing',
              'Odoo bank reconciliation',
              'Financial reporting'
            ]
        }
        ogType="article"
      />

      <main className="min-h-screen bg-white">
        {/* Banner Section */}
        <div className="relative w-full h-[300px] md:h-[400px] overflow-hidden bg-gradient-to-br from-[#1ea18c] to-[#0d8d78]">
          <img 
            src={accountingBannerPath} 
            alt={language === 'ar' ? 'تبسيط أموال عملك مع أودو المحاسبة والمالية' : 'Simplify Your Business Finances with Odoo Accounting and Finance'} 
            className="w-full h-full object-cover"
            data-testid="img-banner"
          />
          
          {/* Breadcrumb */}
          <div className="absolute bottom-6 left-0 right-0">
            <div className="container mx-auto px-4">
              <nav className={`flex items-center space-x-2 text-white text-sm ${language === 'ar' ? 'flex-row-reverse space-x-reverse' : ''}`} data-testid="nav-breadcrumb">
                <Link href={language === 'ar' ? '/ar' : '/'} className="hover:text-white/80 transition-colors flex items-center" data-testid="link-home">
                  <Home className="h-4 w-4" />
                </Link>
                <ChevronRight className={`h-4 w-4 ${language === 'ar' ? 'rotate-180' : ''}`} />
                <Link href={language === 'ar' ? '/ar/blog' : '/blog'} className="hover:text-white/80 transition-colors" data-testid="link-blog">
                  {language === 'ar' ? 'المدونة' : 'Blog'}
                </Link>
                <ChevronRight className={`h-4 w-4 ${language === 'ar' ? 'rotate-180' : ''}`} />
                <span className="text-white/90" data-testid="text-current-page">
                  {language === 'ar' ? 'أودو المحاسبة والمالية' : 'Odoo Accounting & Finance'}
                </span>
              </nav>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <article className="container mx-auto px-4 py-12 max-w-5xl">
          <div className={`grid grid-cols-1 lg:grid-cols-4 gap-8 ${language === 'ar' ? 'rtl' : ''}`}>
            
            {/* Sidebar - Table of Contents */}
            <aside className="lg:col-span-1">
              <div className="lg:sticky lg:top-24">
                <Card className="p-6 border-l-4 border-l-primary">
                  <h3 className={`font-black text-lg mb-4 text-[#000000] ${language === 'ar' ? 'text-right' : ''}`} data-testid="text-toc-title">
                    {language === 'ar' ? 'المحتويات' : 'Table of Contents'}
                  </h3>
                  <nav className={`space-y-2 ${language === 'ar' ? 'text-right' : ''}`}>
                    <button onClick={() => scrollToSection('introduction')} className="block text-sm text-primary hover:underline transition-colors w-full text-left" data-testid="button-toc-introduction">
                      {language === 'ar' ? 'مقدمة' : 'Introduction'}
                    </button>
                    <button onClick={() => scrollToSection('all-in-one')} className="block text-sm text-primary hover:underline transition-colors w-full text-left" data-testid="button-toc-all-in-one">
                      {language === 'ar' ? 'إدارة مالية شاملة' : 'All-in-One Financial Management'}
                    </button>
                    <button onClick={() => scrollToSection('invoicing')} className="block text-sm text-primary hover:underline transition-colors w-full text-left" data-testid="button-toc-invoicing">
                      {language === 'ar' ? 'الفواتير والمدفوعات الآلية' : 'Automated Invoicing and Payments'}
                    </button>
                    <button onClick={() => scrollToSection('bank-sync')} className="block text-sm text-primary hover:underline transition-colors w-full text-left" data-testid="button-toc-bank">
                      {language === 'ar' ? 'التزامن والتسوية المصرفية' : 'Bank Synchronization and Reconciliation'}
                    </button>
                    <button onClick={() => scrollToSection('vat-compliance')} className="block text-sm text-primary hover:underline transition-colors w-full text-left" data-testid="button-toc-vat">
                      {language === 'ar' ? 'امتثال ضريبة القيمة المضافة وهيئة الزكاة والضريبة والجمارك' : 'VAT and ZATCA Compliance'}
                    </button>
                    <button onClick={() => scrollToSection('reporting')} className="block text-sm text-primary hover:underline transition-colors w-full text-left" data-testid="button-toc-reporting">
                      {language === 'ar' ? 'التقارير المالية الفورية' : 'Real-Time Financial Reporting'}
                    </button>
                    <button onClick={() => scrollToSection('integration')} className="block text-sm text-primary hover:underline transition-colors w-full text-left" data-testid="button-toc-integration">
                      {language === 'ar' ? 'التكامل مع وحدات أودو الأخرى' : 'Integration with Other Odoo Modules'}
                    </button>
                    <button onClick={() => scrollToSection('why-choose')} className="block text-sm text-primary hover:underline transition-colors w-full text-left" data-testid="button-toc-why">
                      {language === 'ar' ? 'لماذا تختار أودو المحاسبة' : 'Why Choose Odoo Accounting'}
                    </button>
                    <button onClick={() => scrollToSection('conclusion')} className="block text-sm text-primary hover:underline transition-colors w-full text-left" data-testid="button-toc-conclusion">
                      {language === 'ar' ? 'الخاتمة' : 'Conclusion'}
                    </button>
                  </nav>
                </Card>

                {/* Author Card */}
                <Card className="p-6 mt-6 bg-gradient-to-br from-primary/5 to-[#714B67]/5">
                  <div className={`flex items-start space-x-4 ${language === 'ar' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-2xl font-black text-primary">AC</span>
                      </div>
                    </div>
                    <div className={`flex-1 ${language === 'ar' ? 'text-right' : ''}`}>
                      <h4 className="font-black text-[#000000]" data-testid="text-author-name">Abin C I</h4>
                      <p className="text-sm text-gray-600" data-testid="text-author-title">
                        {language === 'ar' ? 'خبير أودو التقني والوظيفي' : 'Odoo Techno-Functional Expert'}
                      </p>
                      <p className="text-xs text-gray-500 mt-2" data-testid="text-author-company">
                        {language === 'ar' ? 'Accurates - شريك أودو الفضي' : 'Accurates - Odoo Silver Partner'}
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Odoo Silver Partner Badge */}
                <Card className="p-6 mt-6 bg-gradient-to-br from-[#714B67]/10 to-primary/10 border-2 border-[#714B67]/20">
                  <div className={`text-center ${language === 'ar' ? 'rtl' : ''}`}>
                    <div className="text-3xl mb-2">🏆</div>
                    <h4 className="font-black text-[#714B67] mb-1" data-testid="text-badge-title">
                      {language === 'ar' ? 'شريك أودو الفضي المعتمد' : 'Certified Odoo Silver Partner'}
                    </h4>
                    <p className="text-xs text-gray-600" data-testid="text-badge-description">
                      {language === 'ar' 
                        ? 'متخصصون في حلول أودو للأعمال السعودية'
                        : 'Specialized in Odoo Solutions for Saudi Businesses'
                      }
                    </p>
                  </div>
                </Card>
              </div>
            </aside>

            {/* Main Article Content */}
            <div className="lg:col-span-3">
              <div className={`prose prose-lg max-w-none ${language === 'ar' ? 'text-right' : ''}`}>
                
                <h1 className={`text-3xl md:text-4xl font-black text-[#000000] mb-6 ${language === 'ar' ? 'text-right' : ''}`} data-testid="text-main-title">
                  {language === 'ar' 
                    ? 'تبسيط أموال عملك مع أودو المحاسبة والمالية'
                    : 'Simplify Your Business Finances with Odoo Accounting and Finance'
                  }
                </h1>

                <Separator className="my-8" />

                {/* Introduction */}
                <h2 id="introduction" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-introduction-title">
                  {language === 'ar' ? 'مقدمة' : 'Introduction'}
                </h2>
                <p data-testid="text-introduction-content">
                  {language === 'ar'
                    ? 'في عالم الأعمال سريع الحركة اليوم، يعد الحفاظ على تنظيم أموالك أمراً ضرورياً. تواجه الشركات في المملكة العربية السعودية متطلبات متزايدة للدقة والامتثال والسرعة في إدارة حساباتها. لا يزال الكثيرون يعتمدون على جداول البيانات اليدوية أو الأنظمة المنفصلة، والتي يمكن أن تؤدي إلى تأخيرات وأخطاء.'
                    : 'In today\'s fast-moving business world, keeping your finances organized is essential. Companies in Saudi Arabia face growing demands for accuracy, compliance, and speed in managing their accounts. Many still rely on manual spreadsheets or disconnected systems, which can lead to delays and errors.'
                  }
                </p>
                <p>
                  {language === 'ar'
                    ? 'توفر أودو المحاسبة والمالية نظاماً كاملاً وسهل الاستخدام يتعامل مع كل شيء من الفواتير والمصروفات إلى التسوية المصرفية والتقارير المالية. يساعد الشركات على الامتثال لقوانين ضريبة القيمة المضافة السعودية وإدارة أموالها بكفاءة أكبر.'
                    : 'Odoo Accounting and Finance provides a complete, easy-to-use system that handles everything from invoices and expenses to bank reconciliation and financial reporting. It helps businesses stay compliant with Saudi VAT laws and manage their finances more efficiently.'
                  }
                </p>

                {/* Section 1: All-in-One Financial Management */}
                <h2 id="all-in-one" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-all-in-one-title">
                  {language === 'ar' ? '1. إدارة مالية شاملة' : '1. All-in-One Financial Management'}
                </h2>
                
                <p data-testid="text-all-in-one-content">
                  {language === 'ar'
                    ? 'يجمع أودو جميع الأنشطة المالية في منصة واحدة. يمكنك إدارة الفواتير والمصروفات والمعاملات المصرفية والتقارير دون التبديل بين الأدوات. سواء كنت تدير متجر بيع بالتجزئة أو شركة بناء أو أعمال تجارية، يمنحك أودو صورة واضحة عن أدائك المالي في الوقت الفعلي.'
                    : 'Odoo brings all financial activities into one platform. You can manage invoicing, expenses, bank transactions, and reports without switching between tools. Whether you run a retail store, construction company, or trading business, Odoo gives you a clear picture of your financial performance in real time.'
                  }
                </p>
                
                <h3 className="font-black text-[#000000]">
                  {language === 'ar' ? 'الميزات الرئيسية:' : 'Key Features:'}
                </h3>
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'إدارة دفاتر المبيعات والمشتريات والمصروفات في مكان واحد.' : 'Manage sales, purchase, and expense journals in one place.'}</li>
                  <li>{language === 'ar' ? 'تسجيل وتتبع كل معاملة بدقة.' : 'Record and track every transaction accurately.'}</li>
                  <li>{language === 'ar' ? 'التكامل مع وحدات أودو الأخرى مثل المبيعات والمخزون والمشاريع.' : 'Integrate with other Odoo modules such as Sales, Inventory, and Projects.'}</li>
                </ul>

                {/* Section 2: Automated Invoicing and Payments */}
                <h2 id="invoicing" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-invoicing-title">
                  {language === 'ar' ? '2. الفواتير والمدفوعات الآلية' : '2. Automated Invoicing and Payments'}
                </h2>

                <p data-testid="text-invoicing-content">
                  {language === 'ar'
                    ? 'يجعل أودو الفوترة بسيطة وسريعة. يمكنك إنشاء فواتير مباشرة من أوامر المبيعات وتتبع حالة الدفع وتعيين تذكيرات تلقائية للفواتير غير المدفوعة.'
                    : 'Odoo makes invoicing simple and fast. You can create invoices directly from sales orders, track payment status, and set automatic reminders for unpaid invoices.'
                  }
                </p>
                
                <h3 className="font-black text-[#000000]">
                  {language === 'ar' ? 'الفوائد للشركات السعودية:' : 'Benefits for Saudi Businesses:'}
                </h3>
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'فوترة أسرع مع حساب دقيق لضريبة القيمة المضافة.' : 'Faster invoicing with accurate VAT calculation.'}</li>
                  <li>{language === 'ar' ? 'دعم عملات متعددة وشركات متعددة.' : 'Support for multiple currencies and multiple companies.'}</li>
                  <li>{language === 'ar' ? 'التكامل مع بوابات الدفع لتحصيل سلس عبر الإنترنت.' : 'Integration with payment gateways for smooth online collections.'}</li>
                </ul>

                <p>
                  {language === 'ar'
                    ? 'يساعد هذا الشركات في الحفاظ على تدفق نقدي أفضل وتجنب تأخيرات الدفع.'
                    : 'This helps companies maintain better cash flow and avoid payment delays.'
                  }
                </p>

                {/* Section 3: Bank Synchronization and Reconciliation */}
                <h2 id="bank-sync" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-bank-title">
                  {language === 'ar' ? '3. التزامن والتسوية المصرفية' : '3. Bank Synchronization and Reconciliation'}
                </h2>

                <p data-testid="text-bank-content">
                  {language === 'ar'
                    ? 'يتصل أودو بحساباتك المصرفية لاستيراد المعاملات تلقائياً. يجعل التسوية سهلة من خلال مطابقة مدفوعاتك ومصروفاتك بسرعة ودقة.'
                    : 'Odoo connects with your bank accounts to import transactions automatically. It makes reconciliation easy by matching your payments and expenses quickly and accurately.'
                  }
                </p>
                
                <h3 className="font-black text-[#000000]">
                  {language === 'ar' ? 'الميزات:' : 'Features:'}
                </h3>
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'مزامنة تلقائية لتغذية البنك.' : 'Automatic bank feed synchronization.'}</li>
                  <li>{language === 'ar' ? 'اقتراحات تسوية ذكية.' : 'Smart reconciliation suggestions.'}</li>
                  <li>{language === 'ar' ? 'عرض لوحة المعلومات لجميع المعاملات الواردة والصادرة.' : 'Dashboard view of all incoming and outgoing transactions.'}</li>
                </ul>

                <p>
                  {language === 'ar'
                    ? 'بالنسبة للشركات في المملكة العربية السعودية التي تتعامل مع حسابات متعددة، توفر هذه الميزة الوقت وتقلل من أخطاء الإدخال اليدوي.'
                    : 'For companies in Saudi Arabia handling multiple accounts, this feature saves time and reduces manual entry errors.'
                  }
                </p>

                {/* Section 4: VAT and ZATCA Compliance */}
                <h2 id="vat-compliance" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-vat-title">
                  {language === 'ar' ? '4. امتثال ضريبة القيمة المضافة وهيئة الزكاة والضريبة والجمارك للمملكة العربية السعودية' : '4. VAT and ZATCA Compliance for Saudi Arabia'}
                </h2>

                <p data-testid="text-vat-content">
                  {language === 'ar'
                    ? 'أودو المحاسبة محلية بالكامل للمملكة العربية السعودية. يضمن الامتثال الكامل لضريبة القيمة المضافة وتكامل الفواتير الإلكترونية لهيئة الزكاة والضريبة والجمارك. يمكنك إنشاء فواتير تلبي المعايير السعودية وتتبع جميع التقارير الضريبية بسهولة.'
                    : 'Odoo Accounting is fully localized for Saudi Arabia. It ensures complete VAT compliance and ZATCA e-invoicing integration. You can generate invoices that meet Saudi standards and keep track of all tax reports easily.'
                  }
                </p>
                
                <h3 className="font-black text-[#000000]">
                  {language === 'ar' ? 'الفوائد المحلية:' : 'Local Benefits:'}
                </h3>
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'حساب تلقائي لضريبة القيمة المضافة بنسبة 15٪ على المعاملات.' : 'Automatic calculation of 15% VAT on transactions.'}</li>
                  <li>{language === 'ar' ? 'تنسيق الفواتير الإلكترونية المعتمد من قبل هيئة الزكاة والضريبة والجمارك المرحلة الثانية.' : 'E-invoicing format approved by ZATCA Phase 2.'}</li>
                  <li>{language === 'ar' ? 'قوالب فواتير باللغتين العربية والإنجليزية متاحة.' : 'Arabic and English invoice templates available.'}</li>
                </ul>

                <p>
                  {language === 'ar'
                    ? 'يضمن ذلك أن عملك يلبي جميع اللوائح الحكومية دون جهد إضافي.'
                    : 'This ensures that your business meets all government regulations without additional effort.'
                  }
                </p>

                {/* Section 5: Real-Time Financial Reporting */}
                <h2 id="reporting" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-reporting-title">
                  {language === 'ar' ? '5. التقارير المالية الفورية' : '5. Real-Time Financial Reporting'}
                </h2>
                
                <p data-testid="text-reporting-content">
                  {language === 'ar'
                    ? 'يوفر أودو تقارير مالية مفصلة محدثة دائماً. يمكنك عرض الأرباح والخسائر والميزانية العمومية وتقارير التدفق النقدي في ثوانٍ. تساعد هذه التقارير أصحاب الأعمال والمديرين على اتخاذ قرارات واثقة بناءً على بيانات دقيقة.'
                    : 'Odoo provides detailed financial reports that are always up to date. You can view profit and loss, balance sheets, and cash flow reports in seconds. These reports help business owners and managers make confident decisions based on accurate data.'
                  }
                </p>
                
                <h3 className="font-black text-[#000000]">
                  {language === 'ar' ? 'المزايا:' : 'Advantages:'}
                </h3>
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'وصول فوري إلى ملخصات مالية.' : 'Instant access to financial summaries.'}</li>
                  <li>{language === 'ar' ? 'تتبع الربحية حسب القسم.' : 'Department-wise profitability tracking.'}</li>
                  <li>{language === 'ar' ? 'تصدير التقارير إلى Excel أو PDF للاجتماعات أو عمليات التدقيق.' : 'Export reports to Excel or PDF for meetings or audits.'}</li>
                </ul>

                {/* Section 6: Integration with Other Odoo Modules */}
                <h2 id="integration" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-integration-title">
                  {language === 'ar' ? '6. التكامل مع وحدات أودو الأخرى' : '6. Integration with Other Odoo Modules'}
                </h2>

                <p data-testid="text-integration-content">
                  {language === 'ar'
                    ? 'تعمل وحدة المحاسبة والمالية مع تطبيقات أودو الأخرى مثل المبيعات والمخزون والمشاريع والموارد البشرية. كل معاملة مالية من هذه الأقسام تحدث حساباتك تلقائياً، مما يضمن الدقة الكاملة.'
                    : 'The Accounting and Finance module works with other Odoo applications such as Sales, Inventory, Projects, and HR. Every financial transaction from these departments automatically updates your accounts, ensuring complete accuracy.'
                  }
                </p>
                
                <h3 className="font-black text-[#000000]">
                  {language === 'ar' ? 'أمثلة:' : 'Examples:'}
                </h3>
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'يُنشئ أمر مبيعات مؤكد فاتورة تلقائياً.' : 'A confirmed sales order creates an invoice automatically.'}</li>
                  <li>{language === 'ar' ? 'تحدث المشتريات كلاً من المخزون وحسابات المصروفات.' : 'Purchases update both inventory and expense accounts.'}</li>
                  <li>{language === 'ar' ? 'تضاف سجلات الرواتب من الموارد البشرية مباشرة إلى دفاترك المالية.' : 'Payroll records from HR are added directly to your financial books.'}</li>
                </ul>

                <p>
                  {language === 'ar'
                    ? 'يمنحك هذا التكامل رؤية كاملة لأداء شركتك دون عمل يدوي إضافي.'
                    : 'This integration gives you a full view of your company\'s performance without extra manual work.'
                  }
                </p>

                {/* Section 7: Why Choose Odoo Accounting */}
                <h2 id="why-choose" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-why-title">
                  {language === 'ar' ? '7. لماذا تختار أودو المحاسبة' : '7. Why Choose Odoo Accounting'}
                </h2>
                
                <p data-testid="text-why-content">
                  {language === 'ar'
                    ? 'يساعد أودو الشركات السعودية على تبسيط المحاسبة وتقليل الأخطاء اليدوية والبقاء ملتزمة باللوائح. إنه مثالي للشركات الصغيرة والكبيرة التي تريد نظام محاسبة موثوق وحديث وسهل الإدارة.'
                    : 'Odoo helps Saudi businesses simplify accounting, reduce manual errors, and stay compliant with regulations. It is ideal for both small and large companies that want a reliable, modern, and easy-to-manage accounting system.'
                  }
                </p>
                
                <h3 className="font-black text-[#000000]">
                  {language === 'ar' ? 'باختصار:' : 'In summary:'}
                </h3>
                <ul className={language === 'ar' ? 'text-right' : ''}>
                  <li>{language === 'ar' ? 'لوحة معلومات بسيطة وبديهية.' : 'Simple and intuitive dashboard.'}</li>
                  <li>{language === 'ar' ? 'محلية بالكامل لضريبة القيمة المضافة السعودية وهيئة الزكاة والضريبة والجمارك.' : 'Fully localized for Saudi VAT and ZATCA.'}</li>
                  <li>{language === 'ar' ? 'رؤية مالية في الوقت الفعلي.' : 'Real-time financial visibility.'}</li>
                  <li>{language === 'ar' ? 'يعمل بسلاسة مع وحدات الأعمال الأخرى.' : 'Works smoothly with other business modules.'}</li>
                </ul>

                {/* Conclusion */}
                <h2 id="conclusion" className="scroll-mt-20 font-black text-[#000000]" data-testid="text-conclusion-title">
                  {language === 'ar' ? 'الخاتمة' : 'Conclusion'}
                </h2>
                
                <p data-testid="text-conclusion-content">
                  {language === 'ar'
                    ? 'تمنح أودو المحاسبة والمالية الشركات السعودية السيطرة الكاملة على أموالها. يساعد في إدارة الفوترة والمدفوعات والامتثال الضريبي بكفاءة، مع تقليل الوقت المستغرق في العمل اليدوي.'
                    : 'Odoo Accounting and Finance gives Saudi companies complete control over their finances. It helps manage billing, payments, and tax compliance efficiently, while reducing the time spent on manual work.'
                  }
                </p>
                
                <p>
                  {language === 'ar'
                    ? 'إذا كان عملك لا يزال يعتمد على مسك الدفاتر التقليدي أو أنظمة متعددة، فهذا هو الوقت المناسب للانتقال إلى حل محاسبي حديث وموثوق. مع أودو، يمكنك إدارة كل شيء في مكان واحد والتركيز أكثر على تنمية عملك.'
                    : 'If your business still relies on traditional bookkeeping or multiple systems, this is the right time to move to a modern and reliable accounting solution. With Odoo, you can manage everything in one place and focus more on growing your business.'
                  }
                </p>

                <Separator className="my-8" />

                {/* CTA Section */}
                <Card className="p-8 bg-gradient-to-br from-primary/5 to-[#714B67]/5 border-primary/20">
                  <div className={`text-center ${language === 'ar' ? 'rtl' : ''}`}>
                    <h3 className="text-2xl font-black text-[#000000] mb-4" data-testid="text-cta-title">
                      {language === 'ar' 
                        ? 'هل أنت مستعد لتحويل أموال عملك؟'
                        : 'Ready to Transform Your Business Finances?'
                      }
                    </h3>
                    <p className="text-gray-600 mb-6" data-testid="text-cta-description">
                      {language === 'ar'
                        ? 'تواصل مع Accurates، شريك أودو الفضي المعتمد في المملكة العربية السعودية، لبدء رحلتك مع أودو المحاسبة والمالية.'
                        : 'Connect with Accurates, your certified Odoo Silver Partner in Saudi Arabia, to start your journey with Odoo Accounting and Finance.'
                      }
                    </p>
                    <Link 
                      href={language === 'ar' ? '/ar#contact' : '/#contact'}
                      className="inline-block bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary/90 transition-colors"
                      data-testid="link-contact"
                    >
                      {language === 'ar' ? 'اتصل بنا اليوم' : 'Contact Us Today'}
                    </Link>
                  </div>
                </Card>

              </div>
            </div>
          </div>
        </article>
      </main>
    </>
  );
}

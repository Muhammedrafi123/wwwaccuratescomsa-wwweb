import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { CheckIcon } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function OdooGapAnalysis() {
  const { language } = useLanguage();
  
  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "تحليل الفجوة أودو | أكيوريت - شريك أودو معتمد" 
          : "Odoo Gap Analysis | Accurate - Certified Odoo Partner"
        }
        description={language === 'ar'
          ? "تحديد الفجوات بين متطلبات عملك وإمكانيات أودو من خلال خدمة تحليل الفجوة الشاملة الخاصة بنا."
          : "Identify the gaps between your business requirements and Odoo's capabilities with our comprehensive gap analysis service."
        }
        keywords={["Odoo Gap Analysis", "ERP Requirements Analysis", "Business Process Evaluation", "Odoo Customization"]}
      />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1ea18c] to-[#0d8d78] text-white">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className={`flex flex-col md:flex-row md:justify-between md:items-center ${language === 'ar' ? 'md:flex-row-reverse' : ''}`}>
            <div className={`md:w-1/2 mb-10 md:mb-0 ${language === 'ar' ? 'text-right' : ''}`}>
              <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                {language === 'ar' ? 'شريك أودو الفضي المعتمد' : 'CERTIFIED ODOO SILVER PARTNER'}
              </span>
              <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                {language === 'ar' ? 'تحليل الفجوة أودو' : 'Odoo Gap Analysis'}
              </h1>
              <p className={`text-lg mb-6 max-w-xl ${language === 'ar' ? 'mr-0 ml-auto' : ''}`}>
                {language === 'ar' 
                  ? 'مواءمة متطلبات عملك مع حلول أودو المناسبة من خلال تحليل الفجوة المفصل وتخطيط التنفيذ الخاص بنا.'
                  : 'Align your business requirements with the right Odoo solutions through our detailed gap analysis and implementation planning.'
                }
              </p>
            </div>
            <div className={`md:w-1/2 flex ${language === 'ar' ? 'justify-start' : 'justify-center'}`}>
              <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20 max-w-md">
                <h3 className={`text-xl font-bold mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'سد الفجوة بين احتياجات العمل وحلول تخطيط موارد المؤسسات' : 'Bridging Business Needs and ERP Solutions'}
                </h3>
                <p className={`mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? "تحليل الفجوة أودو هو عملية تقييم سير العمل الحالي للشركة ومقارنتها مع قدرات أودو لتحديد التناقضات. يساعد هذا في إنشاء استراتيجية تنفيذ، وتقليل المخاطر، وزيادة كفاءة حل أودو الخاص بك."
                    : "Odoo Gap Analysis is the process of evaluating a business current workflows and comparing them with Odoo capabilities to identify discrepancies. This helps create an implementation strategy, reduce risks, and maximize the efficiency of your Odoo solution."
                  }
                </p>
                <Button asChild size="lg" className="w-full rounded-full bg-white text-primary hover:bg-gray-100">
                  <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                    {language === 'ar' ? 'طلب تحليل الفجوة' : 'Request Gap Analysis'}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Key Elements Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className={`text-3xl font-black text-center mb-12 text-gray-900 tracking-tight ${language === 'ar' ? 'rtl' : ''}`}>
            {language === 'ar' ? 'العناصر الرئيسية لتحليل الفجوة أودو' : 'Key Elements of Odoo Gap Analysis'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Element 1 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary font-bold text-xl">
                    {language === 'ar' ? '١' : '1'}
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? 'تقييم عمليات العمل الحالية' : 'Current Business Processes Evaluation'}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? "يتم إجراء تقييم للعمليات التجارية الحالية وسير العمل والأنظمة لفهم الوضع الحالي والتحديات وتحديد الأساس للمقارنة مع قدرات أودو."
                        : "An assessment of existing business processes, workflows, and systems is conducted to understand the current situation, challenges, and identify the foundation for comparison with Odoo capabilities."
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Element 2 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary font-bold text-xl">
                    {language === 'ar' ? '٢' : '2'}
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? 'تحديد احتياجات التخصيص' : 'Defining Customization Needs'}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? "بناءً على الفجوات المحددة، يتم إنشاء خطة للتخصيصات الضرورية، تحدد المجالات التي يجب تعزيزها من خلال تطوير وحدات مخصصة، أو تعديل الوحدات الموجودة، أو تكوين ميزات أودو الأصلية."
                        : "Based on the identified gaps, a plan is created for necessary customizations, outlining which areas to enhance through custom module development, existing module modification, or configuring Odoo native features."
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Element 3 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary font-bold text-xl">
                    {language === 'ar' ? '٣' : '3'}
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? 'مراجعة الميزات القياسية لأودو' : 'Odoo Standard Features Review'}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? "يتم إجراء فحص شامل لوظائف أودو الجاهزة. تحدد هذه الخطوة ما هي الميزات القياسية المتاحة لتلبية احتياجات العمل وأين يمكن الاستفادة من قدرات أودو الأصلية."
                        : "A thorough examination of Odoo out-of-the-box functionalities is performed. This step identifies what standard features are available to meet business needs and where Odoo native capabilities can be leveraged."
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Element 4 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary font-bold text-xl">
                    {language === 'ar' ? '٤' : '4'}
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? 'التكاملات مع الأنظمة الخارجية' : 'Third-Party Integrations'}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? "تحديد ما إذا كانت هناك حاجة لدمج أودو مع تطبيقات خارجية أخرى، أو أنظمة قديمة، أو خدمات طرف ثالث، وتخطيط النهج التقني لهذه الاتصالات."
                        : "Identifying if there's a need for integrating Odoo with other external applications, legacy systems, or third-party services, and planning the technical approach for these connections."
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Element 5 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300 md:col-span-2">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary font-bold text-xl">
                    {language === 'ar' ? '٥' : '5'}
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? 'تحديد الأولويات والتخطيط' : 'Prioritization and Planning'}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? "بناءً على التأثير التجاري والتعقيد التقني، يتم تحديد أولويات الفجوات المحددة. يوفر هذا خارطة طريق واضحة للتنفيذ المرحلي، مما يتيح معالجة الوظائف الحاسمة أولاً، مع خطة شاملة لتنفيذ أودو المستمر."
                        : "Based on business impact and technical complexity, identified gaps are prioritized. This provides a clear roadmap for phased implementations, allowing critical functionalities to be addressed first, with a comprehensive plan for ongoing Odoo implementation."
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Process Section */}
      <section id="process" className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <h2 className={`text-3xl font-black text-center mb-12 text-gray-900 tracking-tight ${language === 'ar' ? 'rtl' : ''}`}>
            {language === 'ar' 
              ? 'عملية تحليل الفجوة أودو للتخصيص والتنفيذ' 
              : 'Odoo Gap Analysis Process for Customization and Implementation'
            }
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Step 1 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 4C15.864 4 19 7.136 19 11C19 14.864 15.864 18 12 18C8.136 18 5 14.864 5 11C5 7.136 8.136 4 12 4ZM12 20C16.968 20 21 15.968 21 11C21 6.032 16.968 2 12 2C7.032 2 3 6.032 3 11C3 15.968 7.032 20 12 20Z" fill="currentColor"/>
                      <path d="M11 14.414L15.414 10L14 8.586L11 11.586L9.5 10.086L8.086 11.5L11 14.414Z" fill="currentColor"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '١. تحديد الأهداف' : '1. Define Objectives'}
                  </h3>
                </div>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' 
                    ? 'تحديد أهداف العمل ومقاييس النجاح الرئيسية لمشروع تنفيذ أودو الخاص بك.'
                    : 'Establish business goals and key success metrics for your Odoo implementation project.'}
                </p>
              </div>
            </div>
            
            {/* Step 2 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 8V20.9932C21 21.5501 20.5552 22 20.0066 22H3.9934C3.44495 22 3 21.556 3 21.0082V2.9918C3 2.45531 3.4487 2 4.00221 2H14.9968L21 8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M14 2V8H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M8 17L12 13L16 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M8 13L12 17L16 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '٢. تحليل النظام الحالي' : '2. Analyze Current System'}
                  </h3>
                </div>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' 
                    ? 'توثيق سير العمل الحالي، والتبعيات، وهياكل البيانات، والمتطلبات الرئيسية للنظام الحالي الخاص بك.'
                    : 'Document existing workflows, dependencies, data structures, and key requirements of your current system.'}
                </p>
              </div>
            </div>
            
            {/* Step 3 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9 9H15M9 13H15M9 17H12M8 3H16C16.93 3 17.395 3 17.7765 3.10222C18.8117 3.37962 19.6204 4.18827 19.8978 5.22354C20 5.60504 20 6.07003 20 7V17C20 17.93 20 18.395 19.8978 18.7765C19.6204 19.8117 18.8117 20.6204 17.7765 20.8978C17.395 21 16.93 21 16 21H8C7.07003 21 6.60504 21 6.22354 20.8978C5.18827 20.6204 4.37962 19.8117 4.10222 18.7765C4 18.395 4 17.93 4 17V7C4 6.07003 4 5.60504 4.10222 5.22354C4.37962 4.18827 5.18827 3.37962 6.22354 3.10222C6.60504 3 7.07003 3 8 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '٣. تحديد الفجوات' : '3. Identify Gaps'}
                  </h3>
                </div>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' 
                    ? 'مقارنة العمليات الحالية بقدرات أودو المدمجة وتحديد المجالات التي تتطلب التخصيص أو التكامل.'
                    : 'Compare current processes to Odoo\'s built-in capabilities and identify areas requiring customization or integration.'}
                </p>
              </div>
            </div>
            
            {/* Step 4 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M11 8L13 8M11 12L13 12M11 16L13 16M7 8H7.01M7 12H7.01M7 16H7.01M5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M7 8V8.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M7 12V12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M7 16V16.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '٤. تحديد الأولويات' : '4. Prioritize Needs'}
                  </h3>
                </div>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' 
                    ? 'ترتيب الفجوات بناءً على التأثير وقابلية التنفيذ والتكلفة لتحديد أولويات التنفيذ.'
                    : 'Rank gaps based on impact, feasibility, and cost to determine implementation priorities.'}
                </p>
              </div>
            </div>
            
            {/* Step 5 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 19V13M12 13L15 16M12 13L9 16M5 5H19M5 5C3.89543 5 3 5.89543 3 7V17C3 18.1046 3.89543 19 5 19H19C20.1046 19 21 18.1046 21 17V7C21 5.89543 20.1046 5 19 5H5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '٥. اقتراح الحلول' : '5. Propose Solutions'}
                  </h3>
                </div>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' 
                    ? 'تطوير توصيات مفصلة للتخصيص أو التكامل أو سد الفجوات باستخدام وحدات أودو القياسية.'
                    : 'Develop detailed recommendations for customization, integration, or bridge gaps using standard Odoo modules.'}
                </p>
              </div>
            </div>
            
            {/* Step 6 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9 12L11 14L15 10M12 3L4.5 10.5L4.5 20.5L19.5 20.5L19.5 10.5L12 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '٦. توثيق النتائج' : '6. Document Findings'}
                  </h3>
                </div>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' 
                    ? 'إنشاء تقرير تحليل الفجوة كمخطط للتنفيذ المستقبلي وتتبع التقدم.'
                    : 'Create a gap analysis report as a blueprint for future implementation and track progress.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className={`text-3xl font-black text-center mb-12 text-gray-900 tracking-tight ${language === 'ar' ? 'rtl' : ''}`}>
            {language === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
          </h2>
          
          <div className="max-w-3xl mx-auto space-y-6">
            <div className={`bg-white rounded-lg shadow-md p-8 ${language === 'ar' ? 'border-r-4' : 'border-l-4'} border-primary relative group hover:shadow-lg transition-all duration-300`}>
              <div className={`absolute inset-0 ${language === 'ar' ? 'left-auto w-1' : 'right-auto w-1'} bg-primary/60 group-hover:bg-primary transition-colors duration-300`}></div>
              <h3 className={`text-xl font-black text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'لماذا يعتبر تحليل الفجوة مهمًا قبل تنفيذ أودو؟' 
                  : 'Why is Gap Analysis important before implementing Odoo?'}
              </h3>
              <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'نجري تحليلاً شاملاً للفجوة لتحديد التناقضات بين احتياجات عملك الحالية وقدرات أودو. تساعد هذه الخطوة الحاسمة في إنشاء خطة تنفيذ مخصصة، وتقليل مخاطر المشروع، وضمان أن الحل النهائي يتوافق تمامًا مع أهداف عملك.'
                  : 'We conduct a thorough gap analysis to identify discrepancies between your existing business needs and Odoo\'s capabilities. This crucial step helps create a tailored implementation plan, reduces project risks, and ensures that the final solution aligns perfectly with your business objectives.'}
              </p>
            </div>
            
            <div className={`bg-white rounded-lg shadow-md p-8 ${language === 'ar' ? 'border-r-4' : 'border-l-4'} border-primary relative group hover:shadow-lg transition-all duration-300`}>
              <div className={`absolute inset-0 ${language === 'ar' ? 'left-auto w-1' : 'right-auto w-1'} bg-primary/60 group-hover:bg-primary transition-colors duration-300`}></div>
              <h3 className={`text-xl font-black text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'ما هي فوائد إجراء تحليل الفجوة قبل التخصيص؟' 
                  : 'What are the benefits of performing Gap Analysis before customization?'}
              </h3>
              <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'يساعد تحليل الفجوة الشامل في تحسين التكاليف من خلال تحديد ميزات أودو القياسية التي يمكن استخدامها مقابل ما يحتاج إلى تخصيص. يخلق خارطة طريق واضحة للتنفيذ، ويساعد في تحديد أولويات جهود التطوير، ويضمن تلبية جميع احتياجات العمل الحرجة.'
                  : 'A comprehensive gap analysis helps optimize costs by identifying which Odoo standard features can be utilized versus what needs customization. It creates a clear roadmap for implementation, helps prioritize development efforts, and ensures that all critical business needs are addressed.'}
              </p>
            </div>
            
            <div className={`bg-white rounded-lg shadow-md p-8 ${language === 'ar' ? 'border-r-4' : 'border-l-4'} border-primary relative group hover:shadow-lg transition-all duration-300`}>
              <div className={`absolute inset-0 ${language === 'ar' ? 'left-auto w-1' : 'right-auto w-1'} bg-primary/60 group-hover:bg-primary transition-colors duration-300`}></div>
              <h3 className={`text-xl font-black text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'هل تحليل الفجوة ضروري إذا كانت لدينا احتياجات واضحة لوحدات أودو؟' 
                  : 'Is Gap Analysis necessary if we have clear Odoo module needs?'}
              </h3>
              <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'نعم، حتى عندما تحدد وحدات معينة، يساعد تحليل الفجوة في الكشف عن الترابط بين الوحدات، ويكشف عن إمكانات تحسين سير العمل، ويضمن أن الوحدات المختارة ستعمل معًا بسلاسة لتلبية متطلبات عملك دون فجوات وظيفية غير متوقعة.'
                  : 'Yes, even when you have identified specific modules, a gap analysis helps uncover interdependencies between modules, reveals potential workflow optimizations, and ensures that the selected modules will work together seamlessly to meet your business requirements without unexpected functionality gaps.'}
              </p>
            </div>
            
            <div className={`bg-white rounded-lg shadow-md p-8 ${language === 'ar' ? 'border-r-4' : 'border-l-4'} border-primary relative group hover:shadow-lg transition-all duration-300`}>
              <div className={`absolute inset-0 ${language === 'ar' ? 'left-auto w-1' : 'right-auto w-1'} bg-primary/60 group-hover:bg-primary transition-colors duration-300`}></div>
              <h3 className={`text-xl font-black text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'كم من الوقت سيستغرق تحليل الفجوة؟' 
                  : 'How much time will a Gap Analysis take?'}
              </h3>
              <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'تعتمد المدة على حجم وتعقيد مؤسستك. بالنسبة للشركات الصغيرة والمتوسطة، يستغرق تحليل الفجوة الشامل عادة من 2 إلى 4 أسابيع. أما بالنسبة للمؤسسات الكبيرة ذات العمليات المعقدة، فقد تمتد إلى 4-8 أسابيع. يضمن نهجنا المنظم تحليلاً فعالاً دون المساس بالشمولية.'
                  : 'The duration depends on your organization\'s size and complexity. For small to medium businesses, a comprehensive gap analysis typically takes 2-4 weeks. For larger enterprises with complex processes, it may extend to 4-8 weeks. Our structured approach ensures efficient analysis without compromising thoroughness.'}
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="8" height="8" patternUnits="userSpaceOnUse">
                <path d="M 8 0 L 0 0 0 8" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className={`text-3xl md:text-4xl font-black mb-6 tracking-tight max-w-3xl mx-auto ${language === 'ar' ? 'rtl' : ''}`}>
            {language === 'ar'
              ? 'هل أنت مستعد لتحديد الفجوات بين عمليات عملك وقدرات أودو؟'
              : 'Are you ready to identify the gaps between your business process and Odoo\'s capabilities?'
            }
          </h2>
          
          <p className={`text-lg mb-10 max-w-2xl mx-auto ${language === 'ar' ? 'rtl' : ''}`}>
            {language === 'ar'
              ? 'سيقوم فريق الخبراء لدينا بإجراء تحليل شامل لضمان توافق تنفيذ أودو تمامًا مع احتياجات وأهداف عملك.'
              : 'Our expert team will conduct a comprehensive analysis to ensure your Odoo implementation perfectly aligns with your business needs and goals.'
            }
          </p>
          
          <div className={`flex flex-col sm:flex-row justify-center gap-4 items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <Button asChild size="lg" variant="secondary" className="rounded-full shadow-lg">
              <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                {language === 'ar' ? 'ابدأ الآن' : 'Get Started'}
              </Link>
            </Button>
            
            <Button asChild size="lg" variant="ghost" className="rounded-full border-2 border-white text-white hover:bg-white/10">
              <Link href={language === 'ar' ? '/ar/services' : '/services'}>
                {language === 'ar' ? 'استكشاف الخدمات الأخرى' : 'Explore Other Services'}
              </Link>
            </Button>
          </div>
          
          <div className="mt-12 flex flex-wrap justify-center gap-8">
            <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <div className={`bg-white/20 rounded-full p-2 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}>
                <CheckIcon className="w-5 h-5" />
              </div>
              <span>{language === 'ar' ? 'خبراء أودو معتمدون' : 'Certified Odoo Experts'}</span>
            </div>
            <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <div className={`bg-white/20 rounded-full p-2 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}>
                <CheckIcon className="w-5 h-5" />
              </div>
              <span>{language === 'ar' ? 'خطة تنفيذ مخصصة' : 'Tailored Implementation Plan'}</span>
            </div>
            <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <div className={`bg-white/20 rounded-full p-2 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}>
                <CheckIcon className="w-5 h-5" />
              </div>
              <span>{language === 'ar' ? 'دعم محلي في المملكة العربية السعودية' : 'Local Saudi Arabia Support'}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  CheckIcon, 
  ArrowRightLeftIcon, 
  DatabaseIcon, 
  ServerIcon,
  SlidersIcon,
  BarChart2Icon,
  ShieldIcon
} from "lucide-react";

export default function OdooMigration() {
  const { language } = useLanguage();
  
  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "خدمات ترحيل أودو في المملكة العربية السعودية | أكيوريت - شريك معتمد" 
          : "Odoo Migration Services in Saudi Arabia | Accurate - Certified Partner"
        }
        description={language === 'ar'
          ? "خدمات ترحيل أودو المتخصصة في المملكة العربية السعودية. نقل بياناتك بسلاسة من الأنظمة القديمة إلى أودو ERP مع الحد الأدنى من التعطيل لعمليات عملك."
          : "Expert Odoo migration services in Saudi Arabia. Seamlessly transfer your data from legacy systems to Odoo ERP with minimal disruption to your business operations."
        }
        keywords={language === 'ar'
          ? ["ترحيل أودو السعودية", "ترحيل بيانات ERP", "ترحيل النظام القديم", "شريك أودو السعودية", "خدمات نقل البيانات"]
          : ["Odoo Migration Saudi Arabia", "ERP Data Migration", "Legacy System Migration", "Odoo Partner Saudi", "Data Transfer Services"]
        }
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
                {language === 'ar' ? 'ترحيل أودو' : 'Odoo Migration'}
              </h1>
              <p className="text-lg mb-6 max-w-xl">
                {language === 'ar' 
                  ? 'خدمات ترحيل البيانات بسلاسة من أنظمتك القديمة إلى أودو ERP مع الحد الأدنى من تعطيل الأعمال.'
                  : 'Seamless data migration services from your legacy systems to Odoo ERP with minimal business disruption.'}
              </p>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20 max-w-md">
                <h3 className={`text-xl font-bold mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'ترحيل أودو: مرحلة انتقالية' : 'Odoo Migration: A Transition Phase'}
                </h3>
                <p className={`mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يتضمن ترحيل البيانات إلى أودو نقل معلومات الأعمال الحيوية مثل بيانات العملاء والسجلات المالية والمخزون وتكوينات التشغيل من برنامجك الحالي إلى منصة أودو ERP. تتطلب هذه المرحلة الانتقالية الأساسية خبرة لضمان سلامة البيانات مع ضمان انتقال سلس ووصول غير منقطع إلى معلومات الأعمال الحيوية.'
                    : 'Data Migration to Odoo involves transferring vital business information such as customer data, financial records, inventory, and operational configurations from your existing software into the Odoo ERP platform. This essential transition requires expertise to ensure data integrity while ensuring a smooth transition and uninterrupted access to critical business information.'
                  }
                </p>
                <Button asChild size="lg" className="w-full rounded-full bg-white text-primary hover:bg-gray-100">
                  <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                    {language === 'ar' ? 'طلب استشارة ترحيل' : 'Request Migration Consultation'}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Why Data Migration Is Important */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-12 text-gray-900 tracking-tight">
            {language === 'ar' ? 'لماذا ترحيل البيانات مهم؟' : 'Why is Data Migration Important?'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Benefit 1 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="bg-primary/10 p-4 rounded-lg text-primary mb-2">
                    <ArrowRightLeftIcon className="h-10 w-10" />
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? 'استمرارية العمليات' : 'Continuity of Operations'}
                  </h3>
                  <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'الحفاظ على البيانات التاريخية أمر بالغ الأهمية لاستمرارية الأعمال. يضمن ترحيل أودو الحد الأدنى من الاضطرابات في تدفق العمليات دون فقدان الوصول إلى المعلومات الحيوية. هذا يمكن من اتخاذ قرارات أسرع ومستندة إلى البيانات بناءً على بيانات شاملة.'
                      : 'Preserving historical data is crucial for business continuity. Odoo migration ensures minimal disruption to your operational flow without losing access to critical information. This enables faster, data-informed decisions based on comprehensive data.'
                    }
                  </p>
                </div>
              </div>
            </div>
            
            {/* Benefit 2 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="bg-primary/10 p-4 rounded-lg text-primary mb-2">
                    <DatabaseIcon className="h-10 w-10" />
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? 'مركزية البيانات' : 'Data Centralization'}
                  </h3>
                  <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'يؤدي ترحيل البيانات إلى أودو إلى توحيد جميع معلومات الأعمال في مستودع واحد، مما يحسن بشكل كبير المرجعية والوصول وكفاءة التشغيل. يساعد هذا التكامل على توحيد وتحسين المعلومات الضرورية.'
                      : 'Migrating data to Odoo consolidates all business information into a single repository, significantly improving reference, accessibility, and operational efficiency. This integration helps standardize and improve necessary information.'
                    }
                  </p>
                </div>
              </div>
            </div>
            
            {/* Benefit 3 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="bg-primary/10 p-4 rounded-lg text-primary mb-2">
                    <BarChart2Icon className="h-10 w-10" />
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? 'اتخاذ قرارات مستنيرة' : 'Informed Decision Making'}
                  </h3>
                  <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                    {language === 'ar'
                      ? 'مع رؤية كاملة للبيانات التاريخية، يمكن للإدارة اتخاذ قرارات استراتيجية أفضل وأكثر استنارة تدفع نمو الأعمال. تضيف أدوات التقارير في أودو قيمة إلى هذه العملية من خلال ضمان نقل جميع المعلومات ذات الصلة من الأنظمة القديمة.'
                      : 'With a complete view of historical data, management can make better and more informed strategic decisions that drive business growth. Odoo\'s reporting tools add value to this process by ensuring that all relevant information is transferred from legacy systems.'
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Migration Process */}
      <section id="migration-process" className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-12 text-gray-900 tracking-tight">
            {language === 'ar' ? 'عملية ترحيل البيانات لدينا' : 'Our Data Migration Process'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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
                    {language === 'ar' ? '١. التقييم' : '1. Assessment'}
                  </h3>
                </div>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تحليل شامل لأنظمتك الحالية وهياكل البيانات ومتطلبات التكامل لتطوير استراتيجية ترحيل شاملة مصممة خصيصًا لاحتياجات عملك.'
                    : 'Thorough analysis of your current systems, data structures, and integration requirements to develop a comprehensive migration strategy tailored to your business needs.'
                  }
                </p>
              </div>
            </div>
            
            {/* Step 2 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9 9H15M9 12H15M9 15H12M17 3H7C5.89543 3 5 3.89543 5 5V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V5C19 3.89543 18.1046 3 17 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '٢. تعيين البيانات' : '2. Data Mapping'}
                  </h3>
                </div>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'رسم خريطة دقيقة لحقول بياناتك القديمة إلى هياكل أودو المقابلة، مما يضمن نقل جميع المعلومات الحيوية بشكل صحيح وتنسيقها بالشكل المناسب.'
                    : 'Meticulous mapping of your legacy data fields to corresponding Odoo structures, ensuring all critical information is properly transferred and formatted correctly.'
                  }
                </p>
              </div>
            </div>
            
            {/* Step 3 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 7.35304L21 16.647C21 16.8649 20.8819 17.0656 20.6914 17.1715L12.2914 21.8381C12.1102 21.9388 11.8898 21.9388 11.7086 21.8381L3.30861 17.1715C3.11814 17.0656 3 16.8649 3 16.647L2.99998 7.35304C2.99998 7.13514 3.11812 6.93437 3.3086 6.82855L11.7086 2.16188C11.8898 2.06121 12.1102 2.06121 12.2914 2.16188L20.6914 6.82855C20.8818 6.93437 21 7.13514 21 7.35304Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M3.52844 7.29374L11.7086 11.8382C11.8898 11.9388 12.1102 11.9388 12.2914 11.8382L20.5 7.27777" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12 21L12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '٣. الترحيل التجريبي' : '3. Test Migration'}
                  </h3>
                </div>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'نقوم بإجراء ترحيل تجريبي لتحديد ومعالجة أي مشاكل محتملة قبل المضي قدمًا في عملية نقل البيانات الفعلية، مما يقلل المخاطر على عمليات عملك.'
                    : 'We perform a test migration to identify and resolve any potential issues before proceeding with the actual data transfer, minimizing risk to your business operations.'
                  }
                </p>
              </div>
            </div>
            
            {/* Step 4 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '٤. الترحيل الكامل' : '4. Full Migration'}
                  </h3>
                </div>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'بمجرد اكتمال الاختبار، نقوم بتنفيذ ترحيل البيانات الكامل وفقًا للخطة المحددة، مع مراقبة دقيقة لضمان سلامة البيانات طوال العملية.'
                    : 'Once testing is complete, we execute the full data migration according to the established plan, with careful monitoring to ensure data integrity throughout the process.'
                  }
                </p>
              </div>
            </div>
            
            {/* Step 5 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9 11L12 14L22 4M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '٥. التحقق' : '5. Validation'}
                  </h3>
                </div>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'إجراءات تحقق شاملة للتأكد من أن جميع البيانات قد تم ترحيلها بشكل صحيح وتعمل بشكل سليم في بيئة أودو الجديدة.'
                    : 'Comprehensive verification procedures to confirm that all data has been correctly migrated and is functioning properly in the new Odoo environment.'
                  }
                </p>
              </div>
            </div>
            
            {/* Step 6 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 16V12M12 8H12.01M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '٦. دعم ما بعد الترحيل' : '6. Post-Migration Support'}
                  </h3>
                </div>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'مساعدة وتدريب مستمر لمساعدة فريقك على التكيف مع النظام الجديد ومعالجة أي مشكلات قد تنشأ خلال فترة الانتقال.'
                    : 'Ongoing assistance and training to help your team adapt to the new system and address any issues that may arise during the transition period.'
                  }
                </p>
              </div>
            </div>
            
            {/* Step 7 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17 7L15 20L12 17L9 20L7 7M22 10H2M22 7H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '٧. التوثيق' : '7. Documentation'}
                  </h3>
                </div>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'توثيق مفصل لعملية الترحيل، وتعيينات البيانات، وأي تكوينات مخصصة لتكون بمثابة مرجع لتحديثات أو توسيعات النظام المستقبلية.'
                    : 'Detailed documentation of the migration process, data mappings, and any custom configurations to serve as a reference for future system updates or expansions.'
                  }
                </p>
              </div>
            </div>
            
            {/* Step 8 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M13 10V3L4 14H11V21L20 10H13Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '٨. تحسين الأداء' : '8. Performance Optimization'}
                  </h3>
                </div>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'ضبط نظام أودو بناءً على أنماط البيانات الخاصة بك ومتطلبات الاستخدام لضمان الأداء الأمثل وتجربة المستخدم.'
                    : 'Fine-tuning of the Odoo system based on your specific data patterns and usage requirements to ensure optimal performance and user experience.'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Data Security Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className={`text-3xl font-black text-gray-900 mb-6 tracking-tight ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'ضمان أمن البيانات أثناء الترحيل'
                  : 'Ensuring Data Security During Migration'
                }
              </h2>
              <p className={`text-gray-700 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'في أكيوريت، نعطي الأولوية لأمن وسلامة بيانات عملك طوال عملية الترحيل. يضمن نهجنا الشامل لحماية البيانات بقاء معلوماتك القيمة آمنة أثناء الانتقال إلى أودو.'
                  : 'At Accurate, we prioritize the security and integrity of your business data throughout the migration process. Our comprehensive approach to data protection ensures that your valuable information remains safe during the transition to Odoo.'
                }
              </p>
              <p className={`text-gray-700 mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'نقوم بتنفيذ إجراءات أمنية رائدة في الصناعة لحماية بياناتك من الوصول غير المصرح به أو التلف أو الفقدان أثناء الترحيل. يتبع فريقنا المتمرس بروتوكولات صارمة للحفاظ على سلامة البيانات وسريتها في كل خطوة.'
                  : 'We implement industry-leading security measures to safeguard your data against unauthorized access, corruption, or loss during migration. Our experienced team follows strict protocols to maintain data integrity and confidentiality at every step.'
                }
              </p>
              <div className="space-y-3">
                <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse justify-end' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                  <span className="text-gray-700">
                    {language === 'ar' ? 'بروتوكولات نقل البيانات الآمنة' : 'Secure data transfer protocols'}
                  </span>
                </div>
                <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse justify-end' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                  <span className="text-gray-700">
                    {language === 'ar' ? 'تشفير المعلومات الحساسة' : 'Encryption of sensitive information'}
                  </span>
                </div>
                <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse justify-end' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                  <span className="text-gray-700">
                    {language === 'ar' ? 'نسخ احتياطية منتظمة طوال العملية' : 'Regular backups throughout the process'}
                  </span>
                </div>
                <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse justify-end' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                  <span className="text-gray-700">
                    {language === 'ar' ? 'ضوابط الوصول المستندة إلى الأدوار' : 'Role-based access controls'}
                  </span>
                </div>
                <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse justify-end' : ''}`}>
                  <CheckIcon className={`h-5 w-5 text-primary ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                  <span className="text-gray-700">
                    {language === 'ar' ? 'سجلات تدقيق شاملة' : 'Comprehensive audit trails'}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 w-full max-w-md">
                <div className="flex justify-center mb-6">
                  <div className="bg-primary/10 p-4 rounded-full">
                    <ShieldIcon className="h-10 w-10 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-black mb-4 text-center text-gray-900">
                  {language === 'ar' ? 'التزاماتنا الأمنية' : 'Our Security Commitments'}
                </h3>
                <ul className="space-y-3">
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                    <span className="text-gray-700">
                      {language === 'ar' ? 'اتفاقيات سرية صارمة تحمي بيانات عملك' : 'Strict confidentiality agreements protecting your business data'}
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                    <span className="text-gray-700">
                      {language === 'ar' ? 'الامتثال للوائح حماية البيانات العالمية' : 'Compliance with global data protection regulations'}
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                    <span className="text-gray-700">
                      {language === 'ar' ? 'بيئات خوادم آمنة لعمليات نقل البيانات' : 'Secure server environments for data transfer operations'}
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                    <span className="text-gray-700">
                      {language === 'ar' ? 'تقنيات متقدمة للتحقق من صحة البيانات للحفاظ على السلامة' : 'Advanced data validation techniques to maintain integrity'}
                    </span>
                  </li>
                  <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
                    <CheckIcon className={`h-5 w-5 text-primary mt-0.5 shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                    <span className="text-gray-700">
                      {language === 'ar' ? 'المراقبة المستمرة خلال عملية الترحيل بأكملها' : 'Continuous monitoring during the entire migration process'}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-12 text-gray-900 tracking-tight">
            {language === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
          </h2>
          
          <div className="max-w-3xl mx-auto space-y-6">
            <div className={`bg-white rounded-lg shadow-md p-8 ${language === 'ar' ? 'border-r-4' : 'border-l-4'} border-primary relative group hover:shadow-lg transition-all duration-300`}>
              <div className={`absolute inset-0 ${language === 'ar' ? 'left-auto' : 'right-auto'} w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300`}></div>
              <h3 className={`text-xl font-black text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'ما هي خدمات ترحيل بيانات أودو التي تقدمها أكيوريت؟'
                  : 'What Odoo data migration services does Accurate offer?'
                }
              </h3>
              <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'تقدم أكيوريت خدمات شاملة لترحيل بيانات أودو بما في ذلك ترحيل الأنظمة القديمة، ونقل قواعد البيانات، وتنظيف البيانات وإعادة هيكلتها، وتعيين الحقول، والترحيل التجريبي، ودعم ما بعد الترحيل. يتعامل فريق الخبراء لدينا مع عمليات الترحيل من أنظمة مختلفة بما في ذلك SAP، و Oracle، و Microsoft Dynamics، و QuickBooks، والحلول المخصصة.'
                  : 'Accurate provides comprehensive Odoo data migration services including legacy system migration, database transfers, data cleansing and restructuring, field mapping, test migrations, and post-migration support. Our expert team handles migrations from various systems including SAP, Oracle, Microsoft Dynamics, QuickBooks, and custom-built solutions.'
                }
              </p>
            </div>
            
            <div className={`bg-white rounded-lg shadow-md p-8 ${language === 'ar' ? 'border-r-4' : 'border-l-4'} border-primary relative group hover:shadow-lg transition-all duration-300`}>
              <div className={`absolute inset-0 ${language === 'ar' ? 'left-auto' : 'right-auto'} w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300`}></div>
              <h3 className={`text-xl font-black text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'لماذا يجب أن نختار أكيوريت لترحيل بيانات أودو؟'
                  : 'Why should we choose Accurate for Odoo data migration?'
                }
              </h3>
              <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'كشريك أودو الفضي المعتمد مع خبرة واسعة في السوق السعودي، نجمع بين الخبرة التقنية والمعرفة المحلية لضمان عمليات ترحيل سلسة. يفهم فريقنا تعقيدات نقل البيانات، بما في ذلك متطلبات اللغة العربية، وممارسات الأعمال المحلية، واحتياجات الامتثال التنظيمي. نركز على تقليل تعطيل الأعمال مع تعظيم سلامة البيانات.'
                  : 'As a certified Odoo Silver Partner with extensive experience in the Saudi Arabian market, we combine technical expertise with local knowledge to ensure smooth migrations. Our team understands the complexities of data transfer, including Arabic language requirements, local business practices, and regulatory compliance needs. We focus on minimizing business disruption while maximizing data integrity.'
                }
              </p>
            </div>
            
            <div className={`bg-white rounded-lg shadow-md p-8 ${language === 'ar' ? 'border-r-4' : 'border-l-4'} border-primary relative group hover:shadow-lg transition-all duration-300`}>
              <div className={`absolute inset-0 ${language === 'ar' ? 'left-auto' : 'right-auto'} w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300`}></div>
              <h3 className={`text-xl font-black text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'كيف تتعامل شركتكم مع جودة البيانات أثناء الترحيل؟'
                  : 'How does your company handle data quality during migration?'
                }
              </h3>
              <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'نقوم بتنفيذ عملية صارمة لضمان جودة البيانات طوال عملية الترحيل. يتضمن ذلك تقييمًا شاملاً للبيانات قبل الترحيل، وتنظيف البيانات غير المتسقة أو المكررة، والتحقق من صحة تعيين الحقول، وعمليات ترحيل تجريبية متعددة، والتحقق الشامل بعد الترحيل. نقدم أيضًا أدوات وعمليات لإدارة جودة البيانات المستمرة في بيئة أودو الجديدة.'
                  : 'We implement a rigorous data quality assurance process throughout the migration. This includes thorough pre-migration data assessment, cleansing of inconsistent or duplicate data, field-by-field mapping validation, multiple test migrations, and comprehensive post-migration verification. We also provide tools and processes for ongoing data quality management in your new Odoo environment.'
                }
              </p>
            </div>
            
            <div className={`bg-white rounded-lg shadow-md p-8 ${language === 'ar' ? 'border-r-4' : 'border-l-4'} border-primary relative group hover:shadow-lg transition-all duration-300`}>
              <div className={`absolute inset-0 ${language === 'ar' ? 'left-auto' : 'right-auto'} w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300`}></div>
              <h3 className={`text-xl font-black text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'كيف نبدأ بعملية ترحيل البيانات الخاصة بنا؟'
                  : 'How do we get started with our data migration process?'
                }
              </h3>
              <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'البدء بسيط. اتصل بنا للحصول على استشارة أولية حيث سنقوم بتقييم أنظمتك الحالية واحتياجات الترحيل. ثم سنقوم بتطوير خطة ترحيل مفصلة مصممة خصيصًا لعملك، بما في ذلك الجدول الزمني، ومتطلبات الموارد، واستراتيجيات تخفيف المخاطر. يضمن نهجنا المنظم خارطة طريق واضحة لعملية الترحيل بأكملها.'
                  : 'Getting started is simple. Contact us for an initial consultation where we\'ll assess your current systems and migration needs. We\'ll then develop a detailed migration plan tailored to your business, including timeline, resource requirements, and risk mitigation strategies. Our structured approach ensures a clear roadmap for the entire migration process.'
                }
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
              ? 'هل أنت مستعد لترحيل بياناتك إلى أودو؟'
              : 'Ready to Migrate Your Data to Odoo?'
            }
          </h2>
          
          <p className={`text-lg mb-10 max-w-2xl mx-auto ${language === 'ar' ? 'rtl' : ''}`}>
            {language === 'ar'
              ? 'اتصل بنا اليوم لجدولة استشارة ومعرفة كيف يمكننا جعل انتقالك إلى أودو سلسًا وخاليًا من المتاعب. فريق الخبراء لدينا مستعد لإرشادك خلال كل خطوة من عملية الترحيل.'
              : 'Contact us today to schedule a consultation and learn how we can make your transition to Odoo smooth and hassle-free. Our expert team is ready to guide you through every step of the migration process.'
            }
          </p>
          
          <div className={`flex flex-col sm:flex-row justify-center gap-4 items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <Button asChild size="lg" variant="secondary" className="rounded-full shadow-lg">
              <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                {language === 'ar' ? 'اتصل بنا' : 'Contact Us'}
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
              <span>{language === 'ar' ? 'ضمان أمن البيانات' : 'Data Security Guaranteed'}</span>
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
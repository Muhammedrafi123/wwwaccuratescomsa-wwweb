import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { 
  CheckIcon, 
  WrenchIcon, 
  RefreshCwIcon, 
  DatabaseIcon,
  ClockIcon,
  FileTextIcon,
  GraduationCapIcon
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function OdooCustomization() {
  const { language } = useLanguage();
  
  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "خدمات تخصيص أودو | أكيوريت - شريك أودو معتمد" 
          : "Odoo Customization Services | Accurate - Certified Odoo Partner"
        }
        description={language === 'ar'
          ? "قم بتخصيص حل أودو لتخطيط موارد المؤسسات ليلبي متطلبات عملك بالضبط مع خدمات التخصيص الخبيرة لدينا في المملكة العربية السعودية."
          : "Tailor your Odoo ERP solution to meet your exact business requirements with our expert customization services in Saudi Arabia."
        }
        keywords={["Odoo Customization", "Odoo Module Development", "Workflow Automation", "Data Migration", "Custom ERP Development"]}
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
                {language === 'ar' ? 'تخصيص أودو' : 'Odoo Customization'}
              </h1>
              <p className={`text-lg mb-6 max-w-xl ${language === 'ar' ? 'mr-0 ml-auto' : ''}`}>
                {language === 'ar' 
                  ? 'حلول أودو مصممة خصيصًا لتلبية احتياجات عملك، وتبسيط العمليات وتعزيز الكفاءة.'
                  : 'Tailored Odoo solutions designed specifically for your business needs, streamlining operations and maximizing efficiency.'}
              </p>
            </div>
            <div className={`md:w-1/2 flex ${language === 'ar' ? 'justify-start' : 'justify-center'}`}>
              <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20 max-w-md">
                <h3 className={`text-xl font-bold mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'تخصيص أنظمة تخطيط موارد المؤسسات لاحتياجات عملك' : 'Tailoring ERP to Your Business Needs'}
                </h3>
                <p className={`mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يتضمن تخصيص أودو تعديل وتوسيع الميزات القياسية لنظام أودو لتخطيط موارد المؤسسات لتلبية المتطلبات الفريدة لعملك. يقوم فريق الخبراء لدينا بإنشاء سير عمل، وعمليات، ووحدات مخصصة تلبي الاحتياجات المحددة لمجال صناعتك.'
                    : 'Odoo Customization involves modifying and extending the standard features of the Odoo ERP system to meet your business\'s unique requirements. Our expert team creates custom workflows, processes, and modules that satisfy the specific needs of your industry domain.'}
                </p>
                <Button asChild size="lg" className="w-full rounded-full bg-white text-primary hover:bg-gray-100">
                  <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                    {language === 'ar' ? 'طلب التخصيص' : 'Request Customization'}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Services Section */}
      <section id="services" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className={`text-3xl font-black text-center mb-12 text-gray-900 tracking-tight ${language === 'ar' ? 'rtl' : ''}`}>
            {language === 'ar' ? 'خدمات تخصيص أودو لدينا' : 'Our Odoo Customization Services'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Service 1 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <FileTextIcon className="h-6 w-6" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? '١. تحليل عمليات العمل' : '1. Business Process Analysis'}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? 'تحليل شامل لعمليات عملك وإجراءاتك. هذا هو الأساس للتخصيص الناجح، حيث يساعدنا على فهم متطلباتك المحددة وأوجه القصور في الكفاءة.'
                        : 'A comprehensive analysis of your business operations and processes. This is the foundation for successful customization, as it helps us understand your specific requirements and inefficiencies.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Service 2 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <WrenchIcon className="h-6 w-6" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? '٢. تطوير وحدات مخصصة' : '2. Custom Module Development'}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? 'إذا كانت وحدات أودو القياسية لا تغطي متطلباتك الفريدة، يمكننا إنشاء وحدات مخصصة أو تحسين الوحدات الموجودة. يقوم مطورونا ببناء حلول متوافقة تمامًا مع احتياجات عملك الخاصة، مع دمج ميزات مصممة خصيصًا لسير عمل العمليات لديك.'
                        : 'If the standard Odoo modules do not cover your unique requirements, we can create custom modules or enhance existing ones. Our developers build solutions perfectly aligned with your business-specific needs, incorporating features specifically built for your operational workflow.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Service 3 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <RefreshCwIcon className="h-6 w-6" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? '٣. أتمتة سير العمل' : '3. Workflow Automation'}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? 'تبسيط عمليات عملك لتوفير الوقت وتقليل الأخطاء. نقوم بتكوين سير عمل آلي للمساعدة في إدارة العمليات بكفاءة أكبر، مما يقلل الحاجة إلى التدخل اليدوي ويضمن إكمال المهام بسرعة ودقة.'
                        : 'Streamline your business processes to save time and reduce errors. We configure automated workflows to help manage processes more efficiently, reducing the need for manual intervention and ensuring tasks are completed promptly and accurately.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Service 4 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <DatabaseIcon className="h-6 w-6" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? '٤. خدمات ترحيل البيانات' : '4. Data Migration Services'}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? 'غالبًا، عند تنفيذ نظام جديد لتخطيط موارد المؤسسات، تكون هناك حاجة لترحيل البيانات من الأنظمة القديمة. نحن نضمن ترحيل بياناتك إلى أودو بسلاسة دون فقدان المعلومات، من خلال تطوير وتنفيذ نهج منهجي للبيانات طوال عملية الترحيل.'
                        : 'Often, when implementing a new ERP system, there is a need to migrate data from legacy systems. We ensure your data is migrated into Odoo smoothly with no loss of information, developing and implementing a systematic approach to data throughout the migration process.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Service 5 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <ClockIcon className="h-6 w-6" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? '٥. الدعم والصيانة المستمرة' : '5. Ongoing Support & Maintenance'}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? 'بعد التخصيص والتنفيذ الأولي، نقدم دعمًا مستمرًا لضمان تشغيل نظام تخطيط موارد المؤسسات الخاص بك بسلاسة. تحافظ التحديثات والتحسينات المنتظمة على تشغيل النظام بأعلى كفاءة، ومعالجة أي مشكلات فور ظهورها.'
                        : 'Beyond customization and initial implementation, we provide continuous support to ensure your ERP system runs smoothly. Regular updates and optimizations keep the system operating at peak efficiency, addressing any issues promptly as they arise.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Service 6 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className={`flex items-start gap-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <GraduationCapIcon className="h-6 w-6" />
                  </div>
                  <div className={language === 'ar' ? 'text-right' : ''}>
                    <h3 className="text-xl font-black mb-3 text-gray-900">
                      {language === 'ar' ? '٦. التدريب والتوثيق' : '6. Training & Documentation'}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {language === 'ar'
                        ? 'ضمان استفادة المستخدمين من أودو بأقصى قدر ممكن من خلال خدمات التدريب الشاملة لدينا. نقدم برامج تدريبية مخصصة مصممة لأدوار المستخدمين المختلفة داخل مؤسستك، إلى جانب وثائق مفصلة للرجوع إليها في المستقبل.'
                        : 'Ensuring users can make the most of Odoo with our comprehensive training services. We provide customized training programs tailored to different user roles within your organization, along with detailed documentation for future reference.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Development Process Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <h2 className={`text-3xl font-black text-center mb-12 text-gray-900 tracking-tight ${language === 'ar' ? 'rtl' : ''}`}>
            {language === 'ar' ? 'عملية تطوير تخصيص أودو' : 'Odoo Customization Development Process'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19.7997 12.6C19.7997 16.7833 16.5664 20.2 12.4997 20.2C8.43306 20.2 5.19973 16.7833 5.19973 12.6C5.19973 8.41675 8.43306 5 12.4997 5C16.5664 5 19.7997 8.41675 19.7997 12.6Z" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M15.4665 12.6026L11.0499 12.6014L9.53276 14.1998" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M11.0352 12.5837L9.51807 11.0004" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '١. جمع المتطلبات' : '1. Requirements Gathering'}
                  </h3>
                </div>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'نعمل بشكل وثيق مع فريقك لفهم احتياجات عملك وعملياته ونقاط الألم التي تحتاج إلى معالجة من خلال التخصيص.'
                    : 'We work closely with your team to understand your business needs, processes, and pain points that need to be addressed through customization.'}
                </p>
              </div>
            </div>
            
            {/* Step 2 */}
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
                    {language === 'ar' ? '٢. التحليل والتخطيط' : '2. Analysis & Planning'}
                  </h3>
                </div>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يقوم فريقنا بتحليل متطلباتك وإنشاء خطة شاملة توضح نطاق ومدة وموارد مشروع التخصيص المطلوبة.'
                    : 'Our team analyzes your requirements and creates a comprehensive plan outlining the scope, timeline, and resources needed for the customization project.'}
                </p>
              </div>
            </div>
            
            {/* Step 3 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 21.5L3 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M21 21.5L21 10M21 2.5L21 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M12 21.5L12 14M12 2.5L12 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M12 10C12 11.1046 11.1046 12 10 12C8.89543 12 8 11.1046 8 10C8 8.89543 8.89543 8 10 8C11.1046 8 12 8.89543 12 10Z" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M21 6C21 7.10457 20.1046 8 19 8C17.8954 8 17 7.10457 17 6C17 4.89543 17.8954 4 19 4C20.1046 4 21 4.89543 21 6Z" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M12 18C12 19.1046 11.1046 20 10 20C8.89543 20 8 19.1046 8 18C8 16.8954 8.89543 16 10 16C11.1046 16 12 16.8954 12 18Z" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '٣. التصميم والتطوير' : '3. Design & Development'}
                  </h3>
                </div>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'نقوم بتصميم وتطوير الميزات المخصصة أو الوحدات أو سير العمل وفقًا للمواصفات، مع ضمان تكاملها بسلاسة مع وظائف أودو القياسية.'
                    : 'We design and develop the custom features, modules, or workflows according to the specifications, ensuring they integrate seamlessly with the standard Odoo functionality.'}
                </p>
              </div>
            </div>
            
            {/* Step 4 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M18.9445 9.1875L14.9445 5.1875M18.9445 9.1875L13.946 14.1859C13.2873 14.8446 12.4878 15.2915 11.6095 15.4583L9.25073 15.877L8.12573 13.5208L8.12573 13.5208C8.29252 12.6426 8.73941 11.843 9.39812 11.1843L14.3966 6.18583M18.9445 9.1875L14.3966 6.18583" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                      <path d="M20.5 12C20.5 16.1421 17.1421 19.5 13 19.5C8.85786 19.5 5.5 16.1421 5.5 12C5.5 7.85786 8.85786 4.5 13 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '٤. الاختبار' : '4. Testing'}
                  </h3>
                </div>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يتم إجراء اختبارات دقيقة للتأكد من أن جميع التخصيصات تعمل بشكل صحيح، وتلبي المتطلبات، ولا تؤثر سلبًا على الوظائف الموجودة.'
                    : 'Rigorous testing is conducted to ensure that all customizations work correctly, meet the requirements, and don\'t negatively impact existing functionality.'}
                </p>
              </div>
            </div>
            
            {/* Step 5 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative">
              <div className="p-6">
                <div className={`flex items-center gap-4 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="bg-[#1ea18c]/10 p-3 rounded-full">
                    <svg className="w-8 h-8 text-[#1ea18c]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17 7.82959L18.6965 9.35641C20.239 10.7447 21.0103 11.4389 21.0103 12.3296C21.0103 13.2203 20.239 13.9145 18.6965 15.3028L17 16.8296" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M13.9868 5L12 12.4149L10.0132 19.8297" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M7.00005 7.82959L5.30358 9.35641C3.76102 10.7447 2.98975 11.4389 2.98975 12.3296C2.98975 13.2203 3.76102 13.9145 5.30358 15.3028L7.00005 16.8296" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {language === 'ar' ? '٥. التنفيذ' : '5. Implementation'}
                  </h3>
                </div>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'يتم نشر التخصيصات في بيئة أودو الخاصة بك، وندير عملية الانتقال لضمان الحد الأدنى من الانقطاع في عمليات عملك.'
                    : 'The customizations are deployed to your Odoo environment, and we manage the transition to ensure minimal disruption to your business operations.'}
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
                    {language === 'ar' ? '٦. التدريب والدعم' : '6. Training & Support'}
                  </h3>
                </div>
                <p className={`text-gray-700 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'نقدم تدريبًا شاملاً لفريقك ودعمًا مستمرًا لضمان حصولك على أقصى قيمة من تنفيذ أودو المخصص الخاص بك.'
                    : 'We provide comprehensive training for your team and ongoing support to ensure you get the maximum value from your customized Odoo implementation.'}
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
                  ? 'لماذا أختار أكيوريت لتخصيص أودو؟' 
                  : 'Why should I choose Accurate for Odoo Customization?'}
              </h3>
              <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'مع خبرة واسعة في تخصيص أودو وفريق متخصص من مطوري أودو المعتمدين، نضمن أن تكون حلولنا مصممة خصيصًا لتلبية الاحتياجات المحددة لكل عميل. نركز على تعظيم قابلية الاستخدام وقابلية التوسع والتوافق مع تحديثات أودو المستقبلية.'
                  : 'With extensive experience in Odoo customization and a dedicated team of Odoo-certified developers, we ensure our solutions are tailored to meet each client\'s specific needs. Our focus is on maximizing usability, scalability, and compatibility with future Odoo updates.'}
              </p>
            </div>
            
            <div className={`bg-white rounded-lg shadow-md p-8 ${language === 'ar' ? 'border-r-4' : 'border-l-4'} border-primary relative group hover:shadow-lg transition-all duration-300`}>
              <div className={`absolute inset-0 ${language === 'ar' ? 'left-auto w-1' : 'right-auto w-1'} bg-primary/60 group-hover:bg-primary transition-colors duration-300`}></div>
              <h3 className={`text-xl font-black text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'كيف يعمل تخصيص أودو مع أكيوريت؟' 
                  : 'How does Odoo Customization work with Accurate?'}
              </h3>
              <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'نتبع نهجًا منظمًا يبدأ بفهم احتياجات عملك من خلال الاستشارة. ثم نقوم بإجراء تحليل للفجوة بين إمكانيات أودو القياسية ومتطلباتك. بناءً على هذا التحليل، نقوم بتصميم وتطوير وتنفيذ ميزات ووحدات مخصصة لتلبية احتياجاتك المحددة، تليها اختبارات شاملة وتدريب المستخدمين.'
                  : 'We follow a structured approach that begins with understanding your business needs through consultation. Then we perform gap analysis between standard Odoo capabilities and your requirements. Based on this analysis, we design, develop, and implement custom features and modules to address your specific needs, followed by thorough testing and user training.'}
              </p>
            </div>
            
            <div className={`bg-white rounded-lg shadow-md p-8 ${language === 'ar' ? 'border-r-4' : 'border-l-4'} border-primary relative group hover:shadow-lg transition-all duration-300`}>
              <div className={`absolute inset-0 ${language === 'ar' ? 'left-auto w-1' : 'right-auto w-1'} bg-primary/60 group-hover:bg-primary transition-colors duration-300`}></div>
              <h3 className={`text-xl font-black text-gray-900 mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar' 
                  ? 'كيف نبدأ بمشروع تخصيص أودو الخاص بنا؟' 
                  : 'How do we get started with our Odoo customization project?'}
              </h3>
              <p className={`text-gray-700 leading-relaxed ${language === 'ar' ? 'text-right' : ''}`}>
                {language === 'ar'
                  ? 'البدء أمر بسيط. اتصل بنا للحصول على استشارة أولية حيث سنناقش متطلبات وأهداف عملك. سيقوم فريقنا بتقييم احتياجاتك وتقديم التوصيات، تليها اقتراح للتخصيص وخطة تنفيذ. بمجرد الموافقة عليها، سنواصل التطوير والنشر وفقًا للجدول الزمني المتفق عليه.'
                  : 'Getting started is simple. Contact us for an initial consultation where we\'ll discuss your business requirements and objectives. Our team will evaluate your needs and provide recommendations, followed by a customization proposal and implementation plan. Once approved, we\'ll proceed with development and deployment according to the agreed timeline.'}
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
              ? 'هل أنت مستعد لتحويل عملك بحل أودو مخصص؟'
              : 'Ready to transform your business with a customized Odoo solution?'
            }
          </h2>
          
          <p className={`text-lg mb-10 max-w-2xl mx-auto ${language === 'ar' ? 'rtl' : ''}`}>
            {language === 'ar'
              ? 'تحدث إلى خبراء تخصيص أودو لدينا واكتشف كيف يمكننا مساعدة عملك على العمل بكفاءة أكبر. فريقنا في أكيوريت مستعد لتطوير حل أودو مخصص مثالي لمؤسستك.'
              : 'Talk to our Odoo Customization experts and discover how we can help your business work more efficiently. Our team at Accurate is ready to develop the perfect custom Odoo solution for your organization.'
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
              <span>{language === 'ar' ? 'تطوير مخصص' : 'Custom Development'}</span>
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
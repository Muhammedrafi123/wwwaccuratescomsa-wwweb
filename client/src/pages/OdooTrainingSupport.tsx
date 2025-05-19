import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/shared/SEO";
import { 
  CheckIcon, 
  GraduationCapIcon, 
  Users2Icon, 
  ClockIcon,
  LifeBuoyIcon,
  HeadphonesIcon,
  BookOpenIcon
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function OdooTrainingSupport() {
  const { language } = useLanguage();
  
  return (
    <>
      <SEO 
        title={language === 'ar' 
          ? "خدمات تدريب ودعم أودو في المملكة العربية السعودية | أكيوريت" 
          : "Odoo Training & Support Services in Saudi Arabia | Accurate"
        }
        description={language === 'ar'
          ? "خدمات تدريب ودعم أودو الشاملة في المملكة العربية السعودية. تمكين فريقك ببرامج تدريبية مخصصة ودعم فني موثوق."
          : "Comprehensive Odoo training and support services in Saudi Arabia. Empower your team with customized training programs and reliable technical support."
        }
        keywords={language === 'ar'
          ? ["تدريب أودو السعودية", "دعم أودو", "دعم فني أودو", "تدريب مستخدمي أودو", "تدريب مسؤولي أودو"]
          : ["Odoo Training Saudi Arabia", "Odoo Support", "Odoo Technical Support", "Odoo User Training", "Odoo Administrator Training"]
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
                {language === 'ar' ? 'تدريب ودعم أودو' : 'Odoo Training & Support'}
              </h1>
              <p className={`text-lg mb-6 max-w-xl ${language === 'ar' ? 'mr-0 ml-auto' : ''}`}>
                {language === 'ar' 
                  ? 'تدريب متخصص ودعم مستمر لضمان تحقيق فريقك لأقصى إمكانات تطبيق أودو الخاص بك.'
                  : 'Expert training and ongoing support to ensure your team maximizes the potential of your Odoo implementation.'}
              </p>
            </div>
            <div className={`md:w-1/2 flex ${language === 'ar' ? 'justify-start' : 'justify-center'}`}>
              <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20 max-w-md">
                <h3 className={`text-xl font-bold mb-3 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar' ? 'تمكين فريقك للنجاح' : 'Empowering Your Team for Success'}
                </h3>
                <p className={`mb-6 ${language === 'ar' ? 'text-right' : ''}`}>
                  {language === 'ar'
                    ? 'تطبيق أودو بنجاح هو مجرد البداية، ضمان أن فريقك مجهز لاستخدام النظام بفعالية أمر ضروري للنجاح على المدى الطويل. خدمات التدريب والدعم لأودو لدينا مصممة لتمكين فريقك بالمعرفة والثقة اللازمة للتنقل في المنصة بثقة.'
                    : 'Successful implementing Odoo is just the beginning, ensuring that your team is equipped to use the system effectively is critical for long-term success. Our Odoo training and support services are designed to empower your team with the knowledge and confidence needed to navigate the platform confidently.'}
                </p>
                <Button asChild size="lg" className="w-full rounded-full bg-white text-primary hover:bg-gray-100">
                  <Link href={language === 'ar' ? '/ar/contact' : '/contact'}>
                    {language === 'ar' ? 'طلب التدريب' : 'Request Training'}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Core Benefits Section */}
      <section id="benefits" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-4 text-gray-900 tracking-tight">
            Core Benefits of <span className="text-primary">Odoo Training and Support</span>
          </h2>
          <p className="text-center text-gray-700 mb-12 max-w-3xl mx-auto">
            Our comprehensive training and support programs are designed to maximize your return on investment and ensure your team can fully leverage Odoo's capabilities.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Benefit 1 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="bg-primary/10 p-4 rounded-lg text-primary mb-2">
                    <BookOpenIcon className="h-10 w-10" />
                  </div>
                  <h3 className="text-xl font-black text-gray-900">Customized Training</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Tailored training programs designed around your specific business processes, needs, and team structure. We provide hands-on training for administrators, managers, and end-users.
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
                    <Users2Icon className="h-10 w-10" />
                  </div>
                  <h3 className="text-xl font-black text-gray-900">Hand-On Workshops</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Interactive, practical sessions using real-life scenarios and examples. These workshops help users gain confidence through direct experience with the system.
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
                    <GraduationCapIcon className="h-10 w-10" />
                  </div>
                  <h3 className="text-xl font-black text-gray-900">Role-Based Training</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Specialized training tracks for different user roles—from end-users to managers and administrators—ensuring each person learns what's relevant to their responsibilities.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Benefit 4 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="bg-primary/10 p-4 rounded-lg text-primary mb-2">
                    <ClockIcon className="h-10 w-10" />
                  </div>
                  <h3 className="text-xl font-black text-gray-900">24/7 Support Availability</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Round-the-clock access to our help desk for timely resolution of issues. Our support team is always available when you need assistance with your Odoo system.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Benefit 5 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="bg-primary/10 p-4 rounded-lg text-primary mb-2">
                    <LifeBuoyIcon className="h-10 w-10" />
                  </div>
                  <h3 className="text-xl font-black text-gray-900">Issue Resolution and Troubleshooting</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Quick diagnosis and resolution of technical issues, system bugs, and configuration problems. Our experienced support team can quickly identify and resolve any issues.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Benefit 6 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-8">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="bg-primary/10 p-4 rounded-lg text-primary mb-2">
                    <HeadphonesIcon className="h-10 w-10" />
                  </div>
                  <h3 className="text-xl font-black text-gray-900">Performance Monitoring and Optimization</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Continuous monitoring and system performance reviews to ensure optimal operation. We help identify bottlenecks and recommend improvements for better efficiency.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Training Programs Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-12 text-gray-900 tracking-tight">
            Our Training Programs
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            {/* Program 1 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 p-8 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <h3 className="text-xl font-black mb-4 text-gray-900 flex items-center">
                <span className="bg-primary/10 text-primary p-2 rounded-full mr-3">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 6.5V12.5L16 14.5M12 2.5C6.47715 2.5 2 6.97715 2 12.5C2 18.0228 6.47715 22.5 12 22.5C17.5228 22.5 22 18.0228 22 12.5C22 6.97715 17.5228 2.5 12 2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                Basic User Training
              </h3>
              <ul className="space-y-2 pl-5">
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-2 shrink-0" />
                  <span className="text-gray-700">Odoo interface navigation and basics</span>
                </li>
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-2 shrink-0" />
                  <span className="text-gray-700">Essential day-to-day operations</span>
                </li>
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-2 shrink-0" />
                  <span className="text-gray-700">Data entry and record management</span>
                </li>
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-2 shrink-0" />
                  <span className="text-gray-700">Basic reporting and dashboard usage</span>
                </li>
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-2 shrink-0" />
                  <span className="text-gray-700">Best practices for daily tasks</span>
                </li>
              </ul>
              <div className="mt-6">
                <span className="text-sm text-primary font-semibold">Duration: 1-2 days</span>
              </div>
            </div>
            
            {/* Program 2 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 p-8 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <h3 className="text-xl font-black mb-4 text-gray-900 flex items-center">
                <span className="bg-primary/10 text-primary p-2 rounded-full mr-3">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 6H20M9 12H20M9 18H20M5 6V6.01M5 12V12.01M5 18V18.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                Advanced Administrator Training
              </h3>
              <ul className="space-y-2 pl-5">
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-2 shrink-0" />
                  <span className="text-gray-700">System configuration and customization</span>
                </li>
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-2 shrink-0" />
                  <span className="text-gray-700">User management and access controls</span>
                </li>
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-2 shrink-0" />
                  <span className="text-gray-700">Workflow customization and automation</span>
                </li>
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-2 shrink-0" />
                  <span className="text-gray-700">Advanced reporting and analysis tools</span>
                </li>
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-2 shrink-0" />
                  <span className="text-gray-700">Troubleshooting and system maintenance</span>
                </li>
              </ul>
              <div className="mt-6">
                <span className="text-sm text-primary font-semibold">Duration: 3-5 days</span>
              </div>
            </div>
            
            {/* Program 3 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 p-8 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <h3 className="text-xl font-black mb-4 text-gray-900 flex items-center">
                <span className="bg-primary/10 text-primary p-2 rounded-full mr-3">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16 8V16M12 11V16M8 14V16M6 20H18C19.1046 20 20 19.1046 20 18V6C20 4.89543 19.1046 4 18 4H6C4.89543 4 4 4.89543 4 6V18C4 19.1046 4.89543 20 6 20Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                Module-Specific Training
              </h3>
              <ul className="space-y-2 pl-5">
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-2 shrink-0" />
                  <span className="text-gray-700">Focused training on specific Odoo modules</span>
                </li>
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-2 shrink-0" />
                  <span className="text-gray-700">In-depth feature exploration</span>
                </li>
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-2 shrink-0" />
                  <span className="text-gray-700">Module-specific best practices</span>
                </li>
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-2 shrink-0" />
                  <span className="text-gray-700">Integration with other modules</span>
                </li>
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-2 shrink-0" />
                  <span className="text-gray-700">Advanced module functionality</span>
                </li>
              </ul>
              <div className="mt-6">
                <span className="text-sm text-primary font-semibold">Duration: 1-3 days per module</span>
              </div>
            </div>
            
            {/* Program 4 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 p-8 relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <h3 className="text-xl font-black mb-4 text-gray-900 flex items-center">
                <span className="bg-primary/10 text-primary p-2 rounded-full mr-3">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19.4 15C19.2669 15.6255 19.0575 16.2352 18.78 16.82C18.3362 17.7113 17.7394 18.5129 17.02 19.18C16.5036 19.636 15.8366 19.9251 15.13 20C14.42 20 13.8 19.5 13.06 19.5C12.31 19.5 11.78 20 11.06 20C10.3486 19.9377 9.67144 19.6451 9.14998 19.18C8.43063 18.5129 7.83379 17.7113 7.38998 16.82C6.70614 15.3145 6.34142 13.6747 6.31998 12C6.35405 10.8186 6.56902 9.65328 6.94998 8.55C7.62489 7.09618 8.91308 6.0926 10.44 6C11.14 6 11.73 6.5 12.48 6.5C13.23 6.5 13.79 6 14.62 6C15.7083 6.08351 16.7249 6.55583 17.46 7.33C16.2755 8.06398 15.5152 9.3107 15.42 10.69M13 3.5C13.4311 3.5 13.8401 3.67446 14.1527 3.98833C14.4653 4.30219 14.64 4.71739 14.64 5.15C14.64 5.58261 14.4653 5.99781 14.1527 6.31167C13.8401 6.62554 13.4311 6.8 13 6.8C12.569 6.8 12.16 6.62554 11.8473 6.31167C11.5347 5.99781 11.36 5.58261 11.36 5.15C11.36 4.71739 11.5347 4.30219 11.8473 3.98833C12.16 3.67446 12.569 3.5 13 3.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                Executive Overview Training
              </h3>
              <ul className="space-y-2 pl-5">
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-2 shrink-0" />
                  <span className="text-gray-700">Strategic view of Odoo capabilities</span>
                </li>
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-2 shrink-0" />
                  <span className="text-gray-700">Business intelligence and reporting</span>
                </li>
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-2 shrink-0" />
                  <span className="text-gray-700">ROI maximization strategies</span>
                </li>
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-2 shrink-0" />
                  <span className="text-gray-700">Key performance indicators</span>
                </li>
                <li className="flex items-start">
                  <CheckIcon className="h-5 w-5 text-primary mt-0.5 mr-2 shrink-0" />
                  <span className="text-gray-700">Future planning and system scaling</span>
                </li>
              </ul>
              <div className="mt-6">
                <span className="text-sm text-primary font-semibold">Duration: 1 day</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Support Services Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-12 text-gray-900 tracking-tight">
            Our Support Services
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="p-8">
                <div className="flex items-start gap-6">
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <HeadphonesIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-3 text-gray-900">Technical Support</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Expert assistance for resolving technical issues, system errors, and performance problems. Our team ensures minimal disruption to your business operations.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Service 2 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="p-8">
                <div className="flex items-start gap-6">
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <Users2Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-3 text-gray-900">User Support</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Dedicated assistance for end-users with day-to-day questions, workflow guidance, and feature clarification. We help your team work efficiently with the system.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Service 3 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="p-8">
                <div className="flex items-start gap-6">
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <svg className="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17 7L15 20L12 17L9 20L7 7M22 10H2M22 7H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-3 text-gray-900">Documentation & Resources</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Comprehensive documentation, user guides, and knowledge base resources customized for your Odoo implementation, helping users find solutions independently.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Service 4 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="p-8">
                <div className="flex items-start gap-6">
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <svg className="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12.0004 5C7.52281 5 3.73253 7.94288 2.45825 12C3.73251 16.0571 7.52281 19 12.0005 19C16.4781 19 20.2684 16.0571 21.5426 12C20.2684 7.94291 16.4781 5 12.0004 5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-3 text-gray-900">System Monitoring</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Proactive monitoring of your Odoo system to identify and address potential issues before they impact your business operations.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Service 5 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="p-8">
                <div className="flex items-start gap-6">
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <svg className="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M14 8V6C14 5.46957 13.7893 4.96086 13.4142 4.58579C13.0391 4.21071 12.5304 4 12 4H5C4.46957 4 3.96086 4.21071 3.58579 4.58579C3.21071 4.96086 3 5.46957 3 6V18C3 18.5304 3.21071 19.0391 3.58579 19.4142C3.96086 19.7893 4.46957 20 5 20H12C12.5304 20 13.0391 19.7893 13.4142 19.4142C13.7893 19.0391 14 18.5304 14 18V16M7 12H21M21 12L18 9M21 12L18 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-3 text-gray-900">System Updates</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Regular system updates, security patches, and version upgrades to ensure your Odoo environment remains secure, stable, and up-to-date.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Service 6 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative group hover:shadow-lg transition-all duration-300">
              <div className="p-8">
                <div className="flex items-start gap-6">
                  <div className="bg-primary/10 p-4 rounded-lg shrink-0 text-primary">
                    <svg className="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10.325 4.317C10.751 2.561 13.249 2.561 13.675 4.317C13.7389 4.5808 13.8642 4.82578 14.0407 5.032C14.2172 5.23822 14.4399 5.39985 14.6907 5.50375C14.9414 5.60764 15.2132 5.65085 15.4838 5.62987C15.7544 5.60889 16.0162 5.5243 16.248 5.383C17.791 4.443 19.558 6.209 18.618 7.753C18.4769 7.98466 18.3924 8.24634 18.3715 8.51677C18.3506 8.78721 18.3938 9.05877 18.4975 9.30938C18.6013 9.55999 18.7627 9.78258 18.9687 9.95905C19.1747 10.1355 19.4194 10.2609 19.683 10.325C21.439 10.751 21.439 13.249 19.683 13.675C19.4192 13.7389 19.1742 13.8642 18.968 14.0407C18.7618 14.2172 18.6001 14.4399 18.4963 14.6907C18.3924 14.9414 18.3491 15.2132 18.3701 15.4838C18.3911 15.7544 18.4757 16.0162 18.617 16.248C19.557 17.791 17.791 19.558 16.247 18.618C16.0153 18.4769 15.7537 18.3924 15.4832 18.3715C15.2128 18.3506 14.9412 18.3938 14.6906 18.4975C14.44 18.6013 14.2174 18.7627 14.0409 18.9687C13.8645 19.1747 13.7391 19.4194 13.675 19.683C13.249 21.439 10.751 21.439 10.325 19.683C10.2611 19.4192 10.1358 19.1742 9.95929 18.968C9.7828 18.7618 9.56011 18.6001 9.30935 18.4963C9.05859 18.3924 8.78683 18.3491 8.51621 18.3701C8.24559 18.3911 7.98375 18.4757 7.752 18.617C6.209 19.557 4.442 17.791 5.382 16.247C5.5231 16.0153 5.60755 15.7537 5.62848 15.4832C5.6494 15.2128 5.60624 14.9412 5.5025 14.6906C5.39876 14.44 5.23726 14.2174 5.03127 14.0409C4.82529 13.8645 4.58056 13.7391 4.317 13.675C2.561 13.249 2.561 10.751 4.317 10.325C4.5808 10.2611 4.82578 10.1358 5.032 9.95929C5.23822 9.7828 5.39985 9.56011 5.50375 9.30935C5.60764 9.05859 5.65085 8.78683 5.62987 8.51621C5.60889 8.24559 5.5243 7.98375 5.383 7.752C4.443 6.209 6.209 4.442 7.753 5.382C8.753 5.99 10.049 5.452 10.325 4.317Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-3 text-gray-900">Optimization Services</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Regular performance assessments and optimizations to improve system speed, responsiveness, and overall efficiency, enhancing user experience.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-12 text-gray-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-white rounded-lg shadow-md p-8 border-l-4 border-primary relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 right-auto w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300"></div>
              <h3 className="text-xl font-black text-gray-900 mb-3">What type of Odoo training does Accurate offer?</h3>
              <p className="text-gray-700 leading-relaxed">
                Accurate offers a comprehensive range of Odoo training programs, including basic user training, advanced administrator training, module-specific training, and executive overviews. All our training sessions are customized to address your specific business needs and can be delivered on-site, remotely, or through a blended approach.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-8 border-l-4 border-primary relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 right-auto w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300"></div>
              <h3 className="text-xl font-black text-gray-900 mb-3">Why do you need Odoo ERP support?</h3>
              <p className="text-gray-700 leading-relaxed">
                Odoo ERP support is essential for maintaining optimal system performance, resolving technical issues quickly, and ensuring the ERP solution continues to meet your evolving business needs. It provides continuous operation, security updates, and expert guidance. Businesses experience fewer disruptions, improved user adoption, and a higher return on their Odoo investment with professional support services.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-8 border-l-4 border-primary relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 right-auto w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300"></div>
              <h3 className="text-xl font-black text-gray-900 mb-3">What support services do you offer after Odoo implementation?</h3>
              <p className="text-gray-700 leading-relaxed">
                After implementation, we offer a comprehensive support package that includes technical troubleshooting, user assistance, system monitoring, regular maintenance, performance optimization, and help desk services. Our support team is available through multiple channels (phone, email, ticket system) to ensure prompt resolution of any issues that arise. We also provide ongoing training and knowledge transfer to keep your team proficient as the system evolves.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-8 border-l-4 border-primary relative group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 right-auto w-1 bg-primary/60 group-hover:bg-primary transition-colors duration-300"></div>
              <h3 className="text-xl font-black text-gray-900 mb-3">How do we get started with your training and support services?</h3>
              <p className="text-gray-700 leading-relaxed">
                To get started, contact us on our website, send a request through your account, or give us a call. Our team will assess your needs, create a tailored training or support plan, and begin delivering services according to the agreed schedule. After initial assessment, we'll help you choose between different training formats (in-person, virtual, self-paced) and support tiers that best match your requirements.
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
          <h2 className="text-3xl md:text-4xl font-black mb-6 tracking-tight max-w-3xl mx-auto">
            Have questions or need assistance with Odoo? We're here to help!
          </h2>
          
          <p className="text-lg mb-10 max-w-2xl mx-auto">
            Reach out to us for more information on our Odoo training and support, and let's communicate directly! Our team of experts is ready to guide you through every aspect of your Odoo journey.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 items-center">
            <Button asChild size="lg" variant="secondary" className="rounded-full shadow-lg">
              <Link href="/contact">Contact Us</Link>
            </Button>
            
            <Button asChild size="lg" variant="ghost" className="rounded-full border-2 border-white text-white hover:bg-white/10">
              <Link href="/services">Explore Other Services</Link>
            </Button>
          </div>
          
          <div className="mt-12 flex flex-wrap justify-center gap-8">
            <div className="flex items-center">
              <div className="bg-white/20 rounded-full p-2 mr-3">
                <CheckIcon className="w-5 h-5" />
              </div>
              <span>Certified Odoo Experts</span>
            </div>
            <div className="flex items-center">
              <div className="bg-white/20 rounded-full p-2 mr-3">
                <CheckIcon className="w-5 h-5" />
              </div>
              <span>Customized Training Programs</span>
            </div>
            <div className="flex items-center">
              <div className="bg-white/20 rounded-full p-2 mr-3">
                <CheckIcon className="w-5 h-5" />
              </div>
              <span>24/7 Support Available</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
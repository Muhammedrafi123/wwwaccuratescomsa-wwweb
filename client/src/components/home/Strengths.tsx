import {
  CustomerSatisfactionIcon,
  SupportIcon,
  QualityControlIcon,
  CheckIcon
} from "@/assets/svg/ServiceIcons";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Strengths() {
  const { language } = useLanguage();
  
  const strengths = [
    {
      icon: CustomerSatisfactionIcon,
      title: language === 'en' ? "100% Client Retention" : "الاحتفاظ بـ 100% من العملاء",
      description: language === 'en'
        ? "Our exceptional service quality has earned us a perfect 100% client retention rate, demonstrating unmatched customer satisfaction."
        : "جودة خدماتنا الاستثنائية حققت لنا معدل احتفاظ مثالي بنسبة 100% من العملاء، مما يُظهر رضا العملاء الذي لا يُضاهى.",
      highlight: true
    },
    {
      icon: SupportIcon,
      title: language === 'en' ? "24/7 After-Sales Support" : "دعم ما بعد البيع على مدار الساعة",
      description: language === 'en'
        ? "Round-the-clock technical support and maintenance services to ensure your Odoo system runs smoothly at all times."
        : "دعم فني وخدمات صيانة على مدار الساعة لضمان تشغيل نظام أودو الخاص بك بسلاسة في جميع الأوقات."
    },
    {
      icon: QualityControlIcon,
      title: language === 'en' ? "Timely Project Delivery" : "تسليم المشاريع في الوقت المحدد",
      description: language === 'en'
        ? "We pride ourselves on delivering every Odoo implementation project on time and within budget, ensuring your business continuity."
        : "نحن نفخر بتسليم كل مشروع تنفيذ أودو في الوقت المحدد وضمن الميزانية، مما يضمن استمرارية أعمالك."
    },
    {
      icon: CheckIcon,
      title: language === 'en' ? "Proven Customer Satisfaction" : "رضا العملاء المُثبت",
      description: language === 'en'
        ? "Our commitment to excellence in service delivery has resulted in consistently high customer satisfaction scores across all our projects."
        : "التزامنا بالتميز في تقديم الخدمات أدى إلى درجات عالية ومتسقة لرضا العملاء عبر جميع مشاريعنا."
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-primary/5 to-purple-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-[#000000] mb-4">
            {language === 'en' 
              ? "Why Accurates Stands Out as Your Odoo Partner" 
              : "لماذا تتميز أكيوريت كشريك أودو الخاص بك"}
          </h2>
          <p className="text-neutral-800 max-w-2xl mx-auto">
            {language === 'en'
              ? "Our proven track record and unwavering commitment to excellence make us the trusted choice for businesses across Saudi Arabia."
              : "سجلنا الحافل والتزامنا الثابت بالتميز يجعلنا الخيار الموثوق للشركات في جميع أنحاء المملكة العربية السعودية."
            }
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {strengths.map((strength, index) => (
            <div 
              key={index} 
              className={`relative ${strength.highlight ? 'bg-gradient-to-br from-primary/10 to-purple-100 border-2 border-primary/20' : 'bg-white'} rounded-xl shadow-lg p-6 text-center transform hover:scale-105 transition-all duration-300`}
            >
              
              <div className={`w-16 h-16 ${strength.highlight ? 'bg-primary/20' : 'bg-primary/10'} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <strength.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className={`text-lg font-black text-[#000000] mb-3 ${strength.highlight ? 'text-primary' : ''}`}>
                {strength.title}
              </h3>
              <p className="text-neutral-800 text-sm leading-relaxed">
                {strength.description}
              </p>
              {strength.highlight && (
                <div className="mt-4 pt-4 border-t border-primary/20">
                  <div className="text-3xl font-black text-primary mb-1">100%</div>
                  <div className="text-xs text-primary font-semibold">
                    {language === 'en' ? 'Retention Rate' : 'معدل الاحتفاظ'}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-white rounded-xl shadow-md p-6 max-w-3xl mx-auto">
            <p className={`text-lg font-medium text-neutral-800 mb-4 ${language === 'ar' ? 'text-right' : ''}`}>
              {language === 'en'
                ? "\"Our 100% client retention rate speaks volumes about our commitment to delivering exceptional Odoo solutions and maintaining long-term partnerships with our clients throughout Saudi Arabia.\""
                : "\"معدل الاحتفاظ بعملائنا بنسبة 100% يتحدث كثيراً عن التزامنا بتقديم حلول أودو استثنائية والحفاظ على شراكات طويلة المدى مع عملائنا في جميع أنحاء المملكة العربية السعودية.\""
              }
            </p>
            <div className="flex items-center justify-center mb-4">
              <div className="text-primary font-bold">
                {language === 'en' ? '- Accurate Management System Team' : '- فريق أكيوريت لأنظمة الإدارة'}
              </div>
            </div>
            <div className="flex justify-center">
              <a 
                href="https://www.odoo.com/partners/accurate-management-system-14430467" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-full transition-colors duration-300"
              >
                {language === 'en' ? 'View Our Official Odoo Partner Profile' : 'عرض ملف شريك أودو الرسمي'}
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
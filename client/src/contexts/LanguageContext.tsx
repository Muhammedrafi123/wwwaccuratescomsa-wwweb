import React, { createContext, useState, useContext, useEffect } from 'react';

export type Language = 'en' | 'ar';

interface LanguageContextProps {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

// Default English translations
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Header
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.services': 'Services',
    'nav.solutions': 'Solutions',
    'nav.clients': 'Clients',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    
    // Hero section
    'hero.title': 'Certified Odoo Silver Partner in Saudi Arabia',
    'hero.subtitle': 'Empower your business with custom Odoo ERP solutions tailored for Saudi businesses, complete with ZATCA e-invoicing compliance.',
    'hero.button.consultation': 'Schedule a Free Consultation',
    'hero.button.learn': 'Learn About Our Solutions',
    
    // Services section
    'services.title': 'Our Odoo Services',
    'services.subtitle': 'Comprehensive Odoo ERP solutions to transform your business operations',
    'services.consultation.title': 'Business Consultation',
    'services.consultation.description': 'Expert advice on implementing Odoo ERP solutions for your specific business needs',
    'services.implementation.title': 'Odoo Implementation',
    'services.implementation.description': 'Seamless deployment of Odoo ERP with minimal disruption to your operations',
    'services.customization.title': 'Custom Development',
    'services.customization.description': 'Tailor-made modifications to enhance Odoo functionality for your unique requirements',
    'services.integrations.title': 'System Integrations',
    'services.integrations.description': 'Connect Odoo with your existing software ecosystem for unified operations',
    'services.migration.title': 'Data Migration',
    'services.migration.description': 'Secure transfer of your business data from legacy systems to Odoo',
    'services.support.title': 'Training & Support',
    'services.support.description': 'Comprehensive training and ongoing technical support for your team',
    
    // Stats section
    'stats.title': 'Certified Odoo Silver Partner',
    'stats.description': 'With over a decade of experience implementing Odoo ERP solutions in Saudi Arabia, our team delivers customized, ZATCA-compliant systems for businesses across the Kingdom.',
    'stats.years': 'Years as Odoo Partner',
    'stats.implementations': 'Odoo Implementations',
    'stats.clients': 'Happy Clients',
    'stats.experts': 'Certified Odoo Experts',
    
    // Solutions section
    'solutions.title': 'Odoo Solutions',
    'solutions.subtitle': 'Specialized solutions to address your specific business challenges',
    'solutions.zatca.title': 'ZATCA E-Invoicing',
    'solutions.zatca.description': 'Fully compliant electronic invoicing solution that meets all ZATCA requirements',
    'solutions.rental.title': 'Rental Management',
    'solutions.rental.description': 'Comprehensive rental and leasing management system for equipment and property',
    
    // Why Choose Us section
    'why.title': 'Why Choose Accurate Management System?',
    'why.subtitle': 'Partner with Saudi Arabia\'s trusted Odoo experts',
    'why.partner.title': 'Certified Odoo Partner',
    'why.partner.description': 'Official Odoo Silver Partner with certified expertise and direct vendor support',
    'why.focus.title': 'Business-First Approach',
    'why.focus.description': 'We focus on your business goals, not just the technology implementation',
    'why.experience.title': 'Regional Expertise',
    'why.experience.description': 'Deep understanding of Saudi business practices, regulations, and ZATCA requirements',
    'why.satisfaction.title': 'Customer Satisfaction',
    'why.satisfaction.description': 'Track record of successful implementations and satisfied clients',
    
    // Testimonials section
    'testimonials.title': 'What Our Clients Say',
    'testimonials.subtitle': 'Hear from businesses across Saudi Arabia',
    
    // Call to Action section
    'cta.title': 'Ready to Transform Your Business with Odoo?',
    'cta.subtitle': 'Contact Saudi Arabia\'s Certified Odoo Silver Partner today and discover how our tailored ERP solutions can help your business grow with ZATCA-compliant systems.',
    'cta.button.consultation': 'Schedule a Free Consultation',
    'cta.button.learn': 'Learn About Odoo Solutions',
    
    // Footer
    'footer.quickLinks': 'Quick Links',
    'footer.odooServices': 'Odoo Services',
    'footer.contact': 'Contact Us',
    'footer.copyright': 'All rights reserved.',
    'footer.certifiedPartner': 'Certified Odoo Silver Partner in Saudi Arabia',
    'footer.zatcaCompliant': 'ZATCA-Compliant E-Invoicing Solutions',
    
    // Contact
    'contact.title': 'Contact Us',
    'contact.subtitle': 'Reach out to our Odoo experts',
    'contact.form.name': 'Your Name',
    'contact.form.email': 'Email Address',
    'contact.form.phone': 'Phone Number',
    'contact.form.company': 'Company Name',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Send Message',
    
    // About
    'about.title': 'About Accurate Management System',
    'about.subtitle': 'Saudi Arabia\'s Trusted Odoo Partner',
    
    // Language switcher
    'language.english': 'English',
    'language.arabic': 'العربية',
  },
  ar: {
    // Header
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.services': 'خدماتنا',
    'nav.solutions': 'الحلول',
    'nav.clients': 'عملاؤنا',
    'nav.blog': 'المدونة',
    'nav.contact': 'اتصل بنا',
    
    // Hero section
    'hero.title': 'شريك أودو الفضي المعتمد في المملكة العربية السعودية',
    'hero.subtitle': 'تمكين عملك بحلول أودو ERP المخصصة للشركات السعودية، مع التوافق الكامل مع متطلبات الفاتورة الإلكترونية من هيئة الزكاة والضريبة والجمارك.',
    'hero.button.consultation': 'جدولة استشارة مجانية',
    'hero.button.learn': 'تعرف على حلولنا',
    
    // Services section
    'services.title': 'خدمات أودو',
    'services.subtitle': 'حلول أودو ERP شاملة لتحويل عمليات عملك',
    'services.consultation.title': 'استشارات الأعمال',
    'services.consultation.description': 'نصائح خبراء حول تنفيذ حلول أودو ERP لاحتياجات عملك المحددة',
    'services.implementation.title': 'تنفيذ أودو',
    'services.implementation.description': 'نشر سلس لـ أودو ERP مع الحد الأدنى من التعطيل لعملياتك',
    'services.customization.title': 'التطوير المخصص',
    'services.customization.description': 'تعديلات مخصصة لتعزيز وظائف أودو لمتطلباتك الفريدة',
    'services.integrations.title': 'تكامل الأنظمة',
    'services.integrations.description': 'ربط أودو مع نظام البرمجيات الحالي لديك لعمليات موحدة',
    'services.migration.title': 'ترحيل البيانات',
    'services.migration.description': 'نقل آمن لبيانات عملك من الأنظمة القديمة إلى أودو',
    'services.support.title': 'التدريب والدعم',
    'services.support.description': 'تدريب شامل ودعم فني مستمر لفريقك',
    
    // Stats section
    'stats.title': 'شريك أودو الفضي المعتمد',
    'stats.description': 'مع أكثر من عقد من الخبرة في تنفيذ حلول أودو ERP في المملكة العربية السعودية، يقدم فريقنا أنظمة مخصصة متوافقة مع متطلبات هيئة الزكاة والضريبة والجمارك للشركات في جميع أنحاء المملكة.',
    'stats.years': 'سنوات كشريك أودو',
    'stats.implementations': 'تطبيقات أودو',
    'stats.clients': 'عملاء راضون',
    'stats.experts': 'خبراء أودو معتمدين',
    
    // Solutions section
    'solutions.title': 'حلول أودو',
    'solutions.subtitle': 'حلول متخصصة لمعالجة تحديات عملك المحددة',
    'solutions.zatca.title': 'الفوترة الإلكترونية',
    'solutions.zatca.description': 'حل فوترة إلكتروني متوافق تمامًا مع جميع متطلبات هيئة الزكاة والضريبة والجمارك',
    'solutions.rental.title': 'إدارة التأجير',
    'solutions.rental.description': 'نظام شامل لإدارة تأجير وتأجير المعدات والعقارات',
    
    // Why Choose Us section
    'why.title': 'لماذا تختار أكيوريت لأنظمة الإدارة؟',
    'why.subtitle': 'شراكة مع خبراء أودو الموثوق بهم في المملكة العربية السعودية',
    'why.partner.title': 'شريك أودو معتمد',
    'why.partner.description': 'شريك أودو الفضي الرسمي مع خبرة معتمدة ودعم مباشر من المورد',
    'why.focus.title': 'نهج الأعمال أولاً',
    'why.focus.description': 'نركز على أهداف عملك، وليس فقط على تنفيذ التكنولوجيا',
    'why.experience.title': 'خبرة إقليمية',
    'why.experience.description': 'فهم عميق لممارسات الأعمال السعودية واللوائح ومتطلبات هيئة الزكاة والضريبة والجمارك',
    'why.satisfaction.title': 'رضا العملاء',
    'why.satisfaction.description': 'سجل حافل من التنفيذ الناجح والعملاء الراضين',
    
    // Testimonials section
    'testimonials.title': 'ماذا يقول عملاؤنا',
    'testimonials.subtitle': 'اسمع من الشركات في جميع أنحاء المملكة العربية السعودية',
    
    // Call to Action section
    'cta.title': 'هل أنت مستعد لتحويل عملك مع أودو؟',
    'cta.subtitle': 'اتصل بشريك أودو الفضي المعتمد في المملكة العربية السعودية اليوم واكتشف كيف يمكن لحلول ERP المخصصة لدينا مساعدة عملك على النمو مع أنظمة متوافقة مع هيئة الزكاة والضريبة والجمارك.',
    'cta.button.consultation': 'جدولة استشارة مجانية',
    'cta.button.learn': 'تعرف على حلول أودو',
    
    // Footer
    'footer.quickLinks': 'روابط سريعة',
    'footer.odooServices': 'خدمات أودو',
    'footer.contact': 'اتصل بنا',
    'footer.copyright': 'جميع الحقوق محفوظة.',
    'footer.certifiedPartner': 'شريك أودو الفضي المعتمد في المملكة العربية السعودية',
    'footer.zatcaCompliant': 'حلول الفوترة الإلكترونية المتوافقة مع هيئة الزكاة والضريبة والجمارك',
    
    // Contact
    'contact.title': 'اتصل بنا',
    'contact.subtitle': 'تواصل مع خبراء أودو لدينا',
    'contact.form.name': 'الاسم',
    'contact.form.email': 'البريد الإلكتروني',
    'contact.form.phone': 'رقم الهاتف',
    'contact.form.company': 'اسم الشركة',
    'contact.form.message': 'الرسالة',
    'contact.form.submit': 'إرسال الرسالة',
    
    // About
    'about.title': 'عن أكيوريت لأنظمة الإدارة',
    'about.subtitle': 'شريك أودو الموثوق به في المملكة العربية السعودية',
    
    // Language switcher
    'language.english': 'English',
    'language.arabic': 'العربية',
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Try to get the language from localStorage or default to English
  const [language, setLanguageState] = useState<Language>(() => {
    const savedLanguage = localStorage.getItem('language') as Language;
    return savedLanguage === 'ar' ? 'ar' : 'en';
  });

  // Update localStorage when language changes
  useEffect(() => {
    localStorage.setItem('language', language);
    // Set the dir attribute on document for RTL support
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    // Add a class to the html element for specific RTL styling
    if (language === 'ar') {
      document.documentElement.classList.add('rtl');
    } else {
      document.documentElement.classList.remove('rtl');
    }
  }, [language]);

  // Translation function
  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const setLanguage = (newLanguage: Language) => {
    setLanguageState(newLanguage);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook to use the language context
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
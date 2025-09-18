import React, { createContext, useState, useContext, useEffect } from 'react';
import { useLocation } from 'wouter';
import { getLanguageFromPath } from '@/utils/hreflang';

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
    'hero.title': 'Official Odoo Partner in Saudi Arabia',
    'hero.subtitle': 'Transform your business with our custom Odoo ERP solutions featuring industry leading ZATCA compliance, Arabic language support, and expert implementation services from Saudi Arabia\'s trusted Odoo experts.',
    'hero.button.consultation': 'Schedule a Free Consultation',
    'hero.button.learn': 'Learn About Our Solutions',
    
    // Services section
    'services.title': 'Our Odoo Services',
    'services.subtitle': 'Odoo ERP solutions to transform your business operations',
    'services.consultation.title': 'Business Consultation',
    'services.consultation.description': 'Expert advice on implementing Odoo ERP solutions for your specific business needs',
    'services.implementation.title': 'Odoo Implementation',
    'services.implementation.description': 'Professional deployment of Odoo ERP with minimal disruption to your operations',
    'services.customization.title': 'Custom Development',
    'services.customization.description': 'Custom modifications to enhance Odoo functionality for your business requirements',
    'services.integrations.title': 'System Integrations',
    'services.integrations.description': 'Connect Odoo with your existing software ecosystem for unified operations',
    'services.migration.title': 'Data Migration',
    'services.migration.description': 'Secure transfer of your business data from legacy systems to Odoo',
    'services.support.title': 'Training & Support',
    'services.support.description': 'Comprehensive training and ongoing technical support for your team',
    
    // Stats section
    'stats.title': 'Official Odoo Partner',
    'stats.description': 'With over a decade of experience implementing Odoo ERP solutions in Saudi Arabia, our team delivers ZATCA-compliant systems for businesses across the Kingdom.',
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
    'solutions.manufacturing.title': 'Manufacturing',
    'solutions.manufacturing.description': 'Manage your manufacturing operations with complete management tools',
    'solutions.finance.title': 'Finance Management',
    'solutions.finance.description': 'Complete financial management system for your business',
    'solutions.hrms.title': 'HRMS',
    'solutions.hrms.description': 'Comprehensive human resource management system',
    'solutions.fleet.title': 'Fleet Management',
    'solutions.fleet.description': 'Efficient management of your vehicle fleet',
    'solutions.plm.title': 'PLM',
    'solutions.plm.description': 'Product lifecycle management for your business',
    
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
    'cta.subtitle': 'Contact Saudi Arabia\'s Official Odoo Partner today and discover how our ERP solutions can help your business grow with ZATCA-compliant systems.',
    'cta.button.consultation': 'Schedule a Free Consultation',
    'cta.button.learn': 'Learn About Odoo Solutions',
    
    // Footer
    'footer.quickLinks': 'Quick Links',
    'footer.odooServices': 'Odoo Services',
    'footer.contact': 'Contact Us',
    'footer.copyright': 'All rights reserved.',
    'footer.certifiedPartner': 'Official Odoo Partner in Saudi Arabia',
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
    
    // Common terms
    'view.more': 'View More',
    'learn.more': 'Learn More',
    'read.more': 'Read More',
    'get.started': 'Get Started',
    'contact.us': 'Contact Us',
    'submit': 'Submit',
    'company': 'Company',
    'certified': 'Certified',
    'partner': 'Partner',
    'service': 'Service',
    'services': 'Services',
    'solution': 'Solution',
    'solutions': 'Solutions',
    'implementation': 'Implementation',
    'management': 'Management',
    'system': 'System',
    'experts': 'Experts',
    'experience': 'Experience',
    'clients': 'Clients',
    'features': 'Features',
    'benefits': 'Benefits',
    'industry': 'Industry',
    'industries': 'Industries',
    'faq': 'FAQ',
    'faqs': 'FAQs',
    'home': 'Home',
    'about': 'About',
    'blog': 'Blog',
    'contact': 'Contact',
    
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
    'hero.title': 'شريك أودو الرسمي في المملكة العربية السعودية',
    'hero.subtitle': 'حوّل عملك مع حلول أودو ERP المخصصة تتميز بالتوافق مع هيئة الزكاة والضريبة والجمارك وبدعم اللغة العربية وخدمات تنفيذ من خبراء أودو الموثوق بهم في المملكة العربية السعودية.',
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
    'stats.title': 'شريك أودو الرسمي',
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
    'solutions.manufacturing.title': 'التصنيع',
    'solutions.manufacturing.description': 'تبسيط عمليات التصنيع الخاصة بك مع أدوات إدارة شاملة',
    'solutions.finance.title': 'إدارة المالية',
    'solutions.finance.description': 'نظام إدارة مالية كامل لعملك',
    'solutions.hrms.title': 'إدارة الموارد البشرية',
    'solutions.hrms.description': 'نظام شامل لإدارة الموارد البشرية',
    'solutions.fleet.title': 'إدارة الأسطول',
    'solutions.fleet.description': 'إدارة فعالة لأسطول مركباتك',
    'solutions.plm.title': 'إدارة دورة حياة المنتج',
    'solutions.plm.description': 'إدارة دورة حياة المنتج لعملك',
    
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
    'cta.subtitle': 'اتصل بشريك أودو الرسمي في المملكة العربية السعودية اليوم واكتشف كيف يمكن لحلول ERP المخصصة لدينا مساعدة عملك على النمو مع أنظمة متوافقة مع هيئة الزكاة والضريبة والجمارك.',
    'cta.button.consultation': 'جدولة استشارة مجانية',
    'cta.button.learn': 'تعرف على حلول أودو',
    
    // Footer
    'footer.quickLinks': 'روابط سريعة',
    'footer.odooServices': 'خدمات أودو',
    'footer.contact': 'اتصل بنا',
    'footer.copyright': 'جميع الحقوق محفوظة.',
    'footer.certifiedPartner': 'شريك أودو الرسمي في المملكة العربية السعودية',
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
    
    // Solution pages
    'manufacturing.title': 'حلول التصنيع',
    'manufacturing.subtitle': 'تبسيط عمليات التصنيع الخاصة بك مع أودو',
    'manufacturing.description': 'أتمتة وتحسين عمليات التصنيع الخاصة بك مع حلول أودو المتكاملة',
    'manufacturing.process': 'عملية التنفيذ',
    'manufacturing.features': 'ميزات حلول التصنيع',
    'manufacturing.benefits': 'فوائد لعملك',
    
    'finance.title': 'حلول الإدارة المالية',
    'finance.subtitle': 'إدارة الشؤون المالية لشركتك بكفاءة',
    'finance.description': 'تحسين العمليات المالية والرؤية والتقارير باستخدام أودو',
    'finance.process': 'عملية التنفيذ',
    'finance.features': 'ميزات الإدارة المالية',
    'finance.benefits': 'فوائد لعملك',
    
    'hrms.title': 'حلول إدارة الموارد البشرية',
    'hrms.subtitle': 'إدارة وتنمية أهم أصولك - موظفيك',
    'hrms.description': 'تبسيط عمليات الموارد البشرية من التوظيف إلى التقاعد',
    'hrms.process': 'عملية التنفيذ',
    'hrms.features': 'ميزات إدارة الموارد البشرية',
    'hrms.benefits': 'فوائد لعملك',
    
    'fleet.title': 'حلول إدارة الأسطول',
    'fleet.subtitle': 'إدارة المركبات والصيانة والتكاليف بفعالية',
    'fleet.description': 'تحسين عمليات النقل وتقليل التكاليف مع أودو',
    'fleet.process': 'عملية التنفيذ',
    'fleet.features': 'ميزات إدارة الأسطول',
    'fleet.benefits': 'فوائد لعملك',
    
    'plm.title': 'حلول إدارة دورة حياة المنتج',
    'plm.subtitle': 'إدارة منتجاتك من الفكرة إلى السوق',
    'plm.description': 'تسريع تطوير المنتج وتحسين التعاون مع أودو PLM',
    'plm.process': 'عملية التنفيذ',
    'plm.features': 'ميزات إدارة دورة حياة المنتج',
    'plm.benefits': 'فوائد لعملك',
    
    'rental.title': 'حلول إدارة التأجير',
    'rental.subtitle': 'إدارة عمليات تأجير المعدات بكفاءة',
    'rental.description': 'تبسيط حجوزات التأجير وإدارة المخزون والفوترة',
    'rental.process': 'عملية التنفيذ',
    'rental.features': 'ميزات إدارة التأجير',
    'rental.benefits': 'فوائد لعملك',
    
    'zatca.title': 'حلول الفوترة الإلكترونية المتوافقة مع هيئة الزكاة والضريبة والجمارك',
    'zatca.subtitle': 'امتثال كامل لمتطلبات الفوترة الإلكترونية السعودية',
    'zatca.description': 'ضمان الامتثال التنظيمي لمتطلبات الفوترة من هيئة الزكاة والضريبة والجمارك',
    
    // Common terms
    'view.more': 'عرض المزيد',
    'learn.more': 'تعرف على المزيد',
    'read.more': 'قراءة المزيد',
    'get.started': 'البدء',
    'contact.us': 'اتصل بنا',
    'submit': 'إرسال',
    'company': 'شركة',
    'certified': 'معتمد',
    'partner': 'شريك',
    'service': 'خدمة',
    'services': 'خدمات',
    'solution': 'حل',
    'solutions': 'حلول',
    'implementation': 'تنفيذ',
    'management': 'إدارة',
    'system': 'نظام',
    'experts': 'خبراء',
    'experience': 'خبرة',
    'clients': 'عملاء',
    'features': 'ميزات',
    'benefits': 'فوائد',
    'industry': 'صناعة',
    'industries': 'صناعات',
    'faq': 'الأسئلة الشائعة',
    'faqs': 'الأسئلة الشائعة',
    'home': 'الرئيسية',
    'about': 'من نحن',
    'blog': 'المدونة',
    'contact': 'اتصل بنا',
    
    // Language switcher
    'language.english': 'English',
    'language.arabic': 'العربية',
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [location] = useLocation();
  
  // Detect language from URL path (URL takes precedence over localStorage)
  const [language, setLanguageState] = useState<Language>(() => {
    return getLanguageFromPath(window.location.pathname);
  });

  // Monitor URL changes to update language automatically
  useEffect(() => {
    const handleLocationChange = () => {
      const urlLanguage = getLanguageFromPath(window.location.pathname);
      if (urlLanguage !== language) {
        setLanguageState(urlLanguage);
      }
    };

    // Listen for popstate events (back/forward navigation)
    window.addEventListener('popstate', handleLocationChange);
    
    // Also check on initial load and any programmatic navigation
    const observer = new MutationObserver(() => {
      handleLocationChange();
    });
    
    observer.observe(document.body, { 
      childList: true, 
      subtree: true, 
      attributes: false 
    });

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      observer.disconnect();
    };
  }, [language]);

  // Update localStorage when language changes
  useEffect(() => {
    localStorage.setItem('language', language);
    // Set the dir attribute on document for RTL support
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    // CRITICAL SEO FIX: Set the lang attribute for proper search engine language detection
    document.documentElement.lang = language === 'ar' ? 'ar' : 'en';
    // Add a class to the html element for specific RTL styling
    if (language === 'ar') {
      document.documentElement.classList.add('rtl');
    } else {
      document.documentElement.classList.remove('rtl');
    }
  }, [language]);

  // Translation function with automatch for similar strings
  const t = (key: string): string => {
    // If translation exists, return it
    if (translations[language][key]) {
      return translations[language][key];
    }
    
    // If we're in English, just return the key
    if (language === 'en') {
      return key;
    }
    
    // For Arabic, try to find similar translations
    if (language === 'ar') {
      // If it's already in Arabic, return as is
      if (/[\u0600-\u06FF]/.test(key)) {
        return key;
      }
      
      // Try to find a partial match in our translation dictionary
      // This helps with strings that might be similar but not exact matches
      const similarKeys = Object.keys(translations.ar).filter(transKey => 
        key.includes(transKey) || transKey.includes(key)
      );
      
      if (similarKeys.length > 0) {
        // Sort by closest match (length difference)
        similarKeys.sort((a, b) => Math.abs(a.length - key.length) - Math.abs(b.length - key.length));
        return translations.ar[similarKeys[0]];
      }
      
      // For titles and headings, attempt a simple replacement translation
      // based on common patterns we've already translated
      if (key.includes('Odoo')) {
        return key.replace('Odoo', 'أودو');
      }
      
      if (key.includes('Saudi Arabia')) {
        return key.replace('Saudi Arabia', 'المملكة العربية السعودية');
      }
      
      if (key.includes('ZATCA')) {
        return key.replace('ZATCA', 'هيئة الزكاة والضريبة والجمارك');
      }
      
      // Return with Arabic marker to indicate machine translation
      return `${key}`;
    }
    
    return key;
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
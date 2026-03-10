import { Link } from "wouter";
import { Twitter, Linkedin, Mail, MapPin, Phone, Facebook, Instagram, Youtube } from "lucide-react";
import { SiQuora } from "react-icons/si";
import AccurateLogo from "@/assets/svg/AccurateLogo";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { language } = useLanguage();
  
  return (
    <footer className="bg-neutral-800 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className={language === 'ar' ? 'text-right' : ''}>
            <div className={`flex items-center mb-4 ${language === 'ar' ? 'justify-end' : ''}`}>
              <AccurateLogo className="h-8 w-auto text-white" />
            </div>
            <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white text-xs font-semibold px-2 py-1 rounded-lg inline-flex items-center mb-4">
              {language === 'en' ? (
                <>
                  <span className="mr-1">Official</span>
                  <span className="font-black">Odoo</span>
                  <span className="ml-1">Silver Partner</span>
                </>
              ) : (
                <>
                  <span className="ml-1">شريك</span>
                  <span className="font-black mx-1">أودو</span>
                  <span className="mr-1">الفضي المعتمد</span>
                </>
              )}
            </div>
            <p className="text-neutral-300 mb-4">
              {language === 'en' 
                ? "Saudi Arabia's Trusted Odoo ERP Consultant specializing in ZATCA-compliant solutions. With over 10 years of experience, we deliver comprehensive Odoo implementation services across the Kingdom."
                : "مستشار أودو ERP الموثوق به في المملكة العربية السعودية متخصص في الحلول المتوافقة مع هيئة الزكاة والضريبة والجمارك. مع أكثر من 10 سنوات من الخبرة، نقدم خدمات تنفيذ أودو الشاملة في جميع أنحاء المملكة."
              }
            </p>
            <div className={`flex flex-wrap gap-4 mb-4 ${language === 'ar' ? 'justify-end' : ''}`}>
              <a href="https://www.facebook.com/AccuratesSA" className="text-white hover:text-primary transition" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://x.com/Accurates_SA" className="text-white hover:text-primary transition" aria-label="Twitter" target="_blank" rel="noopener noreferrer">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/company/accurate-management-system/" className="text-white hover:text-primary transition" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/accurates_sa/" className="text-white hover:text-primary transition" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://www.youtube.com/@AccuratesSA" className="text-white hover:text-primary transition" aria-label="YouTube" target="_blank" rel="noopener noreferrer">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="http://quora.com/profile/Accurates" className="text-white hover:text-primary transition" aria-label="Quora" target="_blank" rel="noopener noreferrer">
                <SiQuora className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div className={language === 'ar' ? 'text-right' : ''}>
            <h3 className="text-xl font-black text-white mb-4">
              {language === 'en' ? 'Quick Links' : 'روابط سريعة'}
            </h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-neutral-300 hover:text-white transition">
                {language === 'en' ? 'Home' : 'الرئيسية'}
              </Link></li>
              <li><Link href="/about" className="text-neutral-300 hover:text-white transition">
                {language === 'en' ? 'About Us' : 'من نحن'}
              </Link></li>
              <li><Link href="/services" className="text-neutral-300 hover:text-white transition">
                {language === 'en' ? 'Services' : 'خدماتنا'}
              </Link></li>
              <li><Link href="/blog" className="text-neutral-300 hover:text-white transition">
                {language === 'en' ? 'Blog' : 'المدونة'}
              </Link></li>
              <li><Link href="/contact" className="text-neutral-300 hover:text-white transition">
                {language === 'en' ? 'Contact' : 'اتصل بنا'}
              </Link></li>
            </ul>
          </div>
          
          <div className={language === 'ar' ? 'text-right' : ''}>
            <h3 className="text-xl font-black text-white mb-4">
              {language === 'en' ? 'Odoo Services' : 'خدمات أودو'}
            </h3>
            <ul className="space-y-2">
              <li><Link href="/services/odoo-consultation" className="text-neutral-300 hover:text-white transition">
                {language === 'en' ? 'Odoo Consultation' : 'استشارات أودو'}
              </Link></li>
              <li><Link href="/services/odoo-gap-analysis" className="text-neutral-300 hover:text-white transition">
                {language === 'en' ? 'Odoo Gap Analysis' : 'تحليل الفجوات أودو'}
              </Link></li>
              <li><Link href="/services/odoo-implementation" className="text-neutral-300 hover:text-white transition">
                {language === 'en' ? 'Odoo Implementation' : 'تنفيذ أودو'}
              </Link></li>
              <li><Link href="/services/odoo-customization" className="text-neutral-300 hover:text-white transition">
                {language === 'en' ? 'Odoo Customization' : 'تخصيص أودو'}
              </Link></li>
              <li><Link href="/services/odoo-migration" className="text-neutral-300 hover:text-white transition">
                {language === 'en' ? 'Odoo Migration' : 'ترحيل البيانات لأودو'}
              </Link></li>
              <li><Link href="/services#zatca" className="text-neutral-300 hover:text-white transition">
                {language === 'en' ? 'ZATCA E-Invoicing' : 'الفوترة الإلكترونية'}
              </Link></li>
              <li><Link href="/services/odoo-training" className="text-neutral-300 hover:text-white transition">
                {language === 'en' ? 'Odoo Training' : 'تدريب أودو'}
              </Link></li>
              <li><Link href="/services/odoo-training-support" className="text-neutral-300 hover:text-white transition">
                {language === 'en' ? 'Odoo Support' : 'دعم أودو'}
              </Link></li>
              <li><Link href="/services/odoo-integration" className="text-neutral-300 hover:text-white transition">
                {language === 'en' ? 'Odoo Integration' : 'تكامل أودو'}
              </Link></li>
            </ul>
          </div>
          
          <div className={language === 'ar' ? 'text-right' : ''}>
            <h3 className="text-xl font-black text-white mb-4">
              {language === 'en' ? 'Legal & Policies' : 'سياسات قانونية'}
            </h3>
            <ul className="space-y-2">
              <li><Link href={language === 'ar' ? '/ar/privacy-policy-tms-drivers-app' : '/privacy-policy-tms-drivers-app'} className="text-neutral-300 hover:text-white transition">
                {language === 'en' ? 'TMS Drivers App Privacy Policy' : 'سياسة خصوصية تطبيق السائقين'}
              </Link></li>
              <li><a href="https://accurates.com.sa/terms" className="text-neutral-300 hover:text-white transition">
                {language === 'en' ? 'Terms of Service' : 'شروط الخدمة'}
              </a></li>
            </ul>
          </div>

          <div className={language === 'ar' ? 'text-right' : ''}>
            <h3 className="text-xl font-black text-white mb-4">
              {language === 'en' ? 'Contact Us' : 'اتصل بنا'}
            </h3>
            <ul className="space-y-3">
              <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <MapPin className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                <span className="text-neutral-300">
                  {language === 'en'
                    ? "3rd Floor, Bldg No 2869\nKing Faisal St, At Tubayshi\nAd Dammam, Saudi Arabia"
                    : "الطابق الثالث، مبنى رقم 2869\nشارع الملك فيصل، الطبيشي\nالدمام، المملكة العربية السعودية"
                  }
                </span>
              </li>
              <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <Mail className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                <span className="text-neutral-300">info@accurates.com.sa</span>
              </li>
              <li className={`flex items-start ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <Phone className={`h-5 w-5 text-primary mt-0.5 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                <span className="text-neutral-300" dir="ltr">+966 53 632 6303</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-neutral-700 pt-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="flex gap-6">
              <a href="https://www.facebook.com/AccuratesSA" className="text-neutral-400 hover:text-primary transition" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://x.com/Accurates_SA" className="text-neutral-400 hover:text-primary transition" aria-label="Twitter" target="_blank" rel="noopener noreferrer">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/company/accurate-management-system/" className="text-neutral-400 hover:text-primary transition" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/accurates_sa/" className="text-neutral-400 hover:text-primary transition" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://www.youtube.com/@AccuratesSA" className="text-neutral-400 hover:text-primary transition" aria-label="YouTube" target="_blank" rel="noopener noreferrer">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="http://quora.com/profile/Accurates" className="text-neutral-400 hover:text-primary transition" aria-label="Quora" target="_blank" rel="noopener noreferrer">
                <SiQuora className="h-5 w-5" />
              </a>
            </div>
          </div>
          <p className="text-neutral-400 mb-2">
            &copy; {new Date().getFullYear()} Accurates Management System. 
            {language === 'en' ? ' All rights reserved.' : ' جميع الحقوق محفوظة.'}
          </p>
          <div className="flex items-center justify-center">
            <p className="text-neutral-400 text-sm">
              {language === 'en' ? (
                <>
                  Certified <span className="text-purple-400 font-black">Odoo</span> Silver Partner in Saudi Arabia 
                  <span className="px-2">•</span> 
                  ZATCA-Compliant E-Invoicing Solutions
                </>
              ) : (
                <>
                  شريك <span className="text-purple-400 font-black">أودو</span> الفضي المعتمد في المملكة العربية السعودية
                  <span className="px-2">•</span> 
                  حلول الفوترة الإلكترونية المتوافقة مع هيئة الزكاة والضريبة والجمارك
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

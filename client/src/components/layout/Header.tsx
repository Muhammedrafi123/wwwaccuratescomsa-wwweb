import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown } from "@/utils/iconOptimization";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import accurateLogo from "@/assets/images/accurate-logo.png";
import LanguageSwitcher from "@/components/shared/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";

type NavItem = {
  label: string;
  href: string;
};

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileSection, setExpandedMobileSection] = useState<string | null>(null);

  const toggleMobileSection = (section: string) => {
    setExpandedMobileSection(expandedMobileSection === section ? null : section);
  };
  const { t, language } = useLanguage();
  
  const navItems: NavItem[] = [
    { label: t('nav.home'), href: language === 'ar' ? '/ar' : '/' },
    { label: t('nav.about'), href: `${language === 'ar' ? '/ar' : ''}/about` },
    { label: t('nav.services'), href: `${language === 'ar' ? '/ar' : ''}/services` },
    { label: language === 'ar' ? 'الصناعات' : 'Industries', href: `${language === 'ar' ? '/ar' : ''}/industries` },
    { label: language === 'ar' ? 'تطبيقات الويب المخصصة' : 'Custom Web Apps', href: `${language === 'ar' ? '/ar' : ''}/custom-web-apps` },
    { label: language === 'ar' ? 'حلول الذكاء الاصطناعي' : 'AI Solutions', href: `${language === 'ar' ? '/ar' : ''}/ai-solutions` },
    { label: t('nav.clients'), href: `${language === 'ar' ? '/ar' : ''}/clients` },
    { label: language === 'ar' ? 'الموارد' : 'Resources', href: `${language === 'ar' ? '/ar' : ''}/resources` },
    { label: t('nav.contact'), href: `${language === 'ar' ? '/ar' : ''}/contact` }
  ];

  const isActive = (path: string) => {
    if (path === "/" && location === "/") return true;
    if (path !== "/" && location.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto px-6 py-1">
        <div className="flex justify-between items-center gap-4">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <img 
                src={accurateLogo} 
                alt="Accurates Management System - Official Odoo Partner" 
                title=""
                className="h-24 w-auto -my-3"
                loading="eager"
                decoding="sync"
              />
            </Link>
          </div>
          
          <div className="hidden md:flex items-center">
            <div className="flex md:space-x-0.5 lg:space-x-2 items-center mr-2">
              {navItems.map((item) => {
                if (item.href.includes('/industries')) {
                  return (
                    <DropdownMenu key={item.href}>
                      <DropdownMenuTrigger className={`flex items-center text-xs font-black uppercase tracking-wide md:px-1 lg:px-1.5 py-1 transition-colors focus-visible:outline-none whitespace-nowrap ${
                        isActive(item.href) ? "text-primary" : "text-neutral-800 hover:text-primary"
                      }`}>
                        {item.label}
                        <ChevronDown className="ml-1 h-3 w-3" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className={language === 'ar' ? 'text-right' : ''}>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/industries`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'جميع الصناعات' : 'All Industries'}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/industries/odoo-manufacturing`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'التصنيع' : 'Manufacturing'}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/industries/odoo-hrms`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'إدارة الموارد البشرية' : 'HRMS'}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/industries/rental`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'تأجير المعدات' : 'Equipment Rental'}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/industries/general-trading`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'التجارة العامة' : 'General Trading'}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/industries/contracting`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'المقاولات' : 'Contracting'}
                          </Link>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  );
                } else if (item.href.includes('/custom-web-apps')) {
                  return (
                    <DropdownMenu key={item.href}>
                      <DropdownMenuTrigger className={`flex items-center text-xs font-black uppercase tracking-wide md:px-1 lg:px-1.5 py-1 transition-colors focus-visible:outline-none whitespace-nowrap ${
                        isActive(item.href) ? "text-primary" : "text-neutral-800 hover:text-primary"
                      }`}>
                        {item.label}
                        <ChevronDown className="ml-1 h-3 w-3" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className={language === 'ar' ? 'text-right' : ''}>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/custom-web-apps`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'جميع التطبيقات' : 'All Apps'}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/custom-web-apps/workplace-safety`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'نظام السلامة في مكان العمل' : 'Workplace Safety System'}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/custom-web-apps/transportation-management`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'نظام إدارة النقل' : 'Transportation Management'}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/custom-web-apps/whatsapp-ticket-system`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'نظام تذاكر واتساب' : 'WhatsApp Ticket System'}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/custom-web-apps/enterprise-service-desk`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'مكتب خدمة المؤسسات' : 'Enterprise Service Desk'}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/custom-web-apps/calibration-certificate-system`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'نظام شهادات المعايرة' : 'Calibration Certificate System'}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/custom-web-apps/rig-management-system`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'نظام إدارة الحفارات' : 'Rig Management System'}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/custom-web-apps/freight-forwarding`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'نظام الشحن والخدمات اللوجستية' : 'Freight Forwarding & Logistics'}
                          </Link>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  );
                } else if (item.href.includes('/ai-solutions')) {
                  return (
                    <DropdownMenu key={item.href}>
                      <DropdownMenuTrigger className={`flex items-center text-xs font-black uppercase tracking-wide md:px-1 lg:px-1.5 py-1 transition-colors focus-visible:outline-none whitespace-nowrap ${
                        isActive(item.href) ? "text-primary" : "text-neutral-800 hover:text-primary"
                      }`}>
                        {item.label}
                        <ChevronDown className="ml-1 h-3 w-3" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className={language === 'ar' ? 'text-right' : ''}>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/ai-solutions`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'جميع الحلول' : 'All Solutions'}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/ai-solutions/safety-ai`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'ذكاء السلامة الاصطناعي' : 'Safety AI'}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/ai-solutions/ai-voice-agent`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'وكيل الصوت الذكي' : 'AI Voice Agent'}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/ai-solutions/chatbot`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'روبوت المحادثة' : 'Chatbot'}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/ai-solutions/ai-automations`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'أتمتة الذكاء الاصطناعي' : 'AI Automations'}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/ai-solutions/email-parser`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'محلل البريد الإلكتروني' : 'Email Parser'}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/ai-solutions/voice-to-text`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'تحويل الصوت إلى نص' : 'Voice to Text'}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/ai-solutions/doc-ai`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'ذكاء المستندات' : 'Doc AI'}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/ai-solutions/text-extract`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? 'استخراج النص' : 'Text Extract'}
                          </Link>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  );
                } else if (item.href === "/services") {
                  return (
                    <DropdownMenu key={item.href}>
                      <DropdownMenuTrigger className={`flex items-center text-xs font-black uppercase tracking-wide md:px-1 lg:px-1.5 py-1 transition-colors focus-visible:outline-none whitespace-nowrap ${
                        isActive(item.href) ? "text-primary" : "text-neutral-800 hover:text-primary"
                      }`}>
                        {item.label}
                        <ChevronDown className="ml-1 h-3 w-3" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className={language === 'ar' ? 'text-right' : ''}>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/services`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? "جميع الخدمات" : "All Services"}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/services/odoo-consultation`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? "استشارات أودو" : "Odoo Consultation"}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/services/odoo-gap-analysis`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? "تحليل الفجوة أودو" : "Odoo Gap Analysis"}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/services/odoo-customization`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? "تخصيص أودو" : "Odoo Customization"}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/services/odoo-implementation`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? "تنفيذ نظام أودو" : "Odoo Implementation"}
                          </Link>
                        </DropdownMenuItem>

                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/services/odoo-migration`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? "ترحيل أودو" : "Odoo Migration"}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/services/odoo-training-support`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? "دعم أودو" : "Odoo Support"}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/services/odoo-training`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? "تدريب أودو" : "Odoo Training"}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/services/odoo-integration`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? "تكامل أودو" : "Odoo Integration"}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/services/zatca-e-invoicing`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? "الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك" : "ZATCA E-Invoicing"}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/services/aramco-ariba-integration`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? "تكامل أرامكو أريبا" : "Aramco Ariba Integration"}
                          </Link>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  );
                } else if (item.href.includes('/resources')) {
                  return (
                    <DropdownMenu key={item.href}>
                      <DropdownMenuTrigger className={`flex items-center text-xs font-black uppercase tracking-wide md:px-1 lg:px-1.5 py-1 transition-colors focus-visible:outline-none whitespace-nowrap ${
                        isActive(item.href) ? "text-primary" : "text-neutral-800 hover:text-primary"
                      }`}>
                        {item.label}
                        <ChevronDown className="ml-1 h-3 w-3" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className={language === 'ar' ? 'text-right' : ''}>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/resources/training-materials`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? "مواد التدريب" : "Training Materials"}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/resources/downloads`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? "التحميلات" : "Downloads"}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`${language === 'ar' ? '/ar' : ''}/blog`} className="w-full cursor-pointer font-bold">
                            {language === 'ar' ? "المدونة" : "Blog"}
                          </Link>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  );
                } else {
                  return (
                    <Link 
                      key={item.href} 
                      href={item.href}
                      className={`text-xs font-black uppercase tracking-wide md:px-1 lg:px-1.5 py-1 transition-colors whitespace-nowrap ${
                        isActive(item.href)
                          ? "text-primary"
                          : "text-neutral-800 hover:text-primary"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                }
              })}
            </div>
            
            <div className="flex items-center">
              <LanguageSwitcher />
              <Button asChild className="rounded-full ml-2 h-8 py-0 px-3 text-xs">
                <Link href={`${language === 'ar' ? '/ar' : ''}/contact`}>{t('hero.button.consultation')}</Link>
              </Button>
            </div>
          </div>
          
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <div className="md:hidden flex items-center">
              <LanguageSwitcher />
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Toggle menu">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
            </div>
            <SheetContent className={`py-8 ${language === 'ar' ? 'right-auto left-0' : ''} overflow-y-auto`}>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center">
                  <img src={accurateLogo} alt="Accurate Logo" title="" className="h-12 w-auto -my-2" />
                </div>
                <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <div className="mb-6 -mt-2">
                <div className="bg-gradient-to-r from-secondary to-secondary/80 text-white text-xs font-black px-3 py-2 rounded-lg text-center">
                  <span>Certified Odoo Silver Partner</span>
                </div>
              </div>
              <nav className="flex flex-col space-y-6 overflow-y-auto max-h-[calc(100vh-150px)] pb-8">
                {navItems.map((item) => {
                  if (item.href.includes('/industries')) {
                    return (
                      <div key={item.href} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <Link
                            href={item.href}
                            className={`text-lg font-black transition-colors ${
                              isActive(item.href)
                                ? "text-primary"
                                : "text-neutral-800 hover:text-primary"
                            }`}
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {item.label}
                          </Link>
                          <button
                            onClick={() => setExpandedMobileSection(
                              expandedMobileSection === 'industries' ? null : 'industries'
                            )}
                            className="p-2 text-neutral-600 hover:text-primary transition-colors"
                          >
                            <ChevronDown 
                              className={`w-4 h-4 transition-transform ${
                                expandedMobileSection === 'industries' ? 'rotate-180' : ''
                              }`} 
                            />
                          </button>
                        </div>
                        {expandedMobileSection === 'industries' && (
                          <div className={`pl-4 space-y-3 border-l-2 border-gray-200 ${language === 'ar' ? 'text-right' : ''}`}>
                            <Link
                            href={`${language === 'ar' ? '/ar' : ''}/industries`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'جميع الصناعات' : 'All Industries'}
                          </Link>
                          <Link
                            href={`${language === 'ar' ? '/ar' : ''}/industries/odoo-manufacturing`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'التصنيع' : 'Manufacturing'}
                          </Link>
                          <Link
                            href={`${language === 'ar' ? '/ar' : ''}/industries/odoo-hrms`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'إدارة الموارد البشرية' : 'HRMS'}
                          </Link>
                          <Link
                            href={`${language === 'ar' ? '/ar' : ''}/industries/rental`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'تأجير المعدات' : 'Equipment Rental'}
                          </Link>
                          <Link
                            href={`${language === 'ar' ? '/ar' : ''}/industries/general-trading`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'التجارة العامة' : 'General Trading'}
                          </Link>
                          <Link
                            href={`${language === 'ar' ? '/ar' : ''}/industries/contracting`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'المقاولات' : 'Contracting'}
                          </Link>
                          </div>
                        )}
                      </div>
                    );
                  } else if (item.href.includes('/custom-web-apps')) {
                    return (
                      <div key={item.href} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <Link
                            href={item.href}
                            className={`text-lg font-black transition-colors ${
                              isActive(item.href)
                                ? "text-primary"
                                : "text-neutral-800 hover:text-primary"
                            }`}
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {item.label}
                          </Link>
                          <button
                            onClick={() => setExpandedMobileSection(
                              expandedMobileSection === 'custom-web-apps' ? null : 'custom-web-apps'
                            )}
                            className="p-2 text-neutral-600 hover:text-primary transition-colors"
                          >
                            <ChevronDown 
                              className={`w-4 h-4 transition-transform ${
                                expandedMobileSection === 'custom-web-apps' ? 'rotate-180' : ''
                              }`} 
                            />
                          </button>
                        </div>
                        {expandedMobileSection === 'custom-web-apps' && (
                          <div className={`pl-4 space-y-3 border-l-2 border-gray-200 ${language === 'ar' ? 'text-right' : ''}`}>
                            <Link
                            href={`${language === 'ar' ? '/ar' : ''}/custom-web-apps`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'جميع التطبيقات' : 'All Apps'}
                          </Link>
                          <Link
                            href={`${language === 'ar' ? '/ar' : ''}/custom-web-apps/workplace-safety`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'نظام السلامة في مكان العمل' : 'Workplace Safety System'}
                          </Link>
                          <Link
                            href={`${language === 'ar' ? '/ar' : ''}/custom-web-apps/transportation-management`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'نظام إدارة النقل' : 'Transportation Management'}
                          </Link>
                          <Link
                            href={`${language === 'ar' ? '/ar' : ''}/custom-web-apps/whatsapp-ticket-system`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'نظام تذاكر واتساب' : 'WhatsApp Ticket System'}
                          </Link>
                          <Link
                            href={`${language === 'ar' ? '/ar' : ''}/custom-web-apps/enterprise-service-desk`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'مكتب خدمة المؤسسات' : 'Enterprise Service Desk'}
                          </Link>
                          <Link
                            href={`${language === 'ar' ? '/ar' : ''}/custom-web-apps/calibration-certificate-system`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'نظام شهادات المعايرة' : 'Calibration Certificate System'}
                          </Link>
                          <Link
                            href={`${language === 'ar' ? '/ar' : ''}/custom-web-apps/rig-management-system`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'نظام إدارة الحفارات' : 'Rig Management System'}
                          </Link>
                          <Link
                            href={`${language === 'ar' ? '/ar' : ''}/custom-web-apps/freight-forwarding`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'نظام الشحن والخدمات اللوجستية' : 'Freight Forwarding & Logistics'}
                          </Link>
                          </div>
                        )}
                      </div>
                    );
                  } else if (item.href.includes('/ai-solutions')) {
                    return (
                      <div key={item.href} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <Link
                            href={item.href}
                            className={`text-lg font-black transition-colors ${
                              isActive(item.href)
                                ? "text-primary"
                                : "text-neutral-800 hover:text-primary"
                            }`}
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {item.label}
                          </Link>
                          <button
                            onClick={() => setExpandedMobileSection(
                              expandedMobileSection === 'ai-solutions' ? null : 'ai-solutions'
                            )}
                            className="p-2 text-neutral-600 hover:text-primary transition-colors"
                          >
                            <ChevronDown 
                              className={`w-4 h-4 transition-transform ${
                                expandedMobileSection === 'ai-solutions' ? 'rotate-180' : ''
                              }`} 
                            />
                          </button>
                        </div>
                        {expandedMobileSection === 'ai-solutions' && (
                          <div className={`pl-4 space-y-3 border-l-2 border-gray-200 ${language === 'ar' ? 'text-right' : ''}`}>
                            <Link
                            href={`${language === 'ar' ? '/ar' : ''}/ai-solutions`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'جميع الحلول' : 'All Solutions'}
                          </Link>
                          <Link
                            href={`${language === 'ar' ? '/ar' : ''}/ai-solutions/safety-ai`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'ذكاء السلامة الاصطناعي' : 'Safety AI'}
                          </Link>
                          <Link
                            href={`${language === 'ar' ? '/ar' : ''}/ai-solutions/ai-voice-agent`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'وكيل الصوت الذكي' : 'AI Voice Agent'}
                          </Link>
                          <Link
                            href={`${language === 'ar' ? '/ar' : ''}/ai-solutions/chatbot`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'روبوت المحادثة' : 'Chatbot'}
                          </Link>
                          <Link
                            href={`${language === 'ar' ? '/ar' : ''}/ai-solutions/ai-automations`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'أتمتة الذكاء الاصطناعي' : 'AI Automations'}
                          </Link>
                          <Link
                            href={`${language === 'ar' ? '/ar' : ''}/ai-solutions/email-parser`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'محلل البريد الإلكتروني' : 'Email Parser'}
                          </Link>
                          <Link
                            href={`${language === 'ar' ? '/ar' : ''}/ai-solutions/voice-to-text`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'تحويل الصوت إلى نص' : 'Voice to Text'}
                          </Link>
                          <Link
                            href={`${language === 'ar' ? '/ar' : ''}/ai-solutions/doc-ai`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'ذكاء المستندات' : 'Doc AI'}
                          </Link>
                          <Link
                            href={`${language === 'ar' ? '/ar' : ''}/ai-solutions/text-extract`}
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {language === 'ar' ? 'استخراج النص' : 'Text Extract'}
                          </Link>
                          </div>
                        )}
                      </div>
                    );
                  } else if (item.href === "/services") {
                    return (
                      <div key={item.href} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <Link
                            href={item.href}
                            className={`text-lg font-black transition-colors ${
                              isActive(item.href)
                                ? "text-primary"
                                : "text-neutral-800 hover:text-primary"
                            }`}
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {item.label}
                          </Link>
                          <button
                            onClick={() => setExpandedMobileSection(
                              expandedMobileSection === 'services' ? null : 'services'
                            )}
                            className="p-2 text-neutral-600 hover:text-primary transition-colors"
                          >
                            <ChevronDown 
                              className={`w-4 h-4 transition-transform ${
                                expandedMobileSection === 'services' ? 'rotate-180' : ''
                              }`} 
                            />
                          </button>
                        </div>
                        {expandedMobileSection === 'services' && (
                          <div className="pl-4 space-y-3 border-l-2 border-gray-200">
                          <Link
                            href="/services/odoo-consultation"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Odoo Consultation
                          </Link>
                          <Link
                            href="/services/odoo-gap-analysis"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Odoo Gap Analysis
                          </Link>
                          <Link
                            href="/services/odoo-customization"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Odoo Customization
                          </Link>
                          <Link
                            href="/services/odoo-implementation"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Odoo Implementation
                          </Link>

                          <Link
                            href="/services/odoo-migration"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Odoo Migration
                          </Link>
                          <Link
                            href="/services/odoo-training-support"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Odoo Support
                          </Link>
                          <Link
                            href="/services/odoo-training"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Odoo Training
                          </Link>
                          <Link
                            href="/services/odoo-integration"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Odoo Integration
                          </Link>
                          <Link
                            href="/services/aramco-ariba-integration"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Aramco Ariba Integration
                          </Link>
                          <Link
                            href="/services/zatca-e-invoicing"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            ZATCA E-Invoicing
                          </Link>
                          </div>
                        )}
                      </div>
                    );
                  } else if (item.href.includes('/resources')) {
                    return (
                      <div key={item.href} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <Link
                            href={item.href}
                            className={`text-lg font-black transition-colors ${
                              isActive(item.href)
                                ? "text-primary"
                                : "text-neutral-800 hover:text-primary"
                            }`}
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {item.label}
                          </Link>
                          <button
                            onClick={() => setExpandedMobileSection(
                              expandedMobileSection === 'resources' ? null : 'resources'
                            )}
                            className="p-2 text-neutral-600 hover:text-primary transition-colors"
                          >
                            <ChevronDown 
                              className={`w-4 h-4 transition-transform ${
                                expandedMobileSection === 'resources' ? 'rotate-180' : ''
                              }`} 
                            />
                          </button>
                        </div>
                        {expandedMobileSection === 'resources' && (
                          <div className="pl-4 space-y-3 border-l-2 border-gray-200">
                          <Link
                            href="/resources/training-materials"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Training Materials
                          </Link>
                          <Link
                            href="/resources/downloads"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Downloads
                          </Link>
                          <Link
                            href="/blog"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Blog
                          </Link>
                          </div>
                        )}
                      </div>
                    );
                  } else {
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`text-lg font-black transition-colors ${
                          isActive(item.href)
                            ? "text-primary"
                            : "text-neutral-800 hover:text-primary"
                        }`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    );
                  }
                })}
                <Button asChild className="rounded-full w-full mt-2">
                  <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                    {t('hero.button.consultation')}
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

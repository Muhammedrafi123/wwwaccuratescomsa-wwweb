import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown } from "lucide-react";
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
  const { t, language } = useLanguage();
  
  const navItems: NavItem[] = [
    { label: t('nav.home'), href: "/" },
    { label: t('nav.about'), href: "/about" },
    { label: t('nav.services'), href: "/services" },
    { label: t('nav.solutions'), href: "/solutions" },
    { label: 'Locations', href: "/locations" },
    { label: 'Implementations', href: "/implementations" },
    { label: t('nav.blog'), href: "/blog" },
    { label: t('nav.contact'), href: "/contact" }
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
              <img src={accurateLogo} alt="Accurate Logo" className="h-24 w-auto -my-3" />
            </Link>
            <div className="hidden sm:flex ml-4 bg-gradient-to-r from-secondary to-secondary/80 text-white text-sm font-black px-3 py-2 rounded-lg items-center">
              <span className="mr-1">Certified</span>
              <span className="font-black">Odoo</span>
              <span className="ml-1">Silver Partner</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center">
            <div className="flex space-x-2 items-center mr-2">
              {navItems.map((item) => {
                if (item.href === "/solutions") {
                  return (
                    <DropdownMenu key={item.href}>
                      <DropdownMenuTrigger className={`flex items-center text-xs font-black uppercase tracking-wide px-1.5 py-1 transition-colors ${
                        isActive(item.href) ? "text-primary" : "text-neutral-800 hover:text-primary"
                      }`}>
                        {item.label}
                        <ChevronDown className="ml-1 h-3 w-3" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem asChild>
                          <Link href="/solutions" className="w-full cursor-pointer font-bold">
                            All Solutions
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/solutions/manufacturing" className="w-full cursor-pointer font-bold">
                            Manufacturing
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/solutions#zatca" className="w-full cursor-pointer font-bold">
                            ZATCA E-Invoicing
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/solutions#rental" className="w-full cursor-pointer font-bold">
                            Equipment Rental
                          </Link>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  );
                } else if (item.href === "/services") {
                  return (
                    <DropdownMenu key={item.href}>
                      <DropdownMenuTrigger className={`flex items-center text-xs font-black uppercase tracking-wide px-1.5 py-1 transition-colors ${
                        isActive(item.href) ? "text-primary" : "text-neutral-800 hover:text-primary"
                      }`}>
                        {item.label}
                        <ChevronDown className="ml-1 h-3 w-3" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem asChild>
                          <Link href="/services" className="w-full cursor-pointer font-bold">
                            All Services
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/services/odoo-consultation" className="w-full cursor-pointer font-bold">
                            Odoo Consultation
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/services/odoo-gap-analysis" className="w-full cursor-pointer font-bold">
                            Odoo Gap Analysis
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/services/odoo-customization" className="w-full cursor-pointer font-bold">
                            Odoo Customization
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/services/odoo-implementation" className="w-full cursor-pointer font-bold">
                            Odoo Implementation
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/services/odoo-migration" className="w-full cursor-pointer font-bold">
                            Odoo Migration
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/services/odoo-training-support" className="w-full cursor-pointer font-bold">
                            Odoo Training & Support
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/services/odoo-integration" className="w-full cursor-pointer font-bold">
                            Odoo Integration
                          </Link>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  );
                } else if (item.href === "/locations") {
                  return (
                    <DropdownMenu key={item.href}>
                      <DropdownMenuTrigger className={`flex items-center text-xs font-black uppercase tracking-wide px-1.5 py-1 transition-colors ${
                        isActive(item.href) ? "text-primary" : "text-neutral-800 hover:text-primary"
                      }`}>
                        {item.label}
                        <ChevronDown className="ml-1 h-3 w-3" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem asChild>
                          <Link href="/locations" className="w-full cursor-pointer font-bold">
                            All Locations
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/locations/odoo-riyadh" className="w-full cursor-pointer font-bold">
                            Odoo Riyadh
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/locations/odoo-khobar" className="w-full cursor-pointer font-bold">
                            Odoo Al Khobar
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/locations/odoo-dammam" className="w-full cursor-pointer font-bold">
                            Odoo Dammam
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/locations/odoo-jubail" className="w-full cursor-pointer font-bold">
                            Odoo Jubail
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/locations/odoo-jeddah" className="w-full cursor-pointer font-bold">
                            Odoo Jeddah
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/locations/odoo-ras-tanura" className="w-full cursor-pointer font-bold">
                            Odoo Ras Tanura
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/locations/odoo-hafuf" className="w-full cursor-pointer font-bold">
                            Odoo Hafuf
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/locations/odoo-nairyah" className="w-full cursor-pointer font-bold">
                            Odoo Nairyah
                          </Link>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  );
                } else if (item.href === "/implementations") {
                  return (
                    <DropdownMenu key={item.href}>
                      <DropdownMenuTrigger className={`flex items-center text-xs font-black uppercase tracking-wide px-1.5 py-1 transition-colors ${
                        isActive(item.href) ? "text-primary" : "text-neutral-800 hover:text-primary"
                      }`}>
                        {item.label}
                        <ChevronDown className="ml-1 h-3 w-3" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem asChild>
                          <Link href="/implementations" className="w-full cursor-pointer font-bold">
                            All Implementations
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/implementations/odoo-implementation-nairyah" className="w-full cursor-pointer font-bold">
                            Nairyah Implementation
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/implementations/odoo-implementation-al-ahsa" className="w-full cursor-pointer font-bold">
                            Al Ahsa Implementation
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/implementations/odoo-implementation-jubail" className="w-full cursor-pointer font-bold">
                            Jubail Implementation
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/implementations/odoo-implementation-dharan" className="w-full cursor-pointer font-bold">
                            Dharan Implementation
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/implementations/odoo-implementation-dammam" className="w-full cursor-pointer font-bold">
                            Dammam Implementation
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
                      className={`text-xs font-black uppercase tracking-wide px-1.5 py-1 transition-colors ${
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
                <Link href="/contact">{t('hero.button.consultation')}</Link>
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
                  <img src={accurateLogo} alt="Accurate Logo" className="h-16 w-auto -my-2" />
                  <div className="flex ml-3 bg-gradient-to-r from-secondary to-secondary/80 text-white text-sm font-black px-3 py-2 rounded-lg items-center">
                    <span className="mr-1">Certified</span>
                    <span className="font-black">Odoo</span>
                    <span className="ml-1">Silver Partner</span>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <nav className="flex flex-col space-y-6 overflow-y-auto max-h-[calc(100vh-150px)] pb-8">
                {navItems.map((item) => {
                  if (item.href === "/solutions") {
                    return (
                      <div key={item.href} className="space-y-3">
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
                        <div className="pl-4 space-y-3 border-l-2 border-gray-200">
                          <Link
                            href="/solutions/manufacturing"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Manufacturing
                          </Link>
                          <Link
                            href="/solutions#zatca"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            ZATCA E-Invoicing
                          </Link>
                          <Link
                            href="/solutions#rental"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Equipment Rental
                          </Link>
                        </div>
                      </div>
                    );
                  } else if (item.href === "/services") {
                    return (
                      <div key={item.href} className="space-y-3">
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
                            Odoo Training & Support
                          </Link>
                          <Link
                            href="/services/odoo-integration"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Odoo Integration
                          </Link>
                        </div>
                      </div>
                    );
                  } else if (item.href === "/locations") {
                    return (
                      <div key={item.href} className="space-y-3">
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
                        <div className="pl-4 space-y-3 border-l-2 border-gray-200">
                          <Link
                            href="/locations"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            All Locations
                          </Link>
                          <Link
                            href="/locations/odoo-riyadh"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Odoo Riyadh
                          </Link>
                          <Link
                            href="/locations/odoo-khobar"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Odoo Al Khobar
                          </Link>
                          <Link
                            href="/locations/odoo-dammam"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Odoo Dammam
                          </Link>
                          <Link
                            href="/locations/odoo-jubail"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Odoo Jubail
                          </Link>
                          <Link
                            href="/locations/odoo-jeddah"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Odoo Jeddah
                          </Link>
                          <Link
                            href="/locations/odoo-ras-tanura"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Odoo Ras Tanura
                          </Link>
                          <Link
                            href="/locations/odoo-hafuf"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Odoo Hafuf
                          </Link>
                          <Link
                            href="/locations/odoo-nairyah"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Odoo Nairyah
                          </Link>
                        </div>
                      </div>
                    );
                  } else if (item.href === "/implementations") {
                    return (
                      <div key={item.href} className="space-y-3">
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
                        <div className="pl-4 space-y-3 border-l-2 border-gray-200">
                          <Link
                            href="/implementations"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            All Implementations
                          </Link>
                          <Link
                            href="/implementations/odoo-implementation-nairyah"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Nairyah Implementation
                          </Link>
                          <Link
                            href="/implementations/odoo-implementation-al-ahsa"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Al Ahsa Implementation
                          </Link>
                          <Link
                            href="/implementations/odoo-implementation-jubail"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Jubail Implementation
                          </Link>
                          <Link
                            href="/implementations/odoo-implementation-dharan"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Dharan Implementation
                          </Link>
                          <Link
                            href="/implementations/odoo-implementation-dammam"
                            className="block text-base font-bold text-neutral-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Dammam Implementation
                          </Link>
                        </div>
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

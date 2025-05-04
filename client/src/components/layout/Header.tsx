import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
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
            <div className="hidden sm:flex ml-4 bg-gradient-to-r from-secondary to-secondary/80 text-white text-sm font-semibold px-3 py-2 rounded-lg items-center">
              <span className="mr-1">Certified</span>
              <span className="font-bold">Odoo</span>
              <span className="ml-1">Silver Partner</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center">
            <div className="flex space-x-2 items-center mr-2">
              {navItems.map((item) => (
                <Link 
                  key={item.href} 
                  href={item.href}
                  className={`text-xs font-medium uppercase tracking-wide px-1.5 py-1 transition-colors ${
                    isActive(item.href)
                      ? "text-primary"
                      : "text-neutral-800 hover:text-primary"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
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
            <SheetContent className={`py-8 ${language === 'ar' ? 'right-auto left-0' : ''}`}>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center">
                  <img src={accurateLogo} alt="Accurate Logo" className="h-16 w-auto -my-2" />
                  <div className="flex ml-3 bg-gradient-to-r from-secondary to-secondary/80 text-white text-sm font-semibold px-3 py-2 rounded-lg items-center">
                    <span className="mr-1">Certified</span>
                    <span className="font-bold">Odoo</span>
                    <span className="ml-1">Silver Partner</span>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <nav className="flex flex-col space-y-6">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`text-lg font-medium transition-colors ${
                      isActive(item.href)
                        ? "text-primary"
                        : "text-neutral-800 hover:text-primary"
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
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

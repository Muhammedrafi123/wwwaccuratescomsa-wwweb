import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import AccurateLogo from "@/assets/svg/AccurateLogo";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" }
];

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/" && location === "/") return true;
    if (path !== "/" && location.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <AccurateLogo className="h-10 w-auto text-primary" />
            </Link>
            <div className="hidden sm:flex ml-3 bg-gradient-to-r from-purple-600 to-purple-800 text-white text-xs font-semibold px-2 py-1 rounded-lg items-center">
              <span className="mr-1">Certified</span>
              <span className="font-bold">Odoo</span>
              <span className="ml-1">Silver Partner</span>
            </div>
          </div>
          
          <div className="hidden md:flex space-x-6 items-center">
            {navItems.map((item) => (
              <Link 
                key={item.href} 
                href={item.href}
                className={`font-medium transition-colors ${
                  isActive(item.href)
                    ? "text-primary"
                    : "text-neutral-800 hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild className="rounded-full">
              <Link href="/contact">Consult with Odoo Expert</Link>
            </Button>
          </div>
          
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" aria-label="Toggle menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent className="py-8">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center">
                  <AccurateLogo className="h-8 w-auto text-primary" />
                  <div className="flex ml-2 bg-gradient-to-r from-purple-600 to-purple-800 text-white text-xs font-semibold px-2 py-1 rounded-lg items-center">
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
                    Consult with Odoo Expert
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

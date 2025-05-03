import { Link } from "wouter";
import { Twitter, Linkedin, Mail, MapPin, Phone, Facebook, Instagram, Youtube } from "lucide-react";
import { SiQuora } from "react-icons/si";
import AccurateLogo from "@/assets/svg/AccurateLogo";

export default function Footer() {
  return (
    <footer className="bg-neutral-800 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center mb-4">
              <AccurateLogo className="h-8 w-auto text-white" />
            </div>
            <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white text-xs font-semibold px-2 py-1 rounded-lg inline-flex items-center mb-4">
              <span className="mr-1">Certified</span>
              <span className="font-bold">Odoo</span>
              <span className="ml-1">Silver Partner</span>
            </div>
            <p className="text-neutral-300 mb-4">
              Saudi Arabia's Trusted Odoo ERP Consultant specializing in ZATCA-compliant solutions. With presence in Dammam, Riyadh, and across Saudi Arabia, we provide expert Odoo implementation services throughout the Kingdom.
            </p>
            <div className="flex flex-wrap gap-4 mb-4">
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
          
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-neutral-300 hover:text-white transition">Home</Link></li>
              <li><Link href="/about" className="text-neutral-300 hover:text-white transition">About Us</Link></li>
              <li><Link href="/services" className="text-neutral-300 hover:text-white transition">Services</Link></li>
              <li><Link href="/solutions" className="text-neutral-300 hover:text-white transition">Solutions</Link></li>
              <li><Link href="/blog" className="text-neutral-300 hover:text-white transition">Blog</Link></li>
              <li><Link href="/contact" className="text-neutral-300 hover:text-white transition">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">Odoo Services</h3>
            <ul className="space-y-2">
              <li><Link href="/services#consultation" className="text-neutral-300 hover:text-white transition">Odoo Consultation</Link></li>
              <li><Link href="/services#implementation" className="text-neutral-300 hover:text-white transition">Odoo Implementation</Link></li>
              <li><Link href="/services#customization" className="text-neutral-300 hover:text-white transition">Odoo Customization</Link></li>
              <li><Link href="/services#zatca" className="text-neutral-300 hover:text-white transition">ZATCA E-Invoicing</Link></li>
              <li><Link href="/services#training" className="text-neutral-300 hover:text-white transition">Odoo Training & Support</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-primary mr-3 mt-0.5" />
                <span className="text-neutral-300">3rd Floor, Bldg No 2869<br/>King Faisal St, At Tubayshi<br/>Ad Dammam, Saudi Arabia</span>
              </li>
              <li className="flex items-start">
                <Mail className="h-5 w-5 text-primary mr-3 mt-0.5" />
                <span className="text-neutral-300">info@accurates.com.sa</span>
              </li>
              <li className="flex items-start">
                <Phone className="h-5 w-5 text-primary mr-3 mt-0.5" />
                <span className="text-neutral-300">+966 53 263 03</span>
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
          <p className="text-neutral-400 mb-2">&copy; {new Date().getFullYear()} Accurate Management System. All rights reserved.</p>
          <div className="flex items-center justify-center">
            <p className="text-neutral-400 text-sm">
              Certified <span className="text-purple-400 font-medium">Odoo</span> Silver Partner in Saudi Arabia 
              <span className="px-2">•</span> 
              ZATCA-Compliant E-Invoicing Solutions
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

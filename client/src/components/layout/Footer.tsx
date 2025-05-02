import { Link } from "wouter";
import { Twitter, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import AccuratesLogo from "@/assets/svg/AccuratesLogo";

export default function Footer() {
  return (
    <footer className="bg-neutral-800 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center mb-4">
              <AccuratesLogo className="h-8 w-auto text-white" />
            </div>
            <p className="text-neutral-300 mb-4">
              Your Trusted Management System Consultant in Saudi Arabia. We are a team of passionate people whose goal is to improve everyone's life through our services.
            </p>
            <div className="flex space-x-4">
              <a href="https://twitter.com" className="text-white hover:text-primary transition" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://linkedin.com" className="text-white hover:text-primary transition" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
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
            <h3 className="text-xl font-bold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><Link href="/services#consultation" className="text-neutral-300 hover:text-white transition">Odoo Consultation</Link></li>
              <li><Link href="/services#implementation" className="text-neutral-300 hover:text-white transition">Odoo Implementation</Link></li>
              <li><Link href="/services#customization" className="text-neutral-300 hover:text-white transition">Odoo Customization</Link></li>
              <li><Link href="/services#migration" className="text-neutral-300 hover:text-white transition">Odoo Migration</Link></li>
              <li><Link href="/services#training" className="text-neutral-300 hover:text-white transition">Odoo Training & Support</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-primary mr-3 mt-0.5" />
                <span className="text-neutral-300">Riyadh, Saudi Arabia</span>
              </li>
              <li className="flex items-start">
                <Mail className="h-5 w-5 text-primary mr-3 mt-0.5" />
                <span className="text-neutral-300">info@accurate.com.sa</span>
              </li>
              <li className="flex items-start">
                <Phone className="h-5 w-5 text-primary mr-3 mt-0.5" />
                <span className="text-neutral-300">+966 XXXXXXXX</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-neutral-700 pt-8 text-center">
          <p className="text-neutral-400">&copy; {new Date().getFullYear()} Accurate Management System. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

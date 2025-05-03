import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function CallToAction() {
  return (
    <section className="py-16 gradient-primary text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Business with Odoo?</h2>
        <p className="max-w-2xl mx-auto mb-8 opacity-90">
          Contact Saudi Arabia's Certified Odoo Silver Partner today and discover how our tailored ERP solutions can help your business grow with ZATCA-compliant systems.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="/contact" className="inline-block px-8 py-3 bg-white text-primary hover:bg-gray-100 rounded-full font-medium text-lg shadow-lg transition duration-300">
            Schedule a Free Consultation
          </a>
          <a href="/contact" className="inline-block px-8 py-3 border-2 border-white text-white hover:bg-white/10 rounded-full font-medium text-lg transition duration-300">
            Learn About Odoo Solutions
          </a>
        </div>
      </div>
    </section>
  );
}

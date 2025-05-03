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
          <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-gray-100 rounded-full shadow-lg">
            <Link href="/contact" className="text-primary">Schedule a Free Consultation</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10 rounded-full">
            <Link href="/contact" className="text-white">Learn About Odoo Solutions</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

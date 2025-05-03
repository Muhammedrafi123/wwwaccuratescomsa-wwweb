import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import HeroIllustration from "@/assets/svg/HeroIllustration";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
      <div className="absolute top-0 right-0 -z-10 opacity-20">
        <BlobShape className="w-96 h-96 text-primary" />
      </div>
      
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-3">
              Official Odoo Partner in Saudi Arabia
            </h1>
            <h2 className="text-xl md:text-2xl text-neutral-700 font-medium mb-6">
              Certified Odoo Silver Partner Delivering ERP Excellence in Dammam, Riyadh, and Across Saudi Arabia
            </h2>
            <div className="mb-8 space-y-3">
              <div className="flex items-start gap-2">
                <span className="text-primary text-xl">✅</span>
                <p className="text-neutral-800">Certified Odoo Silver Partner in Saudi Arabia</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-primary text-xl">✅</span>
                <p className="text-neutral-800">Located in Key Saudi Cities: Dammam, Riyadh, and Jeddah</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-primary text-xl">✅</span>
                <p className="text-neutral-800">Over 12 Years of Specialized ERP Implementation Experience</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-primary text-xl">✅</span>
                <p className="text-neutral-800">Successfully Completed 100+ Odoo Projects Nationwide</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-primary text-xl">✅</span>
                <p className="text-neutral-800">Multilingual (Arabic & English) Expert Team for Localized Support</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-primary text-xl">✅</span>
                <p className="text-neutral-800">Leaders in ZATCA-Compliant E-Invoicing Solutions</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-primary text-xl">✅</span>
                <p className="text-neutral-800">Trusted ERP Consultants for Saudi Industry Leaders</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="rounded-full shadow-lg">
                <Link href="/contact">Schedule a Free Consultation</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full border-primary text-primary hover:bg-primary/5">
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <HeroIllustration className="w-full max-w-xl h-auto rounded-xl shadow-lg" />
          </div>
        </div>
      </div>
    </section>
  );
}

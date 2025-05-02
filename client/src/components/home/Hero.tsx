import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import BlobShape from "@/assets/svg/BlobShape";
import HeroIllustration from "@/assets/svg/HeroIllustration";
import OdooLogo from "@/assets/svg/OdooLogo";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#eef1ff] to-[#e8f9ee]">
      <div className="absolute top-0 right-0 -z-10 opacity-20">
        <BlobShape className="w-96 h-96 text-primary" />
      </div>
      
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4">
              Your Trusted Management System Consultant in Saudi Arabia
            </h1>
            <p className="text-lg text-neutral-800 mb-4">
              Accurate Management System with 12+ years of expertise providing tailored management solutions.
            </p>
            <div className="mb-8 flex flex-col items-start gap-2">
              <p className="text-base font-medium text-neutral-700">Official Partner of</p>
              <div className="w-48 h-auto">
                <OdooLogo className="w-full h-full" aria-label="Animated Odoo logo" />
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="rounded-full shadow-lg">
                <Link href="/contact">Contact Us</Link>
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

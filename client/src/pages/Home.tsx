import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Solutions from "@/components/home/Solutions";
import Stats from "@/components/home/Stats";
import Testimonials from "@/components/home/Testimonials";
import CallToAction from "@/components/home/CallToAction";
import { SEO } from "@/components/shared/SEO";

export default function Home() {
  return (
    <>
      <SEO 
        title="Official Odoo Partner in Saudi Arabia | Accurate Management System"
        description="Certified Odoo Silver Partner in Dammam, Riyadh & Jeddah. Over 12 years of ERP experience with 100+ successful Odoo implementations across Saudi Arabia."
        keywords={["Odoo Partner Saudi Arabia", "ERP Solutions Dammam", "Odoo Consultant Riyadh", "ZATCA E-Invoicing", "Odoo Silver Partner", "Arabic ERP Support", "Odoo Implementation KSA"]}
        ogType="website"
      />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Solutions />
        <Stats />
        <Testimonials />
        <CallToAction />
      </main>
    </>
  );
}

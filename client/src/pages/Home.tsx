import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Solutions from "@/components/home/Solutions";
import ClientsSlider from "@/components/home/ClientsSlider";
import Stats from "@/components/home/Stats";
import Testimonials from "@/components/home/Testimonials";
import CallToAction from "@/components/home/CallToAction";
import { SEO } from "@/components/shared/SEO";

export default function Home() {
  return (
    <>
      <SEO 
        title="Certified Odoo Silver Partner Saudi Arabia | 120+ Successful Projects | Accurate Management"
        description="Leading Odoo Silver Partner in Saudi Arabia with 12+ years experience. 120+ successful implementations across 14+ regions. ZATCA-compliant e-invoicing solutions for all business sizes."
        keywords={[
          "Odoo Partner Saudi Arabia", 
          "Odoo Dammam", 
          "Odoo Riyadh", 
          "Odoo Jeddah", 
          "ZATCA E-Invoicing Odoo", 
          "Odoo Silver Partner KSA", 
          "Arabic Odoo Support", 
          "Odoo Implementation Saudi", 
          "Odoo ERP Arabic",
          "ZATCA Compliant Odoo"
        ]}
        ogType="website"
      />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Solutions />
        <ClientsSlider />
        <Stats />
        <Testimonials />
        <CallToAction />
      </main>
    </>
  );
}

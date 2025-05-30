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
        title="Accurates | Odoo ERP Saudi Arabia Official Partner, Dammam"
        description="The best Odoo partner in Saudi Arabia. We expertise in Odoo implementation for Construction & Contracting, Trading, Manufacturing, Rental and Service"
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

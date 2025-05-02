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
        title="Your Trusted Management System Consultant in Saudi Arabia"
        description="Accurate Management System with 12+ years of expertise providing tailored management solutions in Saudi Arabia."
        keywords={["management system", "business solutions", "Saudi Arabia", "ERP", "enterprise solutions", "Accurate", "business management"]}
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

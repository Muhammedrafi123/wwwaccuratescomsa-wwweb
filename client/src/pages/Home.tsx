import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Solutions from "@/components/home/Solutions";
import Stats from "@/components/home/Stats";
import Testimonials from "@/components/home/Testimonials";
import CallToAction from "@/components/home/CallToAction";
import { Helmet } from "react-helmet";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Accurates | Your Trusted ERP Implementation Consultant in Saudi Arabia</title>
        <meta name="description" content="Accurates is an official Odoo partner with 12+ years of expertise providing tailored ERP solutions in Saudi Arabia." />
      </Helmet>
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
